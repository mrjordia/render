[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-target](../README.md) / animationTrackTypeForProperty

# Function: animationTrackTypeForProperty()

> **animationTrackTypeForProperty**(`property`): [`ANIMATION_TRACK_TYPE`](../../../constant/enumerations/ANIMATION_TRACK_TYPE.md) \| `null`

Defined in: [src/animation/animation-target.ts:90](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-target.ts#L90)

骨骼属性名转旧的 TRS 枚举（用于 O(1) 骨骼通道索引）。

## Parameters

### property

`string`

属性名（translation / rotation / scale）

## Returns

[`ANIMATION_TRACK_TYPE`](../../../constant/enumerations/ANIMATION_TRACK_TYPE.md) \| `null`

对应轨道类型；非 TRS 属性返回 null
