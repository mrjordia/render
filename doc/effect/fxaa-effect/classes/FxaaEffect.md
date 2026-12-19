[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [effect/fxaa-effect](../README.md) / FxaaEffect

# Class: FxaaEffect

Defined in: [src/effect/fxaa-effect.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/fxaa-effect.ts#L10)

单 Pass：读链输入 → 写链输出，全分辨率。
属于 `POST_SCOPE.VIEW`（只作用于当前视口）。

## Implements

- [`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md)

## Constructors

### Constructor

> **new FxaaEffect**(): `FxaaEffect`

#### Returns

`FxaaEffect`

## Properties

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/effect/fxaa-effect.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/fxaa-effect.ts#L12)

关闭时不产生任何资源与 Pass。

#### Implementation of

[`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md).[`enabled`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md#enabled)

***

### name

> `readonly` **name**: `"FxaaEffect"` = `'FxaaEffect'`

Defined in: [src/effect/fxaa-effect.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/fxaa-effect.ts#L11)

#### Implementation of

[`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md).[`name`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md#name)

***

### threshold

> **threshold**: `number` = `0.0312`

Defined in: [src/effect/fxaa-effect.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/fxaa-effect.ts#L14)

边缘阈值（越大越激进）。

## Methods

### declare()

> **declare**(`ctx`): `void`

Defined in: [src/effect/fxaa-effect.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/fxaa-effect.ts#L18)

#### Parameters

##### ctx

[`RGPostEffectContext`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffectContext.md)

#### Returns

`void`

#### Implementation of

[`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md).[`declare`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md#declare)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/effect/fxaa-effect.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/fxaa-effect.ts#L45)

释放 effect 持有的 GPU 资源（可选）。

#### Returns

`void`

#### Implementation of

[`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md).[`destroy`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md#destroy)
