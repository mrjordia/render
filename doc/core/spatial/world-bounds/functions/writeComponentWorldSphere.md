[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/spatial/world-bounds](../README.md) / writeComponentWorldSphere

# Function: writeComponentWorldSphere()

> **writeComponentWorldSphere**(`component`, `out`): [`Sphere`](../../../../math/sphere/classes/Sphere.md)

Defined in: [src/core/spatial/world-bounds.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/spatial/world-bounds.ts#L21)

把图形组件的**聚合包围球**变换到世界空间。

## Parameters

### component

[`GraphicComponent`](../../../../graphic/graphic-component/classes/GraphicComponent.md)

图形组件（必须已挂载到实体）

### out

[`Sphere`](../../../../math/sphere/classes/Sphere.md)

输出世界空间包围球

## Returns

[`Sphere`](../../../../math/sphere/classes/Sphere.md)

写入后的 `out`；未挂载时原样返回

## Remarks

这是"组件在世界空间占多大范围"的**唯一口径**，三个消费者必须共用：
 - `RenderSystem` 的视锥剔除；
 - `SpatialIndex` 的条目包围体（`_writeBounds`）；
 - `Raycaster` 的候选粗筛。

三者若各写一份变换，就会出现"索引里命中、窄相位判不中"这类只在特定缩放下复现的漂移。
实例批的包围球由组件自己聚合（`InstancedMeshComponent.localBoundingSphere`），
因此这里对普通组件与实例批同样适用。
