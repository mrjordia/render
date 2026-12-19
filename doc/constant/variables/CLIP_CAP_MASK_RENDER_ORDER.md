[**luli.js API文档**](../../README.md)

***

[luli.js API文档](../../modules.md) / [constant](../README.md) / CLIP\_CAP\_MASK\_RENDER\_ORDER

# Variable: CLIP\_CAP\_MASK\_RENDER\_ORDER

> `const` **CLIP\_CAP\_MASK\_RENDER\_ORDER**: `1000` = `1000`

Defined in: [src/constant.ts:518](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/constant.ts#L518)

裁剪封口多趟绘制顺序。
- mask 趟（背面写模板）先于 cap 趟（模板相等填充）；
- 两者都位于**不透明桶**内（`sortOrder` 在混合桶之后参与比较），因此顺序为
  "不透明物体 → mask → cap → 透明物体"。
