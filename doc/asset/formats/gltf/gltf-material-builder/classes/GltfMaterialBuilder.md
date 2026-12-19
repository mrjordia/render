[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-material-builder](../README.md) / GltfMaterialBuilder

# Class: GltfMaterialBuilder

Defined in: [src/asset/formats/gltf/gltf-material-builder.ts:186](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-material-builder.ts#L186)

glTF material/texture -> 现有 MeshStandardMaterial / MeshBasicMaterial。
纹理解析默认接入 TextureManager；测试或自定义资源系统可注入 resolver。

## Constructors

### Constructor

> **new GltfMaterialBuilder**(`container`, `options?`, `textureResolver?`): `GltfMaterialBuilder`

Defined in: [src/asset/formats/gltf/gltf-material-builder.ts:194](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-material-builder.ts#L194)

#### Parameters

##### container

[`GltfContainer`](../../gltf-container/interfaces/GltfContainer.md)

##### options?

[`GltfMaterialBuildOptions`](../interfaces/GltfMaterialBuildOptions.md) = `{}`

##### textureResolver?

[`GltfTextureResolver`](../type-aliases/GltfTextureResolver.md) = `defaultTextureResolver`

#### Returns

`GltfMaterialBuilder`

## Accessors

### json

#### Get Signature

> **get** **json**(): [`GltfRoot`](../../gltf-types/interfaces/GltfRoot.md)

Defined in: [src/asset/formats/gltf/gltf-material-builder.ts:205](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-material-builder.ts#L205)

##### Returns

[`GltfRoot`](../../gltf-types/interfaces/GltfRoot.md)

## Methods

### build()

> **build**(`materialIndex?`): `Promise`\<[`AbstractMaterial`](../../../../../material/abstract-material/classes/AbstractMaterial.md)\>

Defined in: [src/asset/formats/gltf/gltf-material-builder.ts:210](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-material-builder.ts#L210)

构建指定 material；不传索引时构建 glTF 默认材质

#### Parameters

##### materialIndex?

`number`

#### Returns

`Promise`\<[`AbstractMaterial`](../../../../../material/abstract-material/classes/AbstractMaterial.md)\>

***

### buildAll()

> **buildAll**(): `Promise`\<[`AbstractMaterial`](../../../../../material/abstract-material/classes/AbstractMaterial.md)[]\>

Defined in: [src/asset/formats/gltf/gltf-material-builder.ts:234](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-material-builder.ts#L234)

构建全部 glTF material

#### Returns

`Promise`\<[`AbstractMaterial`](../../../../../material/abstract-material/classes/AbstractMaterial.md)[]\>

***

### buildForPrimitive()

> **buildForPrimitive**(`primitive`): `Promise`\<[`AbstractMaterial`](../../../../../material/abstract-material/classes/AbstractMaterial.md)\>

Defined in: [src/asset/formats/gltf/gltf-material-builder.ts:229](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-material-builder.ts#L229)

构建 primitive 引用的材质；未指定时使用默认材质

#### Parameters

##### primitive

[`GltfPrimitive`](../../gltf-types/interfaces/GltfPrimitive.md)

#### Returns

`Promise`\<[`AbstractMaterial`](../../../../../material/abstract-material/classes/AbstractMaterial.md)\>
