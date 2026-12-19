[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [gpgpu/gpgpu-limits](../README.md) / GpgpuLimits

# Class: GpgpuLimits

Defined in: [src/gpgpu/gpgpu-limits.ts:133](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L133)

GPGPU 能力校验入口。

设计要点：
 - 纯逻辑、无设备依赖：`resolve()` 可脱离 WebGPU 运行（单测友好）；
 - 只做"创建前的快速失败"，把 WebGPU 的延迟校验错误提前成可读的中文异常；
 - 所有错误信息以 `[GpgpuLimits]` 开头，便于业务侧统一捕获与上报。

## Accessors

### values

#### Get Signature

> **get** **values**(): `Readonly`\<[`GpgpuLimitsSnapshot`](../interfaces/GpgpuLimitsSnapshot.md)\>

Defined in: [src/gpgpu/gpgpu-limits.ts:161](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L161)

当前生效的限额快照（只读）

##### Returns

`Readonly`\<[`GpgpuLimitsSnapshot`](../interfaces/GpgpuLimitsSnapshot.md)\>

## Methods

### toJSON()

> **toJSON**(): [`GpgpuLimitsSnapshot`](../interfaces/GpgpuLimitsSnapshot.md)

Defined in: [src/gpgpu/gpgpu-limits.ts:336](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L336)

导出可序列化快照（用于日志与设备基线采集）。

#### Returns

[`GpgpuLimitsSnapshot`](../interfaces/GpgpuLimitsSnapshot.md)

限额快照副本

***

### validateDispatchSize()

> **validateDispatchSize**(`size`): `void`

Defined in: [src/gpgpu/gpgpu-limits.ts:220](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L220)

校验 dispatch 的线程组数量。

#### Parameters

##### size

[`GpgpuDispatchSize`](../../gpgpu-config/interfaces/GpgpuDispatchSize.md)

dispatch 组数（固定或间接）

#### Returns

`void`

#### Remarks

允许 0（等价于本帧跳过该作业）；缺省 y / z 视为 1。

#### Throws

任一轴超限时抛出

***

### validateStorageBufferBinding()

> **validateStorageBufferBinding**(`byteSize`, `dynamicOffset?`): `void`

Defined in: [src/gpgpu/gpgpu-limits.ts:243](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L243)

校验单个 storage 缓冲绑定。

#### Parameters

##### byteSize

`number`

绑定字节数（必须 > 0 且为 4 的倍数）

##### dynamicOffset?

`number`

动态偏移（可选；必须是 `minStorageBufferOffsetAlignment` 的倍数）

#### Returns

`void`

***

### validateStorageBufferCount()

> **validateStorageBufferCount**(`count`): `void`

Defined in: [src/gpgpu/gpgpu-limits.ts:278](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L278)

校验单个 ShaderStage 的 storage 缓冲绑定数量。

#### Parameters

##### count

`number`

绑定数量

#### Returns

`void`

#### Throws

超过上限时抛出

***

### validateStorageTextureCount()

> **validateStorageTextureCount**(`count`): `void`

Defined in: [src/gpgpu/gpgpu-limits.ts:291](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L291)

校验单个 ShaderStage 的 storage 纹理绑定数量。

#### Parameters

##### count

`number`

绑定数量

#### Returns

`void`

#### Throws

超过上限时抛出

***

### validateStorageTextureFormat()

> **validateStorageTextureFormat**(`format`): `void`

Defined in: [src/gpgpu/gpgpu-limits.ts:324](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L324)

校验 storage 纹理格式（核心规范白名单）。

#### Parameters

##### format

`GPUTextureFormat`

纹理格式

#### Returns

`void`

#### Throws

不在白名单时抛出

***

### validateUniformBufferBinding()

> **validateUniformBufferBinding**(`byteSize`): `void`

Defined in: [src/gpgpu/gpgpu-limits.ts:304](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L304)

校验 uniform 缓冲绑定大小（> 0、4 字节对齐、≤ 单绑定上限）。

#### Parameters

##### byteSize

`number`

绑定字节数

#### Returns

`void`

#### Throws

非法或超限时抛出

***

### validateWorkgroupSize()

> **validateWorkgroupSize**(`x`, `y?`, `z?`): `void`

Defined in: [src/gpgpu/gpgpu-limits.ts:175](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L175)

校验 workgroup 规模（三轴线程数）。

#### Parameters

##### x

`number`

X 轴线程数

##### y?

`number` = `1`

Y 轴线程数，默认 1

##### z?

`number` = `1`

Z 轴线程数，默认 1

#### Returns

`void`

#### Remarks

workgroup 规模无法从 `GPUComputePipeline` 反查，调用方必须与着色器中的 `@workgroup_size` 声明保持一致。

#### Throws

任一轴或总调用数超限时抛出

***

### validateWorkgroupStorage()

> **validateWorkgroupStorage**(`bytes`): `void`

Defined in: [src/gpgpu/gpgpu-limits.ts:204](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L204)

校验 workgroup 共享内存占用（字节）。

#### Parameters

##### bytes

`number`

占用字节数

#### Returns

`void`

#### Throws

超过上限时抛出

***

### fromDevice()

> `static` **fromDevice**(`device?`): `GpgpuLimits`

Defined in: [src/gpgpu/gpgpu-limits.ts:154](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L154)

读取真实设备限额；设备缺失或字段缺失时回退规范默认值。

#### Parameters

##### device?

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`Pick`\<`GPUDevice`, `"limits"`\>\>

设备（可空）

#### Returns

`GpgpuLimits`

限额实例

***

### resolve()

> `static` **resolve**(`overrides?`): `GpgpuLimits`

Defined in: [src/gpgpu/gpgpu-limits.ts:145](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/gpgpu/gpgpu-limits.ts#L145)

以规范默认值为底，叠加显式覆盖（非法覆盖会被忽略）。

#### Parameters

##### overrides?

`Partial`\<[`GpgpuLimitsSnapshot`](../interfaces/GpgpuLimitsSnapshot.md)\>

覆盖项

#### Returns

`GpgpuLimits`

新的限额实例
