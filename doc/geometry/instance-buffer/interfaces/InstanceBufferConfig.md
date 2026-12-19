[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [geometry/instance-buffer](../README.md) / InstanceBufferConfig

# Interface: InstanceBufferConfig

Defined in: [src/geometry/instance-buffer.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/instance-buffer.ts#L32)

实例缓冲配置（容量 / 步进布局等）。

## Properties

### capacity?

> `optional` **capacity?**: `number`

Defined in: [src/geometry/instance-buffer.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/instance-buffer.ts#L34)

初始容量（实例数），按 2 倍增长；默认 64，最小 1

***

### colorSpace?

> `optional` **colorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/geometry/instance-buffer.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/instance-buffer.ts#L38)

每实例颜色输入空间；默认 SRGB。

***

### name?

> `optional` **name?**: `string`

Defined in: [src/geometry/instance-buffer.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/instance-buffer.ts#L40)

调试标签

***

### withColor?

> `optional` **withColor?**: `boolean`

Defined in: [src/geometry/instance-buffer.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/instance-buffer.ts#L36)

是否包含每实例颜色；决定 stride（64B / 80B），构造后不可更改
