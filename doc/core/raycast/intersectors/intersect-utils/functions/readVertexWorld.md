[**luli.js API文档**](../../../../../README.md)

***

[luli.js API文档](../../../../../modules.md) / [core/raycast/intersectors/intersect-utils](../README.md) / readVertexWorld

# Function: readVertexWorld()

> **readVertexWorld**(`ctx`, `positions`, `vertexIndex`, `out`): [`Vector3`](../../../../../math/vector3/classes/Vector3.md)

Defined in: [src/core/raycast/intersectors/intersect-utils.ts:29](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/raycast/intersectors/intersect-utils.ts#L29)

从顶点缓冲读出一个顶点并变换到世界空间。

## Parameters

### ctx

[`RayIntersectContext`](../../../ray-intersector/interfaces/RayIntersectContext.md)

相交上下文

### positions

`Float32Array`

顶点位置缓冲

### vertexIndex

`number`

顶点下标（第几个顶点，不是分量下标）

### out

[`Vector3`](../../../../../math/vector3/classes/Vector3.md)

输出世界坐标

## Returns

[`Vector3`](../../../../../math/vector3/classes/Vector3.md)

写入后的 `out`
