[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [particle/particle-emitter](../README.md) / ParticleEmitter

# Class: ParticleEmitter

Defined in: [src/particle/particle-emitter.ts:47](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L47)

CPU 粒子发射器：发射 / 积分 / 紧凑化 / 打包渲染数据。

该对象不直接访问 GPU：`update()` 只写 CPU 后备数组，上传由组件调用
`buffer.flush()` 完成，因此可以完全脱离 WebGPU 做单元测试。

## Constructors

### Constructor

> **new ParticleEmitter**(`buffer`, `config?`): `ParticleEmitter`

Defined in: [src/particle/particle-emitter.ts:102](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L102)

#### Parameters

##### buffer

[`ParticleBuffer`](../../particle-buffer/classes/ParticleBuffer.md)

目标粒子缓冲（CPU 后备数组）

##### config?

`Partial`\<[`ParticleEmitterConfig`](../../particle-config/interfaces/ParticleEmitterConfig.md)\> = `{}`

发射器配置（缺省项由 `resolveParticleEmitterConfig` 补全）

#### Returns

`ParticleEmitter`

## Properties

### buffer

> `readonly` **buffer**: [`ParticleBuffer`](../../particle-buffer/classes/ParticleBuffer.md)

Defined in: [src/particle/particle-emitter.ts:48](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L48)

***

### lastOverflow

> **lastOverflow**: `number` = `0`

Defined in: [src/particle/particle-emitter.ts:55](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L55)

最近一次 update/burst 因上限被拒绝的粒子数

***

### lastRemoved

> **lastRemoved**: `number` = `0`

Defined in: [src/particle/particle-emitter.ts:53](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L53)

最近一次 update 因寿命结束移除的粒子数

***

### lastSpawned

> **lastSpawned**: `number` = `0`

Defined in: [src/particle/particle-emitter.ts:51](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L51)

最近一次 update/burst 新生成的粒子数（供统计）

## Accessors

### aliveCount

#### Get Signature

> **get** **aliveCount**(): `number`

Defined in: [src/particle/particle-emitter.ts:128](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L128)

存活粒子数

##### Returns

`number`

***

### config

#### Get Signature

> **get** **config**(): `Readonly`\<[`ParticleEmitterConfig`](../../particle-config/interfaces/ParticleEmitterConfig.md)\>

Defined in: [src/particle/particle-emitter.ts:123](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L123)

已解析的配置（只读）。

##### Returns

`Readonly`\<[`ParticleEmitterConfig`](../../particle-config/interfaces/ParticleEmitterConfig.md)\>

***

### isPaused

#### Get Signature

> **get** **isPaused**(): `boolean`

Defined in: [src/particle/particle-emitter.ts:143](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L143)

是否已暂停。

##### Returns

`boolean`

***

### isPlaying

#### Get Signature

> **get** **isPlaying**(): `boolean`

Defined in: [src/particle/particle-emitter.ts:138](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L138)

是否正在播放（未暂停且处于发射状态）。

##### Returns

`boolean`

***

### localAabb

#### Get Signature

> **get** **localAabb**(): [`Aabb`](../../../math/aabb/classes/Aabb.md)

Defined in: [src/particle/particle-emitter.ts:160](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L160)

阴影/范围计算用 AABB。
粒子不参与阴影采集；WORLD + FIXED 时保持本地基准 AABB（仅作保守值）。

##### Returns

[`Aabb`](../../../math/aabb/classes/Aabb.md)

***

### localBoundingSphere

#### Get Signature

> **get** **localBoundingSphere**(): [`Sphere`](../../../math/sphere/classes/Sphere.md)

Defined in: [src/particle/particle-emitter.ts:148](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L148)

剔除用包围球（LOCAL：发射器本地空间；WORLD+FIXED：世界空间）

##### Returns

[`Sphere`](../../../math/sphere/classes/Sphere.md)

***

### time

#### Get Signature

> **get** **time**(): `number`

Defined in: [src/particle/particle-emitter.ts:133](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L133)

模拟累计时间（秒）

##### Returns

`number`

## Methods

### burst()

> **burst**(`count?`): `void`

Defined in: [src/particle/particle-emitter.ts:227](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L227)

立即爆发若干粒子（暂停时也可用）

#### Parameters

##### count?

`number` = `...`

#### Returns

`void`

***

### clear()

> **clear**(): `void`

Defined in: [src/particle/particle-emitter.ts:199](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L199)

清空所有存活粒子并重置包围体（不改变播放状态）。

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [src/particle/particle-emitter.ts:717](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L717)

销毁：清空并释放底层缓冲与 CPU 数组。

#### Returns

`void`

***

### pause()

> **pause**(): `void`

Defined in: [src/particle/particle-emitter.ts:176](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L176)

暂停推进：保留现有粒子，恢复后继续

#### Returns

`void`

***

### play()

> **play**(): `void`

Defined in: [src/particle/particle-emitter.ts:169](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L169)

开始 / 恢复发射（清除暂停状态）。

#### Returns

`void`

***

### prewarm()

> **prewarm**(`seconds`): `void`

Defined in: [src/particle/particle-emitter.ts:238](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L238)

预模拟 seconds 秒，让发射器在首帧就进入稳定状态

#### Parameters

##### seconds

`number`

#### Returns

`void`

***

### restart()

> **restart**(): `void`

Defined in: [src/particle/particle-emitter.ts:188](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L188)

清空粒子并从 0 时间重新开始

#### Returns

`void`

***

### setWorldMatrix()

> **setWorldMatrix**(`matrix`): `void`

Defined in: [src/particle/particle-emitter.ts:214](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L214)

设置 WORLD 空间发射所用的世界矩阵（由组件每帧同步）。
传 null 表示不使用（LOCAL 模式或实体尚未挂载）。

WORLD 模式下：生成位置 = worldMatrix × 形状采样点，速度方向 = worldMatrix 的 3×3 部分旋转后归一化；
之后粒子在世界空间独立积分，不再跟随发射器。

#### Parameters

##### matrix

[`Matrix44`](../../../math/matrix44/classes/Matrix44.md) \| `null`

#### Returns

`void`

***

### stop()

> **stop**(): `void`

Defined in: [src/particle/particle-emitter.ts:181](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L181)

停止发射并清空现有粒子

#### Returns

`void`

***

### update()

> **update**(`delta`): `void`

Defined in: [src/particle/particle-emitter.ts:257](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-emitter.ts#L257)

推进模拟。
- 固定步长 + 单帧子步上限，掉帧时不会追帧爆炸；
- 发射停止后仍继续推进已有粒子，直到全部消亡。

#### Parameters

##### delta

`number`

#### Returns

`void`
