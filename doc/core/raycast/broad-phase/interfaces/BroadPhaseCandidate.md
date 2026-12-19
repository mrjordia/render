[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/raycast/broad-phase](../README.md) / BroadPhaseCandidate

# Interface: BroadPhaseCandidate

Defined in: [src/core/raycast/broad-phase.ts:14](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/raycast/broad-phase.ts#L14)

粗相位候选。

## Remarks

`distance` 必须是"该候选任何可能命中距离的**下界**"：
 - 空间索引路径取包围盒入口距离（`rayAabbRange` 的入射语义）；
 - 线性遍历路径没有该信息，统一给 `0`（下界恒成立，但无法据此提前终止）。

## Properties

### component

> **component**: [`GraphicComponent`](../../../../graphic/graphic-component/classes/GraphicComponent.md)

Defined in: [src/core/raycast/broad-phase.ts:16](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/raycast/broad-phase.ts#L16)

候选图形组件

***

### distance

> **distance**: `number`

Defined in: [src/core/raycast/broad-phase.ts:18](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/raycast/broad-phase.ts#L18)

命中距离下界（无信息时为 0）
