[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/shader-material](../README.md) / ShaderMaterialFragmentFeatures

# Interface: ShaderMaterialFragmentFeatures

Defined in: [src/material/shader-material.ts:83](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/shader-material.ts#L83)

`ShaderMaterial` 片元阶段可选引擎特性声明。

## Properties

### clipping?

> `optional` **clipping?**: `boolean`

Defined in: [src/material/shader-material.ts:90](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/shader-material.ts#L90)

是否启用裁剪平面（根据实际 `clipPlanes` / `localClipPlanes` 追加 `USE_CLIP_PLANES_*`）

***

### colorOutput?

> `optional` **colorOutput?**: `"engine"` \| `"raw"`

Defined in: [src/material/shader-material.ts:98](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/shader-material.ts#L98)

最终输出颜色空间处理方式，默认 `'engine'`：
- `'engine'`：引擎按 `MaterialShaderContext` 注入 `OUTPUT_HDR` / `OUTPUT_TONEMAP` / `OUTPUT_SRGB`，
  并自动提供 `finalizeColor` helper（用户 shader 在最终输出前调用）；
- `'raw'`：不注入输出变换 define，也不自动提供 `finalizeColor`，由用户自行处理 HDR / sRGB；
  在 HDR、LDR 直接输出、后处理视口下输出空间不同，需自行保证一致性。

***

### fog?

> `optional` **fog?**: `boolean`

Defined in: [src/material/shader-material.ts:88](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/shader-material.ts#L88)

是否启用雾效（`USE_FOG`；需用户 shader 通过公共 fog chunk 调用 `applyFog`）。
受材质 `fogEnabled` 属性控制（默认 `true`，构造后通过 setter 修改）。
