[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [environment/brdf-lut](../README.md) / BRDF\_LUT\_SAMPLING

# Variable: BRDF\_LUT\_SAMPLING

> `const` **BRDF\_LUT\_SAMPLING**: `Readonly`\<\{ `channels`: \{ `bias`: `string`; `scale`: `string`; \}; `xAxis`: `"NdotV"`; `yAxis`: `"roughness"`; \}\>

Defined in: [src/environment/brdf-lut.ts:100](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/brdf-lut.ts#L100)

LUT 采样坐标约定（供 shader 与单测共用）。
