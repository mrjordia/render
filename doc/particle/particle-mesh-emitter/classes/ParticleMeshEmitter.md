[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [particle/particle-mesh-emitter](../README.md) / ParticleMeshEmitter

# Class: ParticleMeshEmitter

Defined in: [src/particle/particle-mesh-emitter.ts:48](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L48)

CPU 网格粒子模拟器：粒子状态以 3D 姿态（四元数）推进，输出实例矩阵 + 颜色。

与 billboard `ParticleEmitter` 的关系：
 - 复用同一套配置与物理公式（重力/阻力/寿命/颜色/尺寸曲线/形状/锥形方向）；
 - `startSize/endSize` 在网格模式下表示**缩放倍数**（不是世界直径）；
 - 朝向支持随机 3D 翻滚与“局部 +Y 对齐速度”；
 - 渲染数据写入 `InstanceBuffer`（mat4 + rgba），由 `InstanceBinding` 走实例化/阴影管线。

限制：仅 LOCAL 空间；仅 FIXED 包围体。

## Constructors

### Constructor

> **new ParticleMeshEmitter**(`instanceBuffer`, `config?`, `sizeRadiusFactor?`): `ParticleMeshEmitter`

Defined in: [src/particle/particle-mesh-emitter.ts:106](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L106)

#### Parameters

##### instanceBuffer

[`InstanceBuffer`](../../../geometry/instance-buffer/classes/InstanceBuffer.md)

输出实例数据缓冲

##### config?

`Partial`\<[`ParticleEmitterConfig`](../../particle-config/interfaces/ParticleEmitterConfig.md)\> = `{}`

发射器配置（缺省项由 `resolveParticleEmitterConfig` 补全；强制 LOCAL + FIXED）

##### sizeRadiusFactor?

`number` = `1`

尺寸→包围半径的换算系数，默认 1

#### Returns

`ParticleMeshEmitter`

## Properties

### instanceBuffer

> `readonly` **instanceBuffer**: [`InstanceBuffer`](../../../geometry/instance-buffer/classes/InstanceBuffer.md)

Defined in: [src/particle/particle-mesh-emitter.ts:50](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L50)

输出实例数据缓冲（mat4 + rgba），由 `InstanceBinding` 使用。

***

### lastOverflow

> **lastOverflow**: `number` = `0`

Defined in: [src/particle/particle-mesh-emitter.ts:57](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L57)

最近一次 update/burst 因上限被拒绝的粒子数。

***

### lastRemoved

> **lastRemoved**: `number` = `0`

Defined in: [src/particle/particle-mesh-emitter.ts:55](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L55)

最近一次 update 因寿命结束移除的粒子数。

***

### lastSpawned

> **lastSpawned**: `number` = `0`

Defined in: [src/particle/particle-mesh-emitter.ts:53](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L53)

最近一次 update/burst 新生成的粒子数（供统计）。

## Accessors

### aliveCount

#### Get Signature

> **get** **aliveCount**(): `number`

Defined in: [src/particle/particle-mesh-emitter.ts:140](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L140)

存活粒子数。

##### Returns

`number`

***

### config

#### Get Signature

> **get** **config**(): `Readonly`\<[`ParticleEmitterConfig`](../../particle-config/interfaces/ParticleEmitterConfig.md)\>

Defined in: [src/particle/particle-mesh-emitter.ts:135](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L135)

已解析的配置（只读）。

##### Returns

`Readonly`\<[`ParticleEmitterConfig`](../../particle-config/interfaces/ParticleEmitterConfig.md)\>

***

### isPaused

#### Get Signature

> **get** **isPaused**(): `boolean`

Defined in: [src/particle/particle-mesh-emitter.ts:155](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L155)

是否已暂停。

##### Returns

`boolean`

***

### isPlaying

#### Get Signature

> **get** **isPlaying**(): `boolean`

Defined in: [src/particle/particle-mesh-emitter.ts:150](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L150)

是否正在播放（未暂停且处于发射状态）。

##### Returns

`boolean`

***

### localAabb

#### Get Signature

> **get** **localAabb**(): [`Aabb`](../../../math/aabb/classes/Aabb.md)

Defined in: [src/particle/particle-mesh-emitter.ts:165](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L165)

剔除用 AABB（本地空间 / 固定基准）。

##### Returns

[`Aabb`](../../../math/aabb/classes/Aabb.md)

***

### localBoundingSphere

#### Get Signature

> **get** **localBoundingSphere**(): [`Sphere`](../../../math/sphere/classes/Sphere.md)

Defined in: [src/particle/particle-mesh-emitter.ts:160](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L160)

剔除用包围球（本地空间 / 固定基准）。

##### Returns

[`Sphere`](../../../math/sphere/classes/Sphere.md)

***

### time

#### Get Signature

> **get** **time**(): `number`

Defined in: [src/particle/particle-mesh-emitter.ts:145](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L145)

模拟累计时间（秒）。

##### Returns

`number`

## Methods

### burst()

> **burst**(`count?`): `void`

Defined in: [src/particle/particle-mesh-emitter.ts:212](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L212)

立即爆发若干粒子（暂停时也可用）。

#### Parameters

##### count?

`number` = `...`

爆发数量，默认 `config.burstCount`

#### Returns

`void`

***

### clear()

> **clear**(): `void`

Defined in: [src/particle/particle-mesh-emitter.ts:200](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L200)

清空所有存活粒子并重置包围体（不改变播放状态）。

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [src/particle/particle-mesh-emitter.ts:652](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L652)

销毁：清空并释放实例缓冲与 CPU 数组。

#### Returns

`void`

***

### pause()

> **pause**(): `void`

Defined in: [src/particle/particle-mesh-emitter.ts:177](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L177)

暂停推进：保留现有粒子，恢复后继续。

#### Returns

`void`

***

### play()

> **play**(): `void`

Defined in: [src/particle/particle-mesh-emitter.ts:170](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L170)

开始 / 恢复发射（清除暂停状态）。

#### Returns

`void`

***

### prewarm()

> **prewarm**(`seconds`): `void`

Defined in: [src/particle/particle-mesh-emitter.ts:226](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L226)

预模拟若干秒，让发射器在首帧就进入稳定状态。

#### Parameters

##### seconds

`number`

预模拟时长（秒）

#### Returns

`void`

***

### restart()

> **restart**(): `void`

Defined in: [src/particle/particle-mesh-emitter.ts:189](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L189)

清空粒子并从 0 时间重新开始。

#### Returns

`void`

***

### stop()

> **stop**(): `void`

Defined in: [src/particle/particle-mesh-emitter.ts:182](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L182)

停止发射并清空现有粒子。

#### Returns

`void`

***

### update()

> **update**(`delta`): `void`

Defined in: [src/particle/particle-mesh-emitter.ts:247](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter.ts#L247)

推进模拟。

#### Parameters

##### delta

`number`

本帧时间步（秒）

#### Returns

`void`

#### Remarks

固定步长 + 单帧子步上限，掉帧时不会追帧爆炸；发射停止后仍继续推进已有粒子直至消亡。
