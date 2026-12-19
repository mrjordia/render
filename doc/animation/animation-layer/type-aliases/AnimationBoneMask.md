[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [animation/animation-layer](../README.md) / AnimationBoneMask

# Type Alias: AnimationBoneMask

> **AnimationBoneMask** = `Set`\<`number`\> \| ((`boneIndex`, `boneName`) => `boolean`)

Defined in: [src/animation/animation-layer.ts:6](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/animation/animation-layer.ts#L6)

骨骼遮罩：Set 表示仅影响指定骨骼；函数形式可自定义判定（骨骼索引 + 骨骼名称）
