[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [animation/animation-layer](../README.md) / AnimationBoneMask

# Type Alias: AnimationBoneMask

> **AnimationBoneMask** = `Set`\<`number`\> \| ((`boneIndex`, `boneName`) => `boolean`)

Defined in: [src/animation/animation-layer.ts:6](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-layer.ts#L6)

骨骼遮罩：Set 表示仅影响指定骨骼；函数形式可自定义判定（骨骼索引 + 骨骼名称）
