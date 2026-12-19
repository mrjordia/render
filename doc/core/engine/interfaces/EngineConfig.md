[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [core/engine](../README.md) / EngineConfig

# Interface: EngineConfig

Defined in: [src/core/engine.ts:79](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L79)

引擎配置。

## Properties

### colorManagement?

> `optional` **colorManagement?**: `Partial`\<[`ColorManagementConfig`](../../../color/color-management/interfaces/ColorManagementConfig.md)\>

Defined in: [src/core/engine.ts:91](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L91)

颜色管理 / HDR / 色调映射配置。
默认 `AUTO`：支持 HDR 时使用内部 rgba16float 场景目标 + OutputPass，否则回退 LDR_SRGB。

***

### frameDriver?

> `optional` **frameDriver?**: [`FrameDriver`](../../frame-driver/interfaces/FrameDriver.md)

Defined in: [src/core/engine.ts:124](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L124)

默认帧驱动（自动循环的调度载体）。

#### Remarks

省略时使用内置 [RafFrameDriver](../../frame-driver/classes/RafFrameDriver.md)（`requestAnimationFrame`）。
传入后由 `start()` 在未显式指定驱动时使用；手动 [Engine.tick](../classes/Engine.md#tick) 不依赖它。

设备丢失恢复时会沿用同一配置并重新 `start()`，因此传入的驱动必须可被重复
`start()` / `stop()`；若驱动绑定一次性资源（如 WebXR session），请不要放在这里，
而是在 `EngineLifecycleListener.onDeviceRestored` 中重新 `start(newDriver)`。

***

### limits?

> `optional` **limits?**: [`EngineLimits`](EngineLimits.md)

Defined in: [src/core/engine.ts:86](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L86)

***

### maxDeltaSeconds?

> `optional` **maxDeltaSeconds?**: `number`

Defined in: [src/core/engine.ts:134](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L134)

自动循环单帧间隔上限（秒）。

#### Remarks

仅约束 `start()` / 帧驱动计算出的帧间隔，用于避免切后台恢复、断点或卡顿时出现
巨大 delta；超过上限时按该值推进，时间戳回退（负间隔）按 0 处理。
手动 [Engine.tick](../classes/Engine.md#tick) 的 `deltaSeconds` 由调用方自行控制，不受此限制。
省略或非法值表示不限制（默认，保持原始间隔）。

***

### multiview?

> `optional` **multiview?**: `Partial`\<[`MultiviewConfig`](../../render/multiview-config/interfaces/MultiviewConfig.md)\>

Defined in: [src/core/engine.ts:101](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L101)

多视口资源策略（组级）。

- `resourceMode: 'auto'`（默认）：按条件自动推导共享 / 私有；
- `'shared'`：请求共享，条件不满足时回退私有并记录原因；
- `'private'`：强制每视口独立目标；
- `sharedColor` / `sharedDepth`：首期仅支持同时为 `true`，
  否则回退全私有并记录 `partial-share-unsupported`。

***

### renderer

> **renderer**: [`RendererConfig`](../../renderer/interfaces/RendererConfig.md)

Defined in: [src/core/engine.ts:83](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L83)

渲染器配置（canvas 等）。

***

### requiredFeatures?

> `optional` **requiredFeatures?**: `GPUFeatureName`[]

Defined in: [src/core/engine.ts:107](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L107)

需要申请的 WebGPU 特性（如 `'timestamp-query'`）。
省略时不申请任何特性；适配器不支持时 `requestDevice` 会拒绝，
由 `Engine.Create` 的调用方处理。

***

### requiredLimits?

> `optional` **requiredLimits?**: `Record`\<`string`, `number`\>

Defined in: [src/core/engine.ts:112](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L112)

需要申请的设备限额（键名见 `GPUDevice.limits`）。
省略时使用规范默认值；首期迭代求解的规模在默认限额内，

***

### texturePoolSizeInMB?

> `optional` **texturePoolSizeInMB?**: `number`

Defined in: [src/core/engine.ts:85](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L85)

纹理池预算（MB）；等价于 limits.texturePoolSizeInMB，保留以兼容旧调用

***

### UUIDMode?

> `optional` **UUIDMode?**: [`UUID_MODE`](../../../constant/enumerations/UUID_MODE.md)

Defined in: [src/core/engine.ts:81](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L81)

唯一 ID 生成模式，默认 `PERFORMANCE`
