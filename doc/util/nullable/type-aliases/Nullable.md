[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [util/nullable](../README.md) / Nullable

# Type Alias: Nullable\<T\>

> **Nullable**\<`T`\> = `T` \| `null` \| `undefined`

Defined in: [src/util/nullable.ts:9](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/util/nullable.ts#L9)

通用可空类型别名：扩展基础类型，同时支持 `null` 与 `undefined` 两种空值状态。

## Type Parameters

### T

`T`

基础类型（任意原始类型、对象或类实例）

## Remarks

适用于引擎中允许"未定义/空值"的场景（如可选的碰撞回调参数、未初始化的几何数据等）。
