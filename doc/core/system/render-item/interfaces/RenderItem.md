[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/system/render-item](../README.md) / RenderItem

# Interface: RenderItem

Defined in: [src/core/system/render-item.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/render-item.ts#L25)

一次绘制的描述（`RenderSystem` 产出 → `RenderCommandQueue` 消费）。

排序口径以队列为准，见 `RenderCommandQueue._compareDrawCommands`：
`renderingGroupId` → 混合桶 → `sortOrder` → `viewZ`。

这里**不预计算 `sortKey`**：队列从不读取它（历史遗留死路径），
而每个渲染项每帧构造一个 `bigint` 纯属分配开销。

**多材质子网格契约**
- 存在 `subMeshes` 的索引几何体按每个子网格产出一条主 `RenderItem`，附带 `subMeshIndex` 与
  `drawRange`（`{ firstIndex; indexCount; baseVertex }`）；存在 `drawRange` 时仅提交该子网格的
  索引范围，缺省时保持整几何体绘制；
- `geometry` 仍指向完整 `RenderableGeometry`（管线布局 / 能力校验不变）；同一组件的多个子网格
  共享 `objectData` / `worldMatrix` / `viewZ`；
- `passMaterials` 仍覆盖整几何体，不按子网格拆分（对应 RenderItem 不带 `subMeshIndex` / `drawRange`）；
- 排序在现有 `renderingGroupId → blend → sortOrder → viewZ` 后追加 `subMeshIndex` 稳定 tie-breaker。

## Properties

### drawRange?

> `optional` **drawRange?**: `object`

Defined in: [src/core/system/render-item.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/render-item.ts#L43)

子网格索引绘制范围；省略时绘制整几何体。

#### baseVertex

> `readonly` **baseVertex**: `number`

#### firstIndex

> `readonly` **firstIndex**: `number`

#### indexCount

> `readonly` **indexCount**: `number`

***

### geometry

> **geometry**: [`RenderableGeometry`](../../../../geometry/renderable-geometry/interfaces/RenderableGeometry.md)

Defined in: [src/core/system/render-item.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/render-item.ts#L27)

可渲染几何体。

***

### material

> **material**: [`AbstractMaterial`](../../../../material/abstract-material/classes/AbstractMaterial.md)

Defined in: [src/core/system/render-item.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/render-item.ts#L29)

材质（子网格绘制项为解析后的对应材质）。

***

### objectData

> **objectData**: [`ObjectData`](../../object-data/classes/ObjectData.md)

Defined in: [src/core/system/render-item.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/render-item.ts#L39)

对象的绑定数据（变换 UBO / BindGroup 等）。

***

### renderingGroupId?

> `optional` **renderingGroupId?**: `number`

Defined in: [src/core/system/render-item.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/render-item.ts#L37)

渲染组 id（用于分组渲染）。

***

### sortOrder

> **sortOrder**: `number`

Defined in: [src/core/system/render-item.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/render-item.ts#L35)

绘制顺序 = 组件 renderOrder + 材质 renderOrder（排序首关键字）。

***

### subMeshIndex?

> `optional` **subMeshIndex?**: `number`

Defined in: [src/core/system/render-item.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/render-item.ts#L41)

命中的子网格下标（`geometry.subMeshes` 下标；整几何体绘制时省略）。

***

### viewZ

> **viewZ**: `number`

Defined in: [src/core/system/render-item.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/render-item.ts#L33)

视图空间 Z（用于透明排序）。

***

### worldMatrix

> **worldMatrix**: [`Matrix44`](../../../../math/matrix44/classes/Matrix44.md)

Defined in: [src/core/system/render-item.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/render-item.ts#L31)

世界矩阵。
