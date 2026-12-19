[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [environment/environment](../README.md) / EnvironmentBuildOptions

# Interface: EnvironmentBuildOptions

Defined in: [src/environment/environment.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L18)

环境（IBL）构建选项。

## Properties

### faceSize?

> `optional` **faceSize?**: `number`

Defined in: [src/environment/environment.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L20)

specular cube 面尺寸（默认 64；128 会明显拉长 CPU 预过滤时间）

***

### format?

> `optional` **format?**: `string`

Defined in: [src/environment/environment.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L30)

格式：默认 rgba16float

***

### keepSource?

> `optional` **keepSource?**: `boolean`

Defined in: [src/environment/environment.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L28)

保留 CPU 侧源数据（设备恢复免重新解码），默认 true

***

### mipCount?

> `optional` **mipCount?**: `number`

Defined in: [src/environment/environment.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L22)

mip 数（默认由 faceSize 推出，最小 mip 为 4）

***

### samples?

> `optional` **samples?**: `number`[]

Defined in: [src/environment/environment.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L24)

覆盖默认 GGX 采样表（索引 = mip）

***

### shStride?

> `optional` **shStride?**: `number`

Defined in: [src/environment/environment.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L26)

SH9 投影的采样步长（默认自动：把宽度收敛到 ≤128）
