[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/frame-graph/frame-graph-executor](../README.md) / RGTransientResources

# Class: RGTransientResources

Defined in: [src/core/frame-graph/frame-graph-executor.ts:149](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/frame-graph/frame-graph-executor.ts#L149)

瞬态资源集合：按别名规划持有物理纹理，并按逻辑名解析视图。

## Constructors

### Constructor

> **new RGTransientResources**(`plan`, `createTexture`): `RGTransientResources`

Defined in: [src/core/frame-graph/frame-graph-executor.ts:154](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/frame-graph/frame-graph-executor.ts#L154)

#### Parameters

##### plan

[`RGAliasPlan`](../../frame-graph-memory/interfaces/RGAliasPlan.md)

##### createTexture

(`slot`) => [`RGTransientTexture`](../interfaces/RGTransientTexture.md)

#### Returns

`RGTransientResources`

## Accessors

### physicalBytes

#### Get Signature

> **get** **physicalBytes**(): `number`

Defined in: [src/core/frame-graph/frame-graph-executor.ts:173](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/frame-graph/frame-graph-executor.ts#L173)

实际占用的物理字节。

##### Returns

`number`

***

### plan

#### Get Signature

> **get** **plan**(): [`RGAliasPlan`](../../frame-graph-memory/interfaces/RGAliasPlan.md)

Defined in: [src/core/frame-graph/frame-graph-executor.ts:163](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/frame-graph/frame-graph-executor.ts#L163)

##### Returns

[`RGAliasPlan`](../../frame-graph-memory/interfaces/RGAliasPlan.md)

***

### textureCount

#### Get Signature

> **get** **textureCount**(): `number`

Defined in: [src/core/frame-graph/frame-graph-executor.ts:168](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/frame-graph/frame-graph-executor.ts#L168)

已创建的物理纹理数量。

##### Returns

`number`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/frame-graph/frame-graph-executor.ts:192](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/frame-graph/frame-graph-executor.ts#L192)

#### Returns

`void`

***

### viewOf()

> **viewOf**(`name`): `GPUTextureView`

Defined in: [src/core/frame-graph/frame-graph-executor.ts:178](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/frame-graph/frame-graph-executor.ts#L178)

逻辑资源 → 物理视图。

#### Parameters

##### name

`string`

#### Returns

`GPUTextureView`
