[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/frame-graph/frame-graph-chain](../README.md) / RGPostEffect

# Interface: RGPostEffect

Defined in: [src/core/frame-graph/frame-graph-chain.ts:50](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/frame-graph/frame-graph-chain.ts#L50)

后处理效果（声明式）：只描述需要的资源与 Pass，不直接操作 GPU。

## Properties

### enabled

> **enabled**: `boolean`

Defined in: [src/core/frame-graph/frame-graph-chain.ts:53](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/frame-graph/frame-graph-chain.ts#L53)

关闭时不产生任何资源与 Pass。

***

### name

> `readonly` **name**: `string`

Defined in: [src/core/frame-graph/frame-graph-chain.ts:51](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/frame-graph/frame-graph-chain.ts#L51)

## Methods

### declare()

> **declare**(`context`): `void`

Defined in: [src/core/frame-graph/frame-graph-chain.ts:54](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/frame-graph/frame-graph-chain.ts#L54)

#### Parameters

##### context

[`RGPostEffectContext`](RGPostEffectContext.md)

#### Returns

`void`

***

### destroy()?

> `optional` **destroy**(): `void`

Defined in: [src/core/frame-graph/frame-graph-chain.ts:61](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/frame-graph/frame-graph-chain.ts#L61)

释放 effect 持有的 GPU 资源（可选）。

#### Returns

`void`

***

### resourceKey()?

> `optional` **resourceKey**(): `string`

Defined in: [src/core/frame-graph/frame-graph-chain.ts:59](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/frame-graph/frame-graph-chain.ts#L59)

影响**资源结构**的参数签名（如 Bloom 的 mip 级数）。
变化时后处理链会重建资源；纯 uniform 参数不需要放进来。

#### Returns

`string`
