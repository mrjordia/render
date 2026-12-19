[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/render-command](../README.md) / ComputeDispatchCommand

# Interface: ComputeDispatchCommand

Defined in: [src/core/render/render-command.ts:244](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L244)

GPU 计算分发命令。
该命令不进入 RenderPass，而是在 `submit()` 中先于所有渲染命令编码到 ComputePass。

## Properties

### bindGroup?

> `optional` **bindGroup?**: `GPUBindGroup`

Defined in: [src/core/render/render-command.ts:249](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L249)

单绑定组快捷方式（`@group(0)`），与 `bindGroups` 可并存

***

### bindGroupIndex?

> `optional` **bindGroupIndex?**: `number`

Defined in: [src/core/render/render-command.ts:250](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L250)

***

### bindGroups?

> `optional` **bindGroups?**: readonly `object`[]

Defined in: [src/core/render/render-command.ts:254](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L254)

多绑定组（按 `group` 升序编码）

***

### dynamicOffsets?

> `optional` **dynamicOffsets?**: readonly `number`[]

Defined in: [src/core/render/render-command.ts:252](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L252)

动态偏移（与 `bindGroup` 配合）

***

### indirect?

> `optional` **indirect?**: `object`

Defined in: [src/core/render/render-command.ts:260](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L260)

间接 dispatch 参数（`dispatchWorkgroupsIndirect`）

#### buffer

> **buffer**: `GPUBuffer`

#### offset?

> `optional` **offset?**: `number`

***

### label?

> `optional` **label?**: `string`

Defined in: [src/core/render/render-command.ts:262](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L262)

调试标签（`pushDebugGroup` 预留）

***

### passPriority

> **passPriority**: [`PASS_PRIORITY`](../../../../constant/enumerations/PASS_PRIORITY.md)

Defined in: [src/core/render/render-command.ts:246](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L246)

***

### pipeline

> **pipeline**: `GPUComputePipeline`

Defined in: [src/core/render/render-command.ts:247](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L247)

***

### type

> **type**: [`COMPUTE_DISPATCH`](../../../../constant/enumerations/RENDER_COMMAND_TYPE.md#compute_dispatch)

Defined in: [src/core/render/render-command.ts:245](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L245)

***

### viewport

> **viewport**: [`Viewport`](../../../viewport/classes/Viewport.md)

Defined in: [src/core/render/render-command.ts:263](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L263)

***

### workgroupCountX?

> `optional` **workgroupCountX?**: `number`

Defined in: [src/core/render/render-command.ts:256](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L256)

固定 dispatch 规模（与 `indirect` 二选一）

***

### workgroupCountY?

> `optional` **workgroupCountY?**: `number`

Defined in: [src/core/render/render-command.ts:257](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L257)

***

### workgroupCountZ?

> `optional` **workgroupCountZ?**: `number`

Defined in: [src/core/render/render-command.ts:258](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L258)
