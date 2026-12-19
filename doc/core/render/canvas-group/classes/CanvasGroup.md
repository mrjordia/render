[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/canvas-group](../README.md) / CanvasGroup

# Class: CanvasGroup

Defined in: [src/core/render/canvas-group.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/canvas-group.ts#L62)

把「共享 HDR 场景目标的创建 / resize / 释放」从 `Engine` 内联逻辑收敛为
一个显式的组对象，统一负责：

- 共享颜色 + 共享深度目标的**所有权**（视口只持有引用）；
- 共享目标重建后的**首帧深度初始化**标记；
- 组级最终输出的执行者（`GroupPresenter`）；
- 生命周期：`sync` / `release` / `detach` / `destroy`；
- 诊断快照：`status()`。

目前 `Engine` 只持有**一个** `CanvasGroup`（单 Canvas）。
多 Canvas 时按 Canvas 各建一个即可，契约无需改动。

## Constructors

### Constructor

> **new CanvasGroup**(): `CanvasGroup`

#### Returns

`CanvasGroup`

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/core/render/canvas-group.ts:64](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/canvas-group.ts#L64)

组 id（诊断 / 日志）。

## Accessors

### presenter

#### Get Signature

> **get** **presenter**(): [`GroupPresenter`](../../group-presenter/classes/GroupPresenter.md)

Defined in: [src/core/render/canvas-group.ts:73](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/canvas-group.ts#L73)

组级最终输出执行者。

##### Returns

[`GroupPresenter`](../../group-presenter/classes/GroupPresenter.md)

***

### revision

#### Get Signature

> **get** **revision**(): `number`

Defined in: [src/core/render/canvas-group.ts:83](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/canvas-group.ts#L83)

共享目标创建/重建次数。

##### Returns

`number`

***

### sharedTarget

#### Get Signature

> **get** **sharedTarget**(): [`Nullable`](../../../../util/nullable/type-aliases/Nullable.md)\<[`RenderTarget`](../../../render-target/classes/RenderTarget.md)\>

Defined in: [src/core/render/canvas-group.ts:78](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/canvas-group.ts#L78)

当前共享目标引用（只读；用于诊断/测试）。

##### Returns

[`Nullable`](../../../../util/nullable/type-aliases/Nullable.md)\<[`RenderTarget`](../../../render-target/classes/RenderTarget.md)\>

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/render/canvas-group.ts:203](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/canvas-group.ts#L203)

释放全部资源（共享目标 + Presenter 的 GPU 资源）。

#### Returns

`void`

***

### detach()

> **detach**(`viewport`): `void`

Defined in: [src/core/render/canvas-group.ts:197](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/canvas-group.ts#L197)

解除单个视口的共享引用（视口被移除/销毁前调用）。

#### Parameters

##### viewport

[`Viewport`](../../../viewport/classes/Viewport.md)

#### Returns

`void`

***

### release()

> **release**(`viewports?`): `void`

Defined in: [src/core/render/canvas-group.ts:187](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/canvas-group.ts#L187)

释放共享目标并清除视口引用。

`viewports` 省略时只释放 GPU 资源（用于销毁阶段）。

#### Parameters

##### viewports?

readonly [`Viewport`](../../../viewport/classes/Viewport.md)[] = `[]`

#### Returns

`void`

***

### status()

> **status**(): [`CanvasGroupStatus`](../interfaces/CanvasGroupStatus.md)

Defined in: [src/core/render/canvas-group.ts:88](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/canvas-group.ts#L88)

生命周期诊断快照。

#### Returns

[`CanvasGroupStatus`](../interfaces/CanvasGroupStatus.md)

***

### sync()

> **sync**(`renderer`, `plan`, `viewports`): `boolean`

Defined in: [src/core/render/canvas-group.ts:131](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/canvas-group.ts#L131)

依据计划同步共享目标与视口引用。

- `plan.shared` 为 false：释放共享目标并清除所有视口引用；
- 目标不存在或尺寸变化：创建 / resize，并标记「首帧需要初始化深度」；
- 创建失败：释放并返回 false，由调用方决定如何记录回退原因。

#### Parameters

##### renderer

[`Renderer`](../../../renderer/classes/Renderer.md)

##### plan

[`MultiviewPlan`](../../multiview-plan/interfaces/MultiviewPlan.md)

##### viewports

readonly [`Viewport`](../../../viewport/classes/Viewport.md)[]

#### Returns

`boolean`

是否真正持有共享目标
