[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [animation/animation-ik](../README.md) / setBoneWorldRotation

# Function: setBoneWorldRotation()

> **setBoneWorldRotation**(`context`, `boneIndex`, `desiredWorldRotation`, `influence?`): `void`

Defined in: [src/animation/animation-ik.ts:88](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-ik.ts#L88)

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
