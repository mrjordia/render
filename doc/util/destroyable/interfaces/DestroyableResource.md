[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [util/destroyable](../README.md) / DestroyableResource

# Interface: DestroyableResource

Defined in: [src/util/destroyable.ts:9](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/util/destroyable.ts#L9)

可销毁资源的最小契约：具备无参 `destroy()` 方法。

## Remarks

引擎内的 GPU 资源（纹理、缓冲、管线等）与组件均实现该接口，
由所属容器（如 `ResourceManager`、`Entity`）在生命周期结束时统一调用并释放底层资源。

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/util/destroyable.ts:9](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/util/destroyable.ts#L9)

#### Returns

`void`
