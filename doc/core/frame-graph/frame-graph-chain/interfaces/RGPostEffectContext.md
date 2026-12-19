[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-chain](../README.md) / RGPostEffectContext

# Interface: RGPostEffectContext

Defined in: [src/core/frame-graph/frame-graph-chain.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L26)

effect 声明上下文（由链在构建时提供给每个 effect）。

## Properties

### input

> `readonly` **input**: `string`

Defined in: [src/core/frame-graph/frame-graph-chain.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L28)

当前链输入资源名。

## Methods

### hasInput()

> **hasInput**(`name`): `boolean`

Defined in: [src/core/frame-graph/frame-graph-chain.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L37)

该外部输入是否可用（例如 `scene.depth`）。

不可用时 effect 应「不声明任何资源/Pass」以直通，
由链记录为跳过，而不是让编译失败。

#### Parameters

##### name

`string`

#### Returns

`boolean`

***

### name()

> **name**(`suffix`): `string`

Defined in: [src/core/frame-graph/frame-graph-chain.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L30)

生成带 effect 前缀的唯一名字（用于 Pass 名）。

#### Parameters

##### suffix

`string`

#### Returns

`string`

***

### output()

> **output**(`options?`): `string`

Defined in: [src/core/frame-graph/frame-graph-chain.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L41)

声明本 effect 的输出资源（返回资源名）；每 effect 只能调用一次。

#### Parameters

##### options?

###### format?

`string`

###### scale?

`number`

#### Returns

`string`

***

### pass()

> **pass**(`desc`): `void`

Defined in: [src/core/frame-graph/frame-graph-chain.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L43)

声明一个 Pass。

#### Parameters

##### desc

[`RGPassDesc`](../../frame-graph-types/interfaces/RGPassDesc.md) & `object`

#### Returns

`void`

***

### resource()

> **resource**(`name`, `options?`): `string`

Defined in: [src/core/frame-graph/frame-graph-chain.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L39)

声明一个中间资源（返回资源名）。

#### Parameters

##### name

`string`

##### options?

###### format?

`string`

###### scale?

`number`

#### Returns

`string`
