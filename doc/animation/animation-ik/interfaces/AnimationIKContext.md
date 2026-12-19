[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-ik](../README.md) / AnimationIKContext

# Interface: AnimationIKContext

Defined in: [src/animation/animation-ik.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L12)

IK 求解上下文（骨骼链 / 目标等）。

## Properties

### boneWorldMatrices

> **boneWorldMatrices**: [`Matrix44`](../../../math/matrix44/classes/Matrix44.md)[]

Defined in: [src/animation/animation-ik.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L17)

骨骼 mesh 空间世界矩阵

***

### pose

> **pose**: [`AnimationPoseBuffer`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md)

Defined in: [src/animation/animation-ik.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L14)

当前局部姿态；IK/约束直接修改

***

### skeleton

> **skeleton**: [`Skeleton`](../../skeleton/classes/Skeleton.md)

Defined in: [src/animation/animation-ik.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L15)

## Methods

### updateWorldMatrices()

> **updateWorldMatrices**(): `void`

Defined in: [src/animation/animation-ik.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-ik.ts#L19)

姿态修改后重新计算骨骼世界矩阵

#### Returns

`void`
