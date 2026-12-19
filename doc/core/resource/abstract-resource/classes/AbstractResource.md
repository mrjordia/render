[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/resource/abstract-resource](../README.md) / AbstractResource

# Abstract Class: AbstractResource

Defined in: [src/core/resource/abstract-resource.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/abstract-resource.ts#L13)

资源抽象基类（实现 [DestroyableResource](../../../../util/destroyable/interfaces/DestroyableResource.md)）：统一 revision 管理与销毁接口。

## Remarks

所有 GPU 资源（缓冲 / 纹理 / 采样器 / 管线 / 绑定组布局等）均继承本类，
由 `ResourceManager` 统一登记并在设备丢失时重建、在销毁时释放。

## Extended by

- [`AbstractTexture`](../../../../texture/abstract-texture/classes/AbstractTexture.md)
- [`GPUBindGroupLayoutResource`](../../gpu-bind-group-layout-resource/classes/GPUBindGroupLayoutResource.md)
- [`GPUBufferResource`](../../gpu-buffer-resource/classes/GPUBufferResource.md)
- [`GPUComputePipelineResource`](../../gpu-compute-pipeline-resource/classes/GPUComputePipelineResource.md)
- [`GPUPipelineLayoutResource`](../../gpu-pipeline-layout-resource/classes/GPUPipelineLayoutResource.md)
- [`GPURenderPipelineResource`](../../gpu-render-pipeline-resource/classes/GPURenderPipelineResource.md)
- [`GPUSamplerResource`](../../gpu-sampler-resource/classes/GPUSamplerResource.md)
- [`GPUTextureResource`](../../gpu-texture-resource/classes/GPUTextureResource.md)
- [`GltfAssetResource`](../../../../asset/formats/gltf/gltf-asset/classes/GltfAssetResource.md)
- [`SkeletonResource`](../../../../asset/formats/gltf/gltf-resources/classes/SkeletonResource.md)
- [`AnimationClipResource`](../../../../asset/formats/gltf/gltf-resources/classes/AnimationClipResource.md)

## Implements

- [`DestroyableResource`](../../../../util/destroyable/interfaces/DestroyableResource.md)

## Constructors

### Constructor

> **new AbstractResource**(): `AbstractResource`

#### Returns

`AbstractResource`

## Properties

### destroyed

> **destroyed**: `boolean` = `false`

Defined in: [src/core/resource/abstract-resource.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/abstract-resource.ts#L16)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/resource/abstract-resource.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/abstract-resource.ts#L15)

***

### revision

> **revision**: `number` = `0`

Defined in: [src/core/resource/abstract-resource.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/abstract-resource.ts#L21)

资源重建版本号。
设备丢失恢复等场景调用 recreate() 后自增，依赖该资源的组件可据此重新上传 CPU 侧数据。

***

### type

> `abstract` `readonly` **type**: [`RESOURCE_TYPE`](../../../../constant/enumerations/RESOURCE_TYPE.md)

Defined in: [src/core/resource/abstract-resource.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/abstract-resource.ts#L14)

## Methods

### destroy()

> `abstract` **destroy**(): `void`

Defined in: [src/core/resource/abstract-resource.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/abstract-resource.ts#L23)

#### Returns

`void`

#### Implementation of

[`DestroyableResource`](../../../../util/destroyable/interfaces/DestroyableResource.md).[`destroy`](../../../../util/destroyable/interfaces/DestroyableResource.md#destroy)

***

### recreate()

> `abstract` **recreate**(): `void` \| `Promise`\<`void`\>

Defined in: [src/core/resource/abstract-resource.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/abstract-resource.ts#L30)

重建底层 GPU 资源。
CPU 资源（骨架、动画剪辑等）可实现为空操作；
需要异步恢复的资源（纹理重新下载等）可返回 Promise。

#### Returns

`void` \| `Promise`\<`void`\>
