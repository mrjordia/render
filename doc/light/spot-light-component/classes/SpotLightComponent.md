[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [light/spot-light-component](../README.md) / SpotLightComponent

# Class: SpotLightComponent

Defined in: [src/light/spot-light-component.ts:35](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/spot-light-component.ts#L35)

聚光灯。

数据布局复用 `LightIn` 的前 23 个 float（`light-in.wgsl` 顶部有完整偏移表）：
 - `dirOrPosAndW` 存**世界位置**；
 - `spotDirAndCos` 存**世界方向 xyz + 内锥 cos**；
 - `spotOuterCos` 存外锥 cos。

方向取实体世界矩阵的 **-Z 轴**（与相机 forward 约定一致），
因此旋转实体即可改变照射方向，无需额外配置项。

**v1 不支持聚光阴影**：`castShadow` 恒为 `false`，构造时传 `true` 会告警
（不能静默 —— 否则会变成"看起来支持但不生效"）。

## Extends

- [`AbstractLightComponent`](../../abstract-light-component/classes/AbstractLightComponent.md)

## Constructors

### Constructor

> **new SpotLightComponent**(`config?`): `SpotLightComponent`

Defined in: [src/light/spot-light-component.ts:40](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/spot-light-component.ts#L40)

#### Parameters

##### config?

`Partial`\<[`SpotLightComponentConfig`](../interfaces/SpotLightComponentConfig.md)\> = `{}`

#### Returns

`SpotLightComponent`

#### Overrides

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

> **lightType**: [`LIGHT_TYPE`](../../../constant/enumerations/LIGHT_TYPE.md) = `LIGHT_TYPE.SPOT`

Defined in: [src/light/spot-light-component.ts:36](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/spot-light-component.ts#L36)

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

Defined in: [src/light/spot-light-component.ts:55](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/spot-light-component.ts#L55)

v1 不支持聚光阴影，恒为 false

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

### innerAngle

#### Get Signature

> **get** **innerAngle**(): `number`

Defined in: [src/light/spot-light-component.ts:69](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/spot-light-component.ts#L69)

内锥半角（弧度）

##### Returns

`number`

#### Set Signature

> **set** **innerAngle**(`angle`): `void`

Defined in: [src/light/spot-light-component.ts:73](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/spot-light-component.ts#L73)

##### Parameters

###### angle

`number`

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

### outerAngle

#### Get Signature

> **get** **outerAngle**(): `number`

Defined in: [src/light/spot-light-component.ts:78](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/spot-light-component.ts#L78)

外锥半角（弧度）

##### Returns

`number`

#### Set Signature

> **set** **outerAngle**(`angle`): `void`

Defined in: [src/light/spot-light-component.ts:82](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/spot-light-component.ts#L82)

##### Parameters

###### angle

`number`

##### Returns

`void`

***

### range

#### Get Signature

> **get** **range**(): `number`

Defined in: [src/light/spot-light-component.ts:60](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/spot-light-component.ts#L60)

光照范围（世界单位）

##### Returns

`number`

#### Set Signature

> **set** **range**(`range`): `void`

Defined in: [src/light/spot-light-component.ts:64](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/spot-light-component.ts#L64)

##### Parameters

###### range

`number`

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

Defined in: [src/light/spot-light-component.ts:86](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/light/spot-light-component.ts#L86)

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
