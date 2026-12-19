[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/render-command](../README.md) / DrawCommand

# Interface: DrawCommand

Defined in: [src/core/render/render-command.ts:51](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L51)

绘制命令：几何 + 材质 + 变换 + 相机 / 灯光系统，供队列排序后编码为 draw。

## Remarks

**多材质子网格契约**
可选 `subMeshIndex?` 用于排序 tie-breaker，`drawRange?: { firstIndex; indexCount; baseVertex }`
用于索引范围绘制。
存在 `drawRange` 时编码为
`drawIndexed(drawRange.indexCount, instanceCount, drawRange.firstIndex, drawRange.baseVertex, 0)`，
且 `RenderFrameStats.totalTriangles` / draw call 统计按范围计算；缺省时保持整几何体绘制。

## Properties

### cameraSystem

> **cameraSystem**: [`CameraSystem`](../../../system/camera-system/classes/CameraSystem.md)

Defined in: [src/core/render/render-command.ts:65](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L65)

***

### drawRange?

> `optional` **drawRange?**: `object`

Defined in: [src/core/render/render-command.ts:72](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L72)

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

Defined in: [src/core/render/render-command.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L62)

***

### lightSystem

> **lightSystem**: [`LightSystem`](../../../system/light-system/classes/LightSystem.md)

Defined in: [src/core/render/render-command.ts:66](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L66)

***

### material

> **material**: [`AbstractMaterial`](../../../../material/abstract-material/classes/AbstractMaterial.md)

Defined in: [src/core/render/render-command.ts:63](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L63)

***

### objectData

> **objectData**: [`ObjectData`](../../../system/object-data/classes/ObjectData.md)

Defined in: [src/core/render/render-command.ts:64](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L64)

***

### passPriority

> **passPriority**: [`PASS_PRIORITY`](../../../../constant/enumerations/PASS_PRIORITY.md)

Defined in: [src/core/render/render-command.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L53)

***

### renderingGroupId

> **renderingGroupId**: `number`

Defined in: [src/core/render/render-command.ts:54](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L54)

***

### sortOrder?

> `optional` **sortOrder?**: `number`

Defined in: [src/core/render/render-command.ts:60](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L60)

绘制顺序（= 组件 renderOrder + 材质 renderOrder）。
作为排序的首关键字，用于多趟绘制（模板 mask → 封口 → 正常物体）；
缺省/0 时与旧排序完全一致。

***

### subMeshIndex?

> `optional` **subMeshIndex?**: `number`

Defined in: [src/core/render/render-command.ts:70](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L70)

子网格下标（`geometry.subMeshes` 下标；整几何体绘制时省略），用作排序稳定 tie-breaker。

***

### type

> **type**: [`DRAW`](../../../../constant/enumerations/RENDER_COMMAND_TYPE.md#draw) \| [`DRAW_INDEXED`](../../../../constant/enumerations/RENDER_COMMAND_TYPE.md#draw_indexed)

Defined in: [src/core/render/render-command.ts:52](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L52)

***

### viewport

> **viewport**: [`Viewport`](../../../viewport/classes/Viewport.md)

Defined in: [src/core/render/render-command.ts:67](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L67)

***

### viewZ

> **viewZ**: `number`

Defined in: [src/core/render/render-command.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L61)

***

### worldMatrix

> **worldMatrix**: [`Matrix44`](../../../../math/matrix44/classes/Matrix44.md)

Defined in: [src/core/render/render-command.ts:68](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-command.ts#L68)
