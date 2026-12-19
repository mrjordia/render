[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [light/directional-light-component](../README.md) / DirectionalLightComponentConfig

# Interface: DirectionalLightComponentConfig

Defined in: [src/light/directional-light-component.ts:10](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/light/directional-light-component.ts#L10)

平行光（方向光）配置。

## Extends

- [`AbstractLightComponentConfig`](../../abstract-light-component/interfaces/AbstractLightComponentConfig.md)

## Properties

### cascadeCount

> **cascadeCount**: `number`

Defined in: [src/light/directional-light-component.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/light/directional-light-component.ts#L14)

级联阴影级数（0 表示无级联，最大 4），默认 3。

***

### cascadeSplitLambda

> **cascadeSplitLambda**: `number`

Defined in: [src/light/directional-light-component.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/light/directional-light-component.ts#L16)

级联分割 λ 系数 [0,1]（越大越偏向对数分割），默认 0.75。

***

### castShadow

> **castShadow**: `boolean`

Defined in: [src/light/abstract-light-component.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/light/abstract-light-component.ts#L19)

是否投射阴影，默认 false

#### Inherited from

[`AbstractLightComponentConfig`](../../abstract-light-component/interfaces/AbstractLightComponentConfig.md).[`castShadow`](../../abstract-light-component/interfaces/AbstractLightComponentConfig.md#castshadow)

***

### color

> **color**: [`Color3`](../../../math/color3/classes/Color3.md)

Defined in: [src/light/abstract-light-component.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/light/abstract-light-component.ts#L13)

灯光颜色，默认白色

#### Inherited from

[`AbstractLightComponentConfig`](../../abstract-light-component/interfaces/AbstractLightComponentConfig.md).[`color`](../../abstract-light-component/interfaces/AbstractLightComponentConfig.md#color)

***

### colorSpace?

> `optional` **colorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/light/abstract-light-component.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/light/abstract-light-component.ts#L15)

灯光颜色输入空间；默认 SRGB（新管线转换为线性）。

#### Inherited from

[`AbstractLightComponentConfig`](../../abstract-light-component/interfaces/AbstractLightComponentConfig.md).[`colorSpace`](../../abstract-light-component/interfaces/AbstractLightComponentConfig.md#colorspace)

***

### direction

> **direction**: [`Vector3`](../../../math/vector3/classes/Vector3.md)

Defined in: [src/light/directional-light-component.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/light/directional-light-component.ts#L12)

光照方向（内部会归一化；默认 (-1,-1,-1)）。

***

### intensity

> **intensity**: `number`

Defined in: [src/light/abstract-light-component.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/light/abstract-light-component.ts#L17)

光照强度，默认 1

#### Inherited from

[`AbstractLightComponentConfig`](../../abstract-light-component/interfaces/AbstractLightComponentConfig.md).[`intensity`](../../abstract-light-component/interfaces/AbstractLightComponentConfig.md#intensity)

***

### minimizeByOnlyCaster

> **minimizeByOnlyCaster**: `boolean`

Defined in: [src/light/abstract-light-component.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/light/abstract-light-component.ts#L25)

是否仅在存在投射者时启用阴影（优化），默认 false

#### Inherited from

[`AbstractLightComponentConfig`](../../abstract-light-component/interfaces/AbstractLightComponentConfig.md).[`minimizeByOnlyCaster`](../../abstract-light-component/interfaces/AbstractLightComponentConfig.md#minimizebyonlycaster)

***

### name?

> `optional` **name?**: `string`

Defined in: [src/core/component.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L11)

组件名称（可选，便于调试与日志）。

#### Inherited from

[`AbstractLightComponentConfig`](../../abstract-light-component/interfaces/AbstractLightComponentConfig.md).[`name`](../../abstract-light-component/interfaces/AbstractLightComponentConfig.md#name)

***

### shadowBias

> **shadowBias**: `number`

Defined in: [src/light/abstract-light-component.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/light/abstract-light-component.ts#L21)

阴影深度偏移（bias），默认 0.001

#### Inherited from

[`AbstractLightComponentConfig`](../../abstract-light-component/interfaces/AbstractLightComponentConfig.md).[`shadowBias`](../../abstract-light-component/interfaces/AbstractLightComponentConfig.md#shadowbias)

***

### shadowDepthOffset

> **shadowDepthOffset**: `number`

Defined in: [src/light/abstract-light-component.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/light/abstract-light-component.ts#L23)

阴影深度偏移量，默认 5

#### Inherited from

[`AbstractLightComponentConfig`](../../abstract-light-component/interfaces/AbstractLightComponentConfig.md).[`shadowDepthOffset`](../../abstract-light-component/interfaces/AbstractLightComponentConfig.md#shadowdepthoffset)
