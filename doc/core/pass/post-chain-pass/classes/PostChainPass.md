[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/pass/post-chain-pass](../README.md) / PostChainPass

# Class: PostChainPass

Defined in: [src/core/pass/post-chain-pass.ts:88](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/post-chain-pass.ts#L88)

与旧 `PostProcessPass` 的关系：
- 复用同一 `PASS_NAME.POST_PROCESS` / `PASS_PRIORITY.POST_PROCESS`，
  因此 `OutputPass` 能通过 `getResultView()` 取到结果，且 `addPass` 同优先级可替换；
- 内部改为「声明 → 编译 → 别名 → 执行」，不再手写每个 Pass 的 RT/绑定。

契约遵守：只录制（不 `submit`）、不接管 external 清屏。

## Extends

- [`RenderPass`](../../render-pass/classes/RenderPass.md)

## Constructors

### Constructor

> **new PostChainPass**(): `PostChainPass`

#### Returns

`PostChainPass`

#### Inherited from

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`constructor`](../../render-pass/classes/RenderPass.md#constructor)

## Properties

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/core/pass/render-pass.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/render-pass.ts#L19)

#### Inherited from

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`enabled`](../../render-pass/classes/RenderPass.md#enabled)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/pass/render-pass.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/render-pass.ts#L15)

#### Inherited from

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`id`](../../render-pass/classes/RenderPass.md#id)

***

### lastExecuted

> **lastExecuted**: `string`[] = `[]`

Defined in: [src/core/pass/post-chain-pass.ts:118](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/post-chain-pass.ts#L118)

上一帧执行诊断（统计消费）。

***

### lastSkipped

> **lastSkipped**: `string`[] = `[]`

Defined in: [src/core/pass/post-chain-pass.ts:119](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/post-chain-pass.ts#L119)

***

### name

> `readonly` **name**: [`POST_PROCESS`](../../../../constant/enumerations/PASS_NAME.md#post_process) = `PASS_NAME.POST_PROCESS`

Defined in: [src/core/pass/post-chain-pass.ts:89](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/post-chain-pass.ts#L89)

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`name`](../../render-pass/classes/RenderPass.md#name)

***

### priority

> `readonly` **priority**: [`POST_PROCESS`](../../../../constant/enumerations/PASS_PRIORITY.md#post_process) = `PASS_PRIORITY.POST_PROCESS`

Defined in: [src/core/pass/post-chain-pass.ts:90](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/post-chain-pass.ts#L90)

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`priority`](../../render-pass/classes/RenderPass.md#priority)

## Accessors

### aliasPlan

#### Get Signature

> **get** **aliasPlan**(): [`Nullable`](../../../../util/nullable/type-aliases/Nullable.md)\<[`RGAliasPlan`](../../../frame-graph/frame-graph-memory/interfaces/RGAliasPlan.md)\>

Defined in: [src/core/pass/post-chain-pass.ts:152](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/post-chain-pass.ts#L152)

别名规划（诊断用）。

##### Returns

[`Nullable`](../../../../util/nullable/type-aliases/Nullable.md)\<[`RGAliasPlan`](../../../frame-graph/frame-graph-memory/interfaces/RGAliasPlan.md)\>

***

### compileResult

#### Get Signature

> **get** **compileResult**(): [`Nullable`](../../../../util/nullable/type-aliases/Nullable.md)\<[`RGCompileResult`](../../../frame-graph/frame-graph-types/interfaces/RGCompileResult.md)\>

Defined in: [src/core/pass/post-chain-pass.ts:147](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/post-chain-pass.ts#L147)

编译结果（诊断用）。

##### Returns

[`Nullable`](../../../../util/nullable/type-aliases/Nullable.md)\<[`RGCompileResult`](../../../frame-graph/frame-graph-types/interfaces/RGCompileResult.md)\>

***

### effects

#### Get Signature

> **get** **effects**(): readonly [`RGPostEffect`](../../../frame-graph/frame-graph-chain/interfaces/RGPostEffect.md)[]

Defined in: [src/core/pass/post-chain-pass.ts:142](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/post-chain-pass.ts#L142)

##### Returns

readonly [`RGPostEffect`](../../../frame-graph/frame-graph-chain/interfaces/RGPostEffect.md)[]

***

### stats

#### Get Signature

> **get** **stats**(): [`FrameGraphStatsSnapshot`](../../../frame-graph/frame-graph-stats/interfaces/FrameGraphStatsSnapshot.md)

Defined in: [src/core/pass/post-chain-pass.ts:248](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/post-chain-pass.ts#L248)

最近一次统计快照（`engine.frameGraphStats` 消费）。

##### Returns

[`FrameGraphStatsSnapshot`](../../../frame-graph/frame-graph-stats/interfaces/FrameGraphStatsSnapshot.md)

## Methods

### addEffect()

> **addEffect**(`effect`): `this`

Defined in: [src/core/pass/post-chain-pass.ts:136](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/post-chain-pass.ts#L136)

添加后处理效果（按添加顺序执行）。

#### Parameters

##### effect

[`RGPostEffect`](../../../frame-graph/frame-graph-chain/interfaces/RGPostEffect.md)

#### Returns

`this`

***

### destroy()

> **destroy**(): `void`

Defined in: [src/core/pass/post-chain-pass.ts:271](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/post-chain-pass.ts#L271)

#### Returns

`void`

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`destroy`](../../render-pass/classes/RenderPass.md#destroy)

***

### getResultView()

> **getResultView**(): `GPUTextureView` \| `null`

Defined in: [src/core/pass/post-chain-pass.ts:157](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/post-chain-pass.ts#L157)

链的最终颜色视图；无有效效果时为 null。

#### Returns

`GPUTextureView` \| `null`

***

### prepare()

> **prepare**(`renderer`, `viewport`): `void`

Defined in: [src/core/pass/post-chain-pass.ts:161](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/post-chain-pass.ts#L161)

#### Parameters

##### renderer

[`Renderer`](../../../renderer/classes/Renderer.md)

##### viewport

[`Viewport`](../../../viewport/classes/Viewport.md)

#### Returns

`void`

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`prepare`](../../render-pass/classes/RenderPass.md#prepare)

***

### render()

> **render**(`renderer`, `viewport`): `void`

Defined in: [src/core/pass/post-chain-pass.ts:178](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/post-chain-pass.ts#L178)

#### Parameters

##### renderer

[`Renderer`](../../../renderer/classes/Renderer.md)

##### viewport

[`Viewport`](../../../viewport/classes/Viewport.md)

#### Returns

`void`

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`render`](../../render-pass/classes/RenderPass.md#render)
