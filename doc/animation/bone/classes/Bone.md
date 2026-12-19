[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/bone](../README.md) / Bone

# Class: Bone

Defined in: [src/animation/bone.ts:6](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone.ts#L6)

骨骼数据，纯CPU数据，对应glTF Bone

## Constructors

### Constructor

> **new Bone**(`index`, `name`, `parentIndex?`, `nodeIndex?`): `Bone`

Defined in: [src/animation/bone.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone.ts#L21)

#### Parameters

##### index

`number`

##### name

`string`

##### parentIndex?

`number` = `-1`

##### nodeIndex?

`number` = `-1`

#### Returns

`Bone`

## Properties

### bindPosition

> **bindPosition**: [`Vector3`](../../../math/vector3/classes/Vector3.md)

Defined in: [src/animation/bone.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone.ts#L14)

***

### bindRotation

> **bindRotation**: [`Quaternion`](../../../math/quaternion/classes/Quaternion.md)

Defined in: [src/animation/bone.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone.ts#L15)

***

### bindScale

> **bindScale**: [`Vector3`](../../../math/vector3/classes/Vector3.md)

Defined in: [src/animation/bone.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone.ts#L16)

***

### index

> **index**: `number`

Defined in: [src/animation/bone.ts:7](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone.ts#L7)

***

### inverseBindMatrix

> **inverseBindMatrix**: [`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

Defined in: [src/animation/bone.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone.ts#L19)

逆绑定矩阵 inverse bind matrix

***

### name

> **name**: `string`

Defined in: [src/animation/bone.ts:8](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone.ts#L8)

***

### nodeIndex

> **nodeIndex**: `number`

Defined in: [src/animation/bone.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone.ts#L11)

glTF 中对应的 node 索引，非 glTF 骨架为 -1

***

### parentIndex

> **parentIndex**: `number`

Defined in: [src/animation/bone.ts:9](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone.ts#L9)
