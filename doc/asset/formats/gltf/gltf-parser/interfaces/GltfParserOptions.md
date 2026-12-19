[**@fubojiao/render API文档**](../../../../../README.md)

***

[@fubojiao/render API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-parser](../README.md) / GltfParserOptions

# Interface: GltfParserOptions

Defined in: [src/asset/formats/gltf/gltf-parser.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-parser.ts#L25)

glTF 解析器选项。

## Properties

### baseUrl?

> `optional` **baseUrl?**: `string`

Defined in: [src/asset/formats/gltf/gltf-parser.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-parser.ts#L29)

相对资源基准目录

***

### defaultWrapMode?

> `optional` **defaultWrapMode?**: [`ANIMATION_WRAP`](../../../../../constant/enumerations/ANIMATION_WRAP.md)

Defined in: [src/asset/formats/gltf/gltf-parser.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-parser.ts#L33)

动画默认循环模式

***

### deferWebGPUInit?

> `optional` **deferWebGPUInit?**: `boolean`

Defined in: [src/asset/formats/gltf/gltf-parser.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-parser.ts#L41)

延迟 GPU 初始化，仅供测试或自行控制上传时机

***

### fetch?

> `optional` **fetch?**: [`GltfFetch`](../../gltf-container/type-aliases/GltfFetch.md)

Defined in: [src/asset/formats/gltf/gltf-parser.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-parser.ts#L27)

自定义 fetch，便于测试或接入资源系统

***

### generateTangents?

> `optional` **generateTangents?**: `boolean`

Defined in: [src/asset/formats/gltf/gltf-parser.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-parser.ts#L35)

是否自动生成切线，默认 true

***

### material?

> `optional` **material?**: [`GltfMaterialBuildOptions`](../../gltf-material-builder/interfaces/GltfMaterialBuildOptions.md)

Defined in: [src/asset/formats/gltf/gltf-parser.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-parser.ts#L37)

材质构建选项

***

### maxBones?

> `optional` **maxBones?**: `number`

Defined in: [src/asset/formats/gltf/gltf-parser.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-parser.ts#L31)

最大骨骼数

***

### textureAssets?

> `optional` **textureAssets?**: `Map`\<[`AbstractTexture`](../../../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>, `number`\>

Defined in: [src/asset/formats/gltf/gltf-parser.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-parser.ts#L43)

贴图依赖计数；默认解析器写入，模型销毁时释放

***

### textureResolver?

> `optional` **textureResolver?**: [`GltfTextureResolver`](../../gltf-material-builder/type-aliases/GltfTextureResolver.md)

Defined in: [src/asset/formats/gltf/gltf-parser.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/formats/gltf/gltf-parser.ts#L39)

自定义纹理解析器；默认使用 defaultTextureResolver（递归到 TextureManager）
