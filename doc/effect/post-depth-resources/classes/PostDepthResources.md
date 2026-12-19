[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [effect/post-depth-resources](../README.md) / PostDepthResources

# Class: PostDepthResources

Defined in: [src/effect/post-depth-resources.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-depth-resources.ts#L25)

| binding | 内容 |
|---|---|
| 0 | `depthTexture`（`texture_depth_2d`） |
| 1 | `depthSampler`（`NEAREST` + `non-filtering`） |
| 2 | `frame`（`PostFrame` 48B，**hasDynamicOffset**） |
| 3.. | 额外采样纹理（`extraTextureBinding0` …，用于双边模糊读 AO） |

与 `PostPassUniforms` 的差异在 binding 0 的类型与额外纹理的起始位置；
uniform 同样由 `UniformArena` 的每 Pass 槽位提供。

## Constructors

### Constructor

> **new PostDepthResources**(`shaderKey`, `extraTextureCount?`, `options?`): `PostDepthResources`

Defined in: [src/effect/post-depth-resources.ts:52](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-depth-resources.ts#L52)

#### Parameters

##### shaderKey

`string`

着色器名（`post/ssao/blur` 等）

##### extraTextureCount?

`number` = `0`

binding 3 起的额外纹理数量（0 = 只读深度）

##### options?

###### floatDepth?

`boolean`

binding 0 是否为**浮点深度**（`texture_2d<f32>`，S4 解析结果 `r32float`）。
  `r32float` 不可过滤，故使用 `unfilterable-float` + `non-filtering` 采样器。

###### multisampledDepth?

`boolean`

binding 0 是否为 `texture_depth_multisampled_2d`（S4 深度解析）

#### Returns

`PostDepthResources`

## Properties

### EXTRA\_BINDING\_BASE

> `readonly` `static` **EXTRA\_BINDING\_BASE**: `3` = `3`

Defined in: [src/effect/post-depth-resources.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-depth-resources.ts#L31)

额外纹理的起始 binding（与 `PostPassUniforms` 保持一致）。

***

### FRAME\_BINDING

> `readonly` `static` **FRAME\_BINDING**: `2` = `2`

Defined in: [src/effect/post-depth-resources.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-depth-resources.ts#L28)

***

### FRAME\_BYTES

> `readonly` `static` **FRAME\_BYTES**: `48` = `48`

Defined in: [src/effect/post-depth-resources.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-depth-resources.ts#L29)

***

### SAMPLER\_BINDING

> `readonly` `static` **SAMPLER\_BINDING**: `1` = `1`

Defined in: [src/effect/post-depth-resources.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-depth-resources.ts#L27)

***

### SRC\_BINDING

> `readonly` `static` **SRC\_BINDING**: `0` = `0`

Defined in: [src/effect/post-depth-resources.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-depth-resources.ts#L26)

## Accessors

### shaderKey

#### Get Signature

> **get** **shaderKey**(): `string`

Defined in: [src/effect/post-depth-resources.ts:75](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-depth-resources.ts#L75)

着色器名。

##### Returns

`string`

## Methods

### bind()

> **bind**(`depthView`, `extraViews`, `uniformBuffer`, `slot`): `object`

Defined in: [src/effect/post-depth-resources.ts:123](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-depth-resources.ts#L123)

为深度 Pass 的槽位创建 bind group。

#### Parameters

##### depthView

`GPUTextureView`

深度纹理视图（binding 0）

##### extraViews

`GPUTextureView`[]

额外纹理视图（binding 3 起）

##### uniformBuffer

`GPUBuffer`

uniform arena 的底层 buffer

##### slot

[`UniformSlot`](../../../core/render/uniform-arena/interfaces/UniformSlot.md)

本 Pass 的 uniform 槽位

#### Returns

`object`

bindGroup 与 dynamicOffsets

##### bindGroup

> **bindGroup**: `GPUBindGroup`

##### dynamicOffsets

> **dynamicOffsets**: `number`[]

***

### destroy()

> **destroy**(): `void`

Defined in: [src/effect/post-depth-resources.ts:217](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-depth-resources.ts#L217)

释放采样器、BindGroup 布局、全部管线与兜底 buffer。

#### Returns

`void`

***

### pipeline()

> **pipeline**(`format`): `GPURenderPipeline`

Defined in: [src/effect/post-depth-resources.ts:109](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-depth-resources.ts#L109)

取指定格式的输出管线（须先 `prepare`）。

#### Parameters

##### format

`GPUTextureFormat`

目标纹理格式

#### Returns

`GPURenderPipeline`

渲染管线

#### Throws

未 prepare 该格式时抛出

***

### prepare()

> **prepare**(`format`): `void`

Defined in: [src/effect/post-depth-resources.ts:83](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-depth-resources.ts#L83)

准备资源并按键与目标格式惰性创建管线。

#### Parameters

##### format

`GPUTextureFormat`

目标纹理格式

#### Returns

`void`
