[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [animation/animation-ik](../README.md) / setBoneWorldRotation

# Function: setBoneWorldRotation()

> **setBoneWorldRotation**(`context`, `boneIndex`, `desiredWorldRotation`, `influence?`): `void`

Defined in: [src/animation/animation-ik.ts:88](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-ik.ts#L88)

把骨骼期望的世界旋转写回局部姿态。
influence 会与当前世界旋转做球面插值。

## Parameters

### context

[`AnimationIKContext`](../interfaces/AnimationIKContext.md)

### boneIndex

`number`

### desiredWorldRotation

[`Quaternion`](../../../math/quaternion/classes/Quaternion.md)

### influence?

`number` = `1`

## Returns

`void`
