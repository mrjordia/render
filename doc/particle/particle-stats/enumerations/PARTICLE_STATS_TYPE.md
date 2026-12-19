[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [particle/particle-stats](../README.md) / PARTICLE\_STATS\_TYPE

# Enumeration: PARTICLE\_STATS\_TYPE

Defined in: [src/particle/particle-stats.ts:6](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-stats.ts#L6)

粒子系统统计键。

与 `Stats` 解耦：Stats 只接收字符串键，键的定义属于使用方模块。

## Enumeration Members

### PARTICLE\_ALIVE

> **PARTICLE\_ALIVE**: `"particle_alive"`

Defined in: [src/particle/particle-stats.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-stats.ts#L10)

每帧存活粒子总数

***

### PARTICLE\_EMITTERS

> **PARTICLE\_EMITTERS**: `"particle_emitters"`

Defined in: [src/particle/particle-stats.ts:8](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-stats.ts#L8)

每帧参与更新的发射器数量

***

### PARTICLE\_GPU\_ACTIVE

> **PARTICLE\_GPU\_ACTIVE**: `"particle_gpu_active"`

Defined in: [src/particle/particle-stats.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-stats.ts#L22)

每帧 GPU 粒子活跃实例数（固定池）

***

### PARTICLE\_GPU\_EMITTERS

> **PARTICLE\_GPU\_EMITTERS**: `"particle_gpu_emitters"`

Defined in: [src/particle/particle-stats.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-stats.ts#L20)

每帧 GPU 粒子发射器数量

***

### PARTICLE\_MESH\_ACTIVE

> **PARTICLE\_MESH\_ACTIVE**: `"particle_mesh_active"`

Defined in: [src/particle/particle-stats.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-stats.ts#L26)

每帧 CPU 网格粒子活跃实例数

***

### PARTICLE\_MESH\_EMITTERS

> **PARTICLE\_MESH\_EMITTERS**: `"particle_mesh_emitters"`

Defined in: [src/particle/particle-stats.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-stats.ts#L24)

每帧 CPU 网格粒子发射器数量

***

### PARTICLE\_OVERFLOW

> **PARTICLE\_OVERFLOW**: `"particle_overflow"`

Defined in: [src/particle/particle-stats.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-stats.ts#L14)

每帧因容量/上限被拒绝的粒子数

***

### PARTICLE\_SPAWNED

> **PARTICLE\_SPAWNED**: `"particle_spawned"`

Defined in: [src/particle/particle-stats.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-stats.ts#L12)

每帧新生成粒子数

***

### PARTICLE\_UPDATE\_MS

> **PARTICLE\_UPDATE\_MS**: `"particle_update_ms"`

Defined in: [src/particle/particle-stats.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-stats.ts#L18)

每帧模拟耗时（毫秒）

***

### PARTICLE\_UPLOAD\_BYTES

> **PARTICLE\_UPLOAD\_BYTES**: `"particle_upload_bytes"`

Defined in: [src/particle/particle-stats.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-stats.ts#L16)

每帧实例缓冲上传字节数
