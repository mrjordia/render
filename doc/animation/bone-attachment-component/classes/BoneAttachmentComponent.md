[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/bone-attachment-component](../README.md) / BoneAttachmentComponent

# Class: BoneAttachmentComponent

Defined in: [src/animation/bone-attachment-component.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone-attachment-component.ts#L25)

把实体附加到骨架的指定骨骼上（武器、饰品、挂点特效）。
由 AttachmentSystem 在 TransformSystem 之后同步。

## Extends

- [`Component`](../../../core/component/classes/Component.md)

## Constructors

### Constructor

> **new BoneAttachmentComponent**(`config?`): `BoneAttachmentComponent`

Defined in: [src/animation/bone-attachment-component.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone-attachment-component.ts#L31)

#### Parameters

##### config?

[`BoneAttachmentComponentConfig`](../interfaces/BoneAttachmentComponentConfig.md) = `{}`

#### Returns

`BoneAttachmentComponent`

#### Overrides

[`Component`](../../../core/component/classes/Component.md).[`constructor`](../../../core/component/classes/Component.md#constructor)

## Properties

### boneIndex

> **boneIndex**: `number`

Defined in: [src/animation/bone-attachment-component.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone-attachment-component.ts#L27)

***

### boneName

> **boneName**: `string` \| `null`

Defined in: [src/animation/bone-attachment-component.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone-attachment-component.ts#L26)

***

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/core/component.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L27)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`enabled`](../../../core/component/classes/Component.md#enabled)

***

### entity

> **entity**: [`Entity`](../../../core/entity/classes/Entity.md) \| `null` = `null`

Defined in: [src/core/component.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L26)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`entity`](../../../core/component/classes/Component.md#entity)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/component.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L23)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`id`](../../../core/component/classes/Component.md#id)

***

### name

> `readonly` **name**: `string`

Defined in: [src/core/component.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L24)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`name`](../../../core/component/classes/Component.md#name)

***

### offset

> `readonly` **offset**: [`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

Defined in: [src/animation/bone-attachment-component.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone-attachment-component.ts#L29)

***

### skeletonEntity

> **skeletonEntity**: [`Entity`](../../../core/entity/classes/Entity.md) \| `null`

Defined in: [src/animation/bone-attachment-component.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone-attachment-component.ts#L28)

***

### type

> `readonly` **type**: [`COMPONENT_TYPE`](../../../constant/enumerations/COMPONENT_TYPE.md)

Defined in: [src/core/component.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L25)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`type`](../../../core/component/classes/Component.md#type)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/component.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L46)

释放组件资源；由 Entity.destroy() 级联调用。
共享资源（geometry/material）默认不由组件销毁，由资产所有者负责。

#### Returns

`void`

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`destroy`](../../../core/component/classes/Component.md#destroy)

***

### onAttach()

> **onAttach**(`entity`): `void`

Defined in: [src/core/component.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L34)

#### Parameters

##### entity

[`Entity`](../../../core/entity/classes/Entity.md)

#### Returns

`void`

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`onAttach`](../../../core/component/classes/Component.md#onattach)

***

### onDetach()

> **onDetach**(): `void`

Defined in: [src/core/component.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L38)

#### Returns

`void`

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`onDetach`](../../../core/component/classes/Component.md#ondetach)

***

### resolveBoneIndex()

> **resolveBoneIndex**(`skeleton`): `number`

Defined in: [src/animation/bone-attachment-component.ts:60](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone-attachment-component.ts#L60)

解析骨骼索引；名称不存在时返回 -1

#### Parameters

##### skeleton

[`Skeleton`](../../skeleton/classes/Skeleton.md)

#### Returns

`number`

***

### setBone()

> **setBone**(`bone`): `void`

Defined in: [src/animation/bone-attachment-component.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone-attachment-component.ts#L45)

#### Parameters

##### bone

`string` \| `number`

#### Returns

`void`

***

### setOffset()

> **setOffset**(`offset`): `void`

Defined in: [src/animation/bone-attachment-component.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/bone-attachment-component.ts#L55)

#### Parameters

##### offset

[`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

#### Returns

`void`
