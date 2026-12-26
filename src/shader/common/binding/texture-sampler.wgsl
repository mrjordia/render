// 默认共享采样器（binding 1）：供 MaterialExtension / ShaderMaterial / 缺失贴图回退使用。
@group(#{bindGroupMaterial}) @binding(#{bindingMaterialSampler}) var textureSampler: sampler;