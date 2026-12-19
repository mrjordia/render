[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/resource/resource-manager](../README.md) / ResourceManager

# Class: ResourceManager

Defined in: [src/core/resource/resource-manager.ts:8](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/resource-manager.ts#L8)

资源管理器（单例）：登记 / 释放 / 重建所有 GPU 资源，支撑设备丢失后的恢复。

## Constructors

### Constructor

> **new ResourceManager**(): `ResourceManager`

#### Returns

`ResourceManager`

## Accessors

### instance

#### Get Signature

> **get** `static` **instance**(): `ResourceManager`

Defined in: [src/core/resource/resource-manager.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/resource-manager.ts#L11)

##### Returns

`ResourceManager`

## Methods

### debugPrintStats()

> **debugPrintStats**(): `void`

Defined in: [src/core/resource/resource-manager.ts:88](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/resource-manager.ts#L88)

#### Returns

`void`

***

### recreateAll()

> **recreateAll**(): `Promise`\<`void`\>

Defined in: [src/core/resource/resource-manager.ts:69](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/resource-manager.ts#L69)

重建全部资源（设备丢失恢复时使用）。
先对资源集合做快照，避免资源在 recreate() 内部释放/注册时修改 Set 导致迭代异常。
支持异步重建（例如纹理重新下载）。

#### Returns

`Promise`\<`void`\>

***

### register()

> **register**(`res`): `void`

Defined in: [src/core/resource/resource-manager.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/resource-manager.ts#L20)

#### Parameters

##### res

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md)

#### Returns

`void`

***

### release()

> **release**(`res`): `void`

Defined in: [src/core/resource/resource-manager.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/resource-manager.ts#L38)

#### Parameters

##### res

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md)

#### Returns

`void`

***

### releaseAll()

> **releaseAll**(): `void`

Defined in: [src/core/resource/resource-manager.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/resource-manager.ts#L53)

#### Returns

`void`

***

### releaseByType()

> **releaseByType**(`type`): `void`

Defined in: [src/core/resource/resource-manager.ts:44](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/resource-manager.ts#L44)

#### Parameters

##### type

[`RESOURCE_TYPE`](../../../../constant/enumerations/RESOURCE_TYPE.md)

#### Returns

`void`

***

### unregister()

> **unregister**(`res`): `void`

Defined in: [src/core/resource/resource-manager.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/resource/resource-manager.ts#L33)

#### Parameters

##### res

[`AbstractResource`](../../abstract-resource/classes/AbstractResource.md)

#### Returns

`void`
