[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/pipeline-manager](../README.md) / PipelineManager

# Class: PipelineManager

Defined in: [src/core/render/pipeline-manager.ts:121](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L121)

管线管理器：按描述符缓存并按需创建 `GPURenderPipeline` / `GPUComputePipeline`。

## Remarks

缓存键包含几何布局签名、材质 id / `featureKey`、混合 / 深度状态、颜色格式、采样数、
颜色管理上下文与各 bind group layout 标识。材质作者契约：任何影响 WGSL 变体、顶点布局需求
或管线状态的变化都必须进入 `featureKey`（或通过材质修订号进入缓存键）并能在变化后重建管线；
仅写入 uniform 的数值不得进入 `featureKey`。

失效与共享约定：
- 非共享材质（`sharedPipelineKey === null`）的缓存键包含 `material.version` 与 `featureKey`；
  `needsUpdate()` / 特征变化后的下一次绘制会回收该材质旧管线并重建；
- 共享管线材质（`sharedPipelineKey !== null`）按共享程序键 + 共享布局签名缓存，
  不按 `material.id` / `version` 分桶；
- 创建失败会按缓存键记录失败状态并只输出一次可读诊断（可通过 `logShaderCode` 附加最终 WGSL），
  同一键在材质失效 / 版本变化前不会重复尝试或刷屏。

## Constructors

### Constructor

> **new PipelineManager**(): `PipelineManager`

#### Returns

`PipelineManager`

## Properties

### lastDiagnostic

> **lastDiagnostic**: [`PipelineCreationDiagnostic`](../interfaces/PipelineCreationDiagnostic.md) \| `null` = `null`

Defined in: [src/core/render/pipeline-manager.ts:138](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L138)

最近一次管线创建失败诊断（成功创建不会清除；仅记录最近一次失败）。

***

### logShaderCode

> **logShaderCode**: `boolean` = `false`

Defined in: [src/core/render/pipeline-manager.ts:144](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L144)

是否在失败诊断日志中附加最终 WGSL 源码（默认 `false`）。
也可通过 `lastDiagnostic.shaderCode` 读取最近一次失败的 WGSL。

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/render/pipeline-manager.ts:439](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L439)

#### Returns

`void`

***

### getOrCreate()

> **getOrCreate**(`geometry`, `material`, `format`, `sampleCount`, `depthOpts`, `cameraLayout`, `lightLayout`, `objectLayout`, `shaderContext?`): `GPURenderPipeline` \| `null`

Defined in: [src/core/render/pipeline-manager.ts:165](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L165)

获取缓存的渲染管线，不存在时按材质 shader / 状态创建。

#### Parameters

##### geometry

[`RenderableGeometry`](../../../../geometry/renderable-geometry/interfaces/RenderableGeometry.md)

##### material

[`AbstractMaterial`](../../../../material/abstract-material/classes/AbstractMaterial.md)

##### format

`GPUTextureFormat`

##### sampleCount

`number`

##### depthOpts

[`ViewportDepthOptions`](../../../viewport/interfaces/ViewportDepthOptions.md)

##### cameraLayout

`GPUBindGroupLayout`

##### lightLayout

`GPUBindGroupLayout`

##### objectLayout

`GPUBindGroupLayout`

##### shaderContext?

[`MaterialShaderContext`](../../../../material/material-shader-context/interfaces/MaterialShaderContext.md) = `DEFAULT_MATERIAL_SHADER_CONTEXT`

#### Returns

`GPURenderPipeline` \| `null`

可用的渲染管线；创建失败或材质布局为空时返回 `null`

#### Remarks

WebGPU 的 WGSL / 管线校验错误通常通过异步 error scope 上报（`createShaderModule` /
`createRenderPipeline` 不抛异常）：首次创建返回管线后，若校验失败会移除无效管线、
记录 `lastDiagnostic` 并按缓存键标记失败；之后的请求返回 `null` 且不重复刷屏，
直到材质失效 / 版本变化生成新的缓存键。

***

### invalidateMaterial()

> **invalidateMaterial**(`materialId`): `void`

Defined in: [src/core/render/pipeline-manager.ts:425](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L425)

显式失效某个非共享材质相关的管线，释放对应管线资源并清除失败记录。

#### Parameters

##### materialId

`string`

#### Returns

`void`

#### Remarks

匹配缓存键中的 `mat_<materialId>_` 段；共享管线（`sharedPipelineKey` 非空）
不受单个材质实例的失效影响，需使用 [invalidateSharedPipeline](#invalidatesharedpipeline)。

***

### invalidateSharedPipeline()

> **invalidateSharedPipeline**(`sharedPipelineKey`): `void`

Defined in: [src/core/render/pipeline-manager.ts:434](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/pipeline-manager.ts#L434)

显式失效某个共享程序键相关的管线（如共享 shader 源码热更新后调用）。
会释放所有使用该共享键的管线资源并清除对应失败记录。

#### Parameters

##### sharedPipelineKey

`string`

#### Returns

`void`
