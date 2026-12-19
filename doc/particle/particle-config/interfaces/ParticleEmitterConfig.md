[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [particle/particle-config](../README.md) / ParticleEmitterConfig

# Interface: ParticleEmitterConfig

Defined in: [src/particle/particle-config.ts:71](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L71)

粒子发射器配置（发射率 / 生命周期 / 速度 / 颜色等）。

## Properties

### angularSpeedMax

> **angularSpeedMax**: `number`

Defined in: [src/particle/particle-config.ts:111](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L111)

***

### angularSpeedMin

> **angularSpeedMin**: `number`

Defined in: [src/particle/particle-config.ts:110](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L110)

角速度区间（弧度/秒）

***

### atlas

> **atlas**: [`ParticleAtlasConfig`](ParticleAtlasConfig.md) \| `null`

Defined in: [src/particle/particle-config.ts:127](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L127)

***

### autoPlay

> **autoPlay**: `boolean`

Defined in: [src/particle/particle-config.ts:79](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L79)

***

### boundsMode

> **boundsMode**: [`PARTICLE_BOUNDS_MODE`](../enumerations/PARTICLE_BOUNDS_MODE.md)

Defined in: [src/particle/particle-config.ts:128](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L128)

***

### burstCount

> **burstCount**: `number`

Defined in: [src/particle/particle-config.ts:86](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L86)

burst() 的默认数量

***

### capacity

> **capacity**: `number`

Defined in: [src/particle/particle-config.ts:74](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L74)

初始实例容量（按 2 倍自动增长；实际上限受 maxParticles 约束）

***

### colorCurve

> **colorCurve**: [`PARTICLE_CURVE`](../enumerations/PARTICLE_CURVE.md)

Defined in: [src/particle/particle-config.ts:121](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L121)

***

### direction

> **direction**: [`Vector3`](../../../math/vector3/classes/Vector3.md)

Defined in: [src/particle/particle-config.ts:99](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L99)

速度主方向（会做锥形扰动）

***

### drag

> **drag**: `number`

Defined in: [src/particle/particle-config.ts:126](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L126)

线性阻力系数（1/s），0 表示无阻力

***

### duration

> **duration**: `number`

Defined in: [src/particle/particle-config.ts:82](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L82)

发射持续时间（秒）；Infinity 表示无限

***

### emissionRate

> **emissionRate**: `number`

Defined in: [src/particle/particle-config.ts:84](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L84)

每秒发射数量

***

### endColor

> **endColor**: [`Color4`](../../../math/color4/classes/Color4.md)

Defined in: [src/particle/particle-config.ts:123](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L123)

***

### endSize

> **endSize**: `number`

Defined in: [src/particle/particle-config.ts:117](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L117)

***

### fixedStep

> **fixedStep**: `number`

Defined in: [src/particle/particle-config.ts:90](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L90)

固定步长（秒）；<= 0 表示按帧 delta 变化步长

***

### gravity

> **gravity**: [`Vector3`](../../../math/vector3/classes/Vector3.md)

Defined in: [src/particle/particle-config.ts:124](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L124)

***

### lifetimeMax

> **lifetimeMax**: `number`

Defined in: [src/particle/particle-config.ts:115](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L115)

***

### lifetimeMin

> **lifetimeMin**: `number`

Defined in: [src/particle/particle-config.ts:114](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L114)

***

### looping

> **looping**: `boolean`

Defined in: [src/particle/particle-config.ts:80](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L80)

***

### maxDelta

> **maxDelta**: `number`

Defined in: [src/particle/particle-config.ts:94](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L94)

单帧允许的最大 delta（秒），防止切回标签页时粒子爆炸

***

### maxParticles

> **maxParticles**: `number`

Defined in: [src/particle/particle-config.ts:76](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L76)

存活粒子硬上限；0 表示不限制

***

### maxSubSteps

> **maxSubSteps**: `number`

Defined in: [src/particle/particle-config.ts:92](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L92)

单帧最多推进的子步数

***

### meshRotationMode

> **meshRotationMode**: [`PARTICLE_MESH_ROTATION_MODE`](../enumerations/PARTICLE_MESH_ROTATION_MODE.md)

Defined in: [src/particle/particle-config.ts:105](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L105)

网格粒子朝向模式（billboard 后端忽略）

***

### name

> **name**: `string`

Defined in: [src/particle/particle-config.ts:72](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L72)

***

### prewarm

> **prewarm**: `number`

Defined in: [src/particle/particle-config.ts:88](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L88)

启动前预模拟秒数，可让火焰/烟雾一开始就处于稳定状态

***

### rotationMax

> **rotationMax**: `number`

Defined in: [src/particle/particle-config.ts:108](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L108)

***

### rotationMin

> **rotationMin**: `number`

Defined in: [src/particle/particle-config.ts:107](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L107)

初始旋转区间（弧度）

***

### seed

> **seed**: `number`

Defined in: [src/particle/particle-config.ts:78](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L78)

随机种子：相同种子 + 相同时间步序列 => 完全可复现

***

### shape

> **shape**: [`PARTICLE_EMITTER_SHAPE`](../enumerations/PARTICLE_EMITTER_SHAPE.md)

Defined in: [src/particle/particle-config.ts:95](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L95)

***

### shapeRadius

> **shapeRadius**: `number`

Defined in: [src/particle/particle-config.ts:96](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L96)

***

### shapeSize

> **shapeSize**: [`Vector3`](../../../math/vector3/classes/Vector3.md)

Defined in: [src/particle/particle-config.ts:97](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L97)

***

### simulationSpace

> **simulationSpace**: [`PARTICLE_SIMULATION_SPACE`](../enumerations/PARTICLE_SIMULATION_SPACE.md)

Defined in: [src/particle/particle-config.ts:103](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L103)

模拟空间（LOCAL / WORLD），决定粒子是否跟随发射器

***

### sizeCurve

> **sizeCurve**: [`PARTICLE_CURVE`](../enumerations/PARTICLE_CURVE.md)

Defined in: [src/particle/particle-config.ts:120](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L120)

***

### sizeVariance

> **sizeVariance**: `number`

Defined in: [src/particle/particle-config.ts:119](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L119)

尺寸随机浮动比例（0 表示所有粒子同尺寸）

***

### speedMax

> **speedMax**: `number`

Defined in: [src/particle/particle-config.ts:113](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L113)

***

### speedMin

> **speedMin**: `number`

Defined in: [src/particle/particle-config.ts:112](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L112)

***

### spread

> **spread**: `number`

Defined in: [src/particle/particle-config.ts:101](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L101)

方向扰动半角（弧度）

***

### startColor

> **startColor**: [`Color4`](../../../math/color4/classes/Color4.md)

Defined in: [src/particle/particle-config.ts:122](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L122)

***

### startSize

> **startSize**: `number`

Defined in: [src/particle/particle-config.ts:116](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-config.ts#L116)
