[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/pass/post-chain-pass](../README.md) / POST\_CHAIN\_DEPTH\_MSAA

# Variable: POST\_CHAIN\_DEPTH\_MSAA

> `const` **POST\_CHAIN\_DEPTH\_MSAA**: `"scene.depth.msaa"` = `'scene.depth.msaa'`

Defined in: [src/core/pass/post-chain-pass.ts:45](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/pass/post-chain-pass.ts#L45)

MSAA 深度的**原始**外部资源名（S4）。

多采样深度只能用 `textureLoad`，无法直接喂给 `texture_depth_2d`；
因此当视口是 MSAA 时，链会先跑一个 `depth-resolve` 前置 Pass，
把 [POST\_CHAIN\_DEPTH](POST_CHAIN_DEPTH.md)（逻辑名，`r32float` transient）填好，
effect 侧完全不需要感知 MSAA。
