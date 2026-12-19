[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/group-presenter](../README.md) / GroupPresenter

# Class: GroupPresenter

Defined in: [src/core/render/group-presenter.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/group-presenter.ts#L20)

把「共享 HDR 组的最终输出」从视口的 Pass 管线中拿出来，改由组统一执行：

- 不再是某个视口 `OutputPass` 的副作用；
- 自带独立命令队列与 `OutputPass` 实例，不受视口 Pass 列表增删/重排影响；
- 由 `Engine` 在组内**最后一个参与者**提交之后调用，

承担输出参数的视口由 `plan.presentOwnerId` 指定（组内第一个参与者），
与「执行时机」解耦：`plan.presentAfterViewportId` 决定何时执行。

## Constructors

### Constructor

> **new GroupPresenter**(): `GroupPresenter`

#### Returns

`GroupPresenter`

## Accessors

### presentedThisFrame

#### Get Signature

> **get** **presentedThisFrame**(): `boolean`

Defined in: [src/core/render/group-presenter.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/group-presenter.ts#L36)

本帧是否已执行组级输出（诊断 / 安全网用）。

##### Returns

`boolean`

## Methods

### beginFrame()

> **beginFrame**(): `void`

Defined in: [src/core/render/group-presenter.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/group-presenter.ts#L31)

每帧开始：复位「本帧已输出」标记。

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [src/core/render/group-presenter.ts:92](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/group-presenter.ts#L92)

销毁组级输出 Pass 与队列。

#### Returns

`void`

***

### present()

> **present**(`renderer`, `plan`, `viewports`): `boolean`

Defined in: [src/core/render/group-presenter.ts:48](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/group-presenter.ts#L48)

执行组级最终输出。

#### Parameters

##### renderer

[`Renderer`](../../../renderer/classes/Renderer.md)

渲染器

##### plan

[`MultiviewPlan`](../../multiview-plan/interfaces/MultiviewPlan.md)

多视口计划（决定是否共享、Presenter 与执行时机）

##### viewports

readonly [`Viewport`](../../../viewport/classes/Viewport.md)[]

组内视口列表

#### Returns

`boolean`

是否真正执行了输出
