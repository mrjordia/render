[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/raycast/broad-phase](../README.md) / BroadPhase

# Interface: BroadPhase

Defined in: [src/core/raycast/broad-phase.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/broad-phase.ts#L29)

射线候选提供者（策略对象）。

## Remarks

把"从哪里找候选"与"怎么判定候选"解耦：默认有 `SpatialIndex` 时走索引，
否则线性遍历场景树；也可以注入自建加速结构（BVH 等）。

## Properties

### ordered

> `readonly` **ordered**: `boolean`

Defined in: [src/core/raycast/broad-phase.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/broad-phase.ts#L35)

产出的候选是否已按 `distance` 升序排列。

为 `true` 时 `Raycaster` 可在"下界已超过当前最近命中"处直接终止遍历。

## Methods

### query()

> **query**(`ray`, `out`): `void`

Defined in: [src/core/raycast/broad-phase.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/broad-phase.ts#L41)

查询候选。

#### Parameters

##### ray

[`Ray`](../../../../math/ray/classes/Ray.md)

世界空间射线

##### out

[`BroadPhaseCandidate`](BroadPhaseCandidate.md)[]

输出数组（调用方负责清空）

#### Returns

`void`
