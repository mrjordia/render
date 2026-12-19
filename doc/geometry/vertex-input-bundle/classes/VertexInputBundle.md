[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [geometry/vertex-input-bundle](../README.md) / VertexInputBundle

# Class: VertexInputBundle

Defined in: [src/geometry/vertex-input-bundle.ts:84](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/vertex-input-bundle.ts#L84)

顶点输入捆绑：管理顶点 / 索引缓冲与管线顶点布局。

## Remarks

支持 owned（bundle 自管生命周期）与 dynamic（外部持有、运行期可替换，如实例矩阵缓冲）两类入口。

## Constructors

### Constructor

> **new VertexInputBundle**(): `VertexInputBundle`

#### Returns

`VertexInputBundle`

## Accessors

### entries

#### Get Signature

> **get** **entries**(): readonly `VertexInputEntry`[]

Defined in: [src/geometry/vertex-input-bundle.ts:304](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/vertex-input-bundle.ts#L304)

##### Returns

readonly `VertexInputEntry`[]

***

### index

#### Get Signature

> **get** **index**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`IndexInfo`](../interfaces/IndexInfo.md)\>

Defined in: [src/geometry/vertex-input-bundle.ts:279](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/vertex-input-bundle.ts#L279)

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`IndexInfo`](../interfaces/IndexInfo.md)\>

***

### slotCount

#### Get Signature

> **get** **slotCount**(): `number`

Defined in: [src/geometry/vertex-input-bundle.ts:269](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/vertex-input-bundle.ts#L269)

##### Returns

`number`

## Methods

### addBoneIndexEntry()

> **addBoneIndexEntry**(`shaderLocation`, `data`, `usage`): `void`

Defined in: [src/geometry/vertex-input-bundle.ts:140](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/vertex-input-bundle.ts#L140)

添加骨骼索引顶点输入槽位。
格式根据数据类型自动选择: Uint8Array -> uint8x4, Uint16Array -> uint16x4。
每个顶点固定包含 4 个骨骼索引。

#### Parameters

##### shaderLocation

`number`

##### data

`Uint8Array`\<`ArrayBufferLike`\> \| `Uint16Array`\<`ArrayBufferLike`\>

##### usage

`number`

#### Returns

`void`

***

### addBoneWeightEntry()

> **addBoneWeightEntry**(`shaderLocation`, `data`, `usage`): `void`

Defined in: [src/geometry/vertex-input-bundle.ts:163](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/vertex-input-bundle.ts#L163)

添加骨骼权重顶点输入槽位, 格式固定为 float32x4。
每个顶点固定包含 4 个骨骼权重。

#### Parameters

##### shaderLocation

`number`

##### data

`Float32Array`

##### usage

`number`

#### Returns

`void`

***

### addDynamicEntry()

> **addDynamicEntry**(`desc`, `source`): `number`

Defined in: [src/geometry/vertex-input-bundle.ts:130](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/vertex-input-bundle.ts#L130)

添加由外部持有的顶点输入槽位（如实例矩阵缓冲）。

与 [addEntry](#addentry) 的区别：
 - 不创建、也不释放 GPUBuffer；缓冲生命周期完全由 `source` 的持有者管理，
   因此持有者可在运行期扩容/替换缓冲，gather 时读取最新值；
 - 布局在注册后固定（扩容不改变 stride/attributes，无需重建管线）；
 - 不能通过 [update](#update) / [updateRange](#updaterange) 写入，必须由持有者自行提交。

#### Parameters

##### desc

[`VertexInputEntryDesc`](../interfaces/VertexInputEntryDesc.md)

##### source

() => [`DynamicVertexInputSource`](../interfaces/DynamicVertexInputSource.md)

#### Returns

`number`

槽位索引

***

### addEntry()

> **addEntry**(`desc`, `data`, `usage`): `void`

Defined in: [src/geometry/vertex-input-bundle.ts:106](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/vertex-input-bundle.ts#L106)

#### Parameters

##### desc

[`VertexInputEntryDesc`](../interfaces/VertexInputEntryDesc.md)

##### data

`ArrayBufferView`

##### usage

`number`

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [src/geometry/vertex-input-bundle.ts:290](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/vertex-input-bundle.ts#L290)

#### Returns

`void`

***

### gatherGPUBuffers()

> **gatherGPUBuffers**(`out`): `number`

Defined in: [src/geometry/vertex-input-bundle.ts:257](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/vertex-input-bundle.ts#L257)

把顶点 GPUBuffer 写入复用数组（不生成临时对象/数组）。
返回有效槽位数量；调用方按该数量遍历。
外部持有的动态槽位每次调用都会重新取值，因此缓冲可被持有者替换/扩容。

#### Parameters

##### out

(`GPUBuffer` \| `undefined`)[]

#### Returns

`number`

***

### getLayoutAt()

> **getLayoutAt**(`slotIndex`): `GPUVertexBufferLayout` \| `undefined`

Defined in: [src/geometry/vertex-input-bundle.ts:273](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/vertex-input-bundle.ts#L273)

#### Parameters

##### slotIndex

`number`

#### Returns

`GPUVertexBufferLayout` \| `undefined`

***

### getLayouts()

> **getLayouts**(): `GPUVertexBufferLayout`[]

Defined in: [src/geometry/vertex-input-bundle.ts:265](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/vertex-input-bundle.ts#L265)

#### Returns

`GPUVertexBufferLayout`[]

***

### getVertexBuffers()

> **getVertexBuffers**(): [`VertexBuffer`](../interfaces/VertexBuffer.md)[]

Defined in: [src/geometry/vertex-input-bundle.ts:245](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/vertex-input-bundle.ts#L245)

#### Returns

[`VertexBuffer`](../interfaces/VertexBuffer.md)[]

***

### setIndex()

> **setIndex**(`data`): `void`

Defined in: [src/geometry/vertex-input-bundle.ts:177](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/vertex-input-bundle.ts#L177)

#### Parameters

##### data

`Uint16Array`\<`ArrayBufferLike`\> \| `Uint32Array`\<`ArrayBufferLike`\>

#### Returns

`void`

***

### update()

> **update**(`slotIndex`, `data`): `void`

Defined in: [src/geometry/vertex-input-bundle.ts:201](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/vertex-input-bundle.ts#L201)

#### Parameters

##### slotIndex

`number`

##### data

`ArrayBufferView`

#### Returns

`void`

***

### updateIndex()

> **updateIndex**(`data`): `void`

Defined in: [src/geometry/vertex-input-bundle.ts:231](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/vertex-input-bundle.ts#L231)

#### Parameters

##### data

`Uint16Array`\<`ArrayBufferLike`\> \| `Uint32Array`\<`ArrayBufferLike`\>

#### Returns

`void`

***

### updateRange()

> **updateRange**(`slotIndex`, `data`, `bufferByteOffset`, `dataElementOffset`, `elementCount`): `void`

Defined in: [src/geometry/vertex-input-bundle.ts:216](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/geometry/vertex-input-bundle.ts#L216)

按区间更新某个拥有型槽位（逐帧局部更新使用）。

#### Parameters

##### slotIndex

`number`

##### data

`ArrayBufferView`

##### bufferByteOffset

`number`

目标缓冲字节偏移（4 字节对齐）

##### dataElementOffset

`number`

数据视图内元素偏移（非字节数）

##### elementCount

`number`

写入元素个数（非字节数）

#### Returns

`void`
