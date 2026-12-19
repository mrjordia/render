[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [util/destroyable](../README.md) / isDestroyable

# Function: isDestroyable()

> **isDestroyable**(`resource`): `resource is DestroyableResource`

Defined in: [src/util/destroyable.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/destroyable.ts#L18)

判断对象是否实现 [DestroyableResource](../interfaces/DestroyableResource.md)（即拥有可调用的 `destroy()` 方法）。

## Parameters

### resource

`unknown`

待判定的任意值

## Returns

`resource is DestroyableResource`

若为可销毁资源则返回 `true`
