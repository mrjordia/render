[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [environment/environment-registry](../README.md) / EnvironmentRegistryStats

# Interface: EnvironmentRegistryStats

Defined in: [src/environment/environment-registry.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment-registry.ts#L14)

环境注册表统计（缓存条目 / 命中 / 显存估算等）。

## Properties

### brdfLutSize

> **brdfLutSize**: `number`

Defined in: [src/environment/environment-registry.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment-registry.ts#L22)

LUT 边长

***

### environments

> **environments**: `number`

Defined in: [src/environment/environment-registry.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment-registry.ts#L16)

缓存中的环境数量

***

### hasBrdfLut

> **hasBrdfLut**: `boolean`

Defined in: [src/environment/environment-registry.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment-registry.ts#L20)

BRDF LUT 是否已生成

***

### specularBytes

> **specularBytes**: `number`

Defined in: [src/environment/environment-registry.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment-registry.ts#L18)

预过滤 cube 的估算显存（字节）
