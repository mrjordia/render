[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [core/transform-component](../README.md) / TransformComponent

# Class: TransformComponent

Defined in: [src/core/transform-component.ts:17](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/transform-component.ts#L17)

变换组件：维护实体的本地 TRS（position / rotation / scale）与世界矩阵。

## Remarks

- 本地矩阵由 TRS 合成（`Algebra.ComposeMat44`），世界矩阵 = 父世界矩阵 × 本地矩阵；
- 每帧由 `TransformSystem` 调用 [TransformComponent.updateWorldMatrix](#updateworldmatrix) 更新；
- `worldVersion` 每次真正重算世界矩阵时自增，供相机 / 挂点等跟随者做变更检测。

## Extends

- [`Component`](../../component/classes/Component.md)

## Constructors

### Constructor

> **new TransformComponent**(): `TransformComponent`

Defined in: [src/core/transform-component.ts:34](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/transform-component.ts#L34)

#### Returns

`TransformComponent`

#### Overrides

[`Component`](../../component/classes/Component.md).[`constructor`](../../component/classes/Component.md#constructor)

## Properties

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/core/component.ts:27](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/component.ts#L27)

#### Inherited from

[`ParticleGpuEmitterComponent`](../../../particle/particle-gpu-emitter-component/classes/ParticleGpuEmitterComponent.md).[`enabled`](../../../particle/particle-gpu-emitter-component/classes/ParticleGpuEmitterComponent.md#enabled)

***

### entity

> **entity**: [`Entity`](../../entity/classes/Entity.md) \| `null` = `null`

Defined in: [src/core/component.ts:26](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/component.ts#L26)

#### Inherited from

[`ParticleMeshEmitterComponent`](../../../particle/particle-mesh-emitter-component/classes/ParticleMeshEmitterComponent.md).[`entity`](../../../particle/particle-mesh-emitter-component/classes/ParticleMeshEmitterComponent.md#entity)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/component.ts:23](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/component.ts#L23)

#### Inherited from

[`ParticleGpuEmitterComponent`](../../../particle/particle-gpu-emitter-component/classes/ParticleGpuEmitterComponent.md).[`id`](../../../particle/particle-gpu-emitter-component/classes/ParticleGpuEmitterComponent.md#id)

***

### name

> `readonly` **name**: `string`

Defined in: [src/core/component.ts:24](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/component.ts#L24)

#### Inherited from

[`Component`](../../component/classes/Component.md).[`name`](../../component/classes/Component.md#name)

***

### needUpdate

> **needUpdate**: `boolean` = `true`

Defined in: [src/core/transform-component.ts:27](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/transform-component.ts#L27)

***

### type

> `readonly` **type**: [`COMPONENT_TYPE`](../../../constant/enumerations/COMPONENT_TYPE.md)

Defined in: [src/core/component.ts:25](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/component.ts#L25)

#### Inherited from

[`Component`](../../component/classes/Component.md).[`type`](../../component/classes/Component.md#type)

## Accessors

### localMatrix

#### Get Signature

> **get** **localMatrix**(): [`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

Defined in: [src/core/transform-component.ts:78](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/transform-component.ts#L78)

##### Returns

[`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

#### Set Signature

> **set** **localMatrix**(`value`): `void`

Defined in: [src/core/transform-component.ts:82](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/transform-component.ts#L82)

##### Parameters

###### value

[`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

##### Returns

`void`

***

### position

#### Get Signature

> **get** **position**(): [`Vector3`](../../../math/vector3/classes/Vector3.md)

Defined in: [src/core/transform-component.ts:38](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/transform-component.ts#L38)

##### Returns

[`Vector3`](../../../math/vector3/classes/Vector3.md)

#### Set Signature

> **set** **position**(`value`): `void`

Defined in: [src/core/transform-component.ts:42](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/transform-component.ts#L42)

##### Parameters

###### value

[`Vector3`](../../../math/vector3/classes/Vector3.md)

##### Returns

`void`

***

### rotation

#### Get Signature

> **get** **rotation**(): [`Quaternion`](../../../math/quaternion/classes/Quaternion.md)

Defined in: [src/core/transform-component.ts:47](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/transform-component.ts#L47)

##### Returns

[`Quaternion`](../../../math/quaternion/classes/Quaternion.md)

#### Set Signature

> **set** **rotation**(`value`): `void`

Defined in: [src/core/transform-component.ts:51](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/transform-component.ts#L51)

##### Parameters

###### value

[`Quaternion`](../../../math/quaternion/classes/Quaternion.md)

##### Returns

`void`

***

### scale

#### Get Signature

> **get** **scale**(): [`Vector3`](../../../math/vector3/classes/Vector3.md)

Defined in: [src/core/transform-component.ts:56](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/transform-component.ts#L56)

##### Returns

[`Vector3`](../../../math/vector3/classes/Vector3.md)

#### Set Signature

> **set** **scale**(`value`): `void`

Defined in: [src/core/transform-component.ts:60](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/transform-component.ts#L60)

##### Parameters

###### value

[`Vector3`](../../../math/vector3/classes/Vector3.md)

##### Returns

`void`

***

### worldMatrix

#### Get Signature

> **get** **worldMatrix**(): [`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

Defined in: [src/core/transform-component.ts:65](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/transform-component.ts#L65)

##### Returns

[`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

***

### worldVersion

#### Get Signature

> **get** **worldVersion**(): `number`

Defined in: [src/core/transform-component.ts:74](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/transform-component.ts#L74)

世界矩阵版本号：每次真正重算 worldMatrix 时自增。
供 Camera/Attachment 等"跟随世界矩阵"的消费者做变更检测，
避免依赖 needUpdate（它会被 TransformSystem 在相机系统之前清除）。

##### Returns

`number`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/component.ts:46](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/component.ts#L46)

释放组件资源；由 Entity.destroy() 级联调用。
共享资源（geometry/material）默认不由组件销毁，由资产所有者负责。

#### Returns

`void`

#### Inherited from

[`Component`](../../component/classes/Component.md).[`destroy`](../../component/classes/Component.md#destroy)

***

### getWorldPosition()

> **getWorldPosition**(`out?`): [`Vector3`](../../../math/vector3/classes/Vector3.md)

Defined in: [src/core/transform-component.ts:93](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/transform-component.ts#L93)

#### Parameters

##### out?

[`Vector3`](../../../math/vector3/classes/Vector3.md)

#### Returns

[`Vector3`](../../../math/vector3/classes/Vector3.md)

***

### getWorldRotation()

> **getWorldRotation**(`out?`): [`Quaternion`](../../../math/quaternion/classes/Quaternion.md)

Defined in: [src/core/transform-component.ts:99](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/transform-component.ts#L99)

#### Parameters

##### out?

[`Quaternion`](../../../math/quaternion/classes/Quaternion.md)

#### Returns

[`Quaternion`](../../../math/quaternion/classes/Quaternion.md)

***

### getWorldScale()

> **getWorldScale**(`out?`): [`Vector3`](../../../math/vector3/classes/Vector3.md)

Defined in: [src/core/transform-component.ts:87](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/transform-component.ts#L87)

#### Parameters

##### out?

[`Vector3`](../../../math/vector3/classes/Vector3.md)

#### Returns

[`Vector3`](../../../math/vector3/classes/Vector3.md)

***

### onAttach()

> **onAttach**(`entity`): `void`

Defined in: [src/core/component.ts:34](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/component.ts#L34)

#### Parameters

##### entity

[`Entity`](../../entity/classes/Entity.md)

#### Returns

`void`

#### Inherited from

[`Component`](../../component/classes/Component.md).[`onAttach`](../../component/classes/Component.md#onattach)

***

### onDetach()

> **onDetach**(): `void`

Defined in: [src/core/component.ts:38](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/component.ts#L38)

#### Returns

`void`

#### Inherited from

[`Component`](../../component/classes/Component.md).[`onDetach`](../../component/classes/Component.md#ondetach)

***

### updateWorldMatrix()

> **updateWorldMatrix**(`parentWorldMatrix?`): `void`

Defined in: [src/core/transform-component.ts:105](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/transform-component.ts#L105)

#### Parameters

##### parentWorldMatrix?

[`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

#### Returns

`void`
