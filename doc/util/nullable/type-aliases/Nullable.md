[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [util/nullable](../README.md) / Nullable

# Type Alias: Nullable\<T\>

> **Nullable**\<`T`\> = `T` \| `null` \| `undefined`

Defined in: [src/util/nullable.ts:9](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/util/nullable.ts#L9)

通用可空类型别名：扩展基础类型，同时支持 `null` 与 `undefined` 两种空值状态。

## Type Parameters

### T

`T`

基础类型（任意原始类型、对象或类实例）

## Remarks

适用于引擎中允许"未定义/空值"的场景（如可选的碰撞回调参数、未初始化的几何数据等）。
