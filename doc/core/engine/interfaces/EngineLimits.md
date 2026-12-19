[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [core/engine](../README.md) / EngineLimits

# Interface: EngineLimits

Defined in: [src/core/engine.ts:68](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L68)

运行时限额（可选）。
说明：`MAX_LIGHTS` / `MAX_BONES` 已编入 WGSL 常量与 UBO 布局，
属于编译期上限，不在此处开放；这里只开放"不影响 shader 拓扑"的项。

## Properties

### shadowMapSize?

> `optional` **shadowMapSize?**: `number`

Defined in: [src/core/engine.ts:70](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L70)

阴影图分辨率（像素），默认 1024，会被钳制到 [64, 4096]

***

### texturePoolSizeInMB?

> `optional` **texturePoolSizeInMB?**: `number`

Defined in: [src/core/engine.ts:72](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L72)

GPU 纹理池预算（MB），默认 128
