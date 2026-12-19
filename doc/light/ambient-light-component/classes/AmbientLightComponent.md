[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [light/ambient-light-component](../README.md) / AmbientLightComponent

# Class: AmbientLightComponent

Defined in: [src/light/ambient-light-component.ts:11](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/ambient-light-component.ts#L11)

环境光组件：无位置 / 方向的全局常亮光。

## Remarks

始终不投射阴影（`castShadow` 恒为 `false`）。

## Extends

- [`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md)

## Constructors

### Constructor

> **new AmbientLightComponent**(`config?`): `AmbientLightComponent`

Defined in: [src/light/abstract-light-component.ts:44](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/abstract-light-component.ts#L44)

#### Parameters

##### config?

`Partial`\<[`AbstractLightComponentConfig`](../../abstract-light-component/interfaces/AbstractLightComponentConfig.md)\> = `{}`

#### Returns

`AmbientLightComponent`

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`constructor`](../../abstract-light-component/classes/AbstractLightComponent.md#constructor)

## Properties

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/core/component.ts:27](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L27)

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`enabled`](../../abstract-light-component/classes/AbstractLightComponent.md#enabled)

***

### entity

> **entity**: [`Entity`](../../../core/entity/classes/Entity.md) \| `null` = `null`

Defined in: [src/core/component.ts:26](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L26)

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`entity`](../../abstract-light-component/classes/AbstractLightComponent.md#entity)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/component.ts:23](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L23)

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`id`](../../abstract-light-component/classes/AbstractLightComponent.md#id)

***

### lightType

> **lightType**: [`LIGHT_TYPE`](../../../constant/enumerations/LIGHT_TYPE.md) = `LIGHT_TYPE.AMBIENT`

Defined in: [src/light/ambient-light-component.ts:12](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/ambient-light-component.ts#L12)

灯光类型（由子类固定）。

#### Overrides

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`lightType`](../../abstract-light-component/classes/AbstractLightComponent.md#lighttype)

***

### name

> `readonly` **name**: `string`

Defined in: [src/core/component.ts:24](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L24)

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`name`](../../abstract-light-component/classes/AbstractLightComponent.md#name)

***

### type

> `readonly` **type**: [`COMPONENT_TYPE`](../../../constant/enumerations/COMPONENT_TYPE.md)

Defined in: [src/core/component.ts:25](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L25)

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`type`](../../abstract-light-component/classes/AbstractLightComponent.md#type)

## Accessors

### castShadow

#### Get Signature

> **get** **castShadow**(): `boolean`

Defined in: [src/light/ambient-light-component.ts:14](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/ambient-light-component.ts#L14)

是否投射阴影

##### Returns

`boolean`

#### Overrides

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`castShadow`](../../abstract-light-component/classes/AbstractLightComponent.md#castshadow)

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

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`color`](../../abstract-light-component/classes/AbstractLightComponent.md#color)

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

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`intensity`](../../abstract-light-component/classes/AbstractLightComponent.md#intensity)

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

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`minimizeByOnlyCaster`](../../abstract-light-component/classes/AbstractLightComponent.md#minimizebyonlycaster)

***

### shadowBias

#### Get Signature

> **get** **shadowBias**(): `number`

Defined in: [src/light/abstract-light-component.ts:60](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/abstract-light-component.ts#L60)

阴影深度偏移（bias）

##### Returns

`number`

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`shadowBias`](../../abstract-light-component/classes/AbstractLightComponent.md#shadowbias)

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

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`shadowDepthOffset`](../../abstract-light-component/classes/AbstractLightComponent.md#shadowdepthoffset)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/component.ts:46](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L46)

释放组件资源；由 Entity.destroy() 级联调用。
共享资源（geometry/material）默认不由组件销毁，由资产所有者负责。

#### Returns

`void`

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`destroy`](../../abstract-light-component/classes/AbstractLightComponent.md#destroy)

***

### getLightData()

> **getLightData**(`out`, `offset`, `linearizeColor?`): `void`

Defined in: [src/light/ambient-light-component.ts:19](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/ambient-light-component.ts#L19)

写入环境光数据（颜色 + 强度 + 位置，无方向）。

#### Parameters

##### out

`Float32Array`

##### offset

`number`

##### linearizeColor?

`boolean` = `false`

#### Returns

`void`

#### Overrides

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`getLightData`](../../abstract-light-component/classes/AbstractLightComponent.md#getlightdata)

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

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`onAttach`](../../abstract-light-component/classes/AbstractLightComponent.md#onattach)

***

### onDetach()

> **onDetach**(): `void`

Defined in: [src/core/component.ts:38](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L38)

#### Returns

`void`

#### Inherited from

[`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md).[`onDetach`](../../abstract-light-component/classes/AbstractLightComponent.md#ondetach)
