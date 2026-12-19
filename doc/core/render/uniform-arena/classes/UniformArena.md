[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/uniform-arena](../README.md) / UniformArena

# Class: UniformArena

Defined in: [src/core/render/uniform-arena.ts:97](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L97)

Uniform 参数环形 arena：按帧对齐分配并批量上传 uniform 数据（后处理 / 每 Pass 参数）。

## Constructors

### Constructor

> **new UniformArena**(`options?`): `UniformArena`

Defined in: [src/core/render/uniform-arena.ts:117](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L117)

#### Parameters

##### options?

[`UniformArenaOptions`](../interfaces/UniformArenaOptions.md) = `{}`

#### Returns

`UniformArena`

## Accessors

### capacityBytes

#### Get Signature

> **get** **capacityBytes**(): `number`

Defined in: [src/core/render/uniform-arena.ts:143](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L143)

##### Returns

`number`

***

### destroyed

#### Get Signature

> **get** **destroyed**(): `boolean`

Defined in: [src/core/render/uniform-arena.ts:144](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L144)

##### Returns

`boolean`

***

### frames

#### Get Signature

> **get** **frames**(): `number`

Defined in: [src/core/render/uniform-arena.ts:142](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L142)

##### Returns

`number`

***

### ringIndex

#### Get Signature

> **get** **ringIndex**(): `number`

Defined in: [src/core/render/uniform-arena.ts:146](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L146)

当前环形索引（诊断用）。

##### Returns

`number`

***

### slotsPerFrame

#### Get Signature

> **get** **slotsPerFrame**(): `number`

Defined in: [src/core/render/uniform-arena.ts:141](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L141)

##### Returns

`number`

***

### slotsUsed

#### Get Signature

> **get** **slotsUsed**(): `number`

Defined in: [src/core/render/uniform-arena.ts:148](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L148)

本帧已分配槽位数。

##### Returns

`number`

***

### stats

#### Get Signature

> **get** **stats**(): [`UniformArenaStats`](../interfaces/UniformArenaStats.md)

Defined in: [src/core/render/uniform-arena.ts:217](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L217)

统计快照。

##### Returns

[`UniformArenaStats`](../interfaces/UniformArenaStats.md)

***

### strideBytes

#### Get Signature

> **get** **strideBytes**(): `number`

Defined in: [src/core/render/uniform-arena.ts:139](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L139)

##### Returns

`number`

***

### structFloats

#### Get Signature

> **get** **structFloats**(): `number`

Defined in: [src/core/render/uniform-arena.ts:140](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L140)

##### Returns

`number`

## Methods

### alloc()

> **alloc**(`floatCount?`): [`UniformSlot`](../interfaces/UniformSlot.md)

Defined in: [src/core/render/uniform-arena.ts:165](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L165)

申请一个槽位。

#### Parameters

##### floatCount?

`number` = `...`

需要写入的 float 数；省略时用 `structFloats`

#### Returns

[`UniformSlot`](../interfaces/UniformSlot.md)

#### Throws

当 `floatCount > structFloats`（说明该 Pass 需要更大的 struct）

***

### beginFrame()

> **beginFrame**(): `void`

Defined in: [src/core/render/uniform-arena.ts:151](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L151)

开始新的一帧：推进环形索引并清空本帧分配计数。

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [src/core/render/uniform-arena.ts:235](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L235)

释放 CPU 镜像（GPU buffer 由 `write` 回调的所有者负责）。

#### Returns

`void`

***

### flush()

> **flush**(): `void`

Defined in: [src/core/render/uniform-arena.ts:203](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L203)

上传本帧使用的连续区间（一次 `write`）。

未使用任何槽位时不做任何事；未注入 `write` 时只更新统计。

#### Returns

`void`
