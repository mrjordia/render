[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/raycast/broad-phase](../README.md) / SpatialIndexBroadPhase

# Class: SpatialIndexBroadPhase

Defined in: [src/core/raycast/broad-phase.ts:54](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/raycast/broad-phase.ts#L54)

基于 `SpatialIndex` 的粗相位（结果按包围盒入口距离升序）。

## Implements

- [`BroadPhase`](../interfaces/BroadPhase.md)

## Constructors

### Constructor

> **new SpatialIndexBroadPhase**(`scene`): `SpatialIndexBroadPhase`

Defined in: [src/core/raycast/broad-phase.ts:61](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/raycast/broad-phase.ts#L61)

#### Parameters

##### scene

[`Scene`](../../../scene/classes/Scene.md)

#### Returns

`SpatialIndexBroadPhase`

## Properties

### ordered

> `readonly` **ordered**: `true` = `true`

Defined in: [src/core/raycast/broad-phase.ts:56](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/raycast/broad-phase.ts#L56)

产出的候选是否已按 `distance` 升序排列。

为 `true` 时 `Raycaster` 可在"下界已超过当前最近命中"处直接终止遍历。

#### Implementation of

[`BroadPhase`](../interfaces/BroadPhase.md).[`ordered`](../interfaces/BroadPhase.md#ordered)

## Methods

### query()

> **query**(`ray`, `out`): `void`

Defined in: [src/core/raycast/broad-phase.ts:65](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/raycast/broad-phase.ts#L65)

查询候选。

#### Parameters

##### ray

[`Ray`](../../../../math/ray/classes/Ray.md)

世界空间射线

##### out

[`BroadPhaseCandidate`](../interfaces/BroadPhaseCandidate.md)[]

输出数组（调用方负责清空）

#### Returns

`void`

#### Implementation of

[`BroadPhase`](../interfaces/BroadPhase.md).[`query`](../interfaces/BroadPhase.md#query)
