[**@fubojiao/render API文档**](../../README.md)

***

[@fubojiao/render API文档](../../modules.md) / [constant](../README.md) / COMPONENT\_TYPE

# Enumeration: COMPONENT\_TYPE

Defined in: [src/constant.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L29)

组件类型标识（Ecs 中用于区分组件类别与检索）。

## Enumeration Members

### ANIMATION

> **ANIMATION**: `6`

Defined in: [src/constant.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L30)

***

### BONE\_ATTACHMENT

> **BONE\_ATTACHMENT**: `8`

Defined in: [src/constant.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L31)

***

### CAMERA

> **CAMERA**: `3`

Defined in: [src/constant.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L30)

***

### CLIP\_CAP

> **CLIP\_CAP**: `14`

Defined in: [src/constant.ts:50](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L50)

裁剪封口（剖切截面填充）。
组件会为目标网格自动生成 mask（背面写模板）与 cap（模板相等填充）两趟绘制。

***

### GPGPU

> **GPGPU**: `13`

Defined in: [src/constant.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L45)

GPGPU 计算作业（携带一个 GpgpuRunner，由 GpgpuSystem/GpgpuPass 每帧驱动）

***

### INSTANCED\_MESH

> **INSTANCED\_MESH**: `9`

Defined in: [src/constant.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L37)

实例化网格批次。
几何体（模型资产）与材质共享，每个实例的矩阵/颜色由组件侧的实例缓冲持有；
暂不支持与骨骼动画同时使用（单 ObjectData 只能绑定一份骨骼调色板）。

***

### LIGHT

> **LIGHT**: `4`

Defined in: [src/constant.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L30)

***

### LOD\_MESH

> **LOD\_MESH**: `15`

Defined in: [src/constant.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L57)

LOD 网格：同一实体持有多个（几何体 + 材质 + 距离上界）级别，
渲染时按视图空间 Z 自动选级。

级别是**每视口派生值**：`selectLOD(viewZ)` 与随后的 getter 读取必须成对发生。

***

### MESH

> **MESH**: `1`

Defined in: [src/constant.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L30)

***

### MORPH

> **MORPH**: `7`

Defined in: [src/constant.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L31)

***

### PARTICLE

> **PARTICLE**: `10`

Defined in: [src/constant.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L39)

粒子发射器（一个实体 = 一个发射器 = 一次 draw）

***

### PARTICLE\_GPU

> **PARTICLE\_GPU**: `11`

Defined in: [src/constant.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L41)

GPU 粒子发射器（固定池连续发射，ComputePass 每帧更新实例缓冲）

***

### PARTICLE\_MESH

> **PARTICLE\_MESH**: `12`

Defined in: [src/constant.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L43)

CPU 网格粒子（实例化网格 + 粒子模拟）

***

### POINTS

> **POINTS**: `2`

Defined in: [src/constant.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L30)

***

### SKELETON

> **SKELETON**: `5`

Defined in: [src/constant.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L30)

***

### TRANSFORM

> **TRANSFORM**: `0`

Defined in: [src/constant.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L30)
