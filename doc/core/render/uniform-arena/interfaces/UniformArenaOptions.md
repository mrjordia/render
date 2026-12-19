[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/uniform-arena](../README.md) / UniformArenaOptions

# Interface: UniformArenaOptions

Defined in: [src/core/render/uniform-arena.ts:74](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L74)

构造参数。

## Properties

### alignment?

> `optional` **alignment?**: `number`

Defined in: [src/core/render/uniform-arena.ts:78](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L78)

动态偏移对齐；默认 256（`device.limits.minUniformBufferOffsetAlignment`）。

***

### frames?

> `optional` **frames?**: `number`

Defined in: [src/core/render/uniform-arena.ts:82](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L82)

帧环形数；默认 3，最小 2。

***

### slotsPerFrame?

> `optional` **slotsPerFrame?**: `number`

Defined in: [src/core/render/uniform-arena.ts:80](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L80)

每帧槽位上限；默认 64。

***

### structBytes?

> `optional` **structBytes?**: `number`

Defined in: [src/core/render/uniform-arena.ts:76](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L76)

单槽数据大小（字节）；默认 48。必须能放进一个 stride。

***

### warn?

> `optional` **warn?**: (`message`) => `void`

Defined in: [src/core/render/uniform-arena.ts:90](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L90)

告警出口；默认 `console.warn`。

#### Parameters

##### message

`string`

#### Returns

`void`

***

### write?

> `optional` **write?**: (`data`, `byteOffset`) => `void`

Defined in: [src/core/render/uniform-arena.ts:88](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/uniform-arena.ts#L88)

上传回调：`data` 恰好是本帧使用的连续区间，`byteOffset` 为该区间在 GPU buffer 中的字节偏移。

未提供时 `flush()` 只更新统计（纯 CPU 使用 / 单测）。

#### Parameters

##### data

`Float32Array`

##### byteOffset

`number`

#### Returns

`void`
