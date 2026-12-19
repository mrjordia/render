[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [effect/post-pass-uniforms](../README.md) / PostPassUniforms

# Class: PostPassUniforms

Defined in: [src/effect/post-pass-uniforms.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-pass-uniforms.ts#L27)

只负责「pipeline / bind group layout / sampler」——按 `shader × 格式` 缓存，
**不持有 uniform buffer**：参数由 `UniformArena` 的每 Pass 槽位提供（动态偏移）。

统一 binding 布局：

| binding | 内容 |
|---|---|
| 0 | `srcTexture`（采样源） |
| 1 | `textureSampler` |
| 2 | `frame`（`PostFrame` 48B，**hasDynamicOffset**） |
| 3.. | 额外采样纹理（`extraTextureBinding0` …） |

## Constructors

### Constructor

> **new PostPassUniforms**(`shaderKey`, `extraTextureCount?`): `PostPassUniforms`

Defined in: [src/effect/post-pass-uniforms.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-pass-uniforms.ts#L45)

#### Parameters

##### shaderKey

`string`

##### extraTextureCount?

`number` = `0`

#### Returns

`PostPassUniforms`

## Properties

### EXTRA\_BINDING\_BASE

> `readonly` `static` **EXTRA\_BINDING\_BASE**: `3` = `3`

Defined in: [src/effect/post-pass-uniforms.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-pass-uniforms.ts#L31)

***

### FRAME\_BINDING

> `readonly` `static` **FRAME\_BINDING**: `2` = `2`

Defined in: [src/effect/post-pass-uniforms.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-pass-uniforms.ts#L30)

***

### FRAME\_BYTES

> `readonly` `static` **FRAME\_BYTES**: `48` = `48`

Defined in: [src/effect/post-pass-uniforms.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-pass-uniforms.ts#L33)

`PostFrame` 的字节大小（`resolution`+pad+`p0`+`p1`）。

***

### SAMPLER\_BINDING

> `readonly` `static` **SAMPLER\_BINDING**: `1` = `1`

Defined in: [src/effect/post-pass-uniforms.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-pass-uniforms.ts#L29)

***

### SRC\_BINDING

> `readonly` `static` **SRC\_BINDING**: `0` = `0`

Defined in: [src/effect/post-pass-uniforms.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-pass-uniforms.ts#L28)

## Accessors

### shaderKey

#### Get Signature

> **get** **shaderKey**(): `string`

Defined in: [src/effect/post-pass-uniforms.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-pass-uniforms.ts#L62)

着色器名。

##### Returns

`string`

## Methods

### bind()

> **bind**(`views`, `uniformBuffer`, `slot`): `object`

Defined in: [src/effect/post-pass-uniforms.ts:119](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-pass-uniforms.ts#L119)

为一个 Pass 的槽位创建 bind group。

#### Parameters

##### views

`GPUTextureView`[]

依次为 `srcTexture` 与额外纹理

##### uniformBuffer

`GPUBuffer`

`UniformArena` 的底层 buffer

##### slot

[`UniformSlot`](../../../core/render/uniform-arena/interfaces/UniformSlot.md)

该 Pass 的槽位

#### Returns

`object`

bind group 与需要一并传给 `setBindGroup` 的动态偏移

##### bindGroup

> **bindGroup**: `GPUBindGroup`

##### dynamicOffsets

> **dynamicOffsets**: `number`[]

***

### destroy()

> **destroy**(): `void`

Defined in: [src/effect/post-pass-uniforms.ts:207](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-pass-uniforms.ts#L207)

释放采样器、BindGroup 布局、全部管线与兜底 buffer。

#### Returns

`void`

***

### hasPipeline()

> **hasPipeline**(`format`): `boolean`

Defined in: [src/effect/post-pass-uniforms.ts:71](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-pass-uniforms.ts#L71)

指定格式的管线是否已就绪。

#### Parameters

##### format

`GPUTextureFormat`

目标纹理格式

#### Returns

`boolean`

已就绪返回 `true`

***

### pipeline()

> **pipeline**(`format`): `GPURenderPipeline`

Defined in: [src/effect/post-pass-uniforms.ts:105](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-pass-uniforms.ts#L105)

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

Defined in: [src/effect/post-pass-uniforms.ts:79](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/post-pass-uniforms.ts#L79)

确保 layout / sampler / 目标格式 pipeline 就绪（惰性创建）。

#### Parameters

##### format

`GPUTextureFormat`

目标纹理格式

#### Returns

`void`
