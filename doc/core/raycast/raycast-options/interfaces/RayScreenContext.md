[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/raycast/raycast-options](../README.md) / RayScreenContext

# Interface: RayScreenContext

Defined in: [src/core/raycast/raycast-options.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycast-options.ts#L13)

屏幕空间换算上下文（点 / 线命中的像素容差需要它）。

## Remarks

WebGPU 的线宽固定 1px、点精灵按像素尺寸绘制，"所见即所得"的命中半径必须由
相机投影与画布像素高度换算得出；三角网格与解析体不需要该上下文。

## Properties

### camera

> **camera**: [`AbstractCameraComponent`](../../../../camera/abstract-camera-component/classes/AbstractCameraComponent.md)

Defined in: [src/core/raycast/raycast-options.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycast-options.ts#L15)

提供像素 ↔ 世界长度换算的相机

***

### pixelHeight

> **pixelHeight**: `number`

Defined in: [src/core/raycast/raycast-options.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycast-options.ts#L17)

画布像素高度（用于 `worldPerPixelAt`）
