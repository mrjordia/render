[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [particle/particle-config](../README.md) / resolveParticleEmitterConfig

# Function: resolveParticleEmitterConfig()

> **resolveParticleEmitterConfig**(`config?`): [`ParticleEmitterConfig`](../interfaces/ParticleEmitterConfig.md)

Defined in: [src/particle/particle-config.ts:137](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/particle/particle-config.ts#L137)

解析为完整配置（向量/颜色均做深拷贝，避免共享默认值被调用方改写）

## Parameters

### config?

`Partial`\<[`ParticleEmitterConfig`](../interfaces/ParticleEmitterConfig.md)\> = `{}`

## Returns

[`ParticleEmitterConfig`](../interfaces/ParticleEmitterConfig.md)
