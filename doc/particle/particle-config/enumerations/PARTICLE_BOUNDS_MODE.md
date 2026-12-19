[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [particle/particle-config](../README.md) / PARTICLE\_BOUNDS\_MODE

# Enumeration: PARTICLE\_BOUNDS\_MODE

Defined in: [src/particle/particle-config.ts:44](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-config.ts#L44)

包围体策略

## Enumeration Members

### ADAPTIVE

> **ADAPTIVE**: `"adaptive"`

Defined in: [src/particle/particle-config.ts:48](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-config.ts#L48)

按存活粒子实时聚合，每帧 O(n)，更紧凑

***

### FIXED

> **FIXED**: `"fixed"`

Defined in: [src/particle/particle-config.ts:46](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-config.ts#L46)

保守固定包围体：形状范围 + 最大位移 + 最大尺寸，每帧 O(1)
