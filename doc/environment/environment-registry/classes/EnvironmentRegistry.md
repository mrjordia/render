[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [environment/environment-registry](../README.md) / EnvironmentRegistry

# Class: EnvironmentRegistry

Defined in: [src/environment/environment-registry.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment-registry.ts#L34)

职责：
- 按 `key` 缓存 `Environment`（多个材质/场景共享同一份预过滤结果）；
- 持有**全局单例** BRDF LUT（所有环境共用）；
- 设备丢失时统一释放 / 重建。

注意：构建是同步 CPU 计算（~100ms 量级），应在加载阶段调用，不要放在每帧。

## Constructors

### Constructor

> **new EnvironmentRegistry**(): `EnvironmentRegistry`

#### Returns

`EnvironmentRegistry`

## Accessors

### instance

#### Get Signature

> **get** `static` **instance**(): `EnvironmentRegistry`

Defined in: [src/environment/environment-registry.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment-registry.ts#L37)

##### Returns

`EnvironmentRegistry`

## Methods

### buildFromEquirect()

> **buildFromEquirect**(`source`, `options?`, `key?`): [`Environment`](../../environment/classes/Environment.md)

Defined in: [src/environment/environment-registry.ts:89](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment-registry.ts#L89)

直接由 equirect 数据构建（程序化环境 / 已解码数据）。

#### Parameters

##### source

[`EquirectSource`](../../environment/interfaces/EquirectSource.md)

##### options?

[`EnvironmentBuildOptions`](../../environment/interfaces/EnvironmentBuildOptions.md) = `{}`

##### key?

`string`

#### Returns

[`Environment`](../../environment/classes/Environment.md)

***

### buildFromHdr()

> **buildFromHdr**(`hdr`, `options?`, `key?`): [`Environment`](../../environment/classes/Environment.md)

Defined in: [src/environment/environment-registry.ts:65](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment-registry.ts#L65)

由已加载的 `HdrTexture`（`.hdr`）构建环境。

要求 `HdrTexture` 保留了 CPU 侧数据（`keepSource !== false`）。

#### Parameters

##### hdr

[`HdrTexture`](../../../texture/hdr-texture/classes/HdrTexture.md)

##### options?

[`EnvironmentBuildOptions`](../../environment/interfaces/EnvironmentBuildOptions.md) = `{}`

##### key?

`string`

#### Returns

[`Environment`](../../environment/classes/Environment.md)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/environment/environment-registry.ts:138](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment-registry.ts#L138)

销毁全部（含缓存与 LUT）。

#### Returns

`void`

***

### get()

> **get**(`key`): [`Environment`](../../environment/classes/Environment.md) \| `null`

Defined in: [src/environment/environment-registry.ts:103](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment-registry.ts#L103)

#### Parameters

##### key

`string`

#### Returns

[`Environment`](../../environment/classes/Environment.md) \| `null`

***

### getBrdfLut()

> **getBrdfLut**(`size?`, `samples?`): [`HdrTexture`](../../../texture/hdr-texture/classes/HdrTexture.md)

Defined in: [src/environment/environment-registry.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment-registry.ts#L49)

全局 BRDF LUT（首次调用时生成）。

#### Parameters

##### size?

`number` = `DEFAULT_LUT_SIZE`

##### samples?

`number` = `DEFAULT_LUT_SAMPLES`

#### Returns

[`HdrTexture`](../../../texture/hdr-texture/classes/HdrTexture.md)

***

### release()

> **release**(`key`): `void`

Defined in: [src/environment/environment-registry.ts:108](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment-registry.ts#L108)

释放某个环境的 GPU 资源并移出缓存。

#### Parameters

##### key

`string`

#### Returns

`void`

***

### releaseGpuResources()

> **releaseGpuResources**(): `void`

Defined in: [src/environment/environment-registry.ts:120](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment-registry.ts#L120)

设备丢失后调用：销毁 LUT 与所有环境的 GPU 资源，并用保留的源数据重建。

若环境未保留源数据（`keepSource: false`），只能移除缓存，调用方需重新加载。

#### Returns

`void`

***

### stats()

> **stats**(): [`EnvironmentRegistryStats`](../interfaces/EnvironmentRegistryStats.md)

Defined in: [src/environment/environment-registry.ts:148](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment-registry.ts#L148)

#### Returns

[`EnvironmentRegistryStats`](../interfaces/EnvironmentRegistryStats.md)
