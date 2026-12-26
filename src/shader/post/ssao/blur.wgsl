// SSAO 去噪：**可分离双边**模糊
//
// 两趟复用同一着色器：blurH（水平）→ blurV（垂直），都在 AO 分辨率（默认 1/2）上做。
//
// 权重（双边）：
//   w = exp(-|Δz|·nz / σz) * pow(max(0, dot(n0, n1)), σn)
//   其中 |Δz|·nz 是**垂直于表面**的距离（nz = dot(法线, 视线轴)）；
//   Δz 来自深度纹理（视空间线性深度），n 来自 AO 的 gb 通道（S1 把法线存在 AO 里）。
//
// 为什么不用「绝对深度差」（S2 的第一版）：
//   掠射面（侧墙、地面）上相邻 AO 像素的 |Δz| 可达 0.07~0.18，远超固定 σz=0.05，
//   于是所有邻居都被判成「不同表面」→ 掠射面几乎**完全没有去噪** →
//   逐像素旋转的 IGN 噪声（本身就是斜向细条纹）裸露出来 → 画面出现细条纹。
//   乘上 nz 后（掠射面 nz→0）同平面邻居权重回到≈1，而真实轮廓的深度断裂仍被拒绝。
//
// 为什么双边而不是盒式（S2 之前）：
//   盒式会把「前景的遮蔽」糊到背景上 —— 物体轮廓出现发光描边、接触暗部外扩；
//   双边用深度 + 法线把跨轮廓的样本权重压到接近 0，只平滑同一表面内部的噪声。
//
// 参数（`post/frame-params`，每趟独立槽位）：
//   p0.x / p0.y : 步进方向（一个 texel：水平 (1/w, 0) 或垂直 (0, 1/h)）
//   p0.z        : 半径（AO 像素，0 = 直通，上限 MAX_RADIUS）
//   p1.x        : σz（视空间深度容差）
//   p1.y        : σn（法线相似度指数，越大越严格）
//   p1.z / p1.w : near / far（深度线性化用）
//
// 绑定：0 depth / 1 sampler(non-filtering) / 2 frame / 3 ao
// AO 纹理通过 non-filtering sampler（binding 1）按 AO texel 读取；深度通过
// `textureLoad` + 统一的整数 texel 映射读取，避免半分辨率中心落在全分辨率
// texel 边界时 NEAREST 选边不一致。真正的双线性由 apply 的 4-tap 手工完成。
// 本文件含 `continue`（半径外跳过），AO 采样因此使用显式 LOD 的 `textureSampleLevel`。
// 深度是链首解析出的 `r32float`（`texture_2d<f32>`，S4），不再使用 `texture_depth_2d`
@group(#{bindGroupDefault}) @binding(#{srcTextureBinding}) var depthTexture: texture_2d<f32>;
@group(#{bindGroupDefault}) @binding(#{samplerBinding}) var depthSampler: sampler;
#include "post/frame-params"
@group(#{bindGroupDefault}) @binding(#{extraTextureBinding0}) var aoTexture: texture_2d<f32>;
#include "post/vertex"

// 半径上限保护（与 `SsaoEffect.MAX_BLUR_RADIUS` 保持一致）。
// three.js 的双边模糊用 kernelRadius = 8（17 tap/方向）、Babylon 的 bilateralSamples = 16；
// 5 tap 只能把方差降到 1/√5≈0.45，抹不平 8~16 采样的残差，所以上限放宽到 8。
const MAX_RADIUS: i32 = 8;

fn linearizeDepth(d: f32, near: f32, far: f32) -> f32 {
    let z = d * 2.0 - 1.0;
    return (2.0 * near * far) / (far + near - z * (far - near));
}

// 与 SSAO 相同的整数 texel 映射：避免半分辨率中心落在全分辨率 texel 边界时
// NEAREST 选边不一致，导致模糊权重用到错位的深度。
fn depthTexelCoord(uv: vec2f, size: vec2f) -> vec2i {
    let last = vec2i(size) - vec2i(1);
    return clamp(vec2i(floor(uv * size)), vec2i(0), last);
}

fn linearDepthAt(uv: vec2f, depthSize: vec2f, near: f32, far: f32) -> f32 {
    let coord = depthTexelCoord(uv, depthSize);
    return linearizeDepth(textureLoad(depthTexture, coord, 0).r, near, far);
}

// 从 AO 的 gb 通道还原视空间法线（S1 约定：可见表面 n.z >= 0）
fn decodeNormal(tap: vec4f) -> vec3f {
    let nxy = tap.gb * 2.0 - 1.0;
    let nz = sqrt(max(1.0 - dot(nxy, nxy), 0.0));
    return vec3f(nxy, nz);
}

@fragment fn fragmentMain(@builtin(position) pos: vec4f) -> @location(0) vec4f {
    let uv = pos.xy / frame.resolution.xy;
    let stepUv = frame.p0.xy;
    let radius = clamp(i32(round(frame.p0.z)), 0, MAX_RADIUS);
    let sigmaZ = max(frame.p1.x, 1e-5);
    let sigmaN = max(frame.p1.y, 1.0);
    let near = frame.p1.z;
    let far = frame.p1.w;

    let depthSize = vec2f(textureDimensions(depthTexture));
    let center = textureSampleLevel(aoTexture, depthSampler, uv, 0);
    let centerZ = linearDepthAt(uv, depthSize, near, far);
    let centerN = decodeNormal(center);
    // 「垂直于表面」的距离度量：|Δz| · nz（nz 越小 = 越掠射）
    let nzScale = clamp(centerN.z, 0.0, 1.0);

    var sum = vec3f(0.0);
    var weightSum = 0.0;

    for (var i = -MAX_RADIUS; i <= MAX_RADIUS; i = i + 1) {
        if (abs(i) > radius) {
            continue;
        }
        let tapUv = uv + stepUv * f32(i);
        let tap = textureSampleLevel(aoTexture, depthSampler, tapUv, 0);
        let tapN = decodeNormal(tap);
        let tapZ = linearDepthAt(tapUv, depthSize, near, far);

        // 垂直距离用「两侧法线中更掠射的那个」缩放。
        // 只用中心像素的 nz 会让平滑强度沿列/块突变（法线来自半分辨率深度，是 2px 阶梯），
        // 那正是残留细线的成因之一；取 min 后过渡是连续的，跨轮廓的漏检由法线权重兜住。
        let deltaPerp = abs(tapZ - centerZ) * min(nzScale, clamp(tapN.z, 0.0, 1.0));
        let depthWeight = exp(-deltaPerp / sigmaZ);
        let normalWeight = pow(max(0.0, dot(centerN, tapN)), sigmaN);
        // 中心像素权重恒为 1：保证 weightSum >= 1，不会除零
        let weight = select(1.0, depthWeight * normalWeight, i != 0);

        sum = sum + tap.rgb * weight;
        weightSum = weightSum + weight;
    }

    return vec4f(sum / max(weightSum, 1e-5), 1.0);
}
