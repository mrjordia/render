[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [camera/abstract-camera-component](../README.md) / AbstractCameraComponentConfig

# Interface: AbstractCameraComponentConfig

Defined in: [src/camera/abstract-camera-component.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/camera/abstract-camera-component.ts#L14)

相机组件基础配置。

## Extends

- [`ComponentConfig`](../../../core/component/interfaces/ComponentConfig.md)

## Extended by

- [`AbstractFrustumCameraComponentConfig`](../../abstract-frustum-camera-component/interfaces/AbstractFrustumCameraComponentConfig.md)

## Properties

### layerMask?

> `optional` **layerMask?**: `number`

Defined in: [src/camera/abstract-camera-component.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/camera/abstract-camera-component.ts#L23)

相机可见层掩码（32 位）。

#### Remarks

省略时默认 [LAYER\_ALL](../../../layer/variables/LAYER_ALL.md)（全部层可见）。
渲染系统、阴影 Pass 与 `Viewport.pick*` 读取该值过滤对象；
判定条件为 `(object.layerMask & camera.layerMask) !== 0`。

***

### name?

> `optional` **name?**: `string`

Defined in: [src/core/component.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L11)

组件名称（可选，便于调试与日志）。

#### Inherited from

[`ComponentConfig`](../../../core/component/interfaces/ComponentConfig.md).[`name`](../../../core/component/interfaces/ComponentConfig.md#name)
