[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [effect/ssao-effect](../README.md) / FALLBACK\_CAMERA

# Variable: FALLBACK\_CAMERA

> `const` **FALLBACK\_CAMERA**: `Readonly`\<[`RGPostCamera`](../../../core/frame-graph/frame-graph-types/interfaces/RGPostCamera.md)\>

Defined in: [src/effect/ssao-effect.ts:87](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/effect/ssao-effect.ts#L87)

拿不到相机参数时的兜底值（near/far 与常见场景一致，fov 53°）。

仅用于「视口没有透视相机」的降级路径；命中时会 `console.warn` 一次，
因为此时 AO 结果不可信。
