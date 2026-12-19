[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/system/object-data](../README.md) / ObjectData

# Class: ObjectData

Defined in: [src/core/system/object-data.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/object-data.ts#L12)

对象数据：单个可渲染对象在渲染期中使用的绑定数据（变换 UBO / BindGroup / 骨骼等）。

## Constructors

### Constructor

> **new ObjectData**(`objectBindGroupLayout`, `defaultBoneBuffer`): `ObjectData`

Defined in: [src/core/system/object-data.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/object-data.ts#L26)

#### Parameters

##### objectBindGroupLayout

`GPUBindGroupLayout`

##### defaultBoneBuffer

`GPUBuffer`

#### Returns

`ObjectData`

## Properties

### bindGroup

> **bindGroup**: `GPUBindGroup`

Defined in: [src/core/system/object-data.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/object-data.ts#L17)

***

### normalMatrix

> **normalMatrix**: [`Matrix44`](../../../../math/matrix44/classes/Matrix44.md)

Defined in: [src/core/system/object-data.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/object-data.ts#L14)

***

### receiveShadow

> **receiveShadow**: `number` = `0`

Defined in: [src/core/system/object-data.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/object-data.ts#L15)

***

### worldMatrix

> **worldMatrix**: [`Matrix44`](../../../../math/matrix44/classes/Matrix44.md)

Defined in: [src/core/system/object-data.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/object-data.ts#L13)

## Accessors

### boneBuffer

#### Get Signature

> **get** **boneBuffer**(): `GPUBuffer`

Defined in: [src/core/system/object-data.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/object-data.ts#L39)

##### Returns

`GPUBuffer`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/system/object-data.ts:82](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/object-data.ts#L82)

#### Returns

`void`

***

### setBoneBuffer()

> **setBoneBuffer**(`buffer`): `void`

Defined in: [src/core/system/object-data.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/object-data.ts#L47)

切换骨骼矩阵 Uniform 缓冲区。
传入 null 时回退到默认恒等骨骼缓冲区（绑定姿态），用于非蒙皮对象或缺少 SkeletonComponent 的情况。

#### Parameters

##### buffer

[`Nullable`](../../../../util/nullable/type-aliases/Nullable.md)\<`GPUBuffer`\>

#### Returns

`void`

***

### update()

> **update**(`worldMatrix`): `void`

Defined in: [src/core/system/object-data.ts:64](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/object-data.ts#L64)

#### Parameters

##### worldMatrix

[`Matrix44`](../../../../math/matrix44/classes/Matrix44.md)

#### Returns

`void`
