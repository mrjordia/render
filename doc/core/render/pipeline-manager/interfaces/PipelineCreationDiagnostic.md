[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/pipeline-manager](../README.md) / PipelineCreationDiagnostic

# Interface: PipelineCreationDiagnostic

Defined in: [src/core/render/pipeline-manager.ts:72](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L72)

管线创建失败诊断信息。

## Properties

### blend

> **blend**: `boolean`

Defined in: [src/core/render/pipeline-manager.ts:94](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L94)

是否启用混合

***

### defines

> **defines**: `string`[]

Defined in: [src/core/render/pipeline-manager.ts:84](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L84)

`getShaderDefines` 返回的 define 列表

***

### depthCompare

> **depthCompare**: `string`

Defined in: [src/core/render/pipeline-manager.ts:92](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L92)

生效的深度比较

***

### depthWriteEnabled

> **depthWriteEnabled**: `boolean`

Defined in: [src/core/render/pipeline-manager.ts:90](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L90)

生效的深度写开关

***

### error

> **error**: `unknown`

Defined in: [src/core/render/pipeline-manager.ts:100](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L100)

捕获到的异常

***

### featureKey

> **featureKey**: `string`

Defined in: [src/core/render/pipeline-manager.ts:82](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L82)

材质特征签名

***

### format

> **format**: `GPUTextureFormat`

Defined in: [src/core/render/pipeline-manager.ts:86](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L86)

渲染目标格式

***

### materialId

> **materialId**: `string`

Defined in: [src/core/render/pipeline-manager.ts:74](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L74)

材质 id

***

### materialName

> **materialName**: `string`

Defined in: [src/core/render/pipeline-manager.ts:76](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L76)

材质名称

***

### materialType

> **materialType**: `string`

Defined in: [src/core/render/pipeline-manager.ts:78](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L78)

材质类名

***

### materialVersion

> **materialVersion**: `number`

Defined in: [src/core/render/pipeline-manager.ts:80](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L80)

材质版本号（对应 `AbstractMaterial.version`）

***

### pipelineKey

> **pipelineKey**: `string`

Defined in: [src/core/render/pipeline-manager.ts:96](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L96)

管线缓存键

***

### sampleCount

> **sampleCount**: `number`

Defined in: [src/core/render/pipeline-manager.ts:88](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L88)

多重采样数

***

### shaderCode

> **shaderCode**: `string`

Defined in: [src/core/render/pipeline-manager.ts:98](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L98)

最终生成的 WGSL 源码（用于诊断；可能为空）
