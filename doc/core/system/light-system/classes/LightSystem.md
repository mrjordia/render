[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/system/light-system](../README.md) / LightSystem

# Class: LightSystem

Defined in: [src/core/system/light-system.ts:70](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L70)

灯光系统：收集、排序、打包灯光与环境（IBL）数据并上传 UBO，并做灯光预算选择。

## Extends

- [`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md)

## Constructors

### Constructor

> **new LightSystem**(): `LightSystem`

Defined in: [src/core/system/light-system.ts:135](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L135)

#### Returns

`LightSystem`

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`constructor`](../../abstract-system/classes/AbstractSystem.md#constructor)

## Properties

### currentLights

> **currentLights**: [`AbstractLightComponent`](../../../../light/abstract-light-component/classes/AbstractLightComponent.md)[] = `[]`

Defined in: [src/core/system/light-system.ts:74](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L74)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/system/abstract-system.ts:12](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/abstract-system.ts#L12)

#### Inherited from

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`id`](../../abstract-system/classes/AbstractSystem.md#id)

***

### priority

> `readonly` **priority**: [`LIGHT`](../../../../constant/enumerations/SYSTEM_PRIORITY.md#light) = `SYSTEM_PRIORITY.LIGHT`

Defined in: [src/core/system/light-system.ts:72](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L72)

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`priority`](../../abstract-system/classes/AbstractSystem.md#priority)

***

### selectionHysteresis

> **selectionHysteresis**: `number` = `0.1`

Defined in: [src/core/system/light-system.ts:130](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L130)

迟滞系数（0 ~ 1）：上一帧入选的灯打分乘以 `1 + selectionHysteresis`

***

### type

> `readonly` **type**: [`LIGHT`](../../../../constant/enumerations/SYSTEM_TYPE.md#light) = `SYSTEM_TYPE.LIGHT`

Defined in: [src/core/system/light-system.ts:71](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L71)

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`type`](../../abstract-system/classes/AbstractSystem.md#type)

## Accessors

### bindGroup

#### Get Signature

> **get** **bindGroup**(): `GPUBindGroup`

Defined in: [src/core/system/light-system.ts:574](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L574)

##### Returns

`GPUBindGroup`

***

### bindGroupLayout

#### Get Signature

> **get** **bindGroupLayout**(): `GPUBindGroupLayout`

Defined in: [src/core/system/light-system.ts:578](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L578)

##### Returns

`GPUBindGroupLayout`

***

### environment

#### Get Signature

> **get** **environment**(): [`Nullable`](../../../../util/nullable/type-aliases/Nullable.md)\<[`EnvironmentBinding`](../interfaces/EnvironmentBinding.md)\>

Defined in: [src/core/system/light-system.ts:422](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L422)

当前环境（只读，诊断用）。

##### Returns

[`Nullable`](../../../../util/nullable/type-aliases/Nullable.md)\<[`EnvironmentBinding`](../interfaces/EnvironmentBinding.md)\>

***

### environmentRotation

#### Get Signature

> **get** **environmentRotation**(): `number`

Defined in: [src/core/system/light-system.ts:417](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L417)

当前环境旋转（弧度，绕 +Y）。

##### Returns

`number`

***

### selectedLights

#### Get Signature

> **get** **selectedLights**(): readonly [`AbstractLightComponent`](../../../../light/abstract-light-component/classes/AbstractLightComponent.md)[]

Defined in: [src/core/system/light-system.ts:510](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L510)

本帧实际参与着色的灯（预算内）。`ShadowPass` 从这里选投影灯，保证是它的子集。

##### Returns

readonly [`AbstractLightComponent`](../../../../light/abstract-light-component/classes/AbstractLightComponent.md)[]

***

### shadowMapSize

#### Get Signature

> **get** **shadowMapSize**(): `number`

Defined in: [src/core/system/light-system.ts:140](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L140)

##### Returns

`number`

#### Set Signature

> **set** **shadowMapSize**(`size`): `void`

Defined in: [src/core/system/light-system.ts:144](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L144)

##### Parameters

###### size

`number`

##### Returns

`void`

## Methods

### addShadowEntity()

> **addShadowEntity**(`viewProj`, `shadowBias`, `lightRef`, `cascadeCount?`, `cascadeSplits?`): `void`

Defined in: [src/core/system/light-system.ts:149](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L149)

#### Parameters

##### viewProj

[`Matrix44`](../../../../math/matrix44/classes/Matrix44.md)

##### shadowBias

`number`

##### lightRef

[`Nullable`](../../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractLightComponent`](../../../../light/abstract-light-component/classes/AbstractLightComponent.md)\>

##### cascadeCount?

`number` = `1`

##### cascadeSplits?

`number`[] = `[]`

#### Returns

`void`

***

### clearShadowEntries()

> **clearShadowEntries**(): `void`

Defined in: [src/core/system/light-system.ts:582](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L582)

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [src/core/system/light-system.ts:586](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L586)

#### Returns

`void`

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`destroy`](../../abstract-system/classes/AbstractSystem.md#destroy)

***

### ensureShadowLayers()

> **ensureShadowLayers**(`requiredLayers`): `void`

Defined in: [src/core/system/light-system.ts:287](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L287)

按"本次渲染需要多少层"预分配阴影图。
由 ShadowPass 在收集任务前调用，避免逐个图层触发多次重建。

#### Parameters

##### requiredLayers

`number`

#### Returns

`void`

***

### getShadowArrayLayerView()

> **getShadowArrayLayerView**(`layerIndex`): `GPUTextureView`

Defined in: [src/core/system/light-system.ts:349](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L349)

#### Parameters

##### layerIndex

`number`

#### Returns

`GPUTextureView`

***

### rebuildShadowArrayTexture()

> **rebuildShadowArrayTexture**(): `void`

Defined in: [src/core/system/light-system.ts:295](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L295)

标记阴影图需要按新尺寸/层数重建（惰性）。
无投影灯的场景不会分配真实阴影图：默认配置下曾是 1024²×24 ≈ 96 MiB/视口。

#### Returns

`void`

***

### render()?

> `optional` **render**(`entities`, `viewport?`): `void`

Defined in: [src/core/system/abstract-system.ts:29](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/abstract-system.ts#L29)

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

### setEnvironment()

> **setEnvironment**(`environment`, `lut?`, `rotation?`): `void`

Defined in: [src/core/system/light-system.ts:399](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L399)

- `environment` 为 null 时回落到 1×1 占位 + `flags = 0`（材质侧 `USE_IBL` 会得到 0 贡献）；
- `lut` 通常是 `EnvironmentRegistry.instance.getBrdfLut()`（全局单例）。

每帧调用是安全的：引用未变时直接返回，不重建 bind group。

#### Parameters

##### environment

[`Nullable`](../../../../util/nullable/type-aliases/Nullable.md)\<[`EnvironmentBinding`](../interfaces/EnvironmentBinding.md)\>

##### lut?

[`Nullable`](../../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\> = `null`

##### rotation?

`number` = `0`

#### Returns

`void`

***

### update()

> **update**(`_delta`, `entities`): `void`

Defined in: [src/core/system/light-system.ts:555](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L555)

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

> **updateData**(`colorManagement?`): `void`

Defined in: [src/core/system/light-system.ts:450](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L450)

#### Parameters

##### colorManagement?

[`ResolvedColorManagementConfig`](../../../../color/color-management/type-aliases/ResolvedColorManagementConfig.md) = `DEFAULT_COLOR_MANAGEMENT`

#### Returns

`void`

***

### updateSelection()

> **updateSelection**(`camera`): `void`

Defined in: [src/core/system/light-system.ts:520](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/system/light-system.ts#L520)

计算本帧灯选择。

必须在 `ShadowPass.prepare()` **之前**调用：阴影灯从 `selectedLights` 里挑，
这样才不会出现"没有光照却有阴影"。`Engine` 在 `Viewport.update()` 之后调用它。

#### Parameters

##### camera

[`AbstractCameraComponent`](../../../../camera/abstract-camera-component/classes/AbstractCameraComponent.md) \| `null`

#### Returns

`void`
