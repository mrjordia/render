[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/pass/render-pass](../README.md) / RenderPass

# Abstract Class: RenderPass

Defined in: [src/core/pass/render-pass.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/render-pass.ts#L14)

渲染 Pass 抽象基类。

## Remarks

Pass 是视口每帧渲染的最小执行单元，按 `priority`（[PASS\_PRIORITY](../../../../constant/enumerations/PASS_PRIORITY.md)）排序执行。
生命周期：`prepare`（准备资源）→ `render`（提交绘制）→ `destroy`（释放资源）。

## Extended by

- [`ClearPass`](../../clear-pass/classes/ClearPass.md)
- [`GeometryPass`](../../geometry-pass/classes/GeometryPass.md)
- [`GpgpuPass`](../../gpgpu-pass/classes/GpgpuPass.md)
- [`OutputPass`](../../output-pass/classes/OutputPass.md)
- [`ParticleComputePass`](../../particle-compute-pass/classes/ParticleComputePass.md)
- [`PostChainPass`](../../post-chain-pass/classes/PostChainPass.md)
- [`ShadowPass`](../../shadow-pass/classes/ShadowPass.md)
- [`SkyboxPass`](../../skybox-pass/classes/SkyboxPass.md)

## Constructors

### Constructor

> **new RenderPass**(): `RenderPass`

#### Returns

`RenderPass`

## Properties

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/core/pass/render-pass.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/render-pass.ts#L19)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/pass/render-pass.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/render-pass.ts#L15)

***

### name

> `abstract` `readonly` **name**: `string`

Defined in: [src/core/pass/render-pass.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/render-pass.ts#L16)

***

### priority

> `abstract` `readonly` **priority**: [`PASS_PRIORITY`](../../../../constant/enumerations/PASS_PRIORITY.md)

Defined in: [src/core/pass/render-pass.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/render-pass.ts#L17)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/pass/render-pass.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/render-pass.ts#L25)

#### Returns

`void`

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

***

### render()

> `abstract` **render**(`renderer`, `viewport`): `void`

Defined in: [src/core/pass/render-pass.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/render-pass.ts#L23)

#### Parameters

##### renderer

[`Renderer`](../../../renderer/classes/Renderer.md)

##### viewport

[`Viewport`](../../../viewport/classes/Viewport.md)

#### Returns

`void`
