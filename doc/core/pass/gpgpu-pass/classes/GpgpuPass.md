[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/pass/gpgpu-pass](../README.md) / GpgpuPass

# Class: GpgpuPass

Defined in: [src/core/pass/gpgpu-pass.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/gpgpu-pass.ts#L20)

GPGPU 入队 Pass（优先级 20，早于粒子 ComputePass 的 25）。

只做"收集并入队"，不直接编码：命令由 `RenderCommandQueue.submit()` 统一
先编码 compute、再编码回读拷贝、最后编码 RenderPass。

两个来源：
 1. 场景内 `GpgpuComputeComponent`（按实体树遍历，受 enabled 控制）；
 2. `addRunner()` 注册的独立 Runner（不依赖场景实体）。

## Extends

- [`RenderPass`](../../render-pass/classes/RenderPass.md)

## Constructors

### Constructor

> **new GpgpuPass**(): `GpgpuPass`

#### Returns

`GpgpuPass`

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

> `readonly` **name**: [`GPGPU`](../../../../constant/enumerations/PASS_NAME.md#gpgpu) = `PASS_NAME.GPGPU`

Defined in: [src/core/pass/gpgpu-pass.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/gpgpu-pass.ts#L22)

Pass 名称。

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`name`](../../render-pass/classes/RenderPass.md#name)

***

### priority

> `readonly` **priority**: [`GPGPU`](../../../../constant/enumerations/PASS_PRIORITY.md#gpgpu) = `PASS_PRIORITY.GPGPU`

Defined in: [src/core/pass/gpgpu-pass.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/gpgpu-pass.ts#L24)

执行优先级（早于粒子 ComputePass）。

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`priority`](../../render-pass/classes/RenderPass.md#priority)

## Accessors

### runners

#### Get Signature

> **get** **runners**(): `ReadonlySet`\<[`GpgpuRunner`](../../../../gpgpu/gpgpu-runner/classes/GpgpuRunner.md)\>

Defined in: [src/core/pass/gpgpu-pass.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/gpgpu-pass.ts#L49)

已注册的独立 Runner 集合（只读）。

##### Returns

`ReadonlySet`\<[`GpgpuRunner`](../../../../gpgpu/gpgpu-runner/classes/GpgpuRunner.md)\>

## Methods

### addRunner()

> **addRunner**(`runner`): `this`

Defined in: [src/core/pass/gpgpu-pass.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/gpgpu-pass.ts#L33)

注册独立 Runner（与场景无关；由 Pass 生命周期管理引用，不负责销毁）。

#### Parameters

##### runner

[`GpgpuRunner`](../../../../gpgpu/gpgpu-runner/classes/GpgpuRunner.md)

待注册的 Runner

#### Returns

`this`

自身，支持链式调用

***

### destroy()

> **destroy**(): `void`

Defined in: [src/core/pass/gpgpu-pass.ts:76](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/gpgpu-pass.ts#L76)

清空已注册的 Runner（不销毁 Runner 本身）。

#### Returns

`void`

#### Overrides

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

### removeRunner()

> **removeRunner**(`runner`): `this`

Defined in: [src/core/pass/gpgpu-pass.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/gpgpu-pass.ts#L43)

注销独立 Runner。

#### Parameters

##### runner

[`GpgpuRunner`](../../../../gpgpu/gpgpu-runner/classes/GpgpuRunner.md)

待注销的 Runner

#### Returns

`this`

自身，支持链式调用

***

### render()

> **render**(`_renderer`, `viewport`): `void`

Defined in: [src/core/pass/gpgpu-pass.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/gpgpu-pass.ts#L59)

收集并提交本帧的 GPGPU 作业：遍历场景 `GpgpuComputeComponent` 与已注册 Runner，
把作业入队到命令队列（真正的 compute 编码由 `submit()` 统一完成）。

#### Parameters

##### \_renderer

[`Renderer`](../../../renderer/classes/Renderer.md)

渲染器（本 Pass 未直接使用）

##### viewport

[`Viewport`](../../../viewport/classes/Viewport.md)

目标视口

#### Returns

`void`

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`render`](../../render-pass/classes/RenderPass.md#render)
