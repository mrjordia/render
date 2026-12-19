[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-stats](../README.md) / GPGPU\_STATS\_TYPE

# Enumeration: GPGPU\_STATS\_TYPE

Defined in: [src/gpgpu/gpgpu-stats.ts:7](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-stats.ts#L7)

GPGPU 统计键。

与 `Stats`（`util/stats.ts`）解耦：Stats 只接收字符串键，键的定义属于使用方模块。
命名与既有模块保持一致（snake_case），便于在同一个面板里聚合展示。

## Enumeration Members

### BUFFER\_BYTES

> **BUFFER\_BYTES**: `"gpgpu_buffer_bytes"`

Defined in: [src/gpgpu/gpgpu-stats.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-stats.ts#L15)

计算缓冲常驻字节数（当前已分配总量）

***

### BUFFER\_UPLOAD\_BYTES

> **BUFFER\_UPLOAD\_BYTES**: `"gpgpu_buffer_upload_bytes"`

Defined in: [src/gpgpu/gpgpu-stats.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-stats.ts#L17)

每帧由 CPU 上传到计算缓冲的字节数

***

### DISPATCH\_COUNT

> **DISPATCH\_COUNT**: `"gpgpu_dispatch_count"`

Defined in: [src/gpgpu/gpgpu-stats.ts:9](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-stats.ts#L9)

每帧 dispatch 次数

***

### DISPATCH\_GROUPS

> **DISPATCH\_GROUPS**: `"gpgpu_dispatch_groups"`

Defined in: [src/gpgpu/gpgpu-stats.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-stats.ts#L11)

每帧 dispatch 的线程组总数（x * y * z 累加）

***

### DISPATCH\_INVOCATIONS

> **DISPATCH\_INVOCATIONS**: `"gpgpu_dispatch_invocations"`

Defined in: [src/gpgpu/gpgpu-stats.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-stats.ts#L13)

每帧 dispatch 的调用总数（线程组数 * workgroup 规模，估算值）

***

### READBACK\_BYTES

> **READBACK\_BYTES**: `"gpgpu_readback_bytes"`

Defined in: [src/gpgpu/gpgpu-stats.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-stats.ts#L21)

每帧回读的字节数

***

### READBACK\_PENDING

> **READBACK\_PENDING**: `"gpgpu_readback_pending"`

Defined in: [src/gpgpu/gpgpu-stats.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-stats.ts#L23)

当前在飞（已提交未 map 完成）的回读请求数

***

### READBACK\_REQUESTS

> **READBACK\_REQUESTS**: `"gpgpu_readback_requests"`

Defined in: [src/gpgpu/gpgpu-stats.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-stats.ts#L19)

每帧发起的回读请求数
