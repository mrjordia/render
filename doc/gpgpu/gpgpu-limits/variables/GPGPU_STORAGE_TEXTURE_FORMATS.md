[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [gpgpu/gpgpu-limits](../README.md) / GPGPU\_STORAGE\_TEXTURE\_FORMATS

# Variable: GPGPU\_STORAGE\_TEXTURE\_FORMATS

> `const` **GPGPU\_STORAGE\_TEXTURE\_FORMATS**: `ReadonlySet`\<`GPUTextureFormat`\>

Defined in: [src/gpgpu/gpgpu-limits.ts:75](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/gpgpu/gpgpu-limits.ts#L75)

可用于 storage 纹理的核心格式白名单。

`bgra8unorm` 需要 `bgra8unorm-storage` 特性，未列入；
若业务确需，应在 `Engine.Create` 申请该特性后显式扩展本集合。
