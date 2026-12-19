[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [effect/ssao-effect](../README.md) / SsaoQualityPreset

# Interface: SsaoQualityPreset

Defined in: [src/effect/ssao-effect.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/ssao-effect.ts#L19)

档位 → 参数（S0 阶段只有「分辨率 / 半径 / 去噪」三项生效；
`samples` 在 S1（SAO 正确化）接入 shader 后才产生效果）。

## Properties

### blurRadius

> **blurRadius**: `number`

Defined in: [src/effect/ssao-effect.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/ssao-effect.ts#L25)

去噪半径（AO 像素，0 = 关闭）。

***

### radius

> **radius**: `number`

Defined in: [src/effect/ssao-effect.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/ssao-effect.ts#L23)

采样半径（视空间单位）。

***

### resolutionScale

> **resolutionScale**: `number`

Defined in: [src/effect/ssao-effect.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/ssao-effect.ts#L21)

AO 缓冲相对全屏的缩放（0.5 = 半分辨率）。

***

### samples

> **samples**: `number`

Defined in: [src/effect/ssao-effect.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/ssao-effect.ts#L27)

目标采样数（S1 生效）。
