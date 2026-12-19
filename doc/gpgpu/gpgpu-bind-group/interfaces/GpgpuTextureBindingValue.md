[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [gpgpu/gpgpu-bind-group](../README.md) / GpgpuTextureBindingValue

# Interface: GpgpuTextureBindingValue

Defined in: [src/gpgpu/gpgpu-bind-group.ts:19](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/gpgpu/gpgpu-bind-group.ts#L19)

GPGPU 纹理绑定值。

## Properties

### kind

> **kind**: `"texture"`

Defined in: [src/gpgpu/gpgpu-bind-group.ts:20](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/gpgpu/gpgpu-bind-group.ts#L20)

***

### texture

> **texture**: [`GpgpuTexture`](../../gpgpu-texture/classes/GpgpuTexture.md)

Defined in: [src/gpgpu/gpgpu-bind-group.ts:21](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/gpgpu/gpgpu-bind-group.ts#L21)

***

### view?

> `optional` **view?**: `GPUTextureViewDescriptor`

Defined in: [src/gpgpu/gpgpu-bind-group.ts:23](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/gpgpu/gpgpu-bind-group.ts#L23)

可选视图覆盖（省略时使用纹理的默认视图）
