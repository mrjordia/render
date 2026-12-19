[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [core/raycast/intersectors/intersect-utils](../README.md) / toWorld

# Function: toWorld()

> **toWorld**(`ctx`, `local`, `out`): [`Vector3`](../../../../../math/vector3/classes/Vector3.md)

Defined in: [src/core/raycast/intersectors/intersect-utils.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersectors/intersect-utils.ts#L17)

把模型空间顶点变换到世界空间。

## Parameters

### ctx

[`RayIntersectContext`](../../../ray-intersector/interfaces/RayIntersectContext.md)

相交上下文

### local

[`Vector3`](../../../../../math/vector3/classes/Vector3.md)

模型空间坐标

### out

[`Vector3`](../../../../../math/vector3/classes/Vector3.md)

输出世界坐标

## Returns

[`Vector3`](../../../../../math/vector3/classes/Vector3.md)

写入后的 `out`

## Remarks

线 / 点 / billboard 的命中半径是**世界单位**（WebGPU 线宽固定 1px、点精灵按像素绘制），
因此这三类图元在世界空间判定；三角网格顶点数量大，仍在模型空间判定以省下逐顶点变换。
