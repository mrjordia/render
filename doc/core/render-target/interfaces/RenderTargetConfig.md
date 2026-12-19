[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [core/render-target](../README.md) / RenderTargetConfig

# Interface: RenderTargetConfig

Defined in: [src/core/render-target.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render-target.ts#L15)

渲染目标配置。

## Properties

### colorSpace?

> `optional` **colorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/core/render-target.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render-target.ts#L23)

颜色空间；rgba16float 默认线性，其他格式默认 sRGB。

***

### depthEnabled?

> `optional` **depthEnabled?**: `boolean`

Defined in: [src/core/render-target.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render-target.ts#L25)

是否启用深度/模板，默认 true

***

### depthStencilFormat?

> `optional` **depthStencilFormat?**: `GPUTextureFormat`

Defined in: [src/core/render-target.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render-target.ts#L27)

深度/模板格式，默认 `depth24plus-stencil8`

***

### depthTextureBinding?

> `optional` **depthTextureBinding?**: `boolean`

Defined in: [src/core/render-target.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render-target.ts#L34)

深度纹理是否可用于**采样**（`TEXTURE_BINDING`），默认 `true`。

需要 SSAO 等读取深度的后处理时必须有该 usage；设为 `false` 可回到
「仅作渲染附件」的精简用法（此时 `depthTextureView` 返回 null）。

***

### format?

> `optional` **format?**: `GPUTextureFormat`

Defined in: [src/core/render-target.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render-target.ts#L21)

颜色格式，默认取 Canvas 首选格式

***

### height

> **height**: `number`

Defined in: [src/core/render-target.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render-target.ts#L19)

目标高度（像素）

***

### sampleCount?

> `optional` **sampleCount?**: `number`

Defined in: [src/core/render-target.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render-target.ts#L36)

颜色附件采样数（MSAA），默认 1

***

### usage?

> `optional` **usage?**: `number`

Defined in: [src/core/render-target.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render-target.ts#L38)

颜色纹理 usage，默认 `RENDER_ATTACHMENT | TEXTURE_BINDING`

***

### width

> **width**: `number`

Defined in: [src/core/render-target.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render-target.ts#L17)

目标宽度（像素）
