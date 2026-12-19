[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [effect/bloom-effect](../README.md) / BloomEffect

# Class: BloomEffect

Defined in: [src/effect/bloom-effect.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/bloom-effect.ts#L23)

金字塔 Bloom。

结构：

```text
scene ──prefilter(软膝)──▶ down0 ──downsample──▶ down1 … down(n-1)
                             ◀──upsample── up(n-2) … up0
scene + up0 ──composite──▶ out
```

- 多尺度（默认 5 级），光晕有连续衰减；
- 软膝阈值，高光边缘不突变、移动时不闪烁；
- 降采样带 Karis 亮度限幅，抑制 firefly；
- 升采样 9-tap tent 逐级累加，形成层次；
- 中间链默认 `rgba16float`（由链统一决定），不受 8-bit 场景格式限制。

## Implements

- [`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md)

## Constructors

### Constructor

> **new BloomEffect**(): `BloomEffect`

#### Returns

`BloomEffect`

## Properties

### compositeMix

> **compositeMix**: `number` = `0.0`

Defined in: [src/effect/bloom-effect.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/bloom-effect.ts#L38)

合成时以 bloom 为主的比例（0 = 纯叠加，1 = 以 bloom 为主）。

***

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/effect/bloom-effect.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/bloom-effect.ts#L27)

是否启用（关闭时不产生任何资源与 Pass）。

#### Implementation of

[`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md).[`enabled`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md#enabled)

***

### intensity

> **intensity**: `number` = `0.8`

Defined in: [src/effect/bloom-effect.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/bloom-effect.ts#L34)

叠加强度。

***

### knee

> **knee**: `number` = `0.5`

Defined in: [src/effect/bloom-effect.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/bloom-effect.ts#L32)

软膝宽度。

***

### levels

> **levels**: `number` = `5`

Defined in: [src/effect/bloom-effect.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/bloom-effect.ts#L40)

mip 级数（1..6）。

***

### name

> `readonly` **name**: `"BloomEffect"` = `'BloomEffect'`

Defined in: [src/effect/bloom-effect.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/bloom-effect.ts#L25)

效果名称（用于 Pass 前缀与诊断）。

#### Implementation of

[`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md).[`name`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md#name)

***

### scatter

> **scatter**: `number` = `0.7`

Defined in: [src/effect/bloom-effect.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/bloom-effect.ts#L36)

升采样散射系数（越大越向外扩）。

***

### threshold

> **threshold**: `number` = `1.0`

Defined in: [src/effect/bloom-effect.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/bloom-effect.ts#L30)

亮度阈值（软膝中心）。HDR 场景建议 ≥1.0。

## Methods

### declare()

> **declare**(`ctx`): `void`

Defined in: [src/effect/bloom-effect.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/bloom-effect.ts#L59)

声明 Bloom 的资源与 Pass（前置 prefilter、降采样金字塔、升采样累加、合成）。

#### Parameters

##### ctx

[`RGPostEffectContext`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffectContext.md)

effect 声明上下文

#### Returns

`void`

#### Implementation of

[`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md).[`declare`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md#declare)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/effect/bloom-effect.ts:188](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/bloom-effect.ts#L188)

释放各 Pass 的 uniform 资源。

#### Returns

`void`

#### Implementation of

[`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md).[`destroy`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md#destroy)

***

### resourceKey()

> **resourceKey**(): `string`

Defined in: [src/effect/bloom-effect.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/bloom-effect.ts#L46)

影响资源结构的参数签名（此处为 mip 级数）；变化时后处理链会重建资源。

#### Returns

`string`

级数签名

#### Implementation of

[`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md).[`resourceKey`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md#resourcekey)
