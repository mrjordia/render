// SSAO 合成 + **深度感知 4-tap 升采样**
//
// AO 在 `resolutionScale`（默认 1/2）尺度上计算，本 Pass 在全分辨率：
//   - 取最近的 2×2 AO 像素；
//   - 权重 = 双线性 × exp(-|Δz|·nz / σz) × pow(dot(n0, n1), σn)
//     （|Δz|·nz 是**垂直于表面**的距离，掠射面上不会被误判为异表面；见 blur.wgsl）；
//   - 归一化后得到 AO 与法线。
// 这样轮廓两侧不会互相「渗色」（纯双线性会把前景遮蔽糊到背景上）。
//
// 调试视图（S0/S1）：`frame.p0.z` = 0 / 1 / 2
//   0 = 正常（scene × AO），1 = AO 灰度，2 = 视空间法线（*0.5+0.5）
// 用 `mix` 链而不是提前 return 的分支：`textureSample` 依赖隐式导数，
// 带非均匀提前退出的分支会被 WGSL 拒绝。
//
// 参数（`post/frame-params`）：
//   resolution : 输出（全）分辨率
//   extra.xy   : AO texel 尺寸（1/aoW, 1/aoH）
//   p0.z       : 调试视图 mode
//   p1.x       : σz（升采样「垂直距离」容差）
//   p1.y       : σn（法线相似度指数）
//   p1.z/p1.w  : near / far
//
// 绑定：0 depth / 1 sampler(non-filtering) / 2 frame / 3 scene / 4 ao
// 深度是链首解析出的 `r32float`（`texture_2d<f32>`，S4），统一通过整数 texel
// 映射 + `textureLoad` 读取，保证 AO tap 用到的深度与 SSAO 生成该 AO 时一致。
// 不再使用 `texture_depth_2d`
@group(#{bindGroupDefault}) @binding(#{srcTextureBinding}) var depthTexture: texture_2d<f32>;
@group(#{bindGroupDefault}) @binding(#{samplerBinding}) var depthSampler: sampler;
#include "post/frame-params"
@group(#{bindGroupDefault}) @binding(#{extraTextureBinding0}) var sceneTexture: texture_2d<f32>;
@group(#{bindGroupDefault}) @binding(#{extraTextureBinding1}) var aoTexture: texture_2d<f32>;
#include "post/vertex"

fn linearizeDepth(d: f32, near: f32, far: f32) -> f32 {
    let z = d * 2.0 - 1.0;
    return (2.0 * near * far) / (far + near - z * (far - near));
}

// 与 SSAO / blur 相同的整数 texel 映射：AO texel 中心落在全分辨率 texel 边界时
// 明确取 floor 一侧，保证 4-tap 权重用的深度与 SSAO 生成该 AO 时的 texel 一致。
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
    let aoTexel = frame.extra.xy;
    let sigmaZ = max(frame.p1.x, 1e-5);
    let sigmaN = max(frame.p1.y, 1.0);
    let near = frame.p1.z;
    let far = frame.p1.w;
    let mode = clamp(frame.p0.z, 0.0, 2.0);

    let depthSize = vec2f(textureDimensions(depthTexture));
    let scene = textureSampleLevel(sceneTexture, depthSampler, uv, 0);
    let z0 = linearDepthAt(uv, depthSize, near, far);

    // 最近 AO 像素：既是「权重全灭」时的兜底，也提供参考法线
    let nearest = textureSampleLevel(aoTexture, depthSampler, uv, 0);
    let n0 = decodeNormal(nearest);
    // 与 blur 一致：|Δz|·nz 才是「垂直于表面」的距离（掠射面 nz→0 → 不会被误判为异表面）
    let nzScale = clamp(n0.z, 0.0, 1.0);

    // AO 像素空间坐标：中心落在 (i + 0.5) * texel
    let base = uv / aoTexel - vec2f(0.5);
    let i0 = floor(base);
    let f = base - i0;

    var acc = vec4f(0.0);
    var weightSum = 0.0;

    for (var dy = 0; dy < 2; dy = dy + 1) {
        for (var dx = 0; dx < 2; dx = dx + 1) {
            let wx = select(1.0 - f.x, f.x, dx == 1);
            let wy = select(1.0 - f.y, f.y, dy == 1);
            let tapUv = (i0 + vec2f(f32(dx), f32(dy)) + vec2f(0.5)) * aoTexel;

            let tapZ = linearDepthAt(tapUv, depthSize, near, far);
            let tap = textureSampleLevel(aoTexture, depthSampler, tapUv, 0);
            let tapN = decodeNormal(tap);

            // 与 blur 一致：垂直距离按「两侧更掠射的那个法线」缩放（过渡连续，不产生列状突变）
            let deltaPerp = abs(tapZ - z0) * min(nzScale, clamp(tapN.z, 0.0, 1.0));
            let depthWeight = exp(-deltaPerp / sigmaZ);
            let normalWeight = pow(max(0.0, dot(n0, tapN)), sigmaN);
            let weight = wx * wy * depthWeight * normalWeight;

            acc = acc + tap * weight;
            weightSum = weightSum + weight;
        }
    }

    // 权重全为 0 的极端情况（4 个 tap 都跨轮廓）：退回最近邻，避免黑屏
    let blended = acc / max(weightSum, 1e-6);
    let tap = select(nearest, blended, weightSum > 1e-6);

    let ao = clamp(tap.r, 0.0, 1.0);
    let encNormal = decodeNormal(tap) * 0.5 + 0.5;

    let shaded = scene.rgb * ao;
    var color = mix(shaded, vec3f(ao), clamp(mode, 0.0, 1.0));
    color = mix(color, encNormal, clamp(mode - 1.0, 0.0, 1.0));
    return vec4f(color, scene.a);
}
