struct BasicUBO{
    albedo: vec3f,
    opacity: f32,
    // 与 StandardUBO 对齐：basic / lambert 不使用 PBR 参数，用 pad 占位保证 clip 块偏移一致
    pbrParams: vec4f,
    // x = 世界空间平面数，y = 本地空间平面数，z = clipIntersection(0/1)，w = epsilon
    clipParams: vec4f,
    worldClipPlanes: array<vec4f, #{maxWorldClipPlaneCount}>,
    localClipPlanes: array<vec4f, #{maxLocalClipPlaneCount}>,
    // float 76..77：与 StandardUBO 的 lightmap/env 参数区对齐
    reserved0: vec2f,
    // float 78：alphaTest；float 79：保留（与 StandardUBO 的 normalScale 对齐）
    alphaTest: f32,
    reserved1: f32,
    // float 80..99 / 100..119：内置贴图槽 UV 变换（A=2x2 矩阵，B=offset）
    uvTransformA: array<vec4f, 5>,
    uvTransformB: array<vec4f, 5>,
    // float 120：保留（与 StandardUBO occlusionStrength 对齐）；float 121：uvSetMask（bit0 = albedo UV1）
    reserved2: f32,
    uvSetMask: f32,
    reserved3: vec2f,
};

@group(#{bindGroupMaterial}) @binding(#{bindingMaterialUbo}) var<uniform> ubo: BasicUBO;