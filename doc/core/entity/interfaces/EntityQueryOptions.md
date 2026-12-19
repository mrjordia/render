[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [core/entity](../README.md) / EntityQueryOptions

# Interface: EntityQueryOptions

Defined in: [src/core/entity.ts:21](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L21)

实体查询条件。

## Properties

### componentTypes?

> `optional` **componentTypes?**: [`COMPONENT_TYPE`](../../../constant/enumerations/COMPONENT_TYPE.md)[]

Defined in: [src/core/entity.ts:25](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L25)

需同时具备的组件类型集合（可选）

***

### name?

> `optional` **name?**: `string`

Defined in: [src/core/entity.ts:23](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L23)

按名称精确匹配（可选）

***

### recursive?

> `optional` **recursive?**: `boolean`

Defined in: [src/core/entity.ts:27](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L27)

是否递归查询子实体，默认 true
