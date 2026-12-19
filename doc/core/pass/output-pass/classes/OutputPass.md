[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/pass/output-pass](../README.md) / OutputPass

# Class: OutputPass

Defined in: [src/core/pass/output-pass.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/output-pass.ts#L29)

统一最终输出 Pass。

- HDR 源：曝光 + tonemap + 可选 sRGB 编码 + dither
- LDR 后处理源：仅可选 sRGB 编码 + dither（材质已完成 tonemap）
- 目标：Canvas / 用户 RenderTarget

兼容别名：PresentPass / CopyToScreenPass。

## Extends

- [`RenderPass`](../../render-pass/classes/RenderPass.md)

## Extended by

- [`CopyToScreenPass`](../../copy-to-screen-pass/classes/CopyToScreenPass.md)
- [`PresentPass`](../../present-pass/classes/PresentPass.md)

## Constructors

### Constructor

> **new OutputPass**(): `OutputPass`

#### Returns

`OutputPass`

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

> `readonly` **name**: `string` = `PASS_NAME.OUTPUT`

Defined in: [src/core/pass/output-pass.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/output-pass.ts#L31)

Pass 名称。

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`name`](../../render-pass/classes/RenderPass.md#name)

***

### priority

> `readonly` **priority**: [`COPY_SCREEN`](../../../../constant/enumerations/PASS_PRIORITY.md#copy_screen) = `PASS_PRIORITY.COPY_SCREEN`

Defined in: [src/core/pass/output-pass.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/output-pass.ts#L33)

执行优先级（屏幕拷贝阶段）。

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`priority`](../../render-pass/classes/RenderPass.md#priority)

***

### BIND\_GROUP\_DEFAULT

> `readonly` `static` **BIND\_GROUP\_DEFAULT**: `0` = `0`

Defined in: [src/core/pass/output-pass.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/output-pass.ts#L45)

默认 BindGroup 索引。

***

### OUTPUT\_BINDING

> `readonly` `static` **OUTPUT\_BINDING**: `3` = `3`

Defined in: [src/core/pass/output-pass.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/output-pass.ts#L53)

输出变换 UBO binding。

***

### RESOLUTION\_BINDING

> `readonly` `static` **RESOLUTION\_BINDING**: `2` = `2`

Defined in: [src/core/pass/output-pass.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/output-pass.ts#L51)

源分辨率 UBO binding。

***

### SAMPLER\_BINDING

> `readonly` `static` **SAMPLER\_BINDING**: `1` = `1`

Defined in: [src/core/pass/output-pass.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/output-pass.ts#L49)

采样器 binding。

***

### SRC\_TEXTURE\_BINDING

> `readonly` `static` **SRC\_TEXTURE\_BINDING**: `0` = `0`

Defined in: [src/core/pass/output-pass.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/output-pass.ts#L47)

源纹理 binding。

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/pass/output-pass.ts:242](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/output-pass.ts#L242)

释放采样器、UBO、BindGroup 布局与全部管线。

#### Returns

`void`

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`destroy`](../../render-pass/classes/RenderPass.md#destroy)

***

### prepare()

> **prepare**(`renderer`, `viewport?`): `void`

Defined in: [src/core/pass/output-pass.ts:67](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/output-pass.ts#L67)

准备资源与管线（按目标格式惰性创建）。

#### Parameters

##### renderer

[`Renderer`](../../../renderer/classes/Renderer.md)

渲染器

##### viewport?

[`Viewport`](../../../viewport/classes/Viewport.md)

目标视口（省略时不预建管线）

#### Returns

`void`

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`prepare`](../../render-pass/classes/RenderPass.md#prepare)

***

### render()

> **render**(`renderer`, `viewport`): `void`

Defined in: [src/core/pass/output-pass.ts:83](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/output-pass.ts#L83)

录制最终输出命令（视口级入口）。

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

若该视口已由组级 Presenter 输出、或共享场景目标非 owner，则本 Pass 让出，避免重复输出。

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`render`](../../render-pass/classes/RenderPass.md#render)

***

### renderTo()

> **renderTo**(`renderer`, `viewport`, `queue`): `void`

Defined in: [src/core/pass/output-pass.ts:104](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/output-pass.ts#L104)

组级输出入口（由 `GroupPresenter` 调用）。

与 `render()` 使用同一套编码逻辑，区别只在于命令写入传入的队列，
从而脱离具体视口的 Pass 管线与执行顺序。

#### Parameters

##### renderer

[`Renderer`](../../../renderer/classes/Renderer.md)

渲染器

##### viewport

[`Viewport`](../../../viewport/classes/Viewport.md)

参与者视口（提供源 / 目标与颜色设置）

##### queue

[`RenderCommandQueue`](../../../render/render-command-queue/classes/RenderCommandQueue.md)

目标命令队列

#### Returns

`void`
