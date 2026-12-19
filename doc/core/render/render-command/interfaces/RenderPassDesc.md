[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/render/render-command](../README.md) / RenderPassDesc

# Interface: RenderPassDesc

Defined in: [src/core/render/render-command.ts:16](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L16)

RenderPass 描述：颜色 / 深度模板附件、加载存储操作、视口矩形与深度状态。

## Properties

### attachmentHeight?

> `optional` **attachmentHeight?**: `number`

Defined in: [src/core/render/render-command.ts:34](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L34)

***

### attachmentWidth?

> `optional` **attachmentWidth?**: `number`

Defined in: [src/core/render/render-command.ts:33](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L33)

***

### clearColor

> **clearColor**: `GPUColor`

Defined in: [src/core/render/render-command.ts:24](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L24)

***

### colorLoadOp

> **colorLoadOp**: [`ATTACHMENT_LOAD_OP`](../../../../constant/enumerations/ATTACHMENT_LOAD_OP.md)

Defined in: [src/core/render/render-command.ts:18](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L18)

***

### colorStoreOp

> **colorStoreOp**: [`ATTACHMENT_STORE_OP`](../../../../constant/enumerations/ATTACHMENT_STORE_OP.md)

Defined in: [src/core/render/render-command.ts:19](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L19)

***

### depthClearValue

> **depthClearValue**: `number`

Defined in: [src/core/render/render-command.ts:25](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L25)

***

### depthCompare

> **depthCompare**: [`DEPTH_COMPARE_MODE`](../../../../constant/enumerations/DEPTH_COMPARE_MODE.md)

Defined in: [src/core/render/render-command.ts:28](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L28)

***

### depthLoadOp

> **depthLoadOp**: [`ATTACHMENT_LOAD_OP`](../../../../constant/enumerations/ATTACHMENT_LOAD_OP.md)

Defined in: [src/core/render/render-command.ts:20](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L20)

***

### depthOnly

> **depthOnly**: `boolean`

Defined in: [src/core/render/render-command.ts:35](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L35)

***

### depthStencilView

> **depthStencilView**: [`Nullable`](../../../../util/nullable/type-aliases/Nullable.md)\<`GPUTextureView`\>

Defined in: [src/core/render/render-command.ts:36](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L36)

***

### depthStoreOp

> **depthStoreOp**: [`ATTACHMENT_STORE_OP`](../../../../constant/enumerations/ATTACHMENT_STORE_OP.md)

Defined in: [src/core/render/render-command.ts:21](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L21)

***

### depthWrite

> **depthWrite**: `boolean`

Defined in: [src/core/render/render-command.ts:27](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L27)

***

### renderTarget

> **renderTarget**: [`Nullable`](../../../../util/nullable/type-aliases/Nullable.md)\<[`RenderTarget`](../../../render-target/classes/RenderTarget.md)\>

Defined in: [src/core/render/render-command.ts:17](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L17)

***

### stencilClearValue

> **stencilClearValue**: `number`

Defined in: [src/core/render/render-command.ts:26](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L26)

***

### stencilLoadOp

> **stencilLoadOp**: [`ATTACHMENT_LOAD_OP`](../../../../constant/enumerations/ATTACHMENT_LOAD_OP.md)

Defined in: [src/core/render/render-command.ts:22](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L22)

***

### stencilStoreOp

> **stencilStoreOp**: [`ATTACHMENT_STORE_OP`](../../../../constant/enumerations/ATTACHMENT_STORE_OP.md)

Defined in: [src/core/render/render-command.ts:23](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L23)

***

### viewportH

> **viewportH**: `number`

Defined in: [src/core/render/render-command.ts:32](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L32)

***

### viewportW

> **viewportW**: `number`

Defined in: [src/core/render/render-command.ts:31](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L31)

***

### viewportX

> **viewportX**: `number`

Defined in: [src/core/render/render-command.ts:29](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L29)

***

### viewportY

> **viewportY**: `number`

Defined in: [src/core/render/render-command.ts:30](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/render-command.ts#L30)
