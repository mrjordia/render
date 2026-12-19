[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/system/camera-system](../README.md) / CameraSystem

# Class: CameraSystem

Defined in: [src/core/system/camera-system.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/camera-system.ts#L24)

相机系统：按需更新相机矩阵与视锥（在变换系统之后执行）。

## Extends

- [`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md)

## Constructors

### Constructor

> **new CameraSystem**(): `CameraSystem`

Defined in: [src/core/system/camera-system.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/camera-system.ts#L42)

#### Returns

`CameraSystem`

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`constructor`](../../abstract-system/classes/AbstractSystem.md#constructor)

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/core/system/abstract-system.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/abstract-system.ts#L12)

#### Inherited from

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`id`](../../abstract-system/classes/AbstractSystem.md#id)

***

### priority

> `readonly` **priority**: `number` = `SYSTEM_PRIORITY.CAMERA`

Defined in: [src/core/system/camera-system.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/camera-system.ts#L27)

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`priority`](../../abstract-system/classes/AbstractSystem.md#priority)

***

### type

> `readonly` **type**: [`CAMERA`](../../../../constant/enumerations/SYSTEM_TYPE.md#camera) = `SYSTEM_TYPE.CAMERA`

Defined in: [src/core/system/camera-system.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/camera-system.ts#L26)

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`type`](../../abstract-system/classes/AbstractSystem.md#type)

## Accessors

### bindGroup

#### Get Signature

> **get** **bindGroup**(): `GPUBindGroup`

Defined in: [src/core/system/camera-system.ts:135](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/camera-system.ts#L135)

##### Returns

`GPUBindGroup`

***

### bindGroupLayout

#### Get Signature

> **get** **bindGroupLayout**(): `GPUBindGroupLayout`

Defined in: [src/core/system/camera-system.ts:139](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/camera-system.ts#L139)

##### Returns

`GPUBindGroupLayout`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/system/camera-system.ts:143](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/camera-system.ts#L143)

#### Returns

`void`

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`destroy`](../../abstract-system/classes/AbstractSystem.md#destroy)

***

### render()?

> `optional` **render**(`entities`, `viewport?`): `void`

Defined in: [src/core/system/abstract-system.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/abstract-system.ts#L29)

#### Parameters

##### entities

[`Entity`](../../../entity/classes/Entity.md)[]

##### viewport?

[`Viewport`](../../../viewport/classes/Viewport.md)

#### Returns

`void`

#### Inherited from

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`render`](../../abstract-system/classes/AbstractSystem.md#render)

***

### update()

> **update**(`_delta`, `entities`): `void`

Defined in: [src/core/system/camera-system.ts:120](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/camera-system.ts#L120)

#### Parameters

##### \_delta

`number`

##### entities

[`Entity`](../../../entity/classes/Entity.md)[]

场景根实体

#### Returns

`void`

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`update`](../../abstract-system/classes/AbstractSystem.md#update)

***

### updateData()

> **updateData**(`camera`, `fog?`, `colorManagement?`): `void`

Defined in: [src/core/system/camera-system.ts:99](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/camera-system.ts#L99)

更新相机矩阵与雾参数。

#### Parameters

##### camera

[`AbstractCameraComponent`](../../../../camera/abstract-camera-component/classes/AbstractCameraComponent.md)

##### fog?

[`Nullable`](../../../../util/nullable/type-aliases/Nullable.md)\<[`FogConfig`](../../../scene/interfaces/FogConfig.md)\> = `null`

已解析的生效雾配置（视口覆盖优先）；null 表示关闭雾

##### colorManagement?

[`ResolvedColorManagementConfig`](../../../../color/color-management/type-aliases/ResolvedColorManagementConfig.md) = `DEFAULT_COLOR_MANAGEMENT`

#### Returns

`void`
