[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [particle/particle-config](../README.md) / PARTICLE\_MESH\_ROTATION\_MODE

# Enumeration: PARTICLE\_MESH\_ROTATION\_MODE

Defined in: [src/particle/particle-config.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-config.ts#L36)

网格粒子朝向模式（仅 CPU/GPU 网格粒子后端使用）

## Enumeration Members

### ALIGN\_TO\_VELOCITY

> **ALIGN\_TO\_VELOCITY**: `"align-velocity"`

Defined in: [src/particle/particle-config.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-config.ts#L40)

初始局部 +Y 对齐速度方向，并绕速度轴自旋

***

### RANDOM\_3D

> **RANDOM\_3D**: `"random-3d"`

Defined in: [src/particle/particle-config.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-config.ts#L38)

随机初始 3D 姿态 + 随机轴翻滚
