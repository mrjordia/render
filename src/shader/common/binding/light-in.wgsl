#include "common/constants"

// 灯光 UBO 布局（float 偏移）。
//
// **必须与 `core/system/light-system.ts` 的 `_LIGHT_STRIDE`（24 float = 96 B）严格一致**，
// 也与 `light/*-light-component.ts` 里 `getLightData()` 写入的偏移一一对应。
//
//   0..3    colorAndIntensity   (rgb + intensity)
//   4..7    dirOrPosAndW        (平行光 = 方向；点/聚光 = 世界位置)
//   8..11   spotDirAndCos       (xyz = 聚光世界方向；w = 内锥 cos；非聚光为 0)
//   12      lightType
//   13      range
//   14      castShadow
//   15      enabled
//   16      shadowLightIndex
//   17      cascadeCount
//   18..21  cascadeSplit1..4
//   22      spotOuterCos        (聚光外锥 cos)
//   23      shadowNormalBias    (法线偏移，单位：阴影贴图纹素；0 = 关闭)
struct LightIn{
    colorAndIntensity:vec4f,
    dirOrPosAndW:vec4f,
    spotDirAndCos:vec4f,
    lightType: f32,
    range: f32,
    castShadow: f32,
    enabled: f32,
    shadowLightIndex: f32,
    cascadeCount: f32,
    cascadeSplit1: f32,
    cascadeSplit2: f32,
    cascadeSplit3: f32,
    cascadeSplit4: f32,
    spotOuterCos: f32,
    shadowNormalBias: f32,
}

/** 本帧实际灯数；片元循环据此提前 break */
struct LightParams{
    count: f32,
    pad0: f32,
    pad1: f32,
    pad2: f32,
}

// 阴影参数（每层 stride = 20 floats / 80 B，与 light-system.ts 的 `_SHADOW_STRIDE` 一致）。
//   texelWorldSize: 平行光正交投影的每纹素世界尺寸；点光 / 聚光在 shader 中按深度计算，写 0。
struct ShadowParameter{
    viewProj: mat4x4<f32>,
    bias: f32,
    mapSize: f32,
    texelWorldSize: f32,
}

@group(#{bindGroupLight}) @binding(#{bindingLightLightsIn}) var<uniform> lights:array<LightIn, MAX_LIGHTS>;
@group(#{bindGroupLight}) @binding(#{bindingLightLightsShadow}) var<uniform> shadows : array<ShadowParameter, MAX_SHADOW_LIGHTS>;
@group(#{bindGroupLight}) @binding(#{bindingLightShadowSampler}) var shadowSampler:sampler_comparison;
@group(#{bindGroupLight}) @binding(#{bindingLightShadowTexture}) var shadowDepthArray:texture_depth_2d_array;
@group(#{bindGroupLight}) @binding(#{bindingLightParams}) var<uniform> lightParams: LightParams;