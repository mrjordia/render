[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [gpgpu/gpgpu-ping-pong](../README.md) / GpgpuPingPongConfig

# Type Alias: GpgpuPingPongConfig

> **GpgpuPingPongConfig** = `Omit`\<[`GpgpuBufferConfig`](../../gpgpu-buffer/interfaces/GpgpuBufferConfig.md), `"data"`\>

Defined in: [src/gpgpu/gpgpu-ping-pong.ts:8](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/gpgpu/gpgpu-ping-pong.ts#L8)

Ping-Pong 配置（不接收初始数据；初始状态请写入 `write` 或 `read` 侧）。
