[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-pose-buffer](../README.md) / AnimationPoseBuffer

# Class: AnimationPoseBuffer

Defined in: [src/animation/animation-pose-buffer.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L43)

统一骨骼局部姿态缓冲。
系统求解、层混合、snapshot 捕获都使用该类型。

## Extended by

- [`AnimationPoseSnapshot`](../../animation-pose-snapshot/classes/AnimationPoseSnapshot.md)

## Constructors

### Constructor

> **new AnimationPoseBuffer**(`boneCount?`): `AnimationPoseBuffer`

Defined in: [src/animation/animation-pose-buffer.ts:48](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L48)

#### Parameters

##### boneCount?

`number` = `0`

#### Returns

`AnimationPoseBuffer`

## Properties

### positions

> `readonly` **positions**: [`Vector3`](../../../math/vector3/classes/Vector3.md)[] = `[]`

Defined in: [src/animation/animation-pose-buffer.ts:44](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L44)

***

### rotations

> `readonly` **rotations**: [`Quaternion`](../../../math/quaternion/classes/Quaternion.md)[] = `[]`

Defined in: [src/animation/animation-pose-buffer.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L45)

***

### scales

> `readonly` **scales**: [`Vector3`](../../../math/vector3/classes/Vector3.md)[] = `[]`

Defined in: [src/animation/animation-pose-buffer.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L46)

## Accessors

### boneCount

#### Get Signature

> **get** **boneCount**(): `number`

Defined in: [src/animation/animation-pose-buffer.ts:52](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L52)

##### Returns

`number`

## Methods

### clear()

> **clear**(): `void`

Defined in: [src/animation/animation-pose-buffer.ts:86](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L86)

#### Returns

`void`

***

### copyFrom()

> **copyFrom**(`other`): `void`

Defined in: [src/animation/animation-pose-buffer.ts:76](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L76)

从另一个姿态缓冲复制

#### Parameters

##### other

`AnimationPoseBuffer`

#### Returns

`void`

***

### ensureCapacity()

> **ensureCapacity**(`boneCount`): `void`

Defined in: [src/animation/animation-pose-buffer.ts:56](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L56)

#### Parameters

##### boneCount

`number`

#### Returns

`void`

***

### resetToBind()

> **resetToBind**(`bones`, `boneCount`): `void`

Defined in: [src/animation/animation-pose-buffer.ts:65](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L65)

重置为骨骼绑定姿态

#### Parameters

##### bones

readonly [`Bone`](../../bone/classes/Bone.md)[]

##### boneCount

`number`

#### Returns

`void`
