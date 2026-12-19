[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/hook/hook-context](../README.md) / HookContext

# Interface: HookContext

Defined in: [src/core/hook/hook-context.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-context.ts#L26)

钩子执行上下文。

## Remarks

每次相位派发创建一次，同一相位内的所有钩子共享同一个实例。
上下文及其中的引用只在本次派发内有效——设备丢失会重建引擎与视口，
帧外缓存 [HookContext.viewport](#viewport)、[HookContext.renderer](#renderer) 等引用会失效。

视口相关信息按相位填充：

| 字段 | 引擎级相位 | 视口级相位 |
| --- | --- | --- |
| `viewport` / `scene` | `null` | 当前视口 / 场景 |
| `camera` | `null` | 相机组件（缺少时为 `null`） |
| `queue` | `null` | 视口命令队列 |
| `renderer` / `engine` / `frameId` / `delta` | 始终有效 | 始终有效 |

## Properties

### camera

> `readonly` **camera**: [`AbstractCameraComponent`](../../../../camera/abstract-camera-component/classes/AbstractCameraComponent.md) \| `null`

Defined in: [src/core/hook/hook-context.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-context.ts#L40)

视口相机的相机组件；引擎级相位或相机实体缺少该组件时为 `null`。

***

### delta

> `readonly` **delta**: `number`

Defined in: [src/core/hook/hook-context.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-context.ts#L30)

帧间隔（秒），为引擎原始值，未经过动画调度器的时间缩放。

***

### engine

> `readonly` **engine**: [`Engine`](../../../engine/classes/Engine.md)

Defined in: [src/core/hook/hook-context.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-context.ts#L32)

当前引擎实例。

***

### frameId

> `readonly` **frameId**: `number`

Defined in: [src/core/hook/hook-context.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-context.ts#L28)

引擎帧号；同一帧内所有视口一致，可用于跨视口去重。

***

### queue

> `readonly` **queue**: [`RenderCommandQueue`](../../../render/render-command-queue/classes/RenderCommandQueue.md) \| `null`

Defined in: [src/core/hook/hook-context.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-context.ts#L42)

视口命令队列；引擎级相位为 `null`。

***

### renderer

> `readonly` **renderer**: [`Renderer`](../../../renderer/classes/Renderer.md)

Defined in: [src/core/hook/hook-context.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-context.ts#L38)

渲染器。

***

### scene

> `readonly` **scene**: [`Scene`](../../../scene/classes/Scene.md) \| `null`

Defined in: [src/core/hook/hook-context.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-context.ts#L36)

视口当前渲染的场景；引擎级相位为 `null`。

***

### viewport

> `readonly` **viewport**: [`Viewport`](../../../viewport/classes/Viewport.md) \| `null`

Defined in: [src/core/hook/hook-context.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-context.ts#L34)

派发该相位的视口；引擎级相位为 `null`。
