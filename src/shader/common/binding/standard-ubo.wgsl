struct StandardUBO{
    albedo: vec3f,
    opacity: f32,
    metallic: f32,
    roughness: f32,
    reflectionMipLevelCount: f32,
    reflectionIntensity: f32,
    // x = 世界空间平面数，y = 本地空间平面数，z = clipIntersection(0/1)，w = epsilon
    clipParams: vec4f,
    worldClipPlanes: array<vec4f, #{maxWorldClipPlaneCount}>,
    localClipPlanes: array<vec4f, #{maxLocalClipPlaneCount}>,
    lightmapIntensity: f32,
    envMapIntensity: f32,
    // float 78..79：alphaTest / normalScale
    alphaTest: f32,
    normalScale: f32,
    // float 80..99 / 100..119：内置贴图槽 UV 变换（A=2x2 矩阵，B=offset）
    uvTransformA: array<vec4f, 5>,
    uvTransformB: array<vec4f, 5>,
    // float 120..127：AO 强度 + uvSetMask + 保留 + emissive（rgb=线性 emissiveColor，a=emissiveIntensity）
    occlusionStrength: f32,
    // float 121：bit0..5 = albedo / normal / metallicRoughness / ao / lightmap / emissive 使用 UV1(uv2)
    uvSetMask: f32,
    reserved2: f32,
    reserved3: f32,
    emissive: vec4f,
    // float 128..135：emissive 贴图 UV 变换（A=2x2 矩阵，B=offset）
    emissiveUvTransformA: vec4f,
    emissiveUvTransformB: vec4f,
};

@group(#{bindGroupMaterial}) @binding(#{bindingMaterialUbo}) var<uniform> ubo: StandardUBO;