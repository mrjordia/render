[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-layer](../README.md) / AnimationLayer

# Class: AnimationLayer

Defined in: [src/animation/animation-layer.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-layer.ts#L32)

AnimationLayer：动画分层，例如基础动作层 + 上半身叠加层
NORMAL 层会按权重把层内动画姿态混合到当前姿态；
ADDITIVE 层会把层内动画相对绑定姿态的差值叠加到当前姿态。

## Constructors

### Constructor

> **new AnimationLayer**(`config`): `AnimationLayer`

Defined in: [src/animation/animation-layer.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-layer.ts#L39)

#### Parameters

##### config

[`AnimationLayerConfig`](../interfaces/AnimationLayerConfig.md)

#### Returns

`AnimationLayer`

## Properties

### blendMode

> **blendMode**: [`ANIMATION_BLEND_MODE`](../../../constant/enumerations/ANIMATION_BLEND_MODE.md)

Defined in: [src/animation/animation-layer.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-layer.ts#L35)

***

### name

> `readonly` **name**: `string`

Defined in: [src/animation/animation-layer.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-layer.ts#L33)

***

### order

> **order**: `number`

Defined in: [src/animation/animation-layer.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-layer.ts#L36)

***

### weight

> **weight**: `number`

Defined in: [src/animation/animation-layer.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-layer.ts#L34)

## Accessors

### boneMask

#### Get Signature

> **get** **boneMask**(): [`AnimationBoneMask`](../type-aliases/AnimationBoneMask.md) \| `null`

Defined in: [src/animation/animation-layer.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-layer.ts#L47)

##### Returns

[`AnimationBoneMask`](../type-aliases/AnimationBoneMask.md) \| `null`

## Methods

### affectsBone()

> **affectsBone**(`boneIndex`, `boneName`): `boolean`

Defined in: [src/animation/animation-layer.ts:101](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-layer.ts#L101)

判断指定骨骼是否受本层影响

#### Parameters

##### boneIndex

`number`

##### boneName

`string`

#### Returns

`boolean`

***

### clearBoneMask()

> **clearBoneMask**(): `this`

Defined in: [src/animation/animation-layer.ts:95](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-layer.ts#L95)

清空骨骼遮罩，恢复为影响全部骨骼

#### Returns

`this`

***

### maskBone()

> **maskBone**(...`boneIndices`): `this`

Defined in: [src/animation/animation-layer.ts:58](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-layer.ts#L58)

追加需要遮罩的骨骼索引（会覆盖函数形式的遮罩）

#### Parameters

##### boneIndices

...`number`[]

#### Returns

`this`

***

### maskBoneAndDescendants()

> **maskBoneAndDescendants**(`bones`, `rootBoneIndex`): `this`

Defined in: [src/animation/animation-layer.ts:77](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-layer.ts#L77)

遮罩某根骨骼及其全部子骨骼，适合“上半身挥手”这类需求

#### Parameters

##### bones

readonly `object`[]

骨骼数组（Skeleton.bones）

##### rootBoneIndex

`number`

根骨骼索引

#### Returns

`this`

***

### setBoneMask()

> **setBoneMask**(`mask`): `this`

Defined in: [src/animation/animation-layer.ts:52](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-layer.ts#L52)

设置骨骼遮罩，传 null 表示影响全部骨骼

#### Parameters

##### mask

`number`[] \| `Set`\<`number`\> \| ((`boneIndex`, `boneName`) => `boolean`) \| `null`

#### Returns

`this`

***

### unmaskBone()

> **unmaskBone**(`boneIndex`): `this`

Defined in: [src/animation/animation-layer.ts:65](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-layer.ts#L65)

取消单个骨骼的遮罩

#### Parameters

##### boneIndex

`number`

#### Returns

`this`
