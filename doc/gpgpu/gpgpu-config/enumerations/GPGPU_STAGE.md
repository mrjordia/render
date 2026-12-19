[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-config](../README.md) / GPGPU\_STAGE

# Enumeration: GPGPU\_STAGE

Defined in: [src/gpgpu/gpgpu-config.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-config.ts#L14)

计算作业在帧内的提交阶段

## Enumeration Members

### POST\_GEOMETRY

> **POST\_GEOMETRY**: `"post-geometry"`

Defined in: [src/gpgpu/gpgpu-config.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-config.ts#L18)

几何之后、后处理之前：需要读取几何/深度结果的屏幕空间计算（预留）

***

### POST\_RENDER

> **POST\_RENDER**: `"post-render"`

Defined in: [src/gpgpu/gpgpu-config.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-config.ts#L20)

后处理之后：帧级统计与回读（预留）

***

### PRE\_RENDER

> **PRE\_RENDER**: `"pre-render"`

Defined in: [src/gpgpu/gpgpu-config.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-config.ts#L16)

渲染之前（几何/阴影前）：迭代求解、模拟积分、空间哈希（首期唯一使用）
