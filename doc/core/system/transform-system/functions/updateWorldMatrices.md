[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/system/transform-system](../README.md) / updateWorldMatrices

# Function: updateWorldMatrices()

> **updateWorldMatrices**(`entities`, `delta?`): `void`

Defined in: [src/core/system/transform-system.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/transform-system.ts#L33)

递归刷新实体树的世界矩阵，并驱动 `Entity.update`。

抽成独立导出函数的原因：`TransformSystem.update` 是"帧驱动"入口，而**渲染流程外**
也需要能主动求值（例如需要读取刚创建实体的世界矩阵时）。两者必须共用同一实现，
否则会出现"有的路径更新了世界矩阵、有的没有"的隐性差异。

语义与 `TransformSystem.update` 完全一致：
 - 带 `parent` 的实体由根递归覆盖，传入时会被跳过；
 - `entity.enabled === false` 时整棵子树不更新（与 Render/Light/Shadow 一致）；
 - 每个实体的 `entity.update(delta)` 只在此处调用一次。

## Parameters

### entities

[`Entity`](../../../entity/classes/Entity.md)[]

根实体列表

### delta?

`number` = `0`

传给 `Entity.update` 的帧间隔（外部手动刷新时传 0 即可）

## Returns

`void`
