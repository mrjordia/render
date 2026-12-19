[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/pass/clear-pass](../README.md) / ClearPass

# Class: ClearPass

Defined in: [src/core/pass/clear-pass.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/clear-pass.ts#L47)

清屏 Pass：每帧最先执行，清空颜色（首次）与深度 / 模板附件。

## Remarks

优先级为 `PASS_PRIORITY.CLEAR`；颜色清屏仅在当帧首次申请时执行（多视口安全）。

## Extends

- [`RenderPass`](../../render-pass/classes/RenderPass.md)

## Constructors

### Constructor

> **new ClearPass**(): `ClearPass`

#### Returns

`ClearPass`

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

### name

> `readonly` **name**: [`CLEAR`](../../../../constant/enumerations/PASS_NAME.md#clear) = `PASS_NAME.CLEAR`

Defined in: [src/core/pass/clear-pass.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/clear-pass.ts#L49)

Pass 名称。

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`name`](../../render-pass/classes/RenderPass.md#name)

***

### priority

> `readonly` **priority**: [`CLEAR`](../../../../constant/enumerations/PASS_PRIORITY.md#clear) = `PASS_PRIORITY.CLEAR`

Defined in: [src/core/pass/clear-pass.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/clear-pass.ts#L51)

执行优先级（最先执行）。

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`priority`](../../render-pass/classes/RenderPass.md#priority)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/pass/render-pass.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/render-pass.ts#L25)

#### Returns

`void`

#### Inherited from

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`destroy`](../../render-pass/classes/RenderPass.md#destroy)

***

### prepare()

> **prepare**(`renderer`, `viewport?`): `void`

Defined in: [src/core/pass/render-pass.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/render-pass.ts#L21)

#### Parameters

##### renderer

[`Renderer`](../../../renderer/classes/Renderer.md)

##### viewport?

[`Viewport`](../../../viewport/classes/Viewport.md)

#### Returns

`void`

#### Inherited from

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`prepare`](../../render-pass/classes/RenderPass.md#prepare)

***

### render()

> **render**(`renderer`, `viewport`): `void`

Defined in: [src/core/pass/clear-pass.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/clear-pass.ts#L62)

录制清屏命令：解析清屏色并提交带附件加载 / 存储操作的 RenderPass 开始命令。

#### Parameters

##### renderer

[`Renderer`](../../../renderer/classes/Renderer.md)

渲染器

##### viewport

[`Viewport`](../../../viewport/classes/Viewport.md)

目标视口

#### Returns

`void`

#### Remarks

分别处理「共享 HDR 场景目标 / 私有场景目标 / 直出 Canvas」三种清屏令牌，
保证多视口下只有当帧首个视口负责清屏。

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`render`](../../render-pass/classes/RenderPass.md#render)
