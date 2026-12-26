
// 全屏三角形 + 逆 viewProjection 求方向 → 采样 cube（mip 由 uniform 指定，默认 0）。
//
// 输出约定与材质**完全一致**（否则天空会比物体亮一大截）：
//   - HDR 模式：只输出线性值，exposure/tonemap 由 `OutputPass` 统一处理；
//   - LDR 模式：在这里做 exposure + tonemap（写 sRGB 目标时再加 sRGB 编码）。
//
// 为什么不 include `common/method/tonemap`：那个文件依赖 camera 组的 `output` uniform，
// 而天空盒走独立 bind group（复用 POST_BLIT 路径，只绑 group 0）。

#include "common/method/color"
#include "common/method/tonemap-core"

struct SkyboxUniform {
    inverseViewProjection: mat4x4f,
    /// x = exposureScale, y = toneMapping id, z = flags(bit0 = sRGB encode), w = mip
    output: vec4f,
    extra: vec4f,
}

@group(0) @binding(0) var<uniform> sky: SkyboxUniform;
@group(0) @binding(1) var skyCube: texture_cube<f32>;
@group(0) @binding(2) var skySampler: sampler;

struct SkyboxOut {
    @builtin(position) position: vec4f,
    @location(0) uv: vec2f,
}

@vertex fn vertexMain(@builtin(vertex_index) i: u32) -> SkyboxOut {
    // 全屏三角形：(0,0)(2,0)(0,2)；z = 1（远平面），配合 depthCompare = less-equal
    let uv = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
    var out: SkyboxOut;
    out.position = vec4f(uv * 2.0 - 1.0, 1.0, 1.0);
    out.uv = uv;
    return out;
}

@fragment fn fragmentMain(input: SkyboxOut) -> @location(0) vec4f {
    // 顶点 uv 为 (clip + 1) / 2（y 向上），与 NDC 同向：ndc.y = uv.y * 2 - 1。
    // 若在此处再做 1 - uv.y * 2 会得到 -clipY，天空会上下翻转（探针面同样受影响）。
    let ndc = input.uv * 2.0 - 1.0;

    // 逆 VP 反投影：远平面点 - 近平面点 = 视线方向（WebGPU 的 NDC z ∈ [0,1]）
    let far4 = sky.inverseViewProjection * vec4f(ndc, 1.0, 1.0);
    let near4 = sky.inverseViewProjection * vec4f(ndc, 0.0, 1.0);
    var dir = normalize(far4.xyz / far4.w - near4.xyz / near4.w);

    let a = sky.extra.x;
    let c = cos(a);
    let s = sin(a);
    dir = vec3f(c * dir.x - s * dir.z, dir.y, s * dir.x + c * dir.z);

    let linear = textureSampleLevel(skyCube, skySampler, dir, sky.output.w).rgb;

    var color = linear * sky.output.x;
    color = applyToneMappingMode(color, u32(sky.output.y));
    if ((u32(sky.output.z) & 1u) != 0u) {
        color = linearToSrgb3(color);
    }

    return vec4f(color, 1.0);
}
