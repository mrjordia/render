[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/skeleton](../README.md) / Skeleton

# Class: Skeleton

Defined in: [src/animation/skeleton.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton.ts#L12)

骨架（Skeleton）：管理整套骨骼层级。

## Remarks

骨骼以数组存储，要求「父索引 < 自身索引」的拓扑（父先于子）顺序，
以便 `AnimationSystem` 按顺序累乘世界矩阵；可用 [Skeleton.validateBoneOrder](#validateboneorder) 校验。

## Constructors

### Constructor

> **new Skeleton**(): `Skeleton`

Defined in: [src/animation/skeleton.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton.ts#L25)

创建一个空骨架（无骨骼）。

#### Returns

`Skeleton`

## Properties

### bones

> **bones**: [`Bone`](../../bone/classes/Bone.md)[]

Defined in: [src/animation/skeleton.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton.ts#L14)

全部骨骼（要求父先于子的拓扑顺序）。

***

### rootBoneIndex

> **rootBoneIndex**: `number`

Defined in: [src/animation/skeleton.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton.ts#L16)

根骨骼索引（`-1` 表示未设置）。

***

### rootParentMatrices

> **rootParentMatrices**: [`Matrix44`](../../../math/matrix44/classes/Matrix44.md)[]

Defined in: [src/animation/skeleton.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton.ts#L22)

根骨骼的父空间矩阵，按骨骼索引存放。
用于把骨骼世界矩阵从“骨骼根父节点空间”转换到“蒙皮网格节点空间”。
非根骨骼项通常为单位矩阵；未设置时视为单位矩阵。

## Methods

### addBone()

> **addBone**(`bone`): `void`

Defined in: [src/animation/skeleton.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton.ts#L35)

追加一根骨骼。

#### Parameters

##### bone

[`Bone`](../../bone/classes/Bone.md)

待添加的骨骼（应保持父先于子的顺序）

#### Returns

`void`

***

### getBoneByIndex()

> **getBoneByIndex**(`idx`): [`Bone`](../../bone/classes/Bone.md) \| `null`

Defined in: [src/animation/skeleton.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton.ts#L53)

按索引查找骨骼。

#### Parameters

##### idx

`number`

骨骼索引

#### Returns

[`Bone`](../../bone/classes/Bone.md) \| `null`

对应骨骼；越界返回 null

***

### getBoneByName()

> **getBoneByName**(`name`): [`Bone`](../../bone/classes/Bone.md) \| `null`

Defined in: [src/animation/skeleton.ts:44](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton.ts#L44)

按名称查找骨骼。

#### Parameters

##### name

`string`

骨骼名称

#### Returns

[`Bone`](../../bone/classes/Bone.md) \| `null`

匹配的骨骼；未找到返回 null

***

### getBoneByNodeIndex()

> **getBoneByNodeIndex**(`nodeIndex`): [`Bone`](../../bone/classes/Bone.md) \| `null`

Defined in: [src/animation/skeleton.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton.ts#L62)

通过 glTF 节点索引查找骨骼。

#### Parameters

##### nodeIndex

`number`

glTF 节点索引

#### Returns

[`Bone`](../../bone/classes/Bone.md) \| `null`

匹配的骨骼；未找到返回 null

***

### getBoneCount()

> **getBoneCount**(): `number`

Defined in: [src/animation/skeleton.ts:70](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton.ts#L70)

骨骼数量。

#### Returns

`number`

骨骼总数

***

### validateBoneOrder()

> **validateBoneOrder**(): `boolean`

Defined in: [src/animation/skeleton.ts:80](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/skeleton.ts#L80)

校验骨骼是否按“父先于子”的拓扑顺序排列。
AnimationSystem 按数组顺序累乘世界矩阵，因此要求 parentIndex < index。
校验失败时仅告警，不自动重排（重排会使动画轨道中的骨骼索引失效）。

#### Returns

`boolean`

顺序合法返回 `true`，否则返回 `false`
