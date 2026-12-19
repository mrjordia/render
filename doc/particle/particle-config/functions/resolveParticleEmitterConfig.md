[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [particle/particle-config](../README.md) / resolveParticleEmitterConfig

# Function: resolveParticleEmitterConfig()

> **resolveParticleEmitterConfig**(`config?`): [`ParticleEmitterConfig`](../interfaces/ParticleEmitterConfig.md)

Defined in: [src/particle/particle-config.ts:137](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-config.ts#L137)

解析为完整配置（向量/颜色均做深拷贝，避免共享默认值被调用方改写）

## Parameters

### config?

`Partial`\<[`ParticleEmitterConfig`](../interfaces/ParticleEmitterConfig.md)\> = `{}`

## Returns

[`ParticleEmitterConfig`](../interfaces/ParticleEmitterConfig.md)
