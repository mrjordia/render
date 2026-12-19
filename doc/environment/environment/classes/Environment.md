[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [environment/environment](../README.md) / Environment

# Class: Environment

Defined in: [src/environment/environment.ts:52](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L52)

一个全局环境：预过滤镜面 cube + SH9 漫反射 + 平均色。

生命周期：由 `EnvironmentRegistry` 持有，材质/场景只持引用；
`release()` 销毁 GPU 资源，`rebuild()` 用保留的源数据重建。

## Constructors

### Constructor

> **new Environment**(`key`, `specularCube`, `sh9`, `averageColor`, `source`, `options`): `Environment`

Defined in: [src/environment/environment.ts:64](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L64)

**`Internal`**

由 `buildEnvironmentFromEquirect` / Registry 创建

#### Parameters

##### key

`string`

##### specularCube

[`HdrCubeTexture`](../../../texture/hdr-cube-texture/classes/HdrCubeTexture.md)

##### sh9

`Float32Array`

##### averageColor

\[`number`, `number`, `number`\]

##### source

[`EquirectSource`](../interfaces/EquirectSource.md) \| `null`

##### options

`ResolvedOptions`

#### Returns

`Environment`

## Properties

### averageColor

> `readonly` **averageColor**: \[`number`, `number`, `number`\]

Defined in: [src/environment/environment.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L57)

***

### faceSize

> `readonly` **faceSize**: `number`

Defined in: [src/environment/environment.ts:58](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L58)

***

### key

> `readonly` **key**: `string`

Defined in: [src/environment/environment.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L53)

***

### mipCount

> `readonly` **mipCount**: `number`

Defined in: [src/environment/environment.ts:56](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L56)

***

### sh9

> `readonly` **sh9**: `Float32Array`

Defined in: [src/environment/environment.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L55)

***

### source

> `readonly` **source**: [`EquirectSource`](../interfaces/EquirectSource.md) \| `null`

Defined in: [src/environment/environment.ts:60](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L60)

CPU 侧源数据；`keepSource: false` 时为 null（无法 rebuild）

***

### specularCube

> `readonly` **specularCube**: [`HdrCubeTexture`](../../../texture/hdr-cube-texture/classes/HdrCubeTexture.md)

Defined in: [src/environment/environment.ts:54](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L54)

## Methods

### estimateBytes()

> **estimateBytes**(): `number`

Defined in: [src/environment/environment.ts:103](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L103)

估算显存（rgba16float cube 含 mip）。

#### Returns

`number`

***

### packSh9()

> **packSh9**(): `Float32Array`

Defined in: [src/environment/environment.ts:114](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L114)

shader 用的 9 × vec4 打包（rgb + 填充）。

#### Returns

`Float32Array`

***

### rebuild()

> **rebuild**(): `void`

Defined in: [src/environment/environment.ts:88](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L88)

设备丢失后重建 GPU 资源（需要保留源数据）。

#### Returns

`void`

***

### release()

> **release**(): `void`

Defined in: [src/environment/environment.ts:98](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L98)

#### Returns

`void`

***

### roughnessToMipLevel()

> **roughnessToMipLevel**(`roughness`): `number`

Defined in: [src/environment/environment.ts:83](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/environment.ts#L83)

材质侧查询：`roughness` → 采样用的 mip 级。

#### Parameters

##### roughness

`number`

#### Returns

`number`
