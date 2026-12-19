[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/gpu-pass-timer](../README.md) / GpuPassTimer

# Class: GpuPassTimer

Defined in: [src/core/frame-graph/gpu-pass-timer.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/gpu-pass-timer.ts#L19)

设计要点：
- **可选能力**：设备未启用 `timestamp-query` 时 `available === false`，所有方法退化为 no-op；
- **滞后一帧**：`mapAsync` 是异步的，本帧写入的时间戳在后续帧才能读到（`poll()` 返回上一次结果）；
- **固定容量**：每个计时器按 `maxPasses` 预留 query 槽位，避免每帧重建 QuerySet。

用法：
```ts
const timer = new GpuPassTimer(device, 16);
const writes = timer.writesFor(slot);          // 传给 beginRenderPass
timer.resolve(encoder, usedSlots);             // 提交前 resolve + copy
const ms = timer.poll();                       // 下一帧读取
```

## Constructors

### Constructor

> **new GpuPassTimer**(`device`, `maxPasses?`): `GpuPassTimer`

Defined in: [src/core/frame-graph/gpu-pass-timer.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/gpu-pass-timer.ts#L36)

#### Parameters

##### device

[`Nullable`](../../../../util/nullable/type-aliases/Nullable.md)\<`GPUDevice`\>

GPU 设备（可为 `null`，此时计时器不可用）

##### maxPasses?

`number` = `32`

预留的最大 Pass 数（决定 query 槽位容量），默认 32

#### Returns

`GpuPassTimer`

## Accessors

### available

#### Get Signature

> **get** **available**(): `boolean`

Defined in: [src/core/frame-graph/gpu-pass-timer.ts:78](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/gpu-pass-timer.ts#L78)

计时器当前是否可用（已成功创建 query 与回读缓冲）。

##### Returns

`boolean`

***

### latest

#### Get Signature

> **get** **latest**(): `Float32Array`\<`ArrayBufferLike`\> \| `null`

Defined in: [src/core/frame-graph/gpu-pass-timer.ts:94](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/gpu-pass-timer.ts#L94)

最近一次成功回读的每 Pass 毫秒。

##### Returns

`Float32Array`\<`ArrayBufferLike`\> \| `null`

按槽位顺序的毫秒数组；尚无结果时为 `null`

***

### maxPasses

#### Get Signature

> **get** **maxPasses**(): `number`

Defined in: [src/core/frame-graph/gpu-pass-timer.ts:86](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/gpu-pass-timer.ts#L86)

预留的最大 Pass 数。

##### Returns

`number`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/frame-graph/gpu-pass-timer.ts:220](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/gpu-pass-timer.ts#L220)

销毁计时资源并清空结果。

#### Returns

`void`

***

### poll()

> **poll**(): `Float32Array`\<`ArrayBufferLike`\> \| `null`

Defined in: [src/core/frame-graph/gpu-pass-timer.ts:215](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/gpu-pass-timer.ts#L215)

读取最近一次完成的时间戳（不阻塞）。

#### Returns

`Float32Array`\<`ArrayBufferLike`\> \| `null`

每 Pass 毫秒数组；尚无结果时为 `null`

***

### resolve()

> **resolve**(`encoder`, `usedSlots`): `void`

Defined in: [src/core/frame-graph/gpu-pass-timer.ts:173](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/gpu-pass-timer.ts#L173)

在提交前 resolve 时间戳并拷到可读缓冲。

#### Parameters

##### encoder

`GPUCommandEncoder`

##### usedSlots

`number`

本帧实际使用的槽位数

#### Returns

`void`

***

### resolvePrevious()

> **resolvePrevious**(`usedSlots`): `void`

Defined in: [src/core/frame-graph/gpu-pass-timer.ts:122](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/gpu-pass-timer.ts#L122)

在**本帧开始时**回读上一帧的时间戳。

自己创建并提交一个微型编码器（`resolveQuerySet` + `copyBufferToBuffer`），
因此不依赖 `RenderCommandQueue` 内部编码器；上一帧的 query 值此时仍有效
（本帧的 Pass 尚未写入）。

#### Parameters

##### usedSlots

`number`

上一帧实际使用的槽位数

#### Returns

`void`

***

### writesFor()

> **writesFor**(`slot`): `GPURenderPassTimestampWrites` \| `undefined`

Defined in: [src/core/frame-graph/gpu-pass-timer.ts:103](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/gpu-pass-timer.ts#L103)

取某个槽位对应的 `timestampWrites`。

#### Parameters

##### slot

`number`

槽位序号（`[0, maxPasses)`）

#### Returns

`GPURenderPassTimestampWrites` \| `undefined`

可传给 `beginRenderPass` 的时间戳写入；不可用 / 越界时为 `undefined`

***

### isSupported()

> `static` **isSupported**(`device`): `boolean`

Defined in: [src/core/frame-graph/gpu-pass-timer.ts:71](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/gpu-pass-timer.ts#L71)

判断设备是否支持 `timestamp-query` 计时。

#### Parameters

##### device

[`Nullable`](../../../../util/nullable/type-aliases/Nullable.md)\<`GPUDevice`\>

GPU 设备（可为 `null`）

#### Returns

`boolean`

支持返回 `true`
