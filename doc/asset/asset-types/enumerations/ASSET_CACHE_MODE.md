[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [asset/asset-types](../README.md) / ASSET\_CACHE\_MODE

# Enumeration: ASSET\_CACHE\_MODE

Defined in: [src/asset/asset-types.ts:31](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/asset-types.ts#L31)

缓存策略。

## Enumeration Members

### AUTO

> **AUTO**: `"auto"`

Defined in: [src/asset/asset-types.ts:33](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/asset-types.ts#L33)

默认：命中缓存复用，引用归零后按 AssetStore 配置延迟销毁

***

### KEEP\_ALIVE

> **KEEP\_ALIVE**: `"keep-alive"`

Defined in: [src/asset/asset-types.ts:37](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/asset-types.ts#L37)

常驻缓存，引用归零后也不销毁，直到显式 evict/destroy

***

### NONE

> **NONE**: `"none"`

Defined in: [src/asset/asset-types.ts:35](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/asset/asset-types.ts#L35)

不进入缓存，每次创建新实例，调用方完全自管
