[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/render/multiview-plan](../README.md) / SHARED\_OUTPUT\_CONFIG\_FIELDS

# Variable: SHARED\_OUTPUT\_CONFIG\_FIELDS

> `const` **SHARED\_OUTPUT\_CONFIG\_FIELDS**: readonly \[`"mode"`, `"workingColorSpace"`, `"outputColorSpace"`, `"hdrFormat"`, `"toneMapping"`, `"exposure"`, `"dither"`\]

Defined in: [src/core/render/multiview-plan.ts:148](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/render/multiview-plan.ts#L148)

共享判定需要一致的输出参数，顺序即「首个不匹配字段」的报告顺序。
必须与 `Engine._sameSharedOutputConfig()` 保持一致。
