[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-config](../README.md) / GPGPU\_BUFFER\_ACCESS

# Enumeration: GPGPU\_BUFFER\_ACCESS

Defined in: [src/gpgpu/gpgpu-config.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-config.ts#L24)

缓冲在计算着色器中的访问方式

## Enumeration Members

### READ\_ONLY

> **READ\_ONLY**: `"read-only"`

Defined in: [src/gpgpu/gpgpu-config.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-config.ts#L26)

只读：着色器声明为 `var<storage, read>`

***

### READ\_WRITE

> **READ\_WRITE**: `"read-write"`

Defined in: [src/gpgpu/gpgpu-config.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-config.ts#L32)

读写：着色器声明为 `var<storage, read_write>`。
注意：同一次 dispatch 内不能把同一缓冲同时按只读和读写绑定，
需要读写旧值的算法必须使用双缓冲（Ping-Pong）。
