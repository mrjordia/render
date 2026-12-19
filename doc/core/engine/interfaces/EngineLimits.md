[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [core/engine](../README.md) / EngineLimits

# Interface: EngineLimits

Defined in: [src/core/engine.ts:68](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/engine.ts#L68)

运行时限额（可选）。
说明：`MAX_LIGHTS` / `MAX_BONES` 已编入 WGSL 常量与 UBO 布局，
属于编译期上限，不在此处开放；这里只开放"不影响 shader 拓扑"的项。

## Properties

### shadowMapSize?

> `optional` **shadowMapSize?**: `number`

Defined in: [src/core/engine.ts:70](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/engine.ts#L70)

阴影图分辨率（像素），默认 1024，会被钳制到 [64, 4096]

***

### texturePoolSizeInMB?

> `optional` **texturePoolSizeInMB?**: `number`

Defined in: [src/core/engine.ts:72](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/engine.ts#L72)

GPU 纹理池预算（MB），默认 128
