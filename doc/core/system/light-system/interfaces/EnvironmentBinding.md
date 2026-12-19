[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/system/light-system](../README.md) / EnvironmentBinding

# Interface: EnvironmentBinding

Defined in: [src/core/system/light-system.ts:44](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/light-system.ts#L44)

用结构化接口而不是直接依赖 `Environment` 类，避免 core → environment 的强耦合；
`Environment` 天然满足该结构。

## Properties

### mipCount

> **mipCount**: `number`

Defined in: [src/core/system/light-system.ts:50](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/light-system.ts#L50)

预过滤 mip 数

***

### sh9

> **sh9**: `Float32Array`

Defined in: [src/core/system/light-system.ts:48](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/light-system.ts#L48)

SH9 系数（27 floats，rgb 交错）

***

### specularCube

> **specularCube**: [`AbstractTexture`](../../../../texture/abstract-texture/classes/AbstractTexture.md)

Defined in: [src/core/system/light-system.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/light-system.ts#L46)

预过滤镜面 cube（mip 链 = roughness）
