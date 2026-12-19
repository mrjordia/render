[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/raycast/raycaster](../README.md) / Raycaster

# Class: Raycaster

Defined in: [src/core/raycast/raycaster.ts:68](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycaster.ts#L68)

射线查询器：把"世界射线"变成"最近命中 / 全部命中"。

## Remarks

职责严格限定为**编排**，不含任何具体图元的判定知识：

1. 粗相位（`BroadPhase`）：空间索引或场景树遍历产出候选；
2. 候选过滤：`entity.enabled` / `component.enabled` / `layerMask` / `pickable` / 类型白名单 / 谓词；
3. 粗筛：组件级聚合包围球（实例批用批级聚合球）；
4. 实例枚举：`instanceBuffer` 逐实例构造世界矩阵（非实例只跑一次）；
5. 窄相位：按 `组件钩子 → 几何钩子 → 注册表（组件类型 → 几何类型 → 图元拓扑）`
   解析出 `RayIntersector`，全部未命中时落到包围体兜底（`approximate = true`）。

空间约定见 [RayIntersectContext](../../ray-intersector/interfaces/RayIntersectContext.md)：窄相位在**模型空间**判定，
且模型射线的方向**不归一化**，因此 `t` 与世界空间数值一致、可直接比较距离。

本实例持有复用的 scratch 与解析缓存，**不可重入**：`RayIntersector.intersect` 内
不得回调同一 `Raycaster`。返回的 `RayHit` 是新建对象，可安全长期持有。

**多材质子网格**：三角相交器按 `geometry.subMeshes` 的范围
（含 `firstIndex / indexCount / baseVertex`）遍历，命中后写入 `RayHit.subMeshIndex`；
`Raycaster` 通过 `component.resolveMaterialIndex()` 解析 `RayHit.materialIndex`；
自定义相交器或包围体近似命中未提供子网格时回退主材质（`materialIndex = 0`），
`primitiveIndex` 保持几何体内全局图元序号语义。

## Constructors

### Constructor

> **new Raycaster**(`scene`, `options?`, `registry?`): `Raycaster`

Defined in: [src/core/raycast/raycaster.ts:103](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycaster.ts#L103)

#### Parameters

##### scene

[`Scene`](../../../scene/classes/Scene.md)

查询所属场景（粗相位与实体树来源）

##### options?

[`RaycastOptions`](../../raycast-options/interfaces/RaycastOptions.md) = `{}`

默认查询选项（可被单次调用覆盖）

##### registry?

[`IntersectorRegistry`](../../intersector-registry/classes/IntersectorRegistry.md)

相交器注册表；省略时使用 `IntersectorRegistry.createDefault()`

#### Returns

`Raycaster`

## Properties

### intersectors

> `readonly` **intersectors**: [`IntersectorRegistry`](../../intersector-registry/classes/IntersectorRegistry.md)

Defined in: [src/core/raycast/raycaster.ts:73](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycaster.ts#L73)

相交器注册表（实例级扩展点）

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/raycast/raycaster.ts:234](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycaster.ts#L234)

释放内部缓存（不会销毁场景或组件）

#### Returns

`void`

***

### intersectComponent()

> **intersectComponent**(`component`, `ray`, `options?`): [`RayHit`](../../ray-hit/interfaces/RayHit.md) \| `null`

Defined in: [src/core/raycast/raycaster.ts:204](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycaster.ts#L204)

对单个组件做窄相位判定（**不做** `pickable` / 可见性过滤）。

#### Parameters

##### component

[`GraphicComponent`](../../../../graphic/graphic-component/classes/GraphicComponent.md)

目标图形组件

##### ray

[`Ray`](../../../../math/ray/classes/Ray.md)

世界空间射线

##### options?

[`RaycastOptions`](../../raycast-options/interfaces/RaycastOptions.md)

选项覆盖

#### Returns

[`RayHit`](../../ray-hit/interfaces/RayHit.md) \| `null`

命中；未命中返回 `null`

***

### pick()

> **pick**(`ray`, `options?`): [`RayHit`](../../ray-hit/interfaces/RayHit.md) \| `null`

Defined in: [src/core/raycast/raycaster.ts:131](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycaster.ts#L131)

查询最近的一次命中。

#### Parameters

##### ray

[`Ray`](../../../../math/ray/classes/Ray.md)

世界空间射线（`direction` 应为单位向量，`tMin / tMax` 生效）

##### options?

[`RaycastOptions`](../../raycast-options/interfaces/RaycastOptions.md)

本次调用的选项覆盖

#### Returns

[`RayHit`](../../ray-hit/interfaces/RayHit.md) \| `null`

最近命中；未命中返回 `null`

***

### pickAll()

> **pickAll**(`ray`, `options?`, `out?`): [`RayHit`](../../ray-hit/interfaces/RayHit.md)[]

Defined in: [src/core/raycast/raycaster.ts:166](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycaster.ts#L166)

查询全部命中（默认按距离升序，可截断）。

#### Parameters

##### ray

[`Ray`](../../../../math/ray/classes/Ray.md)

世界空间射线

##### options?

[`RaycastOptions`](../../raycast-options/interfaces/RaycastOptions.md)

本次调用的选项覆盖（`maxResults` / `sortByDistance` 生效于此）

##### out?

[`RayHit`](../../ray-hit/interfaces/RayHit.md)[] = `[]`

结果数组；省略时新建

#### Returns

[`RayHit`](../../ray-hit/interfaces/RayHit.md)[]

命中数组（即 `out`）

***

### setOptions()

> **setOptions**(`options`): `this`

Defined in: [src/core/raycast/raycaster.ts:228](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/raycaster.ts#L228)

修改默认选项（影响后续所有调用）。

#### Parameters

##### options

`Partial`\<[`RaycastOptions`](../../raycast-options/interfaces/RaycastOptions.md)\>

选项增量

#### Returns

`this`

自身，支持链式调用
