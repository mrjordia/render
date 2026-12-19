[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [gpgpu/gpgpu-indirect](../README.md) / GpgpuIndirectArgsConfig

# Type Alias: GpgpuIndirectArgsConfig

> **GpgpuIndirectArgsConfig** = `Omit`\<[`GpgpuBufferConfig`](../../gpgpu-buffer/interfaces/GpgpuBufferConfig.md), `"stride"` \| `"capacity"` \| `"data"`\>

Defined in: [src/gpgpu/gpgpu-indirect.ts:10](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/gpgpu/gpgpu-indirect.ts#L10)

间接参数缓冲配置（只允许配置名称 / 用途；布局固定为 1 个 16B 元素）。
