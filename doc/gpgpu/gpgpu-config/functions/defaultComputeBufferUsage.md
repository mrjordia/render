[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [gpgpu/gpgpu-config](../README.md) / defaultComputeBufferUsage

# Function: defaultComputeBufferUsage()

> **defaultComputeBufferUsage**(): `number`

Defined in: [src/gpgpu/gpgpu-config.ts:79](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/gpgpu/gpgpu-config.ts#L79)

计算缓冲的默认用途：`STORAGE | COPY_DST | COPY_SRC`。

惰性求值：Node 单测环境不存在 `GPUBufferUsage` 全局，此时返回 0，
使纯逻辑用例无需伪造 GPU 全局即可运行。

## Returns

`number`
