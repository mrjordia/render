[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [light/abstract-light-component](../README.md) / AbstractLightComponentConfig

# Interface: AbstractLightComponentConfig

Defined in: [src/light/abstract-light-component.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/light/abstract-light-component.ts#L11)

灯光组件基础配置。

## Extends

- [`ComponentConfig`](../../../core/component/interfaces/ComponentConfig.md)

## Extended by

- [`DirectionalLightComponentConfig`](../../directional-light-component/interfaces/DirectionalLightComponentConfig.md)
- [`PointLightComponentConfig`](../../point-light-component/interfaces/PointLightComponentConfig.md)
- [`SpotLightComponentConfig`](../../spot-light-component/interfaces/SpotLightComponentConfig.md)

## Properties

### castShadow

> **castShadow**: `boolean`

Defined in: [src/light/abstract-light-component.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/light/abstract-light-component.ts#L19)

是否投射阴影，默认 false

***

### color

> **color**: [`Color3`](../../../math/color3/classes/Color3.md)

Defined in: [src/light/abstract-light-component.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/light/abstract-light-component.ts#L13)

灯光颜色，默认白色

***

### colorSpace?

> `optional` **colorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/light/abstract-light-component.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/light/abstract-light-component.ts#L15)

灯光颜色输入空间；默认 SRGB（新管线转换为线性）。

***

### intensity

> **intensity**: `number`

Defined in: [src/light/abstract-light-component.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/light/abstract-light-component.ts#L17)

光照强度，默认 1

***

### minimizeByOnlyCaster

> **minimizeByOnlyCaster**: `boolean`

Defined in: [src/light/abstract-light-component.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/light/abstract-light-component.ts#L25)

是否仅在存在投射者时启用阴影（优化），默认 false

***

### name?

> `optional` **name?**: `string`

Defined in: [src/core/component.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L11)

组件名称（可选，便于调试与日志）。

#### Inherited from

[`ComponentConfig`](../../../core/component/interfaces/ComponentConfig.md).[`name`](../../../core/component/interfaces/ComponentConfig.md#name)

***

### shadowBias

> **shadowBias**: `number`

Defined in: [src/light/abstract-light-component.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/light/abstract-light-component.ts#L21)

阴影深度偏移（bias），默认 0.001

***

### shadowDepthOffset

> **shadowDepthOffset**: `number`

Defined in: [src/light/abstract-light-component.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/light/abstract-light-component.ts#L23)

阴影深度偏移量，默认 5
