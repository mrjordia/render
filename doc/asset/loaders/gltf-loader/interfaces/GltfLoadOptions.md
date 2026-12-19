[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/loaders/gltf-loader](../README.md) / GltfLoadOptions

# Interface: GltfLoadOptions

Defined in: [src/asset/loaders/gltf-loader.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L23)

glTF 加载选项。

## Properties

### baseUrl?

> `optional` **baseUrl?**: `string`

Defined in: [src/asset/loaders/gltf-loader.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L27)

相对资源基准目录

***

### defaultWrapMode?

> `optional` **defaultWrapMode?**: [`ANIMATION_WRAP`](../../../../constant/enumerations/ANIMATION_WRAP.md)

Defined in: [src/asset/loaders/gltf-loader.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L31)

动画默认循环模式

***

### deferWebGPUInit?

> `optional` **deferWebGPUInit?**: `boolean`

Defined in: [src/asset/loaders/gltf-loader.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L39)

延迟 GPU 初始化，仅供测试或自行控制上传时机

***

### fetch?

> `optional` **fetch?**: [`GltfFetch`](../../../formats/gltf/gltf-container/type-aliases/GltfFetch.md)

Defined in: [src/asset/loaders/gltf-loader.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L25)

自定义 glTF 容器 fetch；函数不会参与自动 key

***

### generateTangents?

> `optional` **generateTangents?**: `boolean`

Defined in: [src/asset/loaders/gltf-loader.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L33)

是否自动生成切线，默认 true

***

### key?

> `optional` **key?**: `string`

Defined in: [src/asset/loaders/gltf-loader.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L41)

显式缓存 key；自定义 resolver/fetch 时建议提供

***

### material?

> `optional` **material?**: [`GltfMaterialBuildOptions`](../../../formats/gltf/gltf-material-builder/interfaces/GltfMaterialBuildOptions.md)

Defined in: [src/asset/loaders/gltf-loader.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L35)

材质构建选项

***

### maxBones?

> `optional` **maxBones?**: `number`

Defined in: [src/asset/loaders/gltf-loader.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L29)

最大骨骼数，默认 MAX_BONES

***

### onProgress?

> `optional` **onProgress?**: (`progress`) => `void`

Defined in: [src/asset/loaders/gltf-loader.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L43)

#### Parameters

##### progress

[`AssetProgress`](../../../asset-types/interfaces/AssetProgress.md)

#### Returns

`void`

***

### retry?

> `optional` **retry?**: [`RetryPolicy`](../../../asset-types/interfaces/RetryPolicy.md)

Defined in: [src/asset/loaders/gltf-loader.ts:44](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L44)

***

### scheduler?

> `optional` **scheduler?**: [`AssetScheduler`](../../../asset-loader/interfaces/AssetScheduler.md) \| `null`

Defined in: [src/asset/loaders/gltf-loader.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L46)

***

### signal?

> `optional` **signal?**: `AbortSignal`

Defined in: [src/asset/loaders/gltf-loader.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L42)

***

### textureResolver?

> `optional` **textureResolver?**: [`GltfTextureResolver`](../../../formats/gltf/gltf-material-builder/type-aliases/GltfTextureResolver.md)

Defined in: [src/asset/loaders/gltf-loader.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L37)

自定义纹理解析器；函数不会参与自动 key

***

### timeoutMs?

> `optional` **timeoutMs?**: `number`

Defined in: [src/asset/loaders/gltf-loader.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/loaders/gltf-loader.ts#L45)
