[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [core/renderer](../README.md) / RendererConfig

# Interface: RendererConfig

Defined in: [src/core/renderer.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/renderer.ts#L36)

渲染器配置。

## Properties

### alphaMode?

> `optional` **alphaMode?**: [`ALPHA_MODE`](../../../constant/enumerations/ALPHA_MODE.md)

Defined in: [src/core/renderer.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/renderer.ts#L47)

Canvas alpha mode。
`Engine.Create` 未显式配置时按实际颜色模式解析：
LDR_SRGB / HDR / AUTO → OPAQUE。
直接 `new Renderer` 时仍使用 `PREMULTIPLIED` 默认值。

***

### antialias?

> `optional` **antialias?**: `boolean`

Defined in: [src/core/renderer.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/renderer.ts#L40)

是否开启 MSAA 抗锯齿，默认 true。

***

### canvas

> **canvas**: `HTMLCanvasElement`

Defined in: [src/core/renderer.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/renderer.ts#L38)

目标 Canvas。

***

### colorManagement?

> `optional` **colorManagement?**: `Partial`\<[`ColorManagementConfig`](../../../color/color-management/interfaces/ColorManagementConfig.md)\>

Defined in: [src/core/renderer.ts:64](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/renderer.ts#L64)

颜色管理配置。
`Engine.Create` 会传入已解析值；直接 `new Renderer` 时使用默认 `AUTO`。

***

### depth?

> `optional` **depth?**: `boolean`

Defined in: [src/core/renderer.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/renderer.ts#L49)

是否启用深度缓冲，默认 true。

***

### hdrSampleCount?

> `optional` **hdrSampleCount?**: `number`

Defined in: [src/core/renderer.ts:66](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/renderer.ts#L66)

HDR（rgba16float）可用采样数；0 表示不支持。由 Engine 探测后注入。

***

### height?

> `optional` **height?**: `number`

Defined in: [src/core/renderer.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/renderer.ts#L59)

逻辑高度，默认 600。

***

### pixelRatio?

> `optional` **pixelRatio?**: `number`

Defined in: [src/core/renderer.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/renderer.ts#L55)

设备像素比，默认 1。

***

### powerPreference?

> `optional` **powerPreference?**: [`GPU_POWER_PREFERENCE`](../../../constant/enumerations/GPU_POWER_PREFERENCE.md)

Defined in: [src/core/renderer.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/renderer.ts#L53)

GPU 功耗偏好，默认 HIGH_PERFORMANCE。

***

### stencil?

> `optional` **stencil?**: `boolean`

Defined in: [src/core/renderer.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/renderer.ts#L51)

是否启用模板缓冲，默认 false。

***

### width?

> `optional` **width?**: `number`

Defined in: [src/core/renderer.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/renderer.ts#L57)

逻辑宽度，默认 800。
