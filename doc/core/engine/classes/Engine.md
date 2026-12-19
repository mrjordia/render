[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [core/engine](../README.md) / Engine

# Class: Engine

Defined in: [src/core/engine.ts:225](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L225)

WebGPU 渲染引擎入口（单例）。

## Remarks

通过 [Engine.Create](#create) 异步创建；负责 GPU 设备 / 适配器生命周期、视口管理、
多视口共享 HDR 场景目标调度、颜色管理解析与每帧驱动（`start` / `stop` / `tick`）。
同一时刻仅存在一个实例；设备丢失会自动重建并恢复视口。

帧调度可替换：默认 `start()` 使用 `requestAnimationFrame`，可通过
`EngineConfig.frameDriver` 或 `start(driver)` 注入自定义驱动；需要完全手动控制时
停止自动循环后调用 [Engine.tick](#tick) 单帧推进。

## Example

```ts
const engine = await Engine.Create({ renderer: { canvas } });
engine.addViewport({ x: 0, y: 0, width: canvas.clientWidth, height: canvas.clientHeight, scene, camera });
engine.start();
```

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/core/engine.ts:284](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L284)

***

### renderer

> `readonly` **renderer**: [`Renderer`](../../renderer/classes/Renderer.md)

Defined in: [src/core/engine.ts:230](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L230)

***

### onDeviceLost

> `static` **onDeviceLost**: (() => `void`) \| `null` = `null`

Defined in: [src/core/engine.ts:282](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L282)

***

### onDeviceRestored

> `static` **onDeviceRestored**: (() => `void`) \| `null` = `null`

Defined in: [src/core/engine.ts:283](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L283)

## Accessors

### canvasGroup

#### Get Signature

> **get** **canvasGroup**(): [`CanvasGroupStatus`](../../render/canvas-group/interfaces/CanvasGroupStatus.md)

Defined in: [src/core/engine.ts:1024](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L1024)

Canvas 组状态快照（只读诊断）。

这里暴露 `shared` / 尺寸 / `revision` / 参与者数量等生命周期信息。

##### Returns

[`CanvasGroupStatus`](../../render/canvas-group/interfaces/CanvasGroupStatus.md)

***

### clock

#### Get Signature

> **get** **clock**(): `Readonly`\<*typeof* `this._clock`\>

Defined in: [src/core/engine.ts:986](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L986)

##### Returns

`Readonly`\<*typeof* `this._clock`\>

***

### colorManagement

#### Get Signature

> **get** **colorManagement**(): [`ResolvedColorManagementConfig`](../../../color/color-management/type-aliases/ResolvedColorManagementConfig.md)

Defined in: [src/core/engine.ts:992](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L992)

已解析的颜色管理配置（实际生效模式）

##### Returns

[`ResolvedColorManagementConfig`](../../../color/color-management/type-aliases/ResolvedColorManagementConfig.md)

***

### frameGraphStats

#### Get Signature

> **get** **frameGraphStats**(): [`FrameGraphStatsSnapshot`](../../frame-graph/frame-graph-stats/interfaces/FrameGraphStatsSnapshot.md)

Defined in: [src/core/engine.ts:1067](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L1067)

Frame Graph 统计快照（只读，多视口合并）。

来自各视口的 `PostChainPass`：每 Pass 的 GPU/CPU 毫秒、带宽估算、
执行/跳过数量、瞬态逻辑/物理字节与别名节省。

无后处理链时返回空快照（`passes` 为空、`gpuTiming` 为 false）。

##### Returns

[`FrameGraphStatsSnapshot`](../../frame-graph/frame-graph-stats/interfaces/FrameGraphStatsSnapshot.md)

***

### frameHookStats

#### Get Signature

> **get** **frameHookStats**(): [`HookStatsSnapshot`](../../hook/hook-stats/interfaces/HookStatsSnapshot.md)

Defined in: [src/core/engine.ts:722](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L722)

引擎级钩子运行统计快照。

##### Remarks

计数始终维护；耗时字段仅在 `Stats` 开启或对应钩子设置了慢钩子阈值时更新。

##### Returns

[`HookStatsSnapshot`](../../hook/hook-stats/interfaces/HookStatsSnapshot.md)

注册项总数、启用数、累计执行 / 抛错 / 跳过次数与逐项明细

***

### frameId

#### Get Signature

> **get** **frameId**(): `number`

Defined in: [src/core/engine.ts:996](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L996)

当前渲染帧号，用于跨 Viewport 去重

##### Returns

`number`

***

### isRunning

#### Get Signature

> **get** **isRunning**(): `boolean`

Defined in: [src/core/engine.ts:985](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L985)

##### Returns

`boolean`

***

### limits

#### Get Signature

> **get** **limits**(): `Readonly`\<[`EngineLimits`](../interfaces/EngineLimits.md)\>

Defined in: [src/core/engine.ts:988](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L988)

当前生效的运行时限额（只读快照）

##### Returns

`Readonly`\<[`EngineLimits`](../interfaces/EngineLimits.md)\>

***

### multiviewConfig

#### Get Signature

> **get** **multiviewConfig**(): [`ResolvedMultiviewConfig`](../../render/multiview-config/type-aliases/ResolvedMultiviewConfig.md)

Defined in: [src/core/engine.ts:1017](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L1017)

多视口资源策略（组级，已解析/只读）。

决定是否尝试共享 Canvas 级 HDR 场景目标；实际结果见 `multiviewPlan`。

##### Returns

[`ResolvedMultiviewConfig`](../../render/multiview-config/type-aliases/ResolvedMultiviewConfig.md)

***

### multiviewPlan

#### Get Signature

> **get** **multiviewPlan**(): [`MultiviewPlan`](../../render/multiview-plan/interfaces/MultiviewPlan.md) \| `null`

Defined in: [src/core/engine.ts:1005](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L1005)

最近一次多视口计划（只读诊断）。

- 计划由 `computeMultiviewPlan()` 纯函数产出，`AUTO` 决策与既有行为一致；
- 可用于排查「为什么没有共享」「谁负责最终输出」「每个视口走哪条路径」；
- `null` 表示尚未渲染过任何一帧。

##### Returns

[`MultiviewPlan`](../../render/multiview-plan/interfaces/MultiviewPlan.md) \| `null`

***

### multiviewStats

#### Get Signature

> **get** **multiviewStats**(): [`MultiviewStats`](../interfaces/MultiviewStats.md)

Defined in: [src/core/engine.ts:1032](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L1032)

多视口诊断统计（只读快照）。

包含：`sharedGroupId`、回退原因、颜色作用域、参与者、Presenter、
共享目标 `revision` 与显存估算、计划器运行/缓存命中次数。

##### Returns

[`MultiviewStats`](../interfaces/MultiviewStats.md)

***

### requestedColorManagement

#### Get Signature

> **get** **requestedColorManagement**(): [`ResolvedColorManagementConfig`](../../../color/color-management/type-aliases/ResolvedColorManagementConfig.md)

Defined in: [src/core/engine.ts:994](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L994)

调用方请求的颜色管理配置（可能为 AUTO/HDR）

##### Returns

[`ResolvedColorManagementConfig`](../../../color/color-management/type-aliases/ResolvedColorManagementConfig.md)

***

### adapter

#### Get Signature

> **get** `static` **adapter**(): `GPUAdapter`

Defined in: [src/core/engine.ts:496](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L496)

##### Returns

`GPUAdapter`

***

### device

#### Get Signature

> **get** `static` **device**(): `GPUDevice`

Defined in: [src/core/engine.ts:501](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L501)

##### Returns

`GPUDevice`

***

### instance

#### Get Signature

> **get** `static` **instance**(): `Engine`

Defined in: [src/core/engine.ts:491](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L491)

##### Returns

`Engine`

## Methods

### addHook()

> **addHook**(`options`): [`HookHandle`](../../hook/hook-registry/interfaces/HookHandle.md)

Defined in: [src/core/engine.ts:692](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L692)

注册引擎级生命周期钩子。

#### Parameters

##### options

[`HookOptions`](../../hook/hook-registry/interfaces/HookOptions.md)

相位、相位内顺序、名称、启用状态与回调

#### Returns

[`HookHandle`](../../hook/hook-registry/interfaces/HookHandle.md)

钩子句柄；可运行时切换 `enabled`，或调用 `dispose()` 注销

#### Remarks

仅接受 `FRAME_BEGIN` / `FRAME_END` 相位，每帧各派发一次；
需要访问具体视口时请改用 `Viewport.addHook`。

设备丢失恢复时钩子定义会自动重放到新引擎实例；回调应通过 `HookContext`
访问引擎与视口，不要捕获注册时的实例引用。

#### Throws

传入视口级相位时抛出

***

### addViewport()

> **addViewport**(`viewportConfig`): [`Viewport`](../../viewport/classes/Viewport.md)

Defined in: [src/core/engine.ts:649](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L649)

#### Parameters

##### viewportConfig

[`ViewportConfig`](../../viewport/interfaces/ViewportConfig.md)

#### Returns

[`Viewport`](../../viewport/classes/Viewport.md)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/core/engine.ts:944](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L944)

#### Returns

`void`

***

### getViewportPlan()

> **getViewportPlan**(`viewportId`): [`RenderViewPlan`](../../render/multiview-plan/interfaces/RenderViewPlan.md) \| `null`

Defined in: [src/core/engine.ts:1008](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L1008)

某个视口在当前计划中的条目（不存在时返回 null）。

#### Parameters

##### viewportId

`string`

#### Returns

[`RenderViewPlan`](../../render/multiview-plan/interfaces/RenderViewPlan.md) \| `null`

***

### getViewports()

> **getViewports**(`out`): readonly [`Viewport`](../../viewport/classes/Viewport.md)[]

Defined in: [src/core/engine.ts:526](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L526)

#### Parameters

##### out

[`Viewport`](../../viewport/classes/Viewport.md)[]

#### Returns

readonly [`Viewport`](../../viewport/classes/Viewport.md)[]

***

### releaseGPUResources()

> **releaseGPUResources**(): `void`

Defined in: [src/core/engine.ts:970](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L970)

#### Returns

`void`

***

### removeViewport()

> **removeViewport**(`viewport`): `void`

Defined in: [src/core/engine.ts:669](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L669)

#### Parameters

##### viewport

[`Viewport`](../../viewport/classes/Viewport.md)

#### Returns

`void`

***

### setPixelRatio()

> **setPixelRatio**(`ratio`): `void`

Defined in: [src/core/engine.ts:537](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L537)

#### Parameters

##### ratio

`number`

#### Returns

`void`

***

### setSize()

> **setSize**(`width`, `height`): `void`

Defined in: [src/core/engine.ts:532](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L532)

#### Parameters

##### width

`number`

##### height

`number`

#### Returns

`void`

***

### start()

> **start**(`driver?`): `void`

Defined in: [src/core/engine.ts:906](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L906)

启动自动渲染循环。

#### Parameters

##### driver?

[`FrameDriver`](../../frame-driver/interfaces/FrameDriver.md)

自定义帧驱动（本次运行覆盖默认驱动）

#### Returns

`void`

#### Remarks

幂等：已在运行时忽略。使用 `driver`（省略时使用 `EngineConfig.frameDriver`，
再省略时使用内置 [RafFrameDriver](../../frame-driver/classes/RafFrameDriver.md)）调度帧回调，每帧执行内部帧管线；
使用 `stop()` 停止，手动驱动请改用 [tick](#tick)。

首帧回调只建立时间基准（`delta = 0`），之后按驱动传入的毫秒时间戳差计算帧间隔；
因此自定义驱动的时间源只要单调递增即可，无需与 `performance.now()` 同源。
时间戳回退（负间隔）按 `delta = 0` 处理；配置了 `EngineConfig.maxDeltaSeconds` 时，
超过上限的间隔会被钳制到该值。

`driver` 仅对本次运行生效：设备丢失恢复后会改用 `EngineConfig.frameDriver`（或默认 RAF）。

***

### stop()

> **stop**(): `void`

Defined in: [src/core/engine.ts:931](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L931)

#### Returns

`void`

***

### addLifecycleListener()

> `static` **addLifecycleListener**(`listener`): () => `void`

Defined in: [src/core/engine.ts:287](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L287)

注册生命周期监听；返回注销函数。

#### Parameters

##### listener

[`EngineLifecycleListener`](../interfaces/EngineLifecycleListener.md)

#### Returns

() => `void`

***

### Create()

> `static` **Create**(`config`): `Promise`\<`Engine`\>

Defined in: [src/core/engine.ts:379](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L379)

#### Parameters

##### config

[`EngineConfig`](../interfaces/EngineConfig.md)

#### Returns

`Promise`\<`Engine`\>

***

### forceDeviceLost()

> `static` **forceDeviceLost**(): `void`

Defined in: [src/core/engine.ts:304](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L304)

#### Returns

`void`

## 引擎

### tick()

> **tick**(`deltaSeconds`, `timeMs?`): `void`

Defined in: [src/core/engine.ts:767](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/engine.ts#L767)

手动推进一帧。

#### Parameters

##### deltaSeconds

`number`

帧间隔（秒）

##### timeMs?

`number`

时间戳（毫秒，可选）

#### Returns

`void`

#### Remarks

只推进当前引擎一帧，不会调度下一帧；可在 `stop()` 之后用于编辑器单步、
确定性测试或自定义调度载体。

- `deltaSeconds` 单位为秒，必须为非负有限数，非法值告警并忽略；
- `timeMs` 为可选的毫秒时间戳，传入时同步写入 `clock.lastTime`，省略时保持不变；
- `maxDeltaSeconds` 只约束自动循环，手动 `tick` 的 delta 由调用方自行控制；
- 自动循环（`start()`）运行期间调用会被忽略并告警一次（避免同一帧被推进两次）；
- 帧管线执行期间重入调用同样会被忽略并告警一次。
