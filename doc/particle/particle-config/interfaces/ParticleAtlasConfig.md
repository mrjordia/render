[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [particle/particle-config](../README.md) / ParticleAtlasConfig

# Interface: ParticleAtlasConfig

Defined in: [src/particle/particle-config.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-config.ts#L59)

图集配置：每颗粒子取一帧；`fps > 0` 时按寿命循环播放帧动画

## Properties

### columns

> **columns**: `number`

Defined in: [src/particle/particle-config.ts:60](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-config.ts#L60)

***

### fps

> **fps**: `number`

Defined in: [src/particle/particle-config.ts:67](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-config.ts#L67)

帧动画速度；0 表示静态帧（不播放）

***

### frameEnd

> **frameEnd**: `number`

Defined in: [src/particle/particle-config.ts:63](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-config.ts#L63)

***

### frameStart

> **frameStart**: `number`

Defined in: [src/particle/particle-config.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-config.ts#L62)

***

### randomStartFrame

> **randomStartFrame**: `boolean`

Defined in: [src/particle/particle-config.ts:65](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-config.ts#L65)

true：生成时随机取一帧作为静态贴图；false：从 frameStart 开始

***

### rows

> **rows**: `number`

Defined in: [src/particle/particle-config.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-config.ts#L61)
