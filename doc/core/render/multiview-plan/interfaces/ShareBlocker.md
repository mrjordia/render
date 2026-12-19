[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/render/multiview-plan](../README.md) / ShareBlocker

# Interface: ShareBlocker

Defined in: [src/core/render/multiview-plan.ts:235](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/render/multiview-plan.ts#L235)

单个阻塞项。

## Properties

### field?

> `optional` **field?**: `"mode"` \| `"workingColorSpace"` \| `"outputColorSpace"` \| `"hdrFormat"` \| `"toneMapping"` \| `"exposure"` \| `"dither"`

Defined in: [src/core/render/multiview-plan.ts:239](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/render/multiview-plan.ts#L239)

`OUTPUT_CONFIG_MISMATCH` 时指出具体字段。

***

### reason

> **reason**: [`SHARE_FALLBACK_REASON`](../enumerations/SHARE_FALLBACK_REASON.md)

Defined in: [src/core/render/multiview-plan.ts:237](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/render/multiview-plan.ts#L237)

***

### viewId

> **viewId**: `string`

Defined in: [src/core/render/multiview-plan.ts:236](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/render/multiview-plan.ts#L236)
