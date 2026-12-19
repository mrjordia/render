[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [gpgpu/gpgpu-bind-group](../README.md) / GpgpuViewBindingValue

# Interface: GpgpuViewBindingValue

Defined in: [src/gpgpu/gpgpu-bind-group.ts:27](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/gpgpu/gpgpu-bind-group.ts#L27)

GPGPU 纹理视图绑定值。

## Properties

### kind

> **kind**: `"view"`

Defined in: [src/gpgpu/gpgpu-bind-group.ts:28](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/gpgpu/gpgpu-bind-group.ts#L28)

***

### view

> **view**: `GPUTextureView`

Defined in: [src/gpgpu/gpgpu-bind-group.ts:30](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/gpgpu/gpgpu-bind-group.ts#L30)

外部持有的纹理视图（生命周期由调用方管理）
