[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [particle/particle-config](../README.md) / ParticleAtlasConfig

# Interface: ParticleAtlasConfig

Defined in: [src/particle/particle-config.ts:59](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/particle/particle-config.ts#L59)

图集配置：每颗粒子取一帧；`fps > 0` 时按寿命循环播放帧动画

## Properties

### columns

> **columns**: `number`

Defined in: [src/particle/particle-config.ts:60](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/particle/particle-config.ts#L60)

***

### fps

> **fps**: `number`

Defined in: [src/particle/particle-config.ts:67](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/particle/particle-config.ts#L67)

帧动画速度；0 表示静态帧（不播放）

***

### frameEnd

> **frameEnd**: `number`

Defined in: [src/particle/particle-config.ts:63](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/particle/particle-config.ts#L63)

***

### frameStart

> **frameStart**: `number`

Defined in: [src/particle/particle-config.ts:62](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/particle/particle-config.ts#L62)

***

### randomStartFrame

> **randomStartFrame**: `boolean`

Defined in: [src/particle/particle-config.ts:65](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/particle/particle-config.ts#L65)

true：生成时随机取一帧作为静态贴图；false：从 frameStart 开始

***

### rows

> **rows**: `number`

Defined in: [src/particle/particle-config.ts:61](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/particle/particle-config.ts#L61)
