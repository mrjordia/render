[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-ping-pong](../README.md) / GpgpuPingPongConfig

# Type Alias: GpgpuPingPongConfig

> **GpgpuPingPongConfig** = `Omit`\<[`GpgpuBufferConfig`](../../gpgpu-buffer/interfaces/GpgpuBufferConfig.md), `"data"`\>

Defined in: [src/gpgpu/gpgpu-ping-pong.ts:8](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-ping-pong.ts#L8)

Ping-Pong 配置（不接收初始数据；初始状态请写入 `write` 或 `read` 侧）。
