[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [core/viewport](../README.md) / ViewportClearOptions

# Interface: ViewportClearOptions

Defined in: [src/core/viewport.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L47)

视口清屏 / 附件加载存储选项。

## Properties

### colorClearColorSpace?

> `optional` **colorClearColorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/core/viewport.ts:63](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L63)

清屏色输入空间；默认 SRGB。LDR_SRGB/HDR 按目标空间转换。

***

### colorClearValue

> **colorClearValue**: [`Color4`](../../../math/color4/classes/Color4.md)

Defined in: [src/core/viewport.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L61)

清屏颜色

***

### colorLoadOp

> **colorLoadOp**: [`ATTACHMENT_LOAD_OP`](../../../constant/enumerations/ATTACHMENT_LOAD_OP.md)

Defined in: [src/core/viewport.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L49)

颜色附件加载操作（load / clear）

***

### colorStoreOp

> **colorStoreOp**: [`ATTACHMENT_STORE_OP`](../../../constant/enumerations/ATTACHMENT_STORE_OP.md)

Defined in: [src/core/viewport.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L51)

颜色附件存储操作（store / discard）

***

### depthClearValue

> **depthClearValue**: `number`

Defined in: [src/core/viewport.ts:65](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L65)

深度清屏值

***

### depthLoadOp

> **depthLoadOp**: [`ATTACHMENT_LOAD_OP`](../../../constant/enumerations/ATTACHMENT_LOAD_OP.md)

Defined in: [src/core/viewport.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L53)

深度附件加载操作

***

### depthStoreOp

> **depthStoreOp**: [`ATTACHMENT_STORE_OP`](../../../constant/enumerations/ATTACHMENT_STORE_OP.md)

Defined in: [src/core/viewport.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L55)

深度附件存储操作

***

### stencilClearValue

> **stencilClearValue**: `number`

Defined in: [src/core/viewport.ts:67](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L67)

模板清屏值

***

### stencilLoadOp

> **stencilLoadOp**: [`ATTACHMENT_LOAD_OP`](../../../constant/enumerations/ATTACHMENT_LOAD_OP.md)

Defined in: [src/core/viewport.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L57)

模板附件加载操作

***

### stencilStoreOp

> **stencilStoreOp**: [`ATTACHMENT_STORE_OP`](../../../constant/enumerations/ATTACHMENT_STORE_OP.md)

Defined in: [src/core/viewport.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L59)

模板附件存储操作
