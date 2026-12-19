[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-pose-snapshot](../README.md) / AnimationPoseSnapshot

# Class: AnimationPoseSnapshot

Defined in: [src/animation/animation-pose-snapshot.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-snapshot.ts#L14)

骨骼局部姿态快照，复用 [AnimationPoseBuffer](../../animation-pose-buffer/classes/AnimationPoseBuffer.md) 的数据结构。

## Remarks

用于 snapshot 淡入：在过渡开始时冻结当前最终姿态（包含层、加法、IK 等结果），
再按 alpha 从快照混合到目标姿态。

## Extends

- [`AnimationPoseBuffer`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md)

## Constructors

### Constructor

> **new AnimationPoseSnapshot**(`boneCount`): `AnimationPoseSnapshot`

Defined in: [src/animation/animation-pose-snapshot.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-snapshot.ts#L18)

#### Parameters

##### boneCount

`number`

骨骼数量（快照容量，按此预分配姿态缓冲）

#### Returns

`AnimationPoseSnapshot`

#### Overrides

[`AnimationPoseBuffer`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md).[`constructor`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md#constructor)

## Properties

### positions

> `readonly` **positions**: [`Vector3`](../../../math/vector3/classes/Vector3.md)[] = `[]`

Defined in: [src/animation/animation-pose-buffer.ts:44](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L44)

#### Inherited from

[`AnimationPoseBuffer`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md).[`positions`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md#positions)

***

### rotations

> `readonly` **rotations**: [`Quaternion`](../../../math/quaternion/classes/Quaternion.md)[] = `[]`

Defined in: [src/animation/animation-pose-buffer.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L45)

#### Inherited from

[`AnimationPoseBuffer`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md).[`rotations`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md#rotations)

***

### scales

> `readonly` **scales**: [`Vector3`](../../../math/vector3/classes/Vector3.md)[] = `[]`

Defined in: [src/animation/animation-pose-buffer.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L46)

#### Inherited from

[`AnimationPoseBuffer`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md).[`scales`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md#scales)

## Accessors

### boneCount

#### Get Signature

> **get** **boneCount**(): `number`

Defined in: [src/animation/animation-pose-buffer.ts:52](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L52)

##### Returns

`number`

#### Inherited from

[`AnimationPoseBuffer`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md).[`boneCount`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md#bonecount)

## Methods

### applyTo()

> **applyTo**(`outPositions`, `outRotations`, `outScales`, `alpha`, `boneCount`, `quaternionBlend?`): `void`

Defined in: [src/animation/animation-pose-snapshot.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-snapshot.ts#L61)

将快照按 alpha 混合到 `out`。

#### Parameters

##### outPositions

readonly [`Vector3`](../../../math/vector3/classes/Vector3.md)[]

目标姿态的位移（就地混合）

##### outRotations

readonly [`Quaternion`](../../../math/quaternion/classes/Quaternion.md)[]

目标姿态的旋转（就地混合）

##### outScales

readonly [`Vector3`](../../../math/vector3/classes/Vector3.md)[]

目标姿态的缩放（就地混合）

##### alpha

`number`

混合系数（`[0, 1]`：0 = 快照，1 = 当前 `out`）

##### boneCount

`number`

当前骨骼数量

##### quaternionBlend?

[`AnimationQuaternionBlend`](../../animation-pose-buffer/type-aliases/AnimationQuaternionBlend.md) = `'slerp'`

四元数插值方式，默认 `slerp`

#### Returns

`void`

#### Remarks

`alpha = 0` 完全输出快照，`alpha = 1` 保持当前 `out` 不变，中间做 lerp / slerp 过渡；
旋转按 `quaternionBlend` 采用球面插值（`slerp`）或归一化线性插值（`nlerp`）。

***

### capture()

> **capture**(`positions`, `rotations`, `scales`, `boneCount`): `void`

Defined in: [src/animation/animation-pose-snapshot.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-snapshot.ts#L33)

从当前局部姿态复制一份快照。

#### Parameters

##### positions

readonly [`Vector3`](../../../math/vector3/classes/Vector3.md)[]

每根骨骼的局部位移（源）

##### rotations

readonly [`Quaternion`](../../../math/quaternion/classes/Quaternion.md)[]

每根骨骼的局部旋转（源）

##### scales

readonly [`Vector3`](../../../math/vector3/classes/Vector3.md)[]

每根骨骼的局部缩放（源）

##### boneCount

`number`

当前骨骼数量

#### Returns

`void`

#### Remarks

会先把内部缓冲扩容到 `boneCount`，随后按两者的较小值逐骨拷贝位置 / 旋转 / 缩放。

***

### clear()

> **clear**(): `void`

Defined in: [src/animation/animation-pose-buffer.ts:86](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L86)

#### Returns

`void`

#### Inherited from

[`AnimationPoseBuffer`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md).[`clear`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md#clear)

***

### copyFrom()

> **copyFrom**(`other`): `void`

Defined in: [src/animation/animation-pose-buffer.ts:76](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L76)

从另一个姿态缓冲复制

#### Parameters

##### other

[`AnimationPoseBuffer`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md)

#### Returns

`void`

#### Inherited from

[`AnimationPoseBuffer`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md).[`copyFrom`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md#copyfrom)

***

### ensureCapacity()

> **ensureCapacity**(`boneCount`): `void`

Defined in: [src/animation/animation-pose-buffer.ts:56](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L56)

#### Parameters

##### boneCount

`number`

#### Returns

`void`

#### Inherited from

[`AnimationPoseBuffer`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md).[`ensureCapacity`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md#ensurecapacity)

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

#### Inherited from

[`AnimationPoseBuffer`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md).[`resetToBind`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md#resettobind)
