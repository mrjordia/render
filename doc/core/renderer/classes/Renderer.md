[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [core/renderer](../README.md) / Renderer

# Class: Renderer

Defined in: [src/core/renderer.ts:77](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L77)

渲染器：封装 Canvas / WebGPU 上下文、交换链、渲染附件、管线与 Pass 控制器。

## Remarks

通常由 `Engine` 创建与管理，承载每帧的附件重建、后处理 uniform arena、
颜色清屏令牌等基础设施；一般无需直接实例化。

## Constructors

### Constructor

> **new Renderer**(`config`): `Renderer`

Defined in: [src/core/renderer.ts:110](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L110)

#### Parameters

##### config

[`RendererConfig`](../interfaces/RendererConfig.md)

#### Returns

`Renderer`

## Accessors

### antialias

#### Get Signature

> **get** **antialias**(): `boolean`

Defined in: [src/core/renderer.ts:333](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L333)

##### Returns

`boolean`

***

### colorManagement

#### Get Signature

> **get** **colorManagement**(): [`ResolvedColorManagementConfig`](../../../color/color-management/type-aliases/ResolvedColorManagementConfig.md)

Defined in: [src/core/renderer.ts:318](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L318)

已解析的颜色管理配置

##### Returns

[`ResolvedColorManagementConfig`](../../../color/color-management/type-aliases/ResolvedColorManagementConfig.md)

***

### context

#### Get Signature

> **get** **context**(): `GPUCanvasContext` \| `null`

Defined in: [src/core/renderer.ts:323](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L323)

##### Returns

`GPUCanvasContext` \| `null`

***

### currentPass

#### Get Signature

> **get** **currentPass**(): `GPURenderPassEncoder` \| `null`

Defined in: [src/core/renderer.ts:329](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L329)

##### Returns

`GPURenderPassEncoder` \| `null`

***

### currentTextureView

#### Get Signature

> **get** **currentTextureView**(): `GPUTextureView`

Defined in: [src/core/renderer.ts:307](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L307)

##### Returns

`GPUTextureView`

***

### depthEnabled

#### Get Signature

> **get** **depthEnabled**(): `boolean`

Defined in: [src/core/renderer.ts:334](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L334)

##### Returns

`boolean`

***

### format

#### Get Signature

> **get** **format**(): `GPUTextureFormat` \| `null`

Defined in: [src/core/renderer.ts:316](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L316)

##### Returns

`GPUTextureFormat` \| `null`

***

### hdrSampleCount

#### Get Signature

> **get** **hdrSampleCount**(): `number`

Defined in: [src/core/renderer.ts:322](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L322)

HDR 可用采样数（4 或 1；0 = 不支持）

##### Returns

`number`

***

### hdrSupported

#### Get Signature

> **get** **hdrSupported**(): `boolean`

Defined in: [src/core/renderer.ts:320](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L320)

是否支持 rgba16float 场景目标（0 = 不支持）

##### Returns

`boolean`

***

### passController

#### Get Signature

> **get** **passController**(): [`PassController`](../../render/pass-controller/classes/PassController.md)

Defined in: [src/core/renderer.ts:330](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L330)

##### Returns

[`PassController`](../../render/pass-controller/classes/PassController.md)

***

### pipelineManager

#### Get Signature

> **get** **pipelineManager**(): [`PipelineManager`](../../render/pipeline-manager/classes/PipelineManager.md)

Defined in: [src/core/renderer.ts:332](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L332)

##### Returns

[`PipelineManager`](../../render/pipeline-manager/classes/PipelineManager.md)

***

### pixelHeight

#### Get Signature

> **get** **pixelHeight**(): `number`

Defined in: [src/core/renderer.ts:327](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L327)

##### Returns

`number`

***

### pixelRatio

#### Get Signature

> **get** **pixelRatio**(): `number`

Defined in: [src/core/renderer.ts:328](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L328)

##### Returns

`number`

***

### pixelWidth

#### Get Signature

> **get** **pixelWidth**(): `number`

Defined in: [src/core/renderer.ts:326](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L326)

##### Returns

`number`

***

### renderAttachmentManager

#### Get Signature

> **get** **renderAttachmentManager**(): [`RenderAttachmentManager`](../../render/render-attachment-manager/classes/RenderAttachmentManager.md)

Defined in: [src/core/renderer.ts:331](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L331)

##### Returns

[`RenderAttachmentManager`](../../render/render-attachment-manager/classes/RenderAttachmentManager.md)

***

### renderHeight

#### Get Signature

> **get** **renderHeight**(): `number`

Defined in: [src/core/renderer.ts:325](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L325)

##### Returns

`number`

***

### renderWidth

#### Get Signature

> **get** **renderWidth**(): `number`

Defined in: [src/core/renderer.ts:324](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L324)

##### Returns

`number`

***

### sharedSceneNeedsInit

#### Get Signature

> **get** **sharedSceneNeedsInit**(): `boolean`

Defined in: [src/core/renderer.ts:282](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L282)

共享场景目标当前是否仍待初始化（诊断用）。

##### Returns

`boolean`

***

### uniformArena

#### Get Signature

> **get** **uniformArena**(): [`UniformArena`](../../render/uniform-arena/classes/UniformArena.md)

Defined in: [src/core/renderer.ts:204](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L204)

后处理每 Pass 参数 arena（懒创建）。

对齐取设备 `minUniformBufferOffsetAlignment`（默认 256）。

##### Returns

[`UniformArena`](../../render/uniform-arena/classes/UniformArena.md)

***

### uniformBuffer

#### Get Signature

> **get** **uniformBuffer**(): `GPUBuffer`

Defined in: [src/core/renderer.ts:237](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L237)

arena 的底层 buffer（供 `PostPassUniforms.bind` 使用）。

##### Returns

`GPUBuffer`

## Methods

### beginFrame()

> **beginFrame**(): `void`

Defined in: [src/core/renderer.ts:192](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L192)

每帧开始时重置颜色清屏令牌（Canvas 与共享场景目标相互独立）。

#### Returns

`void`

***

### beginViewportRenderPass()

> **beginViewportRenderPass**(`viewport`): `void`

Defined in: [src/core/renderer.ts:173](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L173)

#### Parameters

##### viewport

[`Viewport`](../../viewport/classes/Viewport.md)

#### Returns

`void`

***

### claimCanvasClear()

> **claimCanvasClear**(): `boolean`

Defined in: [src/core/renderer.ts:252](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L252)

申请本帧第一次 Canvas 颜色清屏；返回 true 表示本次应使用 loadOp=clear。

#### Returns

`boolean`

***

### claimSharedSceneClear()

> **claimSharedSceneClear**(): `boolean`

Defined in: [src/core/renderer.ts:263](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L263)

申请本帧第一次共享 HDR 场景目标的颜色清屏。

与 `claimCanvasClear()` 使用**独立令牌**：

#### Returns

`boolean`

***

### clearDepthAttachment()

> **clearDepthAttachment**(): `void`

Defined in: [src/core/renderer.ts:181](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L181)

#### Returns

`void`

***

### consumeSharedSceneInit()

> **consumeSharedSceneInit**(): `boolean`

Defined in: [src/core/renderer.ts:275](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L275)

共享场景目标是否需要强制初始化深度（只命中一次）。

#### Returns

`boolean`

***

### createRenderTarget()

> **createRenderTarget**(`config`): [`RenderTarget`](../../render-target/classes/RenderTarget.md)

Defined in: [src/core/renderer.ts:185](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L185)

#### Parameters

##### config

[`RenderTargetConfig`](../../render-target/interfaces/RenderTargetConfig.md)

#### Returns

[`RenderTarget`](../../render-target/classes/RenderTarget.md)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/core/renderer.ts:286](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L286)

#### Returns

`void`

***

### endViewportRenderPass()

> **endViewportRenderPass**(): `void`

Defined in: [src/core/renderer.ts:177](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L177)

#### Returns

`void`

***

### flushUniforms()

> **flushUniforms**(): `void`

Defined in: [src/core/renderer.ts:247](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L247)

把本帧的 uniform 暂存一次性上传（在 `queue.submit` 之前调用）。

多个视口会在同一帧反复调用：每次都写「已用区间」的超集，语义安全。

#### Returns

`void`

***

### markSharedSceneTargetRebuilt()

> **markSharedSceneTargetRebuilt**(): `void`

Defined in: [src/core/renderer.ts:270](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L270)

共享 HDR 场景目标已新建/重建：首帧需要强制清深度。

#### Returns

`void`

***

### releaseGPUResources()

> **releaseGPUResources**(): `void`

Defined in: [src/core/renderer.ts:291](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L291)

#### Returns

`void`

***

### setPixelRatio()

> **setPixelRatio**(`ratio`): `void`

Defined in: [src/core/renderer.ts:167](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L167)

#### Parameters

##### ratio

`number`

#### Returns

`void`

***

### setSize()

> **setSize**(`width`, `height`): `void`

Defined in: [src/core/renderer.ts:157](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/renderer.ts#L157)

#### Parameters

##### width

`number`

##### height

`number`

#### Returns

`void`
