[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/pass/copy-to-screen-pass](../README.md) / CopyToScreenPass

# ~~Class: CopyToScreenPass~~

Defined in: [src/core/pass/copy-to-screen-pass.ts:7](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/copy-to-screen-pass.ts#L7)

## Deprecated

使用 `OutputPass`。保留 CopyToScreenPass 作为兼容名称。

## Extends

- [`OutputPass`](../../output-pass/classes/OutputPass.md)

## Constructors

### Constructor

> **new CopyToScreenPass**(): `CopyToScreenPass`

#### Returns

`CopyToScreenPass`

#### Inherited from

[`OutputPass`](../../output-pass/classes/OutputPass.md).[`constructor`](../../output-pass/classes/OutputPass.md#constructor)

## Properties

### ~~enabled~~

> **enabled**: `boolean` = `true`

Defined in: [src/core/pass/render-pass.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/render-pass.ts#L19)

#### Inherited from

[`OutputPass`](../../output-pass/classes/OutputPass.md).[`enabled`](../../output-pass/classes/OutputPass.md#enabled)

***

### ~~id~~

> `readonly` **id**: `string`

Defined in: [src/core/pass/render-pass.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/render-pass.ts#L15)

#### Inherited from

[`OutputPass`](../../output-pass/classes/OutputPass.md).[`id`](../../output-pass/classes/OutputPass.md#id)

***

### ~~name~~

> `readonly` **name**: [`COPY_TO_SCREEN`](../../../../constant/enumerations/PASS_NAME.md#copy_to_screen) = `PASS_NAME.COPY_TO_SCREEN`

Defined in: [src/core/pass/copy-to-screen-pass.ts:8](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/copy-to-screen-pass.ts#L8)

Pass 名称。

#### Overrides

[`OutputPass`](../../output-pass/classes/OutputPass.md).[`name`](../../output-pass/classes/OutputPass.md#name)

***

### ~~priority~~

> `readonly` **priority**: [`COPY_SCREEN`](../../../../constant/enumerations/PASS_PRIORITY.md#copy_screen) = `PASS_PRIORITY.COPY_SCREEN`

Defined in: [src/core/pass/copy-to-screen-pass.ts:9](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/copy-to-screen-pass.ts#L9)

执行优先级（屏幕拷贝阶段）。

#### Overrides

[`OutputPass`](../../output-pass/classes/OutputPass.md).[`priority`](../../output-pass/classes/OutputPass.md#priority)

***

### ~~BIND\_GROUP\_DEFAULT~~

> `readonly` `static` **BIND\_GROUP\_DEFAULT**: `0` = `0`

Defined in: [src/core/pass/output-pass.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/output-pass.ts#L45)

默认 BindGroup 索引。

#### Inherited from

[`OutputPass`](../../output-pass/classes/OutputPass.md).[`BIND_GROUP_DEFAULT`](../../output-pass/classes/OutputPass.md#bind_group_default)

***

### ~~OUTPUT\_BINDING~~

> `readonly` `static` **OUTPUT\_BINDING**: `3` = `3`

Defined in: [src/core/pass/output-pass.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/output-pass.ts#L53)

输出变换 UBO binding。

#### Inherited from

[`OutputPass`](../../output-pass/classes/OutputPass.md).[`OUTPUT_BINDING`](../../output-pass/classes/OutputPass.md#output_binding)

***

### ~~RESOLUTION\_BINDING~~

> `readonly` `static` **RESOLUTION\_BINDING**: `2` = `2`

Defined in: [src/core/pass/output-pass.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/output-pass.ts#L51)

源分辨率 UBO binding。

#### Inherited from

[`OutputPass`](../../output-pass/classes/OutputPass.md).[`RESOLUTION_BINDING`](../../output-pass/classes/OutputPass.md#resolution_binding)

***

### ~~SAMPLER\_BINDING~~

> `readonly` `static` **SAMPLER\_BINDING**: `1` = `1`

Defined in: [src/core/pass/output-pass.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/output-pass.ts#L49)

采样器 binding。

#### Inherited from

[`OutputPass`](../../output-pass/classes/OutputPass.md).[`SAMPLER_BINDING`](../../output-pass/classes/OutputPass.md#sampler_binding)

***

### ~~SRC\_TEXTURE\_BINDING~~

> `readonly` `static` **SRC\_TEXTURE\_BINDING**: `0` = `0`

Defined in: [src/core/pass/output-pass.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/output-pass.ts#L47)

源纹理 binding。

#### Inherited from

[`OutputPass`](../../output-pass/classes/OutputPass.md).[`SRC_TEXTURE_BINDING`](../../output-pass/classes/OutputPass.md#src_texture_binding)

## Methods

### ~~destroy()~~

> **destroy**(): `void`

Defined in: [src/core/pass/output-pass.ts:242](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/output-pass.ts#L242)

释放采样器、UBO、BindGroup 布局与全部管线。

#### Returns

`void`

#### Inherited from

[`OutputPass`](../../output-pass/classes/OutputPass.md).[`destroy`](../../output-pass/classes/OutputPass.md#destroy)

***

### ~~prepare()~~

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

#### Inherited from

[`OutputPass`](../../output-pass/classes/OutputPass.md).[`prepare`](../../output-pass/classes/OutputPass.md#prepare)

***

### ~~render()~~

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

#### Inherited from

[`OutputPass`](../../output-pass/classes/OutputPass.md).[`render`](../../output-pass/classes/OutputPass.md#render)

***

### ~~renderTo()~~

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

#### Inherited from

[`OutputPass`](../../output-pass/classes/OutputPass.md).[`renderTo`](../../output-pass/classes/OutputPass.md#renderto)
