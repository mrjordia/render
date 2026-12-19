[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [core/viewport](../README.md) / Viewport

# Class: Viewport

Defined in: [src/core/viewport.ts:159](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L159)

视口：一个「场景 + 相机 + 渲染区域」的渲染单元。

## Remarks

视口拥有独立的系统集合（渲染 / 变换 / 相机 / 灯光 / 动画 / 粒子等）与 Pass 列表，
由 [Engine](../../engine/classes/Engine.md) 创建与管理；支持离屏渲染目标、后处理链、视口级雾 / 颜色管理覆盖，以及射线拾取能力。

## Constructors

### Constructor

> **new Viewport**(`config`, `renderSystem`, `renderer?`): `Viewport`

Defined in: [src/core/viewport.ts:238](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L238)

#### Parameters

##### config

[`ViewportConfig`](../interfaces/ViewportConfig.md)

视口配置

##### renderSystem

[`RenderSystem`](../../system/render-system/classes/RenderSystem.md)

渲染系统；由 `Engine` 创建并注入

##### renderer?

[`Renderer`](../../renderer/classes/Renderer.md)

渲染器；`UPDATE` 相位合并派发与钩子上下文依赖它，省略时视口级钩子不派发

#### Returns

`Viewport`

## Properties

### camera

> **camera**: [`Entity`](../../entity/classes/Entity.md)

Defined in: [src/core/viewport.ts:168](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L168)

***

### clearOptions

> **clearOptions**: [`ViewportClearOptions`](../interfaces/ViewportClearOptions.md)

Defined in: [src/core/viewport.ts:203](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L203)

***

### commandQueue

> `readonly` **commandQueue**: [`RenderCommandQueue`](../../render/render-command-queue/classes/RenderCommandQueue.md)

Defined in: [src/core/viewport.ts:231](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L231)

***

### depthOptions

> **depthOptions**: [`ViewportDepthOptions`](../interfaces/ViewportDepthOptions.md)

Defined in: [src/core/viewport.ts:204](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L204)

***

### enabled

> **enabled**: `boolean`

Defined in: [src/core/viewport.ts:166](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L166)

***

### fog

> **fog**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`FogConfig`](../../scene/interfaces/FogConfig.md)\>

Defined in: [src/core/viewport.ts:171](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L171)

视口级雾覆盖；undefined 表示继承场景配置

***

### groupTransition

> **groupTransition**: `object`

Defined in: [src/core/viewport.ts:206](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L206)

渲染组切换时的附件加载策略（可运行时修改，下一帧生效）

#### preserveDepth

> **preserveDepth**: `boolean`

#### preserveStencil

> **preserveStencil**: `boolean`

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/viewport.ts:160](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L160)

***

### index

> **index**: `number`

Defined in: [src/core/viewport.ts:167](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L167)

***

### name

> `readonly` **name**: `string`

Defined in: [src/core/viewport.ts:165](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L165)

***

### outputTarget

> **outputTarget**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`RenderTarget`](../../render-target/classes/RenderTarget.md)\>

Defined in: [src/core/viewport.ts:164](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L164)

最终输出 RT；null = Canvas

***

### renderSystem

> **renderSystem**: [`RenderSystem`](../../system/render-system/classes/RenderSystem.md)

Defined in: [src/core/viewport.ts:169](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L169)

***

### renderTarget

> **renderTarget**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`RenderTarget`](../../render-target/classes/RenderTarget.md)\>

Defined in: [src/core/viewport.ts:162](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L162)

***

### scene

> **scene**: [`Scene`](../../scene/classes/Scene.md)

Defined in: [src/core/viewport.ts:161](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L161)

## Accessors

### animationSystem

#### Get Signature

> **get** **animationSystem**(): [`AnimationSystem`](../../system/animation-system/classes/AnimationSystem.md)

Defined in: [src/core/viewport.ts:610](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L610)

##### Returns

[`AnimationSystem`](../../system/animation-system/classes/AnimationSystem.md)

***

### attachmentSystem

#### Get Signature

> **get** **attachmentSystem**(): [`AttachmentSystem`](../../system/attachment-system/classes/AttachmentSystem.md)

Defined in: [src/core/viewport.ts:612](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L612)

##### Returns

[`AttachmentSystem`](../../system/attachment-system/classes/AttachmentSystem.md)

***

### cameraSystem

#### Get Signature

> **get** **cameraSystem**(): [`CameraSystem`](../../system/camera-system/classes/CameraSystem.md)

Defined in: [src/core/viewport.ts:345](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L345)

##### Returns

[`CameraSystem`](../../system/camera-system/classes/CameraSystem.md)

***

### canUseSharedHdrSceneTarget

#### Get Signature

> **get** **canUseSharedHdrSceneTarget**(): `boolean`

Defined in: [src/core/viewport.ts:468](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L468)

当前视口是否适合进入 Canvas 级共享 HDR 场景目标。

共享目标需要所有 Canvas 输出视口共用同一套场景颜色/深度；
有独立 RenderTarget、后处理或最终输出 RT 的视口必须保留私有路径。

##### Returns

`boolean`

***

### canvasOutputMode

#### Get Signature

> **get** **canvasOutputMode**(): [`COLOR_PIPELINE_MODE`](../../../color/color-management/enumerations/COLOR_PIPELINE_MODE.md) \| `null`

Defined in: [src/core/viewport.ts:580](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L580)

该视口是否输出到 Canvas；返回 null 表示输出到 RT。

##### Returns

[`COLOR_PIPELINE_MODE`](../../../color/color-management/enumerations/COLOR_PIPELINE_MODE.md) \| `null`

***

### canvasPixelHeight

#### Get Signature

> **get** **canvasPixelHeight**(): `number`

Defined in: [src/core/viewport.ts:341](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L341)

##### Returns

`number`

***

### canvasPixelWidth

#### Get Signature

> **get** **canvasPixelWidth**(): `number`

Defined in: [src/core/viewport.ts:340](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L340)

##### Returns

`number`

***

### canvasPixelX

#### Get Signature

> **get** **canvasPixelX**(): `number`

Defined in: [src/core/viewport.ts:338](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L338)

Canvas 上的绝对像素矩形（最终输出使用）。
与 pixelX/pixelY 分开：场景目标可能从 (0,0) 开始，但最终输出必须落在 Canvas 的视口区域。

##### Returns

`number`

***

### canvasPixelY

#### Get Signature

> **get** **canvasPixelY**(): `number`

Defined in: [src/core/viewport.ts:339](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L339)

##### Returns

`number`

***

### colorManagement

#### Get Signature

> **get** **colorManagement**(): `Partial`\<[`ColorManagementConfig`](../../../color/color-management/interfaces/ColorManagementConfig.md)\> \| `undefined`

Defined in: [src/core/viewport.ts:357](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L357)

视口级颜色管理覆盖；undefined 表示继承 Engine 配置。
运行时请整体替换对象（或调用 `invalidateColorManagement()`），
原地修改字段不会自动刷新缓存。

##### Returns

`Partial`\<[`ColorManagementConfig`](../../../color/color-management/interfaces/ColorManagementConfig.md)\> \| `undefined`

#### Set Signature

> **set** **colorManagement**(`value`): `void`

Defined in: [src/core/viewport.ts:361](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L361)

##### Parameters

###### value

`Partial`\<[`ColorManagementConfig`](../../../color/color-management/interfaces/ColorManagementConfig.md)\> \| `undefined`

##### Returns

`void`

***

### colorOutputToCanvas

#### Get Signature

> **get** **colorOutputToCanvas**(): `boolean`

Defined in: [src/core/viewport.ts:562](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L562)

兼容旧命名。

##### Returns

`boolean`

***

### colorTarget

#### Get Signature

> **get** **colorTarget**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`RenderTarget`](../../render-target/classes/RenderTarget.md)\>

Defined in: [src/core/viewport.ts:493](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L493)

本次渲染实际使用的颜色目标：共享 HDR 目标 > 私有 HDR 目标 > 用户 RenderTarget。

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`RenderTarget`](../../render-target/classes/RenderTarget.md)\>

***

### dither

#### Get Signature

> **get** **dither**(): `boolean`

Defined in: [src/core/viewport.ts:388](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L388)

运行时最终输出 dither 开关（仅 PresentPass/最终输出使用）。

##### Returns

`boolean`

#### Set Signature

> **set** **dither**(`value`): `void`

Defined in: [src/core/viewport.ts:392](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L392)

##### Parameters

###### value

`boolean`

##### Returns

`void`

***

### effectiveColorManagement

#### Get Signature

> **get** **effectiveColorManagement**(): [`ResolvedColorManagementConfig`](../../../color/color-management/type-aliases/ResolvedColorManagementConfig.md)

Defined in: [src/core/viewport.ts:402](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L402)

实际生效的颜色管理配置：Engine 默认 + 视口覆盖（按覆盖对象引用缓存）。

##### Returns

[`ResolvedColorManagementConfig`](../../../color/color-management/type-aliases/ResolvedColorManagementConfig.md)

***

### effectiveFog

#### Get Signature

> **get** **effectiveFog**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`FogConfig`](../../scene/interfaces/FogConfig.md)\>

Defined in: [src/core/viewport.ts:348](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L348)

实际生效的雾配置：视口覆盖优先，未覆盖（undefined）时回退场景配置

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`FogConfig`](../../scene/interfaces/FogConfig.md)\>

***

### exposure

#### Get Signature

> **get** **exposure**(): `number`

Defined in: [src/core/viewport.ts:373](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L373)

运行时曝光（EV）；等价于替换 colorManagement.exposure。

##### Returns

`number`

#### Set Signature

> **set** **exposure**(`value`): `void`

Defined in: [src/core/viewport.ts:377](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L377)

##### Parameters

###### value

`number`

##### Returns

`void`

***

### hasPostProcess

#### Get Signature

> **get** **hasPostProcess**(): `boolean`

Defined in: [src/core/viewport.ts:575](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L575)

是否包含后处理 Pass（清屏/最终输出策略使用）。

##### Returns

`boolean`

***

### height

#### Get Signature

> **get** **height**(): `number`

Defined in: [src/core/viewport.ts:305](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L305)

##### Returns

`number`

***

### hookStats

#### Get Signature

> **get** **hookStats**(): [`HookStatsSnapshot`](../../hook/hook-stats/interfaces/HookStatsSnapshot.md)

Defined in: [src/core/viewport.ts:762](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L762)

视口级钩子运行统计快照。

##### Remarks

计数始终维护；耗时字段仅在 `Stats` 开启或对应钩子设置了慢钩子阈值时更新。

##### Returns

[`HookStatsSnapshot`](../../hook/hook-stats/interfaces/HookStatsSnapshot.md)

注册项总数、启用数、累计执行 / 抛错 / 跳过次数与逐项明细

***

### lightSystem

#### Get Signature

> **get** **lightSystem**(): [`LightSystem`](../../system/light-system/classes/LightSystem.md)

Defined in: [src/core/viewport.ts:343](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L343)

##### Returns

[`LightSystem`](../../system/light-system/classes/LightSystem.md)

***

### materialEncodesOutput

#### Get Signature

> **get** **materialEncodesOutput**(): `boolean`

Defined in: [src/core/viewport.ts:552](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L552)

是否由材质直接编码最终输出（LDR 且无后处理；RT 按其 colorSpace）。

##### Returns

`boolean`

***

### materialShaderContext

#### Get Signature

> **get** **materialShaderContext**(): [`MaterialShaderContext`](../../../material/material-shader-context/interfaces/MaterialShaderContext.md)

Defined in: [src/core/viewport.ts:587](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L587)

材质生成 shader 时使用的上下文（按颜色配置与输出目标缓存）。

##### Returns

[`MaterialShaderContext`](../../../material/material-shader-context/interfaces/MaterialShaderContext.md)

***

### particleSystem

#### Get Signature

> **get** **particleSystem**(): [`ParticleSystem`](../../system/particle-system/classes/ParticleSystem.md)

Defined in: [src/core/viewport.ts:614](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L614)

##### Returns

[`ParticleSystem`](../../system/particle-system/classes/ParticleSystem.md)

***

### passes

#### Get Signature

> **get** **passes**(): readonly [`RenderPass`](../../pass/render-pass/classes/RenderPass.md)[]

Defined in: [src/core/viewport.ts:702](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L702)

##### Returns

readonly [`RenderPass`](../../pass/render-pass/classes/RenderPass.md)[]

***

### pixelHeight

#### Get Signature

> **get** **pixelHeight**(): `number`

Defined in: [src/core/viewport.ts:329](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L329)

##### Returns

`number`

***

### pixelWidth

#### Get Signature

> **get** **pixelWidth**(): `number`

Defined in: [src/core/viewport.ts:324](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L324)

##### Returns

`number`

***

### pixelX

#### Get Signature

> **get** **pixelX**(): `number`

Defined in: [src/core/viewport.ts:314](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L314)

场景目标内的绘制矩形。

- 每视口独立 HDR 目标 / 用户 RenderTarget：局部坐标 `(0,0,target.size)`；
- Canvas 级共享 HDR 目标：使用 Canvas 绝对矩形（目标本身与 Canvas 同尺寸）；
- 直接写 Canvas：使用 Canvas 绝对矩形。

##### Returns

`number`

***

### pixelY

#### Get Signature

> **get** **pixelY**(): `number`

Defined in: [src/core/viewport.ts:319](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L319)

##### Returns

`number`

***

### presentedByGroup

#### Get Signature

> **get** **presentedByGroup**(): `boolean`

Defined in: [src/core/viewport.ts:453](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L453)

最终输出是否由组级 Presenter（`GroupPresenter`）统一执行。

为 `true` 时该视口自身的 `OutputPass` 必须跳过，

##### Returns

`boolean`

***

### sceneColorSpace

#### Get Signature

> **get** **sceneColorSpace**(): [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/core/viewport.ts:567](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L567)

当前场景颜色目标的数据颜色空间。

##### Returns

[`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

***

### sceneTarget

#### Get Signature

> **get** **sceneTarget**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`RenderTarget`](../../render-target/classes/RenderTarget.md)\>

Defined in: [src/core/viewport.ts:434](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L434)

HDR 场景目标；非 HDR 模式为 null。

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`RenderTarget`](../../render-target/classes/RenderTarget.md)\>

***

### sharedSceneOutputOwner

#### Get Signature

> **get** **sharedSceneOutputOwner**(): `boolean`

Defined in: [src/core/viewport.ts:444](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L444)

是否为共享场景目标最终 OutputPass 的所有者。

##### Returns

`boolean`

***

### systems

#### Get Signature

> **get** **systems**(): [`AbstractSystem`](../../system/abstract-system/classes/AbstractSystem.md)[]

Defined in: [src/core/viewport.ts:616](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L616)

##### Returns

[`AbstractSystem`](../../system/abstract-system/classes/AbstractSystem.md)[]

***

### transformSystem

#### Get Signature

> **get** **transformSystem**(): [`TransformSystem`](../../system/transform-system/classes/TransformSystem.md)

Defined in: [src/core/viewport.ts:608](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L608)

##### Returns

[`TransformSystem`](../../system/transform-system/classes/TransformSystem.md)

***

### usesSharedSceneTarget

#### Get Signature

> **get** **usesSharedSceneTarget**(): `boolean`

Defined in: [src/core/viewport.ts:439](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L439)

是否使用 Canvas 级共享 HDR 场景目标（多视口共享颜色/深度）。

##### Returns

`boolean`

***

### width

#### Get Signature

> **get** **width**(): `number`

Defined in: [src/core/viewport.ts:304](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L304)

##### Returns

`number`

***

### x

#### Get Signature

> **get** **x**(): `number`

Defined in: [src/core/viewport.ts:302](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L302)

##### Returns

`number`

***

### y

#### Get Signature

> **get** **y**(): `number`

Defined in: [src/core/viewport.ts:303](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L303)

##### Returns

`number`

## Methods

### addHook()

> **addHook**(`options`): [`HookHandle`](../../hook/hook-registry/interfaces/HookHandle.md)

Defined in: [src/core/viewport.ts:719](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L719)

注册视口级生命周期钩子。

#### Parameters

##### options

[`HookOptions`](../../hook/hook-registry/interfaces/HookOptions.md)

相位、相位内顺序、名称、启用状态与回调

#### Returns

[`HookHandle`](../../hook/hook-registry/interfaces/HookHandle.md)

钩子句柄；可运行时切换 `enabled`，或调用 `dispose()` 注销

#### Remarks

钩子由 `Engine` 在每帧固定相位派发：`BEFORE_UPDATE` / `AFTER_UPDATE` / `BEFORE_RENDER` /
`AFTER_RECORD` / `AFTER_SUBMIT` 由 [Viewport.dispatchHooks](#dispatchhooks) 直接派发；
`UPDATE` 相位与系统合并，由 [Viewport.update](#update) 派发。

钩子只提供插入点，不提供替换系统或 Pass 的能力；随视口一起销毁。
设备丢失恢复时视口会重建，钩子定义由 `Engine` 自动重放；回调应通过 `HookContext`
访问引擎与视口，不要捕获注册时的实例引用。

#### Throws

传入引擎级相位（`FRAME_BEGIN` / `FRAME_END`）时抛出

***

### addPass()

> **addPass**(`pass`): `this`

Defined in: [src/core/viewport.ts:674](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L674)

#### Parameters

##### pass

[`RenderPass`](../../pass/render-pass/classes/RenderPass.md)

#### Returns

`this`

***

### assignSharedSceneTarget()

> **assignSharedSceneTarget**(`target`, `outputOwner?`): `void`

Defined in: [src/core/viewport.ts:479](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L479)

由 Engine 分配共享场景目标；`target = null` 表示恢复私有目标。
共享目标由 Engine 拥有，Viewport 不负责销毁。

#### Parameters

##### target

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`RenderTarget`](../../render-target/classes/RenderTarget.md)\>

##### outputOwner?

`boolean` = `false`

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [src/core/viewport.ts:918](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L918)

#### Returns

`void`

***

### dispatchHooks()

> **dispatchHooks**(`phase`, `delta`, `frameId`): `void`

Defined in: [src/core/viewport.ts:750](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L750)

派发指定相位的钩子。

#### Parameters

##### phase

[`HOOK_PHASE`](../../hook/hook-phase/enumerations/HOOK_PHASE.md)

相位

##### delta

`number`

帧间隔（秒）

##### frameId

`number`

引擎帧号

#### Returns

`void`

#### Remarks

由 `Engine` 在每帧的固定阶段调用，应用层无需手动调用；
`UPDATE` 相位由 [Viewport.update](#update) 合并派发，不经过本方法。
上下文中的引用只在本次派发内有效。

***

### exportHooks()

> **exportHooks**(): [`HookDefinition`](../../hook/hook-registry/interfaces/HookDefinition.md)[]

Defined in: [src/core/viewport.ts:735](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L735)

导出当前视口仍有效的钩子定义。

#### Returns

[`HookDefinition`](../../hook/hook-registry/interfaces/HookDefinition.md)[]

钩子定义列表；已注销的钩子不在其中

#### Remarks

设备丢失恢复时由 `Engine` 自动导出并重放到新视口；也可用于把整套钩子复制到另一个视口。

***

### invalidateColorManagement()

> **invalidateColorManagement**(): `void`

Defined in: [src/core/viewport.ts:368](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L368)

原地修改覆盖字段后调用，使 effectiveColorManagement 重新解析。

#### Returns

`void`

***

### pick()

> **pick**(`ndcX`, `ndcY`, `options?`): [`RayHit`](../../raycast/ray-hit/interfaces/RayHit.md) \| `null`

Defined in: [src/core/viewport.ts:840](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L840)

射线拾取（NDC 输入）：返回最近命中。

#### Parameters

##### ndcX

`number`

NDC 横坐标（-1 = 视口左边缘）

##### ndcY

`number`

NDC 纵坐标（-1 = 视口下边缘）

##### options?

[`RaycastOptions`](../../raycast/raycast-options/interfaces/RaycastOptions.md)

查询选项

#### Returns

[`RayHit`](../../raycast/ray-hit/interfaces/RayHit.md) \| `null`

最近命中；缺少相机组件或未命中时返回 `null`

#### Remarks

门面方法：相机负责把 NDC 变成世界射线，`scene.raycaster` 负责查询，
视口只补上点 / 线需要的屏幕上下文（画布像素高度）。
判定逻辑（拓扑分发、实例枚举、精确 / 近似标记）全部位于 `core/raycast`。

默认按当前相机的 `layerMask` 过滤对象；可通过 `options.layerMask` 显式覆盖。

NDC 约定见 `AbstractCameraComponent.createRay`（`x/y ∈ [-1, 1]`，**+y 向上**）。

***

### pickAll()

> **pickAll**(`ndcX`, `ndcY`, `options?`, `out?`): [`RayHit`](../../raycast/ray-hit/interfaces/RayHit.md)[]

Defined in: [src/core/viewport.ts:859](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L859)

射线拾取（NDC 输入）：返回全部命中（默认按距离升序）。

#### Parameters

##### ndcX

`number`

NDC 横坐标

##### ndcY

`number`

NDC 纵坐标

##### options?

[`RaycastOptions`](../../raycast/raycast-options/interfaces/RaycastOptions.md)

查询选项（`maxResults` / `sortByDistance` / `layerMask` 在此生效）

##### out?

[`RayHit`](../../raycast/ray-hit/interfaces/RayHit.md)[] = `[]`

结果数组；省略时新建

#### Returns

[`RayHit`](../../raycast/ray-hit/interfaces/RayHit.md)[]

命中数组（即 `out`）

***

### pickAtPixel()

> **pickAtPixel**(`canvasX`, `canvasY`, `options?`): [`RayHit`](../../raycast/ray-hit/interfaces/RayHit.md) \| `null`

Defined in: [src/core/viewport.ts:881](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L881)

射线拾取（画布像素输入）。

#### Parameters

##### canvasX

`number`

画布像素 X

##### canvasY

`number`

画布像素 Y

##### options?

[`RaycastOptions`](../../raycast/raycast-options/interfaces/RaycastOptions.md)

查询选项

#### Returns

[`RayHit`](../../raycast/ray-hit/interfaces/RayHit.md) \| `null`

最近命中；视口尺寸无效 / 缺少相机 / 未命中时返回 `null`

#### Remarks

画布像素原点在左上、`+y` 向下；NDC 的 `+y` 向上，这里做一次轴向翻转。
矩形取 `canvasPixelX/Y/Width/Height`（最终输出坐标，而非场景目标的局部坐标）。

***

### removePass()

> **removePass**(`name`, `destroy?`): `this`

Defined in: [src/core/viewport.ts:694](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L694)

移除指定名称的 Pass。

#### Parameters

##### name

`string`

##### destroy?

`boolean` = `true`

是否同时销毁 Pass 持有的 GPU 资源（默认 true，避免泄漏；
               如需移除后复用同一实例，请显式传 false）

#### Returns

`this`

***

### setAllClearMode()

> **setAllClearMode**(`mode`): `void`

Defined in: [src/core/viewport.ts:668](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L668)

#### Parameters

##### mode

[`ATTACHMENT_LOAD_OP`](../../../constant/enumerations/ATTACHMENT_LOAD_OP.md)

#### Returns

`void`

***

### setDither()

> **setDither**(`value`): `this`

Defined in: [src/core/viewport.ts:396](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L396)

#### Parameters

##### value

`boolean`

#### Returns

`this`

***

### setExposure()

> **setExposure**(`value`): `this`

Defined in: [src/core/viewport.ts:382](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L382)

#### Parameters

##### value

`number`

#### Returns

`this`

***

### setGroupPresented()

> **setGroupPresented**(`value`): `void`

Defined in: [src/core/viewport.ts:458](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L458)

由 `Engine` 设置：该视口是否需要让出最终输出给组级 Presenter。

#### Parameters

##### value

`boolean`

#### Returns

`void`

***

### syncPixelRect()

> **syncPixelRect**(`targetWidth`, `targetHeight`): `void`

Defined in: [src/core/viewport.ts:663](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L663)

按渲染目标的设备像素尺寸刷新画布视口的像素矩形。
由 Engine 在每帧收集命令前统一调用，避免 ClearPass(priority 0)
读到 RenderSystem(GeometryPass 内) 上一帧写下的旧值。
RenderTarget 视口使用自身尺寸，不参与该计算。

#### Parameters

##### targetWidth

`number`

##### targetHeight

`number`

#### Returns

`void`

***

### syncSceneTarget()

> **syncSceneTarget**(`renderer`): `void`

Defined in: [src/core/viewport.ts:501](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L501)

创建/调整 HDR 场景目标（由 Engine 每帧在像素矩形同步后调用）。
非 HDR 或设备不支持时释放内部目标。

#### Parameters

##### renderer

[`Renderer`](../../renderer/classes/Renderer.md)

#### Returns

`void`

***

### update()

> **update**(`delta`, `frameId?`): `void`

Defined in: [src/core/viewport.ts:789](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L789)

每帧更新：按优先级派发系统。

#### Parameters

##### delta

`number`

帧间隔（秒）

##### frameId?

`number`

引擎帧号；省略时按 `0` 传入钩子上下文

#### Returns

`void`

#### Remarks

注册了 `UPDATE` 相位钩子时，钩子与系统合并为同一有序序列派发
（优先级升序、同优先级系统先于钩子），可使用 `HOOK_ORDER` 锚点落在指定系统之间。

***

### updatePixelRect()

> **updatePixelRect**(`targetWidth`, `targetHeight`): `Viewport`

Defined in: [src/core/viewport.ts:631](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/viewport.ts#L631)

#### Parameters

##### targetWidth

`number`

##### targetHeight

`number`

#### Returns

`Viewport`
