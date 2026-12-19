[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/render/render-command-queue](../README.md) / RenderCommandQueue

# Class: RenderCommandQueue

Defined in: [src/core/render/render-command-queue.ts:74](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L74)

渲染命令队列：收集、排序、优化并一次性提交一帧的渲染命令。

## Constructors

### Constructor

> **new RenderCommandQueue**(`viewport`): `RenderCommandQueue`

Defined in: [src/core/render/render-command-queue.ts:106](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L106)

#### Parameters

##### viewport

[`Viewport`](../../../viewport/classes/Viewport.md)

#### Returns

`RenderCommandQueue`

## Properties

### computeTiming

> **computeTiming**: [`ComputeTimingConfig`](../interfaces/ComputeTimingConfig.md) \| `null` = `null`

Defined in: [src/core/render/render-command-queue.ts:83](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L83)

ComputePass GPU 计时配置（由 `GpgpuTimer.attach()` 设置；跨帧保持）

***

### postSubmitHooks

> `readonly` **postSubmitHooks**: (() => `void`)[] = `[]`

Defined in: [src/core/render/render-command-queue.ts:81](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L81)

`submit()` 完成后执行的回调（回读 mapAsync 等）。
每帧由 `frameReset()` 清空；回调异常会被捕获并记录，不影响后续回调。

#### Returns

`void`

***

### stats

> `readonly` **stats**: [`RenderFrameStats`](../../render-command/classes/RenderFrameStats.md)

Defined in: [src/core/render/render-command-queue.ts:76](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L76)

## Methods

### enqueueBeginPass()

> **enqueueBeginPass**(`desc`, `meta?`): `void`

Defined in: [src/core/render/render-command-queue.ts:116](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L116)

#### Parameters

##### desc

[`RenderPassDesc`](../../render-command/interfaces/RenderPassDesc.md)

##### meta?

[`PassMeta`](../interfaces/PassMeta.md)

#### Returns

`void`

***

### enqueueBindGroup()

> **enqueueBindGroup**(`index`, `bindGroup`, `dynamicOffsets?`): `void`

Defined in: [src/core/render/render-command-queue.ts:182](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L182)

#### Parameters

##### index

`number`

##### bindGroup

`GPUBindGroup`

##### dynamicOffsets?

`number`[] = `[]`

#### Returns

`void`

***

### enqueueBindPipeline()

> **enqueueBindPipeline**(`pipeline`): `void`

Defined in: [src/core/render/render-command-queue.ts:175](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L175)

#### Parameters

##### pipeline

`GPURenderPipeline`

#### Returns

`void`

***

### enqueueBlit()

> **enqueueBlit**(`data`): `void`

Defined in: [src/core/render/render-command-queue.ts:160](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L160)

#### Parameters

##### data

`Omit`\<[`BlitCommand`](../../render-command/interfaces/BlitCommand.md), `"type"`\> & `object`

#### Returns

`void`

***

### enqueueBufferCopy()

> **enqueueBufferCopy**(`data`): `void`

Defined in: [src/core/render/render-command-queue.ts:257](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L257)

入队一次缓冲拷贝。
与 compute 一同先于所有 RenderPass 编码（回读暂存依赖本帧计算结果）。

#### Parameters

##### data

`Omit`\<[`BufferCopyCommand`](../../render-command/interfaces/BufferCopyCommand.md), `"type"` \| `"viewport"`\>

#### Returns

`void`

***

### enqueueClearDepth()

> **enqueueClearDepth**(`desc`): `void`

Defined in: [src/core/render/render-command-queue.ts:136](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L136)

#### Parameters

##### desc

[`RenderPassDesc`](../../render-command/interfaces/RenderPassDesc.md)

#### Returns

`void`

***

### enqueueCompute()

> **enqueueCompute**(`data`): `void`

Defined in: [src/core/render/render-command-queue.ts:245](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L245)

入队一次 GPU 计算分发。
命令会在 `submit()` 中先于所有 RenderPass 编码（不受 Draw 排序影响）。

#### Parameters

##### data

`Omit`\<[`ComputeDispatchCommand`](../../render-command/interfaces/ComputeDispatchCommand.md), `"type"` \| `"viewport"`\>

#### Returns

`void`

***

### enqueueDraw()

> **enqueueDraw**(`data`): `void`

Defined in: [src/core/render/render-command-queue.ts:145](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L145)

#### Parameters

##### data

`Omit`\<[`DrawCommand`](../../render-command/interfaces/DrawCommand.md), `"type"`\> & `object`

#### Returns

`void`

***

### enqueueDrawIndexed()

> **enqueueDrawIndexed**(`indexCount`, `instanceCount?`, `firstIndex?`, `baseVertex?`, `firstInstance?`): `void`

Defined in: [src/core/render/render-command-queue.ts:222](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L222)

#### Parameters

##### indexCount

`number`

##### instanceCount?

`number` = `1`

##### firstIndex?

`number` = `0`

##### baseVertex?

`number` = `0`

##### firstInstance?

`number` = `0`

#### Returns

`void`

***

### enqueueDrawRaw()

> **enqueueDrawRaw**(`vertexCount`, `instanceCount?`, `firstVertex?`, `firstInstance?`): `void`

Defined in: [src/core/render/render-command-queue.ts:211](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L211)

#### Parameters

##### vertexCount

`number`

##### instanceCount?

`number` = `1`

##### firstVertex?

`number` = `0`

##### firstInstance?

`number` = `0`

#### Returns

`void`

***

### enqueueDrawShadow()

> **enqueueDrawShadow**(`data`): `void`

Defined in: [src/core/render/render-command-queue.ts:235](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L235)

#### Parameters

##### data

`Omit`\<[`ShadowDrawCommand`](../../render-command/interfaces/ShadowDrawCommand.md), `"type"`\>

#### Returns

`void`

***

### enqueueEndPass()

> **enqueueEndPass**(): `void`

Defined in: [src/core/render/render-command-queue.ts:127](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L127)

#### Returns

`void`

***

### enqueueFullscreenDraw()

> **enqueueFullscreenDraw**(`data`): `void`

Defined in: [src/core/render/render-command-queue.ts:169](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L169)

用于天空盒这类**必须插在 Clear 与 Geometry 之间**的全屏绘制：
不复用 `POST_BLIT`，因为它会结束当前 pass。

#### Parameters

##### data

`Omit`\<[`FullscreenDrawCommand`](../../render-command/interfaces/FullscreenDrawCommand.md), `"type"`\> & `object`

#### Returns

`void`

***

### enqueueSetIndexBuffer()

> **enqueueSetIndexBuffer**(`buffer`, `format?`, `offset?`, `size?`): `void`

Defined in: [src/core/render/render-command-queue.ts:201](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L201)

#### Parameters

##### buffer

`GPUBuffer`

##### format?

`GPUIndexFormat` = `"uint32"`

##### offset?

`number` = `0`

##### size?

`number`

#### Returns

`void`

***

### enqueueSetVertexBuffer()

> **enqueueSetVertexBuffer**(`slot`, `buffer`, `offset?`, `size?`): `void`

Defined in: [src/core/render/render-command-queue.ts:191](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L191)

#### Parameters

##### slot

`number`

##### buffer

`GPUBuffer`

##### offset?

`number` = `0`

##### size?

`number`

#### Returns

`void`

***

### frameReset()

> **frameReset**(): `void`

Defined in: [src/core/render/render-command-queue.ts:110](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L110)

#### Returns

`void`

***

### sortAndOptimize()

> **sortAndOptimize**(): `void`

Defined in: [src/core/render/render-command-queue.ts:265](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L265)

#### Returns

`void`

***

### submit()

> **submit**(`renderer`): `void`

Defined in: [src/core/render/render-command-queue.ts:449](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command-queue.ts#L449)

#### Parameters

##### renderer

[`Renderer`](../../../renderer/classes/Renderer.md)

#### Returns

`void`
