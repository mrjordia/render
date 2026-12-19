[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [core/viewport](../README.md) / ViewportConfig

# Interface: ViewportConfig

Defined in: [src/core/viewport.ts:96](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L96)

视口配置。

## Properties

### camera

> **camera**: [`Entity`](../../entity/classes/Entity.md)

Defined in: [src/core/viewport.ts:108](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L108)

相机实体（其 CAMERA 组件作为该视口的相机）

***

### clearOptions?

> `optional` **clearOptions?**: `Partial`\<[`ViewportClearOptions`](ViewportClearOptions.md)\>

Defined in: [src/core/viewport.ts:124](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L124)

清屏 / 附件加载存储选项覆盖

***

### colorManagement?

> `optional` **colorManagement?**: `Partial`\<[`ColorManagementConfig`](../../../color/color-management/interfaces/ColorManagementConfig.md)\>

Defined in: [src/core/viewport.ts:140](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L140)

视口级颜色管理覆盖；省略时继承 Engine 配置。
`AUTO` 按设备能力解析为 HDR 或 LDR_SRGB。

***

### depthOptions?

> `optional` **depthOptions?**: `Partial`\<[`ViewportDepthOptions`](ViewportDepthOptions.md)\>

Defined in: [src/core/viewport.ts:126](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L126)

深度测试选项覆盖

***

### enabled?

> `optional` **enabled?**: `boolean`

Defined in: [src/core/viewport.ts:120](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L120)

是否启用该视口的渲染，默认 true

***

### fog?

> `optional` **fog?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`FogConfig`](../../scene/interfaces/FogConfig.md)\>

Defined in: [src/core/viewport.ts:133](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L133)

视口级雾覆盖：
 - 省略（undefined）→ 使用场景配置
 - null → 该视口禁用雾
 - FogConfig → 使用该配置

***

### groupTransition?

> `optional` **groupTransition?**: [`ViewportGroupTransitionOptions`](ViewportGroupTransitionOptions.md)

Defined in: [src/core/viewport.ts:135](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L135)

渲染组切换时的附件加载策略（运行时可直接修改 `viewport.groupTransition`）

***

### height

> **height**: `number`

Defined in: [src/core/viewport.ts:104](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L104)

视口高度（像素）

***

### hooks?

> `optional` **hooks?**: [`HookDefinition`](../../hook/hook-registry/interfaces/HookDefinition.md)[]

Defined in: [src/core/viewport.ts:148](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L148)

随视口创建即注册的生命周期钩子。

#### Remarks

与 `viewport.addHook` 等价，只是声明式写法；设备丢失恢复时视口会按此配置重建并自动重放。
引擎级相位（`FRAME_BEGIN` / `FRAME_END`）会抛错，请改用 `Engine.addHook`。

***

### index?

> `optional` **index?**: `number`

Defined in: [src/core/viewport.ts:122](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L122)

视口排序索引（升序渲染，用于叠加顺序）

***

### name?

> `optional` **name?**: `string`

Defined in: [src/core/viewport.ts:118](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L118)

视口名称（调试用）

***

### outputTarget?

> `optional` **outputTarget?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`RenderTarget`](../../render-target/classes/RenderTarget.md)\>

Defined in: [src/core/viewport.ts:116](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L116)

最终输出 RT（可选）。
- 省略 / null：后处理或 HDR 输出到 Canvas
- 设置后：最终输出到该 RT（HDR/LDR 后处理均可）

***

### renderTarget?

> `optional` **renderTarget?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`RenderTarget`](../../render-target/classes/RenderTarget.md)\>

Defined in: [src/core/viewport.ts:110](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L110)

离屏渲染目标；省略 / null 时直接渲染到 Canvas

***

### scene

> **scene**: [`Scene`](../../scene/classes/Scene.md)

Defined in: [src/core/viewport.ts:106](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L106)

渲染的场景

***

### width

> **width**: `number`

Defined in: [src/core/viewport.ts:102](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L102)

视口宽度（像素）

***

### x

> **x**: `number`

Defined in: [src/core/viewport.ts:98](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L98)

视口在画布上的 X（像素）

***

### y

> **y**: `number`

Defined in: [src/core/viewport.ts:100](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/viewport.ts#L100)

视口在画布上的 Y（像素）
