[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [geometry/abstract-mesh-geometry](../README.md) / MorphTargetData

# Interface: MorphTargetData

Defined in: [src/geometry/abstract-mesh-geometry.ts:23](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L23)

单个 morph target 的顶点增量

## Properties

### normals?

> `optional` **normals?**: `Float32Array`\<`ArrayBufferLike`\> \| `null`

Defined in: [src/geometry/abstract-mesh-geometry.ts:27](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L27)

顶点法线增量，长度 = vertexCount * 3

***

### positions

> **positions**: `Float32Array`

Defined in: [src/geometry/abstract-mesh-geometry.ts:25](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L25)

顶点位置增量，长度 = vertexCount * 3

***

### tangents?

> `optional` **tangents?**: `Float32Array`\<`ArrayBufferLike`\> \| `null`

Defined in: [src/geometry/abstract-mesh-geometry.ts:29](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/geometry/abstract-mesh-geometry.ts#L29)

顶点切线增量（vec3），长度 = vertexCount * 3
