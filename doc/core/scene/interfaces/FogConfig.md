[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [core/scene](../README.md) / FogConfig

# Interface: FogConfig

Defined in: [src/core/scene.ts:15](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/scene.ts#L15)

雾配置。

## Properties

### color

> **color**: `number`

Defined in: [src/core/scene.ts:19](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/scene.ts#L19)

雾颜色（`0xRRGGBB`）

***

### colorSpace?

> `optional` **colorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/core/scene.ts:21](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/scene.ts#L21)

雾色输入空间；默认 SRGB（新管线转换为线性）。

***

### density

> **density**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`number`\>

Defined in: [src/core/scene.ts:27](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/scene.ts#L27)

指数雾的密度（`EXPONENTIAL` / `EXPONENTIAL_CLASSIC` 时使用）

***

### far

> **far**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`number`\>

Defined in: [src/core/scene.ts:25](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/scene.ts#L25)

线性雾的远端距离（`type = LINEAR` 时使用）

***

### near

> **near**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`number`\>

Defined in: [src/core/scene.ts:23](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/scene.ts#L23)

线性雾的近端距离（`type = LINEAR` 时使用）

***

### type

> **type**: [`FOG_TYPE`](../../../constant/enumerations/FOG_TYPE.md)

Defined in: [src/core/scene.ts:17](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/scene.ts#L17)

雾类型（线性 / 指数 / 经典指数）
