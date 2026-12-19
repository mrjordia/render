[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [particle/particle-config](../README.md) / computeParticleFixedBounds

# Function: computeParticleFixedBounds()

> **computeParticleFixedBounds**(`config`, `outSphere`, `outAabb`, `sizeRadiusFactor?`): `void`

Defined in: [src/particle/particle-config.ts:250](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-config.ts#L250)

计算保守固定包围体（FIXED 模式）。
CPU 与 GPU 后端共用，保证两条路径的剔除范围一致。

公式：形状范围 + 最大速度×最大寿命 + 最大尺寸，并按重力方向扩张。

## Parameters

### config

[`ParticleEmitterConfig`](../interfaces/ParticleEmitterConfig.md)

### outSphere

[`Sphere`](../../../math/sphere/classes/Sphere.md)

### outAabb

[`Aabb`](../../../math/aabb/classes/Aabb.md)

### sizeRadiusFactor?

`number` = `0.5`

尺寸到半径的换算：billboard 用 0.5（直径为尺寸），网格粒子传几何体包围球半径

## Returns

`void`
