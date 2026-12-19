[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [light/abstract-light-component](../README.md) / AbstractLightComponent

# Abstract Class: AbstractLightComponent

Defined in: [src/light/abstract-light-component.ts:37](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/abstract-light-component.ts#L37)

灯光组件抽象基类。

## Remarks

各具体灯光（环境光 / 平行光 / 点光 / 聚光）共享颜色、强度、阴影开关等公共配置，
并通过 [AbstractLightComponent.getLightData](#getlightdata) 把自身数据写入灯光 UBO 的指定偏移处
（布局见 `light-in.wgsl`）。灯光由 `LightSystem` 每帧收集、排序后上传。

## Extends

- [`Component`](../../../core/component/classes/Component.md)

## Extended by

- [`AmbientLightComponent`](../../ambient-light-component/classes/AmbientLightComponent.md)
- [`DirectionalLightComponent`](../../directional-light-component/classes/DirectionalLightComponent.md)
- [`PointLightComponent`](../../point-light-component/classes/PointLightComponent.md)
- [`SpotLightComponent`](../../spot-light-component/classes/SpotLightComponent.md)

## Constructors

### Constructor

> **new AbstractLightComponent**(`config?`): `AbstractLightComponent`

Defined in: [src/light/abstract-light-component.ts:44](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/abstract-light-component.ts#L44)

#### Parameters

##### config?

`Partial`\<[`AbstractLightComponentConfig`](../interfaces/AbstractLightComponentConfig.md)\> = `{}`

#### Returns

`AbstractLightComponent`

#### Overrides

[`Component`](../../../core/component/classes/Component.md).[`constructor`](../../../core/component/classes/Component.md#constructor)

## Properties

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/core/component.ts:27](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L27)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`enabled`](../../../core/component/classes/Component.md#enabled)

***

### entity

> **entity**: [`Entity`](../../../core/entity/classes/Entity.md) \| `null` = `null`

Defined in: [src/core/component.ts:26](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L26)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`entity`](../../../core/component/classes/Component.md#entity)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/component.ts:23](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L23)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`id`](../../../core/component/classes/Component.md#id)

***

### lightType

> `abstract` **lightType**: [`LIGHT_TYPE`](../../../constant/enumerations/LIGHT_TYPE.md)

Defined in: [src/light/abstract-light-component.ts:39](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/abstract-light-component.ts#L39)

灯光类型（由子类固定）。

***

### name

> `readonly` **name**: `string`

Defined in: [src/core/component.ts:24](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L24)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`name`](../../../core/component/classes/Component.md#name)

***

### type

> `readonly` **type**: [`COMPONENT_TYPE`](../../../constant/enumerations/COMPONENT_TYPE.md)

Defined in: [src/core/component.ts:25](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L25)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`type`](../../../core/component/classes/Component.md#type)

## Accessors

### castShadow

#### Get Signature

> **get** **castShadow**(): `boolean`

Defined in: [src/light/abstract-light-component.ts:65](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/abstract-light-component.ts#L65)

是否投射阴影

##### Returns

`boolean`

***

### color

#### Get Signature

> **get** **color**(): [`Color3`](../../../math/color3/classes/Color3.md)

Defined in: [src/light/abstract-light-component.ts:70](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/abstract-light-component.ts#L70)

灯光颜色（读取引用；写入时拷贝到内部实例）

##### Returns

[`Color3`](../../../math/color3/classes/Color3.md)

#### Set Signature

> **set** **color**(`color`): `void`

Defined in: [src/light/abstract-light-component.ts:74](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/abstract-light-component.ts#L74)

##### Parameters

###### color

[`Color3`](../../../math/color3/classes/Color3.md)

##### Returns

`void`

***

### intensity

#### Get Signature

> **get** **intensity**(): `number`

Defined in: [src/light/abstract-light-component.ts:79](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/abstract-light-component.ts#L79)

光照强度（设置时同步内部 π 缩放值）

##### Returns

`number`

#### Set Signature

> **set** **intensity**(`intensity`): `void`

Defined in: [src/light/abstract-light-component.ts:83](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/abstract-light-component.ts#L83)

##### Parameters

###### intensity

`number`

##### Returns

`void`

***

### minimizeByOnlyCaster

#### Get Signature

> **get** **minimizeByOnlyCaster**(): `boolean`

Defined in: [src/light/abstract-light-component.ts:98](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/abstract-light-component.ts#L98)

是否仅在存在投射者时启用阴影（优化）

##### Returns

`boolean`

#### Set Signature

> **set** **minimizeByOnlyCaster**(`val`): `void`

Defined in: [src/light/abstract-light-component.ts:102](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/abstract-light-component.ts#L102)

##### Parameters

###### val

`boolean`

##### Returns

`void`

***

### shadowBias

#### Get Signature

> **get** **shadowBias**(): `number`

Defined in: [src/light/abstract-light-component.ts:60](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/abstract-light-component.ts#L60)

阴影深度偏移（bias）

##### Returns

`number`

***

### shadowDepthOffset

#### Get Signature

> **get** **shadowDepthOffset**(): `number`

Defined in: [src/light/abstract-light-component.ts:89](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/abstract-light-component.ts#L89)

阴影深度偏移量（用于稳定阴影贴图采样）

##### Returns

`number`

#### Set Signature

> **set** **shadowDepthOffset**(`offset`): `void`

Defined in: [src/light/abstract-light-component.ts:93](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/abstract-light-component.ts#L93)

##### Parameters

###### offset

`number`

##### Returns

`void`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/component.ts:46](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L46)

释放组件资源；由 Entity.destroy() 级联调用。
共享资源（geometry/material）默认不由组件销毁，由资产所有者负责。

#### Returns

`void`

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`destroy`](../../../core/component/classes/Component.md#destroy)

***

### getLightData()

> `abstract` **getLightData**(`out`, `offset`, `linearizeColor?`): `void`

Defined in: [src/light/abstract-light-component.ts:112](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/abstract-light-component.ts#L112)

将灯光数据写入 UBO。

#### Parameters

##### out

`Float32Array`

目标浮点数组（灯光 UBO 缓冲视图）

##### offset

`number`

本灯数据起始偏移（float 下标）

##### linearizeColor?

`boolean`

是否把 sRGB 颜色转换为线性（新颜色管线开启）

#### Returns

`void`

***

### onAttach()

> **onAttach**(`entity`): `void`

Defined in: [src/core/component.ts:34](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L34)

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

Defined in: [src/core/component.ts:38](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L38)

#### Returns

`void`

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`onDetach`](../../../core/component/classes/Component.md#ondetach)
