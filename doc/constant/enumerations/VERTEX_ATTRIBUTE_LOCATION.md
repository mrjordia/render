[**@fubojiao/render API文档**](../../README.md)

***

[@fubojiao/render API文档](../../modules.md) / [constant](../README.md) / VERTEX\_ATTRIBUTE\_LOCATION

# Enumeration: VERTEX\_ATTRIBUTE\_LOCATION

Defined in: [src/constant.ts:765](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L765)

通用网格渲染的顶点 `@location` 预算（集中登记，避免不同组件互相占位冲突）。

现有占位：
  0 位置 / 1 UV / 2 法线 / 3 切线 / 4 骨骼索引 / 5 骨骼权重
  6-9 实例矩阵列 / 10 实例颜色 / 11 顶点色 / 12-15 预留

注意：基础几何体 7 槽 + 实例 1 槽 = 8 已是 WebGPU `maxVertexBuffers` 默认上限，
因此 12-15 仅作语义预留，不再新增基础顶点槽。

注意：Points / BasePoints / BaseLine 使用各自特化的布局（点渲染会复用 1-5），
与本预算不共享管线；新增通用组件时请只引用本枚举。

## Enumeration Members

### INSTANCE\_COLOR

> **INSTANCE\_COLOR**: `10`

Defined in: [src/constant.ts:776](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L776)

***

### INSTANCE\_MATRIX\_0

> **INSTANCE\_MATRIX\_0**: `6`

Defined in: [src/constant.ts:772](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L772)

***

### INSTANCE\_MATRIX\_1

> **INSTANCE\_MATRIX\_1**: `7`

Defined in: [src/constant.ts:773](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L773)

***

### INSTANCE\_MATRIX\_2

> **INSTANCE\_MATRIX\_2**: `8`

Defined in: [src/constant.ts:774](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L774)

***

### INSTANCE\_MATRIX\_3

> **INSTANCE\_MATRIX\_3**: `9`

Defined in: [src/constant.ts:775](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L775)

***

### JOINTS

> **JOINTS**: `4`

Defined in: [src/constant.ts:770](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L770)

***

### NORMAL

> **NORMAL**: `2`

Defined in: [src/constant.ts:768](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L768)

***

### POSITION

> **POSITION**: `0`

Defined in: [src/constant.ts:766](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L766)

***

### TANGENT

> **TANGENT**: `3`

Defined in: [src/constant.ts:769](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L769)

***

### UV

> **UV**: `1`

Defined in: [src/constant.ts:767](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L767)

***

### UV2

> **UV2**: `12`

Defined in: [src/constant.ts:780](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L780)

第二套 UV（lightmap 采样；占用预留区第一个槽）

***

### VERTEX\_COLOR

> **VERTEX\_COLOR**: `11`

Defined in: [src/constant.ts:778](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L778)

每顶点颜色（网格几何体可选属性，占用第 7 个基础槽）

***

### WEIGHTS

> **WEIGHTS**: `5`

Defined in: [src/constant.ts:771](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L771)
