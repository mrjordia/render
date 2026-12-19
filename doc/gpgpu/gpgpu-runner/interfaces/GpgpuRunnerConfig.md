[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-runner](../README.md) / GpgpuRunnerConfig

# Interface: GpgpuRunnerConfig

Defined in: [src/gpgpu/gpgpu-runner.ts:8](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-runner.ts#L8)

GPGPU 运行器配置。

## Properties

### name?

> `optional` **name?**: `string`

Defined in: [src/gpgpu/gpgpu-runner.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-runner.ts#L10)

调试标签

***

### onEnqueue?

> `optional` **onEnqueue?**: (`queue`) => `number`

Defined in: [src/gpgpu/gpgpu-runner.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-runner.ts#L17)

自定义入队（用于 Ping-Pong 多步迭代等无法用固定作业列表表达的场景）。
在固定作业之后、回读之前调用；返回值计入入队数量。

#### Parameters

##### queue

[`RenderCommandQueue`](../../../core/render/render-command-queue/classes/RenderCommandQueue.md)

#### Returns

`number`

***

### onUpdate?

> `optional` **onUpdate?**: (`delta`, `frameId`) => `void`

Defined in: [src/gpgpu/gpgpu-runner.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-runner.ts#L12)

每帧更新回调（打包 uniform / 更新 dispatch 规模）

#### Parameters

##### delta

`number`

##### frameId

`number`

#### Returns

`void`

***

### readback?

> `optional` **readback?**: [`GpgpuReadback`](../../gpgpu-readback/classes/GpgpuReadback.md)

Defined in: [src/gpgpu/gpgpu-runner.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-runner.ts#L19)

共享回读队列；省略时 Runner 自建并负责销毁

***

### readbackConfig?

> `optional` **readbackConfig?**: [`GpgpuReadbackConfig`](../../gpgpu-readback/interfaces/GpgpuReadbackConfig.md)

Defined in: [src/gpgpu/gpgpu-runner.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-runner.ts#L21)

自建回读队列的配置（提供 `readback` 时忽略）
