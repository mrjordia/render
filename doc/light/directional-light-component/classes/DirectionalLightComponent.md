[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [light/directional-light-component](../README.md) / DirectionalLightComponent

# Class: DirectionalLightComponent

Defined in: [src/light/directional-light-component.ts:26](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/light/directional-light-component.ts#L26)

平行光组件（方向光，如太阳）。

## Remarks

仅以方向定义光照（无位置衰减）；支持级联阴影（CSM）。

## Extends

- [`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md)

## Constructors

### Constructor

> **new DirectionalLightComponent**(`config?`): `DirectionalLightComponent`

Defined in: [src/light/directional-light-component.ts:29](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/light/directional-light-component.ts#L29)

#### Parameters

##### config?

`Partial`\<[`DirectionalLightComponentConfig`](../interfaces/DirectionalLightComponentConfig.md)\> = `{}`

#### Returns

`DirectionalLightComponent`

#### Overrides

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`constructor`](../../abstract-light-component/classes/AbstractLightComponent.md#constructor)

## Properties

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/core/component.ts:27](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/component.ts#L27)

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`enabled`](../../abstract-light-component/classes/AbstractLightComponent.md#enabled)

***

### entity

> **entity**: [`Entity`](../../../core/entity/classes/Entity.md) \| `null` = `null`

Defined in: [src/core/component.ts:26](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/component.ts#L26)

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`entity`](../../abstract-light-component/classes/AbstractLightComponent.md#entity)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/component.ts:23](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/component.ts#L23)

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`id`](../../abstract-light-component/classes/AbstractLightComponent.md#id)

***

### lightType

> **lightType**: [`LIGHT_TYPE`](../../../constant/enumerations/LIGHT_TYPE.md) = `LIGHT_TYPE.DIRECTIONAL`

Defined in: [src/light/directional-light-component.ts:27](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/light/directional-light-component.ts#L27)

灯光类型（由子类固定）。

#### Overrides

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`lightType`](../../abstract-light-component/classes/AbstractLightComponent.md#lighttype)

***

### name

> `readonly` **name**: `string`

Defined in: [src/core/component.ts:24](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/component.ts#L24)

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`name`](../../abstract-light-component/classes/AbstractLightComponent.md#name)

***

### type

> `readonly` **type**: [`COMPONENT_TYPE`](../../../constant/enumerations/COMPONENT_TYPE.md)

Defined in: [src/core/component.ts:25](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/component.ts#L25)

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`type`](../../abstract-light-component/classes/AbstractLightComponent.md#type)

## Accessors

### cascadeCount

#### Get Signature

> **get** **cascadeCount**(): `number`

Defined in: [src/light/directional-light-component.ts:49](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/light/directional-light-component.ts#L49)

级联阴影级数（设置时钳制到 1..4）

##### Returns

`number`

#### Set Signature

> **set** **cascadeCount**(`value`): `void`

Defined in: [src/light/directional-light-component.ts:53](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/light/directional-light-component.ts#L53)

##### Parameters

###### value

`number`

##### Returns

`void`

***

### cascadeSplitLambda

#### Get Signature

> **get** **cascadeSplitLambda**(): `number`

Defined in: [src/light/directional-light-component.ts:58](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/light/directional-light-component.ts#L58)

级联分割 λ 系数（设置时钳制到 0..1）

##### Returns

`number`

#### Set Signature

> **set** **cascadeSplitLambda**(`value`): `void`

Defined in: [src/light/directional-light-component.ts:62](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/light/directional-light-component.ts#L62)

##### Parameters

###### value

`number`

##### Returns

`void`

***

### castShadow

#### Get Signature

> **get** **castShadow**(): `boolean`

Defined in: [src/light/abstract-light-component.ts:65](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/light/abstract-light-component.ts#L65)

是否投射阴影

##### Returns

`boolean`

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`castShadow`](../../abstract-light-component/classes/AbstractLightComponent.md#castshadow)

***

### color

#### Get Signature

> **get** **color**(): [`Color3`](../../../math/color3/classes/Color3.md)

Defined in: [src/light/abstract-light-component.ts:70](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/light/abstract-light-component.ts#L70)

灯光颜色（读取引用；写入时拷贝到内部实例）

##### Returns

[`Color3`](../../../math/color3/classes/Color3.md)

#### Set Signature

> **set** **color**(`color`): `void`

Defined in: [src/light/abstract-light-component.ts:74](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/light/abstract-light-component.ts#L74)

##### Parameters

###### color

[`Color3`](../../../math/color3/classes/Color3.md)

##### Returns

`void`

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`color`](../../abstract-light-component/classes/AbstractLightComponent.md#color)

***

### direction

#### Get Signature

> **get** **direction**(): [`Vector3`](../../../math/vector3/classes/Vector3.md)

Defined in: [src/light/directional-light-component.ts:40](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/light/directional-light-component.ts#L40)

光照方向（读写；写入会归一化）

##### Returns

[`Vector3`](../../../math/vector3/classes/Vector3.md)

#### Set Signature

> **set** **direction**(`direction`): `void`

Defined in: [src/light/directional-light-component.ts:44](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/light/directional-light-component.ts#L44)

##### Parameters

###### direction

[`Vector3`](../../../math/vector3/classes/Vector3.md)

##### Returns

`void`

***

### intensity

#### Get Signature

> **get** **intensity**(): `number`

Defined in: [src/light/abstract-light-component.ts:79](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/light/abstract-light-component.ts#L79)

光照强度（设置时同步内部 π 缩放值）

##### Returns

`number`

#### Set Signature

> **set** **intensity**(`intensity`): `void`

Defined in: [src/light/abstract-light-component.ts:83](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/light/abstract-light-component.ts#L83)

##### Parameters

###### intensity

`number`

##### Returns

`void`

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`intensity`](../../abstract-light-component/classes/AbstractLightComponent.md#intensity)

***

### minimizeByOnlyCaster

#### Get Signature

> **get** **minimizeByOnlyCaster**(): `boolean`

Defined in: [src/light/abstract-light-component.ts:98](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/light/abstract-light-component.ts#L98)

是否仅在存在投射者时启用阴影（优化）

##### Returns

`boolean`

#### Set Signature

> **set** **minimizeByOnlyCaster**(`val`): `void`

Defined in: [src/light/abstract-light-component.ts:102](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/light/abstract-light-component.ts#L102)

##### Parameters

###### val

`boolean`

##### Returns

`void`

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`minimizeByOnlyCaster`](../../abstract-light-component/classes/AbstractLightComponent.md#minimizebyonlycaster)

***

### shadowBias

#### Get Signature

> **get** **shadowBias**(): `number`

Defined in: [src/light/abstract-light-component.ts:60](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/light/abstract-light-component.ts#L60)

阴影深度偏移（bias）

##### Returns

`number`

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`shadowBias`](../../abstract-light-component/classes/AbstractLightComponent.md#shadowbias)

***

### shadowDepthOffset

#### Get Signature

> **get** **shadowDepthOffset**(): `number`

Defined in: [src/light/abstract-light-component.ts:89](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/light/abstract-light-component.ts#L89)

阴影深度偏移量（用于稳定阴影贴图采样）

##### Returns

`number`

#### Set Signature

> **set** **shadowDepthOffset**(`offset`): `void`

Defined in: [src/light/abstract-light-component.ts:93](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/light/abstract-light-component.ts#L93)

##### Parameters

###### offset

`number`

##### Returns

`void`

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`shadowDepthOffset`](../../abstract-light-component/classes/AbstractLightComponent.md#shadowdepthoffset)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/component.ts:46](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/component.ts#L46)

释放组件资源；由 Entity.destroy() 级联调用。
共享资源（geometry/material）默认不由组件销毁，由资产所有者负责。

#### Returns

`void`

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`destroy`](../../abstract-light-component/classes/AbstractLightComponent.md#destroy)

***

### getLightData()

> **getLightData**(`out`, `offset`, `linearizeColor?`): `void`

Defined in: [src/light/directional-light-component.ts:66](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/light/directional-light-component.ts#L66)

将灯光数据写入 UBO。

#### Parameters

##### out

`Float32Array`

目标浮点数组（灯光 UBO 缓冲视图）

##### offset

`number`

本灯数据起始偏移（float 下标）

##### linearizeColor?

`boolean` = `false`

是否把 sRGB 颜色转换为线性（新颜色管线开启）

#### Returns

`void`

#### Overrides

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`getLightData`](../../abstract-light-component/classes/AbstractLightComponent.md#getlightdata)

***

### onAttach()

> **onAttach**(`entity`): `void`

Defined in: [src/core/component.ts:34](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/component.ts#L34)

#### Parameters

##### entity

[`Entity`](../../../core/entity/classes/Entity.md)

#### Returns

`void`

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`onAttach`](../../abstract-light-component/classes/AbstractLightComponent.md#onattach)

***

### onDetach()

> **onDetach**(): `void`

Defined in: [src/core/component.ts:38](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/component.ts#L38)

#### Returns

`void`

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`onDetach`](../../abstract-light-component/classes/AbstractLightComponent.md#ondetach)
