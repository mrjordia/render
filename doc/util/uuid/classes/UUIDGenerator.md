[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [util/uuid](../README.md) / UUIDGenerator

# Class: UUIDGenerator

Defined in: [src/util/uuid.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/uuid.ts#L15)

唯一 ID 生成器（静态工具类）。

## Remarks

引擎为实体、组件、资源等生成稳定标识。提供两种模式（[UUID\_MODE](../../../constant/enumerations/UUID_MODE.md)）：
- `PERFORMANCE`（默认）：时间戳 + 自增序号 + 随机数的 Base62 短串，开销低、可读性好，
  但同一毫秒内理论上存在极小概率碰撞；
- `BALANCED`：基于 `crypto.getRandomValues` 的加密级随机并按终端信息加盐，碰撞概率极低，
  适合需要跨会话/跨端唯一性的场景。
全局模式通过静态 `mode` 属性设置。

## Constructors

### Constructor

> **new UUIDGenerator**(): `UUIDGenerator`

#### Returns

`UUIDGenerator`

## Accessors

### mode

#### Set Signature

> **set** `static` **mode**(`value`): `void`

Defined in: [src/util/uuid.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/uuid.ts#L24)

设置全局 ID 生成模式（`PERFORMANCE` / `BALANCED`）。

##### Parameters

###### value

[`UUID_MODE`](../../../constant/enumerations/UUID_MODE.md)

##### Returns

`void`

## Methods

### generate()

> `static` **generate**(): `string`

Defined in: [src/util/uuid.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/uuid.ts#L32)

生成一个新的唯一 ID（按当前 [UUID\_MODE](../../../constant/enumerations/UUID_MODE.md) 模式）。

#### Returns

`string`

生成的 ID 字符串

***

### resetSequence()

> `static` **resetSequence**(): `void`

Defined in: [src/util/uuid.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/uuid.ts#L37)

重置自增序列号（主要用于测试或会话隔离，避免序号无限增长）。

#### Returns

`void`
