[**@fubojiao/render API文档**](../../README.md)

***

[@fubojiao/render API文档](../../modules.md) / [constant](../README.md) / SYSTEM\_PRIORITY

# Enumeration: SYSTEM\_PRIORITY

Defined in: [src/constant.ts:127](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L127)

内建系统的执行优先级（数值越大越晚执行）；同一帧内按此顺序遍历系统。

## Enumeration Members

### ANIMATION

> **ANIMATION**: `500`

Defined in: [src/constant.ts:129](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L129)

在 TRANSFORM 之前：属性动画写入 Transform 后同帧计算世界矩阵

***

### ATTACHMENT

> **ATTACHMENT**: `2500`

Defined in: [src/constant.ts:133](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L133)

在 Transform 之后、渲染之前：读取骨骼世界矩阵同步挂点

***

### CAMERA

> **CAMERA**: `3000`

Defined in: [src/constant.ts:134](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L134)

***

### CLIP\_CAP

> **CLIP\_CAP**: `4800`

Defined in: [src/constant.ts:141](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L141)

在 Transform 之后、Render 之前：同步裁剪封口面片（依赖世界矩阵与目标包围体）

***

### GPGPU

> **GPGPU**: `4900`

Defined in: [src/constant.ts:139](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L139)

在粒子之后、Render 之前：推进 GPGPU 作业（uniform 打包、回读请求入队）

***

### LIGHT

> **LIGHT**: `4000`

Defined in: [src/constant.ts:135](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L135)

***

### PARTICLE

> **PARTICLE**: `4500`

Defined in: [src/constant.ts:137](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L137)

在 Transform/Attachment/Light 之后、Render 之前：读取当前帧姿态并提交粒子数据

***

### RENDER

> **RENDER**: `5000`

Defined in: [src/constant.ts:130](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L130)

***

### TRANSFORM

> **TRANSFORM**: `1000`

Defined in: [src/constant.ts:131](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L131)
