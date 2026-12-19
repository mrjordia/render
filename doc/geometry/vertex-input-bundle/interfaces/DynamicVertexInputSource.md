[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [geometry/vertex-input-bundle](../README.md) / DynamicVertexInputSource

# Interface: DynamicVertexInputSource

Defined in: [src/geometry/vertex-input-bundle.ts:30](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/vertex-input-bundle.ts#L30)

外部持有的顶点输入数据源（缓冲生命周期不由 bundle 管理）。
典型场景：实例矩阵缓冲需要在运行期扩容/替换，但不能重建几何体。

## Properties

### byteLength

> `readonly` **byteLength**: `number`

Defined in: [src/geometry/vertex-input-bundle.ts:32](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/vertex-input-bundle.ts#L32)

***

### gpuBuffer

> `readonly` **gpuBuffer**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`GPUBuffer`\>

Defined in: [src/geometry/vertex-input-bundle.ts:31](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/geometry/vertex-input-bundle.ts#L31)
