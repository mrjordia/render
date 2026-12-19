[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [particle/particle-gpu-simulator](../README.md) / ParticleGpuSimulator

# Class: ParticleGpuSimulator

Defined in: [src/particle/particle-gpu-simulator.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-gpu-simulator.ts#L62)

GPU 粒子模拟器（固定池连续发射）。

设计：
 - 状态缓冲（storage）保存每粒子 pos/vel/age/life/rotation；实例缓冲（storage + vertex）
   由计算着色器直接写入，供渲染路径作为实例顶点槽读取；
 - 固定池：活跃槽位 `[0, activeCount)` 持续“寿命到期即重生”，等价于按
   `emissionRate × 平均寿命` 收敛的连续发射器；不支持 burst；
 - 无 atomics / 无 compaction / 无回读：`activeCount` 由 CPU 计算，几何体 instanceCount 精确；
 - 每帧一次 compute dispatch，`ParticleComputePass` 在几何 Pass 之前入队。

限制：仅 LOCAL 空间；仅 FIXED 包围体；设备丢失后状态归零（首帧自动重生）。

## Implements

- [`ParticleInstanceSource`](../../particle-buffer/interfaces/ParticleInstanceSource.md)

## Constructors

### Constructor

> **new ParticleGpuSimulator**(`config`, `activeCount`): `ParticleGpuSimulator`

Defined in: [src/particle/particle-gpu-simulator.ts:88](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-gpu-simulator.ts#L88)

#### Parameters

##### config

[`ParticleEmitterConfig`](../../particle-config/interfaces/ParticleEmitterConfig.md)

发射器配置（须已解析）

##### activeCount

`number`

初始活跃槽位数（会被钳制到 `[0, capacity]`）

#### Returns

`ParticleGpuSimulator`

## Properties

### name

> `readonly` **name**: `string`

Defined in: [src/particle/particle-gpu-simulator.ts:64](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-gpu-simulator.ts#L64)

名称（`<config.name>-gpu`）。

***

### pendingDispatch

> **pendingDispatch**: `boolean` = `false`

Defined in: [src/particle/particle-gpu-simulator.ts:66](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-gpu-simulator.ts#L66)

是否等待 ComputePass 提交（由 ParticleSystem 每帧置位）

## Accessors

### activeCount

#### Get Signature

> **get** **activeCount**(): `number`

Defined in: [src/particle/particle-gpu-simulator.ts:101](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-gpu-simulator.ts#L101)

活跃槽位数。

##### Returns

`number`

***

### capacity

#### Get Signature

> **get** **capacity**(): `number`

Defined in: [src/particle/particle-gpu-simulator.ts:106](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-gpu-simulator.ts#L106)

固定池容量。

##### Returns

`number`

***

### count

#### Get Signature

> **get** **count**(): `number`

Defined in: [src/particle/particle-gpu-simulator.ts:96](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-gpu-simulator.ts#L96)

参与绘制的实例数（固定池活跃槽位）

##### Returns

`number`

参与绘制的实例数

#### Implementation of

[`ParticleInstanceSource`](../../particle-buffer/interfaces/ParticleInstanceSource.md).[`count`](../../particle-buffer/interfaces/ParticleInstanceSource.md#count)

***

### destroyed

#### Get Signature

> **get** **destroyed**(): `boolean`

Defined in: [src/particle/particle-gpu-simulator.ts:116](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-gpu-simulator.ts#L116)

是否已销毁。

##### Returns

`boolean`

***

### time

#### Get Signature

> **get** **time**(): `number`

Defined in: [src/particle/particle-gpu-simulator.ts:111](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-gpu-simulator.ts#L111)

模拟累计时间（秒）。

##### Returns

`number`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/particle/particle-gpu-simulator.ts:285](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-gpu-simulator.ts#L285)

销毁：释放全部 GPU 资源并把活跃数清零。

#### Returns

`void`

***

### enqueueCompute()

> **enqueueCompute**(`queue`): `boolean`

Defined in: [src/particle/particle-gpu-simulator.ts:150](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-gpu-simulator.ts#L150)

由 ParticleComputePass 调用；返回是否成功入队

#### Parameters

##### queue

[`RenderCommandQueue`](../../../core/render/render-command-queue/classes/RenderCommandQueue.md)

#### Returns

`boolean`

***

### getSource()

> **getSource**(): [`DynamicVertexInputSource`](../../../geometry/vertex-input-bundle/interfaces/DynamicVertexInputSource.md)

Defined in: [src/particle/particle-gpu-simulator.ts:129](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-gpu-simulator.ts#L129)

顶点输入源：计算着色器写入的实例缓冲

#### Returns

[`DynamicVertexInputSource`](../../../geometry/vertex-input-bundle/interfaces/DynamicVertexInputSource.md)

#### Implementation of

[`ParticleInstanceSource`](../../particle-buffer/interfaces/ParticleInstanceSource.md).[`getSource`](../../particle-buffer/interfaces/ParticleInstanceSource.md#getsource)

***

### setActiveCount()

> **setActiveCount**(`count`): `void`

Defined in: [src/particle/particle-gpu-simulator.ts:124](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-gpu-simulator.ts#L124)

设置活跃槽位数（钳制到 `[0, capacity]`）。

#### Parameters

##### count

`number`

目标活跃数

#### Returns

`void`

***

### update()

> **update**(`delta`): `void`

Defined in: [src/particle/particle-gpu-simulator.ts:138](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-gpu-simulator.ts#L138)

每帧由组件调用：推进时间并上传 uniform；真正的 dispatch 由 ComputePass 入队

#### Parameters

##### delta

`number`

#### Returns

`void`
