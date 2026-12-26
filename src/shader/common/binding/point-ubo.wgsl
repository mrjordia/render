struct PointUBO {
    baseAlbedo:vec3f,
    opacity:f32,
    baseSize:f32,
    usePerspective:f32,
    reserved0: vec2f,
    // 粒子 billboard 参数（占用原 reserved1 前两项，保持 UV 变换块固定在 float 80 / 100）
    particleAxis: vec4f,     // xyz = AXIS 模式固定轴
    particleParams: vec4f,   // x = velocityStretch，其余保留
    reserved1: array<vec4f, 16>,
    uvTransformA: array<vec4f, 5>,
    uvTransformB: array<vec4f, 5>,
};
@group(#{bindGroupMaterial}) @binding(#{bindingMaterialUbo}) var<uniform> ubo:PointUBO;