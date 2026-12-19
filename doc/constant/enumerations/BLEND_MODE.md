[**luli.js API文档**](../../README.md)

***

[luli.js API文档](../../modules.md) / [constant](../README.md) / BLEND\_MODE

# Enumeration: BLEND\_MODE

Defined in: [src/constant.ts:85](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/constant.ts#L85)

材质混合模式（仅在 `material.blend = true` 时生效）。
- ALPHA：标准 src-alpha / one-minus-src-alpha
- ADDITIVE：src=one / dst=one（适合火花、光效，且不受逐粒子排序影响）
- PREMULTIPLIED：src=one / dst=one-minus-src-alpha（贴图已预乘 alpha）

## Enumeration Members

### ADDITIVE

> **ADDITIVE**: `"additive"`

Defined in: [src/constant.ts:87](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/constant.ts#L87)

***

### ALPHA

> **ALPHA**: `"alpha"`

Defined in: [src/constant.ts:86](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/constant.ts#L86)

***

### PREMULTIPLIED

> **PREMULTIPLIED**: `"premultiplied"`

Defined in: [src/constant.ts:88](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/constant.ts#L88)
