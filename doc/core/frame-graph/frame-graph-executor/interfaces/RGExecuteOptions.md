[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-executor](../README.md) / RGExecuteOptions

# Interface: RGExecuteOptions

Defined in: [src/core/frame-graph/frame-graph-executor.ts:87](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L87)

帧图执行选项。

## Properties

### camera?

> `optional` **camera?**: [`RGPostCamera`](../../frame-graph-types/interfaces/RGPostCamera.md)

Defined in: [src/core/frame-graph/frame-graph-executor.ts:120](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L120)

本帧相机参数（S0），经 `RGPassIO.camera` 下发。

解析不到时留空 —— effect 自行决定降级（如 SSAO 直接不产出 AO）。

***

### externalViews

> **externalViews**: `Record`\<`string`, `GPUTextureView`\>

Defined in: [src/core/frame-graph/frame-graph-executor.ts:95](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L95)

external 资源视图（`scene.color` / `backbuffer` / 用户 RT 等）。

***

### onPassRecorded?

> `optional` **onPassRecorded?**: (`name`, `cpuMs`) => `void`

Defined in: [src/core/frame-graph/frame-graph-executor.ts:101](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L101)

每个 Pass 录制完成回调（CPU 侧计时）。

#### Parameters

##### name

`string`

##### cpuMs

`number`

#### Returns

`void`

***

### passes

> **passes**: `Record`\<`string`, [`RGPassExecutor`](RGPassExecutor.md)\>

Defined in: [src/core/frame-graph/frame-graph-executor.ts:99](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L99)

Pass 实现表；缺失的 Pass 会被跳过并记录。

***

### queue

> **queue**: [`RenderCommandQueue`](../../../render/render-command-queue/classes/RenderCommandQueue.md)

Defined in: [src/core/frame-graph/frame-graph-executor.ts:89](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L89)

目标命令队列（必须是当前视口的队列）。

***

### result

> **result**: [`RGCompileResult`](../../frame-graph-types/interfaces/RGCompileResult.md)

Defined in: [src/core/frame-graph/frame-graph-executor.ts:93](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L93)

编译结果。

***

### timer?

> `optional` **timer?**: `object`

Defined in: [src/core/frame-graph/frame-graph-executor.ts:109](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L109)

可选的 GPU 计时器（`timestamp-query`）；不可用时自动忽略。

#### available

> **available**: `boolean`

#### usedSlots?

> `optional` **usedSlots?**: `number`

本帧占用的槽位数（由执行器写入）。

#### writesFor()

> **writesFor**(`slot`): `GPURenderPassTimestampWrites` \| `undefined`

##### Parameters

###### slot

`number`

##### Returns

`GPURenderPassTimestampWrites` \| `undefined`

***

### transients

> **transients**: [`RGTransientResources`](../classes/RGTransientResources.md)

Defined in: [src/core/frame-graph/frame-graph-executor.ts:97](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L97)

瞬态资源（由 `RGTransientResources` 提供）。

***

### uniformArena?

> `optional` **uniformArena?**: `object`

Defined in: [src/core/frame-graph/frame-graph-executor.ts:103](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L103)

本帧的 uniform arena（`io.uniforms()` 从这里分配槽位）。

#### alloc()

> **alloc**(`floatCount?`): [`UniformSlot`](../../../render/uniform-arena/interfaces/UniformSlot.md)

##### Parameters

###### floatCount?

`number`

##### Returns

[`UniformSlot`](../../../render/uniform-arena/interfaces/UniformSlot.md)

***

### uniformBuffer?

> `optional` **uniformBuffer?**: `GPUBuffer`

Defined in: [src/core/frame-graph/frame-graph-executor.ts:107](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L107)

arena 的底层 buffer（`io.uniformBuffer`）。

***

### viewport

> **viewport**: [`Viewport`](../../../viewport/classes/Viewport.md)

Defined in: [src/core/frame-graph/frame-graph-executor.ts:91](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L91)

所属视口（`POST_BLIT` 命令需要）。
