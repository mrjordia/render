[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/pipeline-manager](../README.md) / resolveBlendState

# Function: resolveBlendState()

> **resolveBlendState**(`mode`): `GPUBlendState`

Defined in: [src/core/render/pipeline-manager.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L17)

材质混合模式 → WebGPU blend state。
纯函数暴露给单测，避免为验证混合因子而构造模拟 GPU 管线。

## Parameters

### mode

[`BLEND_MODE`](../../../../constant/enumerations/BLEND_MODE.md)

## Returns

`GPUBlendState`
