// SSAO / SAO
//
// 算法：Scalable Ambient Obscurance（McGuire 2012）的**视空间**变体。
//
// 与 S1 之前的区别（逐条对应此前的错误）：
//   1. 法线：从深度 4-tap 重建，半球围绕**法线**（此前恒朝视线 → 掠射面自遮蔽）；
//   2. 积分：用「**实际几何位置** - 像素位置」与法线的夹角余弦加权（连续），
//      不再是「命中即 +1」的二值计数；
//   3. 范围：`fall = 1 - vv/R²` 在 vv > R² 时归零，等价 rangeCheck（此前缺上界）；
//   4. 采样：黄金角螺旋半球 + 逐像素 IGN 旋转，采样数由 uniform 决定（8/16/32）。
//
// 为什么这套积分能修掉掠射面误判：
//   掠射面上「屏幕邻近位置」的深度差很大，但那些点**仍在同一平面内**，
//   因此 `v = geomPos - position` 与法线几乎正交 → `vn ≈ 0` → 权重 ≈ 0。
//   真正的遮挡（转角、物体接触）会让几何沿法线方向靠近 → `vn > 0` → 产生遮蔽。
//
// 本文件含非均匀控制流（`continue` / 提前返回），深度统一用 `textureLoad`
// 按整数 texel 读取（不依赖隐式导数），满足 WGSL 的 uniform control flow 限制。
//
// 参数（`post/frame-params`）：
//   resolution : AO 目标分辨率
//   extra.x    : 采样数（1..MAX_SAMPLES）
//   extra.y    : 保留（实际全分辨率由深度纹理尺寸推导，不能假设恰好是 AO 尺寸的整数倍）

//   p0         : near, far, tanHalfFov, aspect
//   p1         : radius, bias, intensity, power
//
// 输出：r = AO，gb = 视空间法线 xy（*0.5+0.5 编码，供 apply 的 debugView 使用）
// 深度来自链首的 `depth-resolve`/`depth-copy`，因此是 **`texture_2d<f32>`**（`r32float`），
// 不再是 `texture_depth_2d` —— 这样单采样与 MSAA 两条路径共用同一种着色器（S4）。
@group(#{bindGroupDefault}) @binding(#{srcTextureBinding}) var depthTexture: texture_2d<f32>;
@group(#{bindGroupDefault}) @binding(#{samplerBinding}) var depthSampler: sampler;
#include "post/frame-params"

// 采样数上限：循环边界必须是编译期常量（实际数量来自 uniform）
const MAX_SAMPLES: i32 = 32;

@vertex fn vertexMain(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
    let positions = array(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0));
    return vec4f(positions[i], 0.0, 1.0);
}

// 由非线性深度还原视空间线性深度（WebGPU：NDC z ∈ [0,1]）
fn linearizeDepth(d: f32, near: f32, far: f32) -> f32 {
    let z = d * 2.0 - 1.0;
    return (2.0 * near * far) / (far + near - z * (far - near));
}

// uv + 线性深度 → 视空间位置
fn viewPosition(uv: vec2f, linearDepth: f32, tanHalf: f32, aspect: f32) -> vec3f {
    let ndc = vec2f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0);
    return vec3f(
        ndc.x * tanHalf * aspect * linearDepth,
        ndc.y * tanHalf * linearDepth,
        -linearDepth
    );
}

// 视空间位置 → uv
fn projectToUv(pos: vec3f, tanHalf: f32, aspect: f32) -> vec2f {
    let depth = max(-pos.z, 0.0001);
    let ndc = vec2f(pos.x / (tanHalf * aspect * depth), pos.y / (tanHalf * depth));
    return vec2f(ndc.x * 0.5 + 0.5, 0.5 - ndc.y * 0.5);
}

// UV → 全分辨率深度 texel 索引。
//
// 半分辨率 AO 像素中心恰好落在全分辨率 texel 边界时，NEAREST 采样的选边依赖
// 实现/浮点舍入；这里统一用 floor 取右侧 texel，并让 SSAO / blur / apply 的
// 深度读取都经过同一映射，避免中心深度与法线重建取到相邻的不同 texel。
fn depthTexelCoord(uv: vec2f, size: vec2f) -> vec2i {
    let last = vec2i(size) - vec2i(1);
    return clamp(vec2i(floor(uv * size)), vec2i(0), last);
}

fn depthTexelCenter(coord: vec2i, size: vec2f) -> vec2f {
    return (vec2f(coord) + vec2f(0.5)) / size;
}

fn linearDepthAtTexel(coord: vec2i, near: f32, far: f32) -> f32 {
    return linearizeDepth(textureLoad(depthTexture, coord, 0).r, near, far);
}

// 由**整数 texel 坐标**还原视空间位置。
//
// 与 `viewPosition(uv, …)` 的区别：这里直接用 `textureLoad` 按整数索引取值，
// 不存在「UV 落在全分辨率 texel 边界上、NEAREST 任选一侧」的歧义。
fn viewPositionAtTexel(
    coord: vec2i,
    fullSize: vec2f,
    tanHalf: f32,
    aspect: f32,
    near: f32,
    far: f32
) -> vec3f {
    let uv = (vec2f(coord) + vec2f(0.5)) / fullSize;
    let d = linearizeDepth(textureLoad(depthTexture, coord, 0).r, near, far);
    return viewPosition(uv, d, tanHalf, aspect);
}


// 4-tap 深度重建法线（「就近邻域」，避免把轮廓另一侧的深度混进来）
fn reconstructNormal(
    coord: vec2i,
    fullSize: vec2f,
    tanHalf: f32,
    aspect: f32,
    stepTexels: i32,
    near: f32,
    far: f32
) -> vec3f {
    let last = vec2i(fullSize) - vec2i(1);
    let sx = vec2i(stepTexels, 0);
    let sy = vec2i(0, stepTexels);

    let c = clamp(coord, vec2i(0), last);
    let cR = clamp(coord + sx, vec2i(0), last);
    let cL = clamp(coord - sx, vec2i(0), last);
    let cU = clamp(coord + sy, vec2i(0), last);
    let cD = clamp(coord - sy, vec2i(0), last);

    let center = viewPositionAtTexel(c, fullSize, tanHalf, aspect, near, far);
    let pR = viewPositionAtTexel(cR, fullSize, tanHalf, aspect, near, far);
    let pL = viewPositionAtTexel(cL, fullSize, tanHalf, aspect, near, far);
    let pU = viewPositionAtTexel(cU, fullSize, tanHalf, aspect, near, far);
    let pD = viewPositionAtTexel(cD, fullSize, tanHalf, aspect, near, far);

    let dx = select(center - pL, pR - center, abs(pR.z - center.z) < abs(pL.z - center.z));
    let dy = select(center - pD, pU - center, abs(pU.z - center.z) < abs(pD.z - center.z));

    let crossed = cross(dx, dy);
    let len = length(crossed);
    var n = select(vec3f(0.0, 0.0, 1.0), crossed / max(len, 1e-8), len > 1e-8);

    // 二重兜底：一阶差分退化时改用中心差分。
    // 四个 texel 的**索引互不相同**，所以 (pR-pL) 与 (pU-pD) 不会同时为零；
    // 只有极端 clamp 才回退到 (0,0,1)。这样「法线退化 → 该列 AO 退回视线半球 →
    // 掠射面整列变暗成条纹」的病态路径不会再出现。
    let central = cross(pR - pL, pU - pD);
    let centralLen = length(central);
    n = select(n, central / max(centralLen, 1e-8), len <= 1e-8 && centralLen > 1e-8);
    // 可见表面的法线始终朝向相机（视空间 +Z 指向相机）
    return select(n, -n, dot(n, center) > 0.0);
}


// 白噪声哈希（Hoskins hash21）：逐像素去相关。
//
// 为什么不用 IGN（interleaved gradient noise）：
//   IGN 在 x 方向约每 15 个像素重复一次，是**有结构**的图案；
//   一旦去噪不足，残差会呈现为「斜向细条纹」而不是颗粒。
//   three.js / Babylon 用的是 4×4 随机旋转纹理（等价的白噪声）；
//   这里用哈希，效果等价且不需要额外的噪声纹理资源。
fn hash21(p: vec2f) -> f32 {
    var p3 = fract(vec3f(p.x, p.y, p.x) * 0.1031);
    p3 = p3 + vec3f(dot(p3, p3.yzx + 33.33));
    return fract((p3.x + p3.y) * p3.z);
}

// 每个样本的「壳层抖动量」：按样本序号固定（所有像素共用同一组），随像素一起旋转。
//
// 作用：把样本从「半径恒为 R 的球面」摊到球壳体内（0.15R .. 1R）。
//   - 消除「固定壳层」带来的自相似环状误差；
//   - 补上近距离样本，接触处的遮蔽更实。
// 与 three.js 的 `Math.random()` 缩放、Babylon 的 kernelTexture 同义。
fn sampleRadiusScale(i: i32) -> f32 {
    let r = hash21(vec2f(f32(i) * 1.7 + 0.3, f32(i) * 3.1 + 7.7));
    return 0.15 + 0.85 * r;
}

@fragment fn fragmentMain(@builtin(position) pos: vec4f) -> @location(0) vec4f {
    let uv = pos.xy / frame.resolution.xy;
    let near = frame.p0.x;
    let far = frame.p0.y;
    let tanHalf = frame.p0.z;
    let aspect = frame.p0.w;

    let depthSize = vec2f(textureDimensions(depthTexture));
    let texelCoord = depthTexelCoord(uv, depthSize);
    let rawDepth = textureLoad(depthTexture, texelCoord, 0).r;
    // 远平面（无几何）：AO = 1，法线朝相机
    if (rawDepth >= 0.999999) {
        return vec4f(1.0, 0.5, 0.5, 1.0);
    }

    let linearDepth = linearizeDepth(rawDepth, near, far);
    let centerUv = depthTexelCenter(texelCoord, depthSize);
    let position = viewPosition(centerUv, linearDepth, tanHalf, aspect);

    // 法线用全分辨率整数 texel 采样；中心深度与法线中心使用同一个 texel，避免
    // 半分辨率 AO 像素中心落在全分辨率 texel 边界时 NEAREST 选到相邻另一侧。
    // 尺寸比例从实际深度纹理推导：帧图按 floor(view * scale) 分配 AO 目标，
    // 奇数尺寸下全分辨率并不是 AO 尺寸的整数倍。
    let ratio = depthSize / max(frame.resolution.xy, vec2f(1.0));
    let stepTexels = max(i32(round(max(ratio.x, ratio.y))), 1);
    let normal = reconstructNormal(texelCoord, depthSize, tanHalf, aspect, stepTexels, near, far);

    // TBN
    let helper = select(vec3f(1.0, 0.0, 0.0), vec3f(0.0, 1.0, 0.0), abs(normal.y) > 0.99);
    let tangent = normalize(cross(helper, normal));
    let bitangent = cross(normal, tangent);

    let radius = max(frame.p1.x, 1e-4);
    let bias = max(frame.p1.y, 0.0);
    let intensity = frame.p1.z;
    let power = max(frame.p1.w, 0.001);
    let count = clamp(i32(frame.extra.x), 1, MAX_SAMPLES);

    // 逐像素白噪声旋转（P0：替代 IGN —— IGN 的结构化图案会在去噪不足时变成条纹）
    let rotation = hash21(pos.xy) * 6.2831853;

    var occ = 0.0;
    var used = 0.0;
    let invR2 = 1.0 / (radius * radius);

    for (var i = 0; i < MAX_SAMPLES; i = i + 1) {
        if (i >= count) {
            break;
        }

        // 黄金角螺旋半球（z >= 0，较均匀地覆盖半球面积）
        let t = (f32(i) + 0.5) / f32(count);
        let angle = rotation + f32(i) * 2.39996323;
        let ring = sqrt(t);
        let local = vec3f(cos(angle) * ring, sin(angle) * ring, sqrt(max(1.0 - t, 0.0)));
        let dir = tangent * local.x + bitangent * local.y + normal * local.z;
        // 每样本随机半径（P0）：不再是「所有样本都在同一球面」
        let samplePos = position + dir * (radius * sampleRadiusScale(i));

        let sampleUv = projectToUv(samplePos, tanHalf, aspect);
        // 屏幕外按「不参与归一化」处理，避免边缘整体变亮
        if (sampleUv.x < 0.0 || sampleUv.x > 1.0 || sampleUv.y < 0.0 || sampleUv.y > 1.0) {
            continue;
        }

        let sampleCoord = depthTexelCoord(sampleUv, depthSize);
        let geomLinear = linearDepthAtTexel(sampleCoord, near, far);
        let geomPos = viewPosition(depthTexelCenter(sampleCoord, depthSize), geomLinear, tanHalf, aspect);

        // SAO 核心：实际几何相对像素的位移与法线的夹角余弦
        let v = geomPos - position;
        let vv = dot(v, v);
        let vn = dot(v, normal);
        let cosine = max(0.0, vn * inverseSqrt(max(vv, 1e-8)) - bias);
        let falloff = max(0.0, 1.0 - vv * invR2);
        occ = occ + cosine * falloff;
        used = used + 1.0;
    }

    let ao = clamp(1.0 - (occ / max(used, 1.0)) * intensity, 0.0, 1.0);
    let shaped = pow(ao, power);
    return vec4f(shaped, normal.xy * 0.5 + 0.5, 1.0);
}
