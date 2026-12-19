[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [gpgpu/gpgpu-indirect](../README.md) / GpgpuIndirectArgsConfig

# Type Alias: GpgpuIndirectArgsConfig

> **GpgpuIndirectArgsConfig** = `Omit`\<[`GpgpuBufferConfig`](../../gpgpu-buffer/interfaces/GpgpuBufferConfig.md), `"stride"` \| `"capacity"` \| `"data"`\>

Defined in: [src/gpgpu/gpgpu-indirect.ts:10](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/gpgpu/gpgpu-indirect.ts#L10)

间接参数缓冲配置（只允许配置名称 / 用途；布局固定为 1 个 16B 元素）。
