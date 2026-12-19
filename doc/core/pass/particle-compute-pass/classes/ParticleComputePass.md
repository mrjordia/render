[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/pass/particle-compute-pass](../README.md) / ParticleComputePass

# Class: ParticleComputePass

Defined in: [src/core/pass/particle-compute-pass.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/particle-compute-pass.ts#L18)

GPU 粒子计算 Pass。

优先级位于 Clear(0) 之后、Shadow(50) 之前；只负责把“本帧待提交”的 GPU 发射器
转成 ComputeDispatch 命令。命令在 `RenderCommandQueue.submit()` 中统一先于所有
RenderPass 编码，因此几何 Pass 读取到的是本帧最新实例数据。

多视口共享场景时，`ParticleSystem` 按 frameId 只更新一次，`pendingDispatch`
只会被第一个视口消费，后续视口直接复用同一份实例缓冲。

## Extends

- [`RenderPass`](../../render-pass/classes/RenderPass.md)

## Constructors

### Constructor

> **new ParticleComputePass**(): `ParticleComputePass`

#### Returns

`ParticleComputePass`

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

> `readonly` **name**: [`COMPUTE`](../../../../constant/enumerations/PASS_NAME.md#compute) = `PASS_NAME.COMPUTE`

Defined in: [src/core/pass/particle-compute-pass.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/particle-compute-pass.ts#L19)

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`name`](../../render-pass/classes/RenderPass.md#name)

***

### priority

> `readonly` **priority**: [`COMPUTE`](../../../../constant/enumerations/PASS_PRIORITY.md#compute) = `PASS_PRIORITY.COMPUTE`

Defined in: [src/core/pass/particle-compute-pass.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/particle-compute-pass.ts#L20)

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

> **render**(`_renderer`, `viewport`): `void`

Defined in: [src/core/pass/particle-compute-pass.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/particle-compute-pass.ts#L22)

#### Parameters

##### \_renderer

[`Renderer`](../../../renderer/classes/Renderer.md)

##### viewport

[`Viewport`](../../../viewport/classes/Viewport.md)

#### Returns

`void`

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`render`](../../render-pass/classes/RenderPass.md#render)
