[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [gpgpu/gpgpu-limits](../README.md) / GPGPU\_DEFAULT\_LIMITS

# Variable: GPGPU\_DEFAULT\_LIMITS

> `const` **GPGPU\_DEFAULT\_LIMITS**: `Readonly`\<[`GpgpuLimitsSnapshot`](../interfaces/GpgpuLimitsSnapshot.md)\>

Defined in: [src/gpgpu/gpgpu-limits.ts:50](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/gpgpu/gpgpu-limits.ts#L50)

W3C WebGPU 规范的默认限额。

作用：
 - `device.limits` 缺字段（旧实现 / 单测 mock）时回退；
 - 纯函数单测无需真实设备即可覆盖边界；
