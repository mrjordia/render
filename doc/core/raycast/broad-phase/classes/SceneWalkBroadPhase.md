[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/raycast/broad-phase](../README.md) / SceneWalkBroadPhase

# Class: SceneWalkBroadPhase

Defined in: [src/core/raycast/broad-phase.ts:88](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/broad-phase.ts#L88)

线性遍历场景树的粗相位（无空间索引时的兜底路径）。

## Remarks

按 `entity.enabled` / `entity.pickable` 剪枝整棵子树，
因此"看得见的 gizmo 树"只需在根节点关掉 `pickable` 即可整体跳过遍历。
产出的 `distance` 恒为 0（无下界信息），故 `ordered = false`。

## Implements

- [`BroadPhase`](../interfaces/BroadPhase.md)

## Constructors

### Constructor

> **new SceneWalkBroadPhase**(`scene`): `SceneWalkBroadPhase`

Defined in: [src/core/raycast/broad-phase.ts:94](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/broad-phase.ts#L94)

#### Parameters

##### scene

[`Scene`](../../../scene/classes/Scene.md)

#### Returns

`SceneWalkBroadPhase`

## Properties

### ordered

> `readonly` **ordered**: `false` = `false`

Defined in: [src/core/raycast/broad-phase.ts:90](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/broad-phase.ts#L90)

产出的候选是否已按 `distance` 升序排列。

为 `true` 时 `Raycaster` 可在"下界已超过当前最近命中"处直接终止遍历。

#### Implementation of

[`BroadPhase`](../interfaces/BroadPhase.md).[`ordered`](../interfaces/BroadPhase.md#ordered)

## Methods

### query()

> **query**(`_ray`, `out`): `void`

Defined in: [src/core/raycast/broad-phase.ts:98](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/broad-phase.ts#L98)

查询候选。

#### Parameters

##### \_ray

[`Ray`](../../../../math/ray/classes/Ray.md)

##### out

[`BroadPhaseCandidate`](../interfaces/BroadPhaseCandidate.md)[]

输出数组（调用方负责清空）

#### Returns

`void`

#### Implementation of

[`BroadPhase`](../interfaces/BroadPhase.md).[`query`](../interfaces/BroadPhase.md#query)
