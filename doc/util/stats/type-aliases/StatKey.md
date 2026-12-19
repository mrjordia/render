[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [util/stats](../README.md) / StatKey

# Type Alias: StatKey

> **StatKey** = `string`

Defined in: [src/util/stats.ts:12](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/util/stats.ts#L12)

统计键。

`Stats` 是通用组件：只接收字符串键，不依赖渲染 / 动画 / 实例化等任何具体模块。
内置键由各模块就近定义（`RENDER_STATS_TYPE` / `ANIMATION_STATS_TYPE` / `INSTANCING_STATS_TYPE`），
自定义键可为任意字符串。

方法签名保留泛型参数 `K extends StatKey`：调用方传入枚举或字面量时保留其精确类型，
后续若需要收紧键集合（例如引入 `StatKeyRegistry` 做声明合并），无需改动 Stats 本体。
