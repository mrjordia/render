[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [geometry/instance-stats](../README.md) / INSTANCING\_STATS\_TYPE

# Enumeration: INSTANCING\_STATS\_TYPE

Defined in: [src/geometry/instance-stats.ts:6](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/instance-stats.ts#L6)

实例化渲染统计键。

与 `Stats` 解耦：Stats 只接收字符串键，键的定义属于使用方模块。

## Enumeration Members

### INSTANCE\_COUNT

> **INSTANCE\_COUNT**: `"instance_count"`

Defined in: [src/geometry/instance-stats.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/instance-stats.ts#L10)

每帧实例总数（各批实例数累加）

***

### INSTANCE\_UPLOAD\_BYTES

> **INSTANCE\_UPLOAD\_BYTES**: `"instance_upload_bytes"`

Defined in: [src/geometry/instance-stats.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/instance-stats.ts#L12)

每帧实例缓冲上传字节数（用于定位逐帧全量上传的成本）

***

### INSTANCED\_DRAW\_CALLS

> **INSTANCED\_DRAW\_CALLS**: `"instanced_draw_calls"`

Defined in: [src/geometry/instance-stats.ts:8](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/instance-stats.ts#L8)

每帧实例化绘制的批次数（每个批只产生一次 draw）
