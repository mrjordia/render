[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [core/render-target](../README.md) / RenderTarget

# Class: RenderTarget

Defined in: [src/core/render-target.ts:49](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L49)

渲染目标（离屏渲染目标）：持有颜色纹理、可选的深度/模板与多重采样纹理。

## Remarks

支持 HDR（rgba16float）、MSAA，以及可采样的深度纹理（供 SSAO 等后处理读取）。
`resize` 会向 [GPUTexturePool](../../render/gpu-texture-pool/classes/GPUTexturePool.md) 归还并重取纹理以复用显存；`destroy` 释放全部资源。

## Implements

- [`DestroyableResource`](../../../util/destroyable/interfaces/DestroyableResource.md)

## Constructors

### Constructor

> **new RenderTarget**(`config`): `RenderTarget`

Defined in: [src/core/render-target.ts:75](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L75)

#### Parameters

##### config

[`RenderTargetConfig`](../interfaces/RenderTargetConfig.md)

#### Returns

`RenderTarget`

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/core/render-target.ts:50](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L50)

## Accessors

### colorSpace

#### Get Signature

> **get** **colorSpace**(): [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/core/render-target.ts:212](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L212)

##### Returns

[`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

***

### depthEnabled

#### Get Signature

> **get** **depthEnabled**(): `boolean`

Defined in: [src/core/render-target.ts:218](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L218)

##### Returns

`boolean`

***

### depthMultisampledSampleable

#### Get Signature

> **get** **depthMultisampledSampleable**(): `boolean`

Defined in: [src/core/render-target.ts:283](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L283)

多采样深度视图是否可用（MSAA + 可采样）。

##### Returns

`boolean`

***

### depthMultisampledView

#### Get Signature

> **get** **depthMultisampledView**(): `GPUTextureView` \| `null`

Defined in: [src/core/render-target.ts:272](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L272)

**多采样**深度的仅深度视图（S4：MSAA 深度解析的输入）。

与 [depthTextureView](#depthtextureview) 的区别：
- `sampleCount > 1` 时才有意义（`sampleCount === 1` 返回 null）；
- 只能绑定为 `texture_depth_multisampled_2d` + `textureLoad(coord, sampleIndex)`，
  不能 `textureSample`（多采样纹理不支持采样/过滤）。

视图缓存在实例上，`resize` / `destroy` 时失效。

##### Returns

`GPUTextureView` \| `null`

***

### depthSampleable

#### Get Signature

> **get** **depthSampleable**(): `boolean`

Defined in: [src/core/render-target.ts:221](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L221)

深度纹理是否带 `TEXTURE_BINDING`（可被采样）。

##### Returns

`boolean`

***

### depthStencilFormat

#### Get Signature

> **get** **depthStencilFormat**(): `GPUTextureFormat` \| `null`

Defined in: [src/core/render-target.ts:289](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L289)

深度/模板格式；未启用深度时为 null。

##### Returns

`GPUTextureFormat` \| `null`

***

### depthStencilView

#### Get Signature

> **get** **depthStencilView**(): `GPUTextureView` \| `null`

Defined in: [src/core/render-target.ts:239](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L239)

深度/模板视图（**渲染附件**用，`aspect = 'all'`）。

注意：组合格式（`depth24plus-stencil8`）的 `'all'` 视图**不能**用于采样，
采样请用 [depthTextureView](#depthtextureview)。

##### Returns

`GPUTextureView` \| `null`

***

### depthTextureView

#### Get Signature

> **get** **depthTextureView**(): `GPUTextureView` \| `null`

Defined in: [src/core/render-target.ts:252](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L252)

仅深度 aspect 的纹理视图（**采样**用，`aspect = 'depth-only'`）。

组合深度模板格式若用 `aspect='all'` 的视图绑定到 `sampleType: 'depth'`，
WebGPU 会报：
`Multiple aspects (Depth|Stencil) selected in [TextureView ...]`。

视图缓存在实例上，`resize` / `destroy` 时失效。

##### Returns

`GPUTextureView` \| `null`

***

### format

#### Get Signature

> **get** **format**(): `GPUTextureFormat`

Defined in: [src/core/render-target.ts:210](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L210)

##### Returns

`GPUTextureFormat`

***

### height

#### Get Signature

> **get** **height**(): `number`

Defined in: [src/core/render-target.ts:295](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L295)

##### Returns

`number`

***

### isDestroyed

#### Get Signature

> **get** **isDestroyed**(): `boolean`

Defined in: [src/core/render-target.ts:299](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L299)

##### Returns

`boolean`

#### Set Signature

> **set** **isDestroyed**(`value`): `void`

Defined in: [src/core/render-target.ts:301](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L301)

##### Parameters

###### value

`boolean`

##### Returns

`void`

***

### isHdr

#### Get Signature

> **get** **isHdr**(): `boolean`

Defined in: [src/core/render-target.ts:214](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L214)

##### Returns

`boolean`

***

### sampleCount

#### Get Signature

> **get** **sampleCount**(): `number`

Defined in: [src/core/render-target.ts:216](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L216)

##### Returns

`number`

***

### texture

#### Get Signature

> **get** **texture**(): [`BaseTexture`](../../../texture/base-texture/classes/BaseTexture.md)

Defined in: [src/core/render-target.ts:297](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L297)

##### Returns

[`BaseTexture`](../../../texture/base-texture/classes/BaseTexture.md)

***

### width

#### Get Signature

> **get** **width**(): `number`

Defined in: [src/core/render-target.ts:293](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L293)

##### Returns

`number`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/render-target.ts:203](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L203)

#### Returns

`void`

#### Implementation of

[`DestroyableResource`](../../../util/destroyable/interfaces/DestroyableResource.md).[`destroy`](../../../util/destroyable/interfaces/DestroyableResource.md#destroy)

***

### getColorAttachment()

> **getColorAttachment**(`clearValue`, `loadOp`, `storeOp`): `GPURenderPassColorAttachment`

Defined in: [src/core/render-target.ts:126](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L126)

#### Parameters

##### clearValue

`GPUColor`

##### loadOp

`GPULoadOp`

##### storeOp

`GPUStoreOp`

#### Returns

`GPURenderPassColorAttachment`

***

### getDepthStencilAttachment()

> **getDepthStencilAttachment**(`depthClearValue`, `stencilClearValue`, `depthLoadOp`, `depthStoreOp`, `stencilLoadOp`, `stencilStoreOp`): `GPURenderPassDepthStencilAttachment` \| `undefined`

Defined in: [src/core/render-target.ts:144](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L144)

#### Parameters

##### depthClearValue

`number`

##### stencilClearValue

`number`

##### depthLoadOp

`GPULoadOp`

##### depthStoreOp

`GPUStoreOp`

##### stencilLoadOp

`GPULoadOp`

##### stencilStoreOp

`GPUStoreOp`

#### Returns

`GPURenderPassDepthStencilAttachment` \| `undefined`

***

### resize()

> **resize**(`newWidth`, `newHeight`): `void`

Defined in: [src/core/render-target.ts:157](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render-target.ts#L157)

#### Parameters

##### newWidth

`number`

##### newHeight

`number`

#### Returns

`void`
