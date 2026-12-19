[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-geometry-builder](../README.md) / GltfGeometryBuilder

# Class: GltfGeometryBuilder

Defined in: [src/asset/formats/gltf/gltf-geometry-builder.ts:82](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry-builder.ts#L82)

glTF primitive -> 运行时几何体构建器。
一次构建可复用同一个 AccessorReader 解码缓存。

## Constructors

### Constructor

> **new GltfGeometryBuilder**(`json`, `buffers`, `options?`, `reader?`): `GltfGeometryBuilder`

Defined in: [src/asset/formats/gltf/gltf-geometry-builder.ts:87](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry-builder.ts#L87)

#### Parameters

##### json

[`GltfRoot`](../../gltf-types/interfaces/GltfRoot.md)

##### buffers

`ArrayBuffer`[]

##### options?

[`GltfGeometryBuildOptions`](../interfaces/GltfGeometryBuildOptions.md) = `{}`

##### reader?

[`GltfAccessorReader`](../../gltf-accessor/classes/GltfAccessorReader.md)

#### Returns

`GltfGeometryBuilder`

## Accessors

### reader

#### Get Signature

> **get** **reader**(): [`GltfAccessorReader`](../../gltf-accessor/classes/GltfAccessorReader.md)

Defined in: [src/asset/formats/gltf/gltf-geometry-builder.ts:98](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry-builder.ts#L98)

##### Returns

[`GltfAccessorReader`](../../gltf-accessor/classes/GltfAccessorReader.md)

## Methods

### buildAll()

> **buildAll**(`options?`): [`GltfGeometryBuildResult`](../interfaces/GltfGeometryBuildResult.md)[]

Defined in: [src/asset/formats/gltf/gltf-geometry-builder.ts:149](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry-builder.ts#L149)

构建全部 mesh；默认先完成全部 CPU 解码，再统一创建 GPU Buffer

#### Parameters

##### options?

[`GltfGeometryBuildOptions`](../interfaces/GltfGeometryBuildOptions.md) = `{}`

#### Returns

[`GltfGeometryBuildResult`](../interfaces/GltfGeometryBuildResult.md)[]

***

### buildMesh()

> **buildMesh**(`meshIndex`, `options?`): [`GltfGeometryBuildResult`](../interfaces/GltfGeometryBuildResult.md)[]

Defined in: [src/asset/formats/gltf/gltf-geometry-builder.ts:120](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry-builder.ts#L120)

构建指定 mesh 的全部 primitive

#### Parameters

##### meshIndex

`number`

##### options?

[`GltfGeometryBuildOptions`](../interfaces/GltfGeometryBuildOptions.md) = `{}`

#### Returns

[`GltfGeometryBuildResult`](../interfaces/GltfGeometryBuildResult.md)[]

***

### buildPrimitive()

> **buildPrimitive**(`meshIndex`, `primitiveIndex`, `options?`): [`GltfGeometryBuildResult`](../interfaces/GltfGeometryBuildResult.md) \| `null`

Defined in: [src/asset/formats/gltf/gltf-geometry-builder.ts:103](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-geometry-builder.ts#L103)

构建单个 primitive，失败时返回 null 并输出警告

#### Parameters

##### meshIndex

`number`

##### primitiveIndex

`number`

##### options?

[`GltfGeometryBuildOptions`](../interfaces/GltfGeometryBuildOptions.md) = `{}`

#### Returns

[`GltfGeometryBuildResult`](../interfaces/GltfGeometryBuildResult.md) \| `null`
