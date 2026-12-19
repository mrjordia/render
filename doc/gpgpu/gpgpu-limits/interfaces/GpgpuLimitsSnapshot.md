[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-limits](../README.md) / GpgpuLimitsSnapshot

# Interface: GpgpuLimitsSnapshot

Defined in: [src/gpgpu/gpgpu-limits.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L15)

首期需要校验的设备限额子集（全部来自运行时 `device.limits`）。
只收录与"计算"直接相关的项；图形侧限额仍由各自的渲染路径负责。

## Properties

### maxBufferSize

> **maxBufferSize**: `number`

Defined in: [src/gpgpu/gpgpu-limits.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L39)

单个缓冲的创建上限（字节）

***

### maxComputeInvocationsPerWorkgroup

> **maxComputeInvocationsPerWorkgroup**: `number`

Defined in: [src/gpgpu/gpgpu-limits.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L17)

单个 workgroup 的调用总数上限

***

### maxComputeWorkgroupSizeX

> **maxComputeWorkgroupSizeX**: `number`

Defined in: [src/gpgpu/gpgpu-limits.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L19)

workgroup X / Y / Z 轴规模上限

***

### maxComputeWorkgroupSizeY

> **maxComputeWorkgroupSizeY**: `number`

Defined in: [src/gpgpu/gpgpu-limits.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L20)

***

### maxComputeWorkgroupSizeZ

> **maxComputeWorkgroupSizeZ**: `number`

Defined in: [src/gpgpu/gpgpu-limits.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L21)

***

### maxComputeWorkgroupsPerDimension

> **maxComputeWorkgroupsPerDimension**: `number`

Defined in: [src/gpgpu/gpgpu-limits.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L25)

单维度 dispatch 的线程组数量上限

***

### maxComputeWorkgroupStorageSize

> **maxComputeWorkgroupStorageSize**: `number`

Defined in: [src/gpgpu/gpgpu-limits.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L23)

workgroup 共享内存上限（字节）

***

### maxStorageBufferBindingSize

> **maxStorageBufferBindingSize**: `number`

Defined in: [src/gpgpu/gpgpu-limits.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L29)

单个 storage 缓冲绑定的字节上限

***

### maxStorageBuffersPerShaderStage

> **maxStorageBuffersPerShaderStage**: `number`

Defined in: [src/gpgpu/gpgpu-limits.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L27)

单个 ShaderStage 可绑定的 storage 缓冲数量上限

***

### maxStorageTexturesPerShaderStage

> **maxStorageTexturesPerShaderStage**: `number`

Defined in: [src/gpgpu/gpgpu-limits.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L31)

单个 ShaderStage 可绑定的 storage 纹理数量上限

***

### maxUniformBufferBindingSize

> **maxUniformBufferBindingSize**: `number`

Defined in: [src/gpgpu/gpgpu-limits.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L37)

单个 uniform 缓冲绑定的字节上限

***

### minStorageBufferOffsetAlignment

> **minStorageBufferOffsetAlignment**: `number`

Defined in: [src/gpgpu/gpgpu-limits.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L33)

storage 缓冲动态偏移的对齐要求（字节）

***

### minUniformBufferOffsetAlignment

> **minUniformBufferOffsetAlignment**: `number`

Defined in: [src/gpgpu/gpgpu-limits.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L35)

uniform 缓冲动态偏移的对齐要求（字节）
