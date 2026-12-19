[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-executor](../README.md) / RGPassIO

# Interface: RGPassIO

Defined in: [src/core/frame-graph/frame-graph-executor.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L32)

单个 Pass 的执行上下文（由执行器在录制时提供）。

## Properties

### camera?

> `readonly` `optional` **camera?**: [`RGPostCamera`](../../frame-graph-types/interfaces/RGPostCamera.md)

Defined in: [src/core/frame-graph/frame-graph-executor.ts:54](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L54)

本帧相机参数（S0）。

由调用方（`PostChainPass`）从 viewport 解析；解析不到时为 `undefined`，
effect 应保留自己的 override 或降级（不要直接拿默认值硬算）。

***

### passName

> `readonly` **passName**: `string`

Defined in: [src/core/frame-graph/frame-graph-executor.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L33)

***

### uniformBuffer

> `readonly` **uniformBuffer**: `GPUBuffer`

Defined in: [src/core/frame-graph/frame-graph-executor.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L39)

本帧的 uniform 底层 buffer（`UniformArena` 提供）。

供 `PostPassUniforms.bind(views, uniformBuffer, slot)` 使用。

## Methods

### draw()

> **draw**(`target`, `pipeline`, `bindGroup`, `options?`): `void`

Defined in: [src/core/frame-graph/frame-graph-executor.ts:67](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L67)

全屏绘制到 `target`。

复用现有 `POST_BLIT` 编码路径；`loadOp` 取自编译结果，
`clearValue` 默认全透明黑；`dynamicOffsets` 透传给 `setBindGroup`

#### Parameters

##### target

`string`

##### pipeline

`GPURenderPipeline`

##### bindGroup

`GPUBindGroup`

##### options?

###### clearValue?

`GPUColor`

###### dynamicOffsets?

`number`[]

###### source?

`string`

#### Returns

`void`

***

### format()

> **format**(`name`): `GPUTextureFormat`

Defined in: [src/core/frame-graph/frame-graph-executor.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L45)

取资源格式（用于 pipeline 缓存）。

#### Parameters

##### name

`string`

#### Returns

`GPUTextureFormat`

***

### ops()

> **ops**(`name`): [`RGAttachmentOps`](../../frame-graph-types/interfaces/RGAttachmentOps.md) \| `undefined`

Defined in: [src/core/frame-graph/frame-graph-executor.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L47)

编译期推导的附件 ops（external 时为 `derived:false`）。

#### Parameters

##### name

`string`

#### Returns

[`RGAttachmentOps`](../../frame-graph-types/interfaces/RGAttachmentOps.md) \| `undefined`

***

### size()

> **size**(`name`): `object`

Defined in: [src/core/frame-graph/frame-graph-executor.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L43)

取资源尺寸（做半分辨率等推导用）。

#### Parameters

##### name

`string`

#### Returns

`object`

##### height

> **height**: `number`

##### width

> **width**: `number`

***

### uniforms()

> **uniforms**(`floatCount?`): [`UniformSlot`](../../../render/uniform-arena/interfaces/UniformSlot.md)

Defined in: [src/core/frame-graph/frame-graph-executor.ts:60](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L60)

申请一个专属 uniform 槽位（契约 C-U1：一 Pass 一槽位）。

返回的 `data` 是 CPU 暂存视图，`offset` 直接作为 dynamic offset 传入 `draw`。

#### Parameters

##### floatCount?

`number`

#### Returns

[`UniformSlot`](../../../render/uniform-arena/interfaces/UniformSlot.md)

***

### view()

> **view**(`name`): `GPUTextureView`

Defined in: [src/core/frame-graph/frame-graph-executor.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-executor.ts#L41)

取资源视图（external 或 transient）。

#### Parameters

##### name

`string`

#### Returns

`GPUTextureView`
