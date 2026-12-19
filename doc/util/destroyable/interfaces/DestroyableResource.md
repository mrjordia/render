[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [util/destroyable](../README.md) / DestroyableResource

# Interface: DestroyableResource

Defined in: [src/util/destroyable.ts:9](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/destroyable.ts#L9)

可销毁资源的最小契约：具备无参 `destroy()` 方法。

## Remarks

引擎内的 GPU 资源（纹理、缓冲、管线等）与组件均实现该接口，
由所属容器（如 `ResourceManager`、`Entity`）在生命周期结束时统一调用并释放底层资源。

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/util/destroyable.ts:9](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/destroyable.ts#L9)

#### Returns

`void`
