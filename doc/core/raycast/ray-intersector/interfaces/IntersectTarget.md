[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/raycast/ray-intersector](../README.md) / IntersectTarget

# Interface: IntersectTarget

Defined in: [src/core/raycast/ray-intersector.ts:17](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/raycast/ray-intersector.ts#L17)

相交器解析所需的"目标描述"（组件 + 几何体 + 材质）。

## Remarks

只用它来选相交器，不含任何实例 / 变换信息，因此可以按组件缓存解析结果。

## Properties

### component

> `readonly` **component**: [`GraphicComponent`](../../../../graphic/graphic-component/classes/GraphicComponent.md)

Defined in: [src/core/raycast/ray-intersector.ts:19](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/raycast/ray-intersector.ts#L19)

目标图形组件

***

### geometry

> `readonly` **geometry**: [`AbstractGeometry`](../../../../geometry/abstract-geometry/classes/AbstractGeometry.md)

Defined in: [src/core/raycast/ray-intersector.ts:21](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/raycast/ray-intersector.ts#L21)

当前几何体（LOD 组件为当前级别；实例批为基础几何体）

***

### material

> `readonly` **material**: [`AbstractMaterial`](../../../../material/abstract-material/classes/AbstractMaterial.md)

Defined in: [src/core/raycast/ray-intersector.ts:23](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/raycast/ray-intersector.ts#L23)

当前材质（相交器据此判断拓扑与视觉尺寸，如点大小）
