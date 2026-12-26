
// 只做**采样**：烘焙由外部工具完成。`HAS_LIGHTMAP` 由材质按「有没有 lightmapTexture」生成；
// UV 由材质 UBO 的 `uvSetMask` bit4 选择；几何体无 uv2（未定义 `USE_UV2`）时回退第一套 uv。
@group(#{bindGroupMaterial}) @binding(#{bindingMaterialTextureLightmap}) var textureLightmap: texture_2d<f32>;
@group(#{bindGroupMaterial}) @binding(#{bindingMaterialSamplerLightmap}) var samplerLightmap: sampler;
