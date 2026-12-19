[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [geometry/instance-buffer](../README.md) / InstanceSource

# Interface: InstanceSource

Defined in: [src/geometry/instance-buffer.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/instance-buffer.ts#L47)

实例数据源（CPU InstanceBuffer 与 GPU 计算写入的实例缓冲共用）。
`InstanceBinding` 只依赖该最小契约，不感知数据是在 CPU 还是 GPU 侧生成。

## Properties

### colorSpace?

> `readonly` `optional` **colorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/geometry/instance-buffer.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/instance-buffer.ts#L53)

每实例颜色输入空间；默认 SRGB。

***

### count

> `readonly` **count**: `number`

Defined in: [src/geometry/instance-buffer.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/instance-buffer.ts#L49)

有效实例数

***

### strideBytes

> `readonly` **strideBytes**: `number`

Defined in: [src/geometry/instance-buffer.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/instance-buffer.ts#L55)

每实例字节数（64 / 80）

***

### withColor

> `readonly` **withColor**: `boolean`

Defined in: [src/geometry/instance-buffer.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/instance-buffer.ts#L51)

是否包含每实例颜色

## Methods

### getLayout()

> **getLayout**(): `GPUVertexBufferLayout`

Defined in: [src/geometry/instance-buffer.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/instance-buffer.ts#L57)

实例顶点布局

#### Returns

`GPUVertexBufferLayout`

***

### getSource()

> **getSource**(): [`DynamicVertexInputSource`](../../vertex-input-bundle/interfaces/DynamicVertexInputSource.md)

Defined in: [src/geometry/instance-buffer.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/instance-buffer.ts#L59)

顶点输入源（扩容/设备恢复后必须返回最新缓冲）

#### Returns

[`DynamicVertexInputSource`](../../vertex-input-bundle/interfaces/DynamicVertexInputSource.md)
