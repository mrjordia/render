[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/multiview-plan](../README.md) / SHARED\_OUTPUT\_CONFIG\_FIELDS

# Variable: SHARED\_OUTPUT\_CONFIG\_FIELDS

> `const` **SHARED\_OUTPUT\_CONFIG\_FIELDS**: readonly \[`"mode"`, `"workingColorSpace"`, `"outputColorSpace"`, `"hdrFormat"`, `"toneMapping"`, `"exposure"`, `"dither"`\]

Defined in: [src/core/render/multiview-plan.ts:148](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L148)

共享判定需要一致的输出参数，顺序即「首个不匹配字段」的报告顺序。
必须与 `Engine._sameSharedOutputConfig()` 保持一致。
