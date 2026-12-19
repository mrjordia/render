[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/raycast/raycast-options](../README.md) / RaycastOptions

# Interface: RaycastOptions

Defined in: [src/core/raycast/raycast-options.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycast-options.ts#L29)

射线查询选项。

## Remarks

全部字段可选，省略时按"精确 + 尊重 `pickable` + 使用空间索引"的默认行为执行。
`Viewport.pick*` 会额外填入当前相机的 `layerMask`；直接调用 `scene.raycaster`
时 `layerMask` 保持未设置，即不按层过滤。

## Properties

### componentTypes?

> `optional` **componentTypes?**: [`COMPONENT_TYPE`](../../../../constant/enumerations/COMPONENT_TYPE.md)[]

Defined in: [src/core/raycast/raycast-options.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycast-options.ts#L61)

组件类型白名单（可选快捷过滤）。

不设置时**不按类型过滤**（所有 `GraphicComponent` 都参与），
自定义图形组件无需枚举扩展即可被查中。

***

### filter?

> `optional` **filter?**: (`component`) => `boolean`

Defined in: [src/core/raycast/raycast-options.ts:63](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycast-options.ts#L63)

追加谓词过滤（在其它候选条件之后执行）

#### Parameters

##### component

[`GraphicComponent`](../../../../graphic/graphic-component/classes/GraphicComponent.md)

#### Returns

`boolean`

***

### includeInstances?

> `optional` **includeInstances?**: `boolean`

Defined in: [src/core/raycast/raycast-options.ts:65](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycast-options.ts#L65)

是否逐实例判定并返回 `instanceIndex`（默认 `true`）

***

### layerMask?

> `optional` **layerMask?**: `number`

Defined in: [src/core/raycast/raycast-options.ts:54](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycast-options.ts#L54)

相机层掩码过滤器（可选）。

#### Remarks

- 省略：不按层过滤（直接调用 `scene.raycaster` 的默认行为）；
- 数字：仅命中 `(component.layerMask & layerMask) !== 0` 的对象；
- `0`：过滤掉所有对象。

`Viewport.pick*` 会默认填入当前相机的 [AbstractCameraComponent.layerMask](../../../../camera/abstract-camera-component/classes/AbstractCameraComponent.md#layermask)；
显式传入可覆盖（例如编辑器查询被相机排除的层时传 `LAYER_ALL`）。

***

### lineRadius?

> `optional` **lineRadius?**: `number`

Defined in: [src/core/raycast/raycast-options.ts:73](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycast-options.ts#L73)

线段命中半径（世界单位）；省略时按 `screen` 换算，再退回世界单位默认值

***

### maxResults?

> `optional` **maxResults?**: `number`

Defined in: [src/core/raycast/raycast-options.ts:69](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycast-options.ts#L69)

结果数量上限（超出部分被截断，配合 `sortByDistance` 生效）

***

### pickableOnly?

> `optional` **pickableOnly?**: `boolean`

Defined in: [src/core/raycast/raycast-options.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycast-options.ts#L42)

是否跳过 `pickable = false` 的组件与实体子树。

默认 `true`；置 `false` 可做"只查被隐藏的辅助物体"这类反向查询。

***

### pointRadius?

> `optional` **pointRadius?**: `number`

Defined in: [src/core/raycast/raycast-options.ts:75](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycast-options.ts#L75)

点命中半径（世界单位）；省略时同上

***

### precise?

> `optional` **precise?**: `boolean`

Defined in: [src/core/raycast/raycast-options.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycast-options.ts#L36)

是否做几何级精确判定。

- `true`（默认）：按相交器逐图元判定；
- `false`：只做包围球判定（用于悬停预检等高频调用），结果必然带 `approximate = true`。

***

### screen?

> `optional` **screen?**: [`RayScreenContext`](RayScreenContext.md)

Defined in: [src/core/raycast/raycast-options.ts:77](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycast-options.ts#L77)

屏幕空间换算上下文（点 / 线需要；三角网格可省略）

***

### sortByDistance?

> `optional` **sortByDistance?**: `boolean`

Defined in: [src/core/raycast/raycast-options.ts:71](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycast-options.ts#L71)

是否按距离升序（默认 `true`）

***

### useSpatialIndex?

> `optional` **useSpatialIndex?**: `boolean`

Defined in: [src/core/raycast/raycast-options.ts:67](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycast-options.ts#L67)

有空间索引时是否用它做粗筛（默认 `true`）
