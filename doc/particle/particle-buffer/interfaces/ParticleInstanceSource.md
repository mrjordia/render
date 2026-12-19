[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [particle/particle-buffer](../README.md) / ParticleInstanceSource

# Interface: ParticleInstanceSource

Defined in: [src/particle/particle-buffer.ts:100](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-buffer.ts#L100)

粒子实例数据源（CPU 缓冲与 GPU 模拟共用）。
几何体只依赖该最小契约，不感知数据是在 CPU 还是 GPU 侧生成。

## Properties

### count

> `readonly` **count**: `number`

Defined in: [src/particle/particle-buffer.ts:102](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-buffer.ts#L102)

参与绘制的实例数

## Methods

### getSource()

> **getSource**(): [`DynamicVertexInputSource`](../../../geometry/vertex-input-bundle/interfaces/DynamicVertexInputSource.md)

Defined in: [src/particle/particle-buffer.ts:104](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-buffer.ts#L104)

顶点输入源（容量增长 / 设备恢复后必须返回最新缓冲）

#### Returns

[`DynamicVertexInputSource`](../../../geometry/vertex-input-bundle/interfaces/DynamicVertexInputSource.md)
