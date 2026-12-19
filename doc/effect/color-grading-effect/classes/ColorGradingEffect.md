[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [effect/color-grading-effect](../README.md) / ColorGradingEffect

# Class: ColorGradingEffect

Defined in: [src/effect/color-grading-effect.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/color-grading-effect.ts#L12)

参数化调色：曝光 / 对比度 / gamma / 饱和度 / 色调 / 提亮。

> 3D LUT 纹理尚未接入（需要 LUT 资源与采样管线），
> 当前用参数化实现覆盖「Color Grading」需求；LUT 作为后续增强。

## Implements

- [`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md)

## Constructors

### Constructor

> **new ColorGradingEffect**(): `ColorGradingEffect`

#### Returns

`ColorGradingEffect`

## Properties

### contrast

> **contrast**: `number` = `1`

Defined in: [src/effect/color-grading-effect.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/color-grading-effect.ts#L19)

对比度（1 = 不变）。

***

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/effect/color-grading-effect.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/color-grading-effect.ts#L14)

关闭时不产生任何资源与 Pass。

#### Implementation of

[`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md).[`enabled`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md#enabled)

***

### exposure

> **exposure**: `number` = `0`

Defined in: [src/effect/color-grading-effect.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/color-grading-effect.ts#L17)

曝光（EV）。

***

### gamma

> **gamma**: `number` = `1`

Defined in: [src/effect/color-grading-effect.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/color-grading-effect.ts#L23)

gamma（1 = 不变，>1 提亮暗部）。

***

### lift

> **lift**: `number` = `0`

Defined in: [src/effect/color-grading-effect.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/color-grading-effect.ts#L29)

提亮（线性加项）。

***

### name

> `readonly` **name**: `"ColorGradingEffect"` = `'ColorGradingEffect'`

Defined in: [src/effect/color-grading-effect.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/color-grading-effect.ts#L13)

#### Implementation of

[`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md).[`name`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md#name)

***

### saturation

> **saturation**: `number` = `1`

Defined in: [src/effect/color-grading-effect.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/color-grading-effect.ts#L21)

饱和度（1 = 不变，0 = 灰度）。

***

### tintB

> **tintB**: `number` = `1`

Defined in: [src/effect/color-grading-effect.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/color-grading-effect.ts#L27)

***

### tintG

> **tintG**: `number` = `1`

Defined in: [src/effect/color-grading-effect.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/color-grading-effect.ts#L26)

***

### tintR

> **tintR**: `number` = `1`

Defined in: [src/effect/color-grading-effect.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/color-grading-effect.ts#L25)

通道乘算（色调）。

## Methods

### declare()

> **declare**(`ctx`): `void`

Defined in: [src/effect/color-grading-effect.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/color-grading-effect.ts#L33)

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

Defined in: [src/effect/color-grading-effect.ts:67](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/color-grading-effect.ts#L67)

释放 effect 持有的 GPU 资源（可选）。

#### Returns

`void`

#### Implementation of

[`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md).[`destroy`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md#destroy)
