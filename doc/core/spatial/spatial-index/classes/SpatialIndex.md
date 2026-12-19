[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/spatial/spatial-index](../README.md) / SpatialIndex

# Class: SpatialIndex

Defined in: [src/core/spatial/spatial-index.ts:67](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/spatial-index.ts#L67)

场景空间索引：**opt-in** 的查询加速器。

关键约束：
 - 条目包围体口径与 `RenderSystem` 的剔除**逐字一致**（球），因此
   `queryFrustum` 的结果集与"线性扫描 + 球剔除"**完全相同**，索引只影响耗时；
 - **不替代**剔除的最终判定（`Geometry.frustumContainsSphere` 仍是唯一裁决者）；
 - 结构变化（`scene.revision`）触发全量重建；移动物体按 `worldVersion` 增量重挂；
   若物体移出根节点范围，退化为一次全量重建（避免"索引里存在但查不到"）。

## Constructors

### Constructor

> **new SpatialIndex**(`scene`, `options?`): `SpatialIndex`

Defined in: [src/core/spatial/spatial-index.ts:86](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/spatial-index.ts#L86)

#### Parameters

##### scene

[`Scene`](../../../scene/classes/Scene.md)

##### options?

[`SpatialIndexOptions`](../interfaces/SpatialIndexOptions.md) = `{}`

#### Returns

`SpatialIndex`

## Accessors

### stats

#### Get Signature

> **get** **stats**(): [`SpatialIndexStats`](../interfaces/SpatialIndexStats.md)

Defined in: [src/core/spatial/spatial-index.ts:220](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/spatial-index.ts#L220)

##### Returns

[`SpatialIndexStats`](../interfaces/SpatialIndexStats.md)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/spatial/spatial-index.ts:229](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/spatial-index.ts#L229)

#### Returns

`void`

***

### queryAabb()

> **queryAabb**(`minX`, `minY`, `minZ`, `maxX`, `maxY`, `maxZ`, `out`): [`GraphicComponent`](../../../../graphic/graphic-component/classes/GraphicComponent.md)[]

Defined in: [src/core/spatial/spatial-index.ts:180](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/spatial-index.ts#L180)

#### Parameters

##### minX

`number`

##### minY

`number`

##### minZ

`number`

##### maxX

`number`

##### maxY

`number`

##### maxZ

`number`

##### out

[`GraphicComponent`](../../../../graphic/graphic-component/classes/GraphicComponent.md)[]

#### Returns

[`GraphicComponent`](../../../../graphic/graphic-component/classes/GraphicComponent.md)[]

***

### queryFrustum()

> **queryFrustum**(`frustum`, `out`): [`GraphicComponent`](../../../../graphic/graphic-component/classes/GraphicComponent.md)[]

Defined in: [src/core/spatial/spatial-index.ts:153](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/spatial-index.ts#L153)

#### Parameters

##### frustum

[`Frustum`](../../../../math/frustum/classes/Frustum.md)

##### out

[`GraphicComponent`](../../../../graphic/graphic-component/classes/GraphicComponent.md)[]

#### Returns

[`GraphicComponent`](../../../../graphic/graphic-component/classes/GraphicComponent.md)[]

***

### querySphere()

> **querySphere**(`cx`, `cy`, `cz`, `radius`, `out`): [`GraphicComponent`](../../../../graphic/graphic-component/classes/GraphicComponent.md)[]

Defined in: [src/core/spatial/spatial-index.ts:165](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/spatial-index.ts#L165)

#### Parameters

##### cx

`number`

##### cy

`number`

##### cz

`number`

##### radius

`number`

##### out

[`GraphicComponent`](../../../../graphic/graphic-component/classes/GraphicComponent.md)[]

#### Returns

[`GraphicComponent`](../../../../graphic/graphic-component/classes/GraphicComponent.md)[]

***

### raycast()

> **raycast**(`ray`, `out`): `void`

Defined in: [src/core/spatial/spatial-index.ts:207](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/spatial-index.ts#L207)

射线查询。

#### Parameters

##### ray

[`Ray`](../../../../math/ray/classes/Ray.md)

射线（世界空间）

##### out

`object`[]

输出数组（先清空再填充）

#### Returns

`void`

#### Remarks

输出按 `distance` **升序**，且 `distance` 是包围盒的**入射距离**——即
"该条目内任何可能命中点的距离下界"（见 `rayAabbRange` 的入射语义）。
`Raycaster` 依赖这两条性质做提前终止：一旦下界超过当前最近命中，
后续候选必然更远，可以直接 `break`。因此**不得**把输出改成"出射距离"或"未排序"。

***

### rebuild()

> **rebuild**(): `void`

Defined in: [src/core/spatial/spatial-index.ts:98](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/spatial-index.ts#L98)

#### Returns

`void`

***

### refresh()

> **refresh**(`frameId?`): `void`

Defined in: [src/core/spatial/spatial-index.ts:123](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/spatial-index.ts#L123)

每帧刷新一次（`Engine` 会调用；同一帧重复调用是幂等的）。

#### Parameters

##### frameId?

`number`

引擎帧号；传入时可避免同一帧被多个视口重复刷新

#### Returns

`void`
