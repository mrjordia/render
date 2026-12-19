[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-layout](../README.md) / MaterialBindGroupLayoutBuilder

# Class: MaterialBindGroupLayoutBuilder

Defined in: [src/material/material-layout.ts:300](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L300)

材质绑定布局构造器：支持显式 binding 编号、冻结槽位校验与重复检测。

## Remarks

每个 binding 槽位只能声明一次；槽位类型必须匹配冻结契约：
`0`/`8` 为 UBO，`1`/`13..16` 为采样器，`2..7`/`9..12` 为贴图。
构建结果按 binding 升序排列并生成确定性签名。

该构造器与 [buildMaterialResourceBindGroupLayout](../functions/buildMaterialResourceBindGroupLayout.md)、[addMaterialResourceLayoutItems](../functions/addMaterialResourceLayoutItems.md)、
[resolveMaterialTextureView](../functions/resolveMaterialTextureView.md)、[resolveMaterialDefaultSampler](../functions/resolveMaterialDefaultSampler.md)、[createMaterialSamplerResource](../functions/createMaterialSamplerResource.md)
一起作为低层材质子类（`AbstractMaterial` / `AbstractMeshMaterial`）的稳定扩展辅助，
避免在自定义材质中复制 binding 编号与资源回退逻辑。

## Constructors

### Constructor

> **new MaterialBindGroupLayoutBuilder**(`label?`): `MaterialBindGroupLayoutBuilder`

Defined in: [src/material/material-layout.ts:305](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L305)

#### Parameters

##### label?

`string` = `'MaterialBindGroupLayout'`

#### Returns

`MaterialBindGroupLayoutBuilder`

## Accessors

### items

#### Get Signature

> **get** **items**(): readonly [`MaterialBindingLayoutItem`](../interfaces/MaterialBindingLayoutItem.md)[]

Defined in: [src/material/material-layout.ts:310](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L310)

当前已添加的绑定项（副本）

##### Returns

readonly [`MaterialBindingLayoutItem`](../interfaces/MaterialBindingLayoutItem.md)[]

## Methods

### add()

> **add**(`item`): `this`

Defined in: [src/material/material-layout.ts:315](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L315)

添加一个绑定项。

#### Parameters

##### item

[`MaterialBindingLayoutItem`](../interfaces/MaterialBindingLayoutItem.md)

#### Returns

`this`

***

### addSampler()

> **addSampler**(`binding`, `visibility`, `samplerType?`): `this`

Defined in: [src/material/material-layout.ts:335](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L335)

添加采样器槽位。

#### Parameters

##### binding

`number`

##### visibility

`number`

##### samplerType?

`GPUSamplerBindingType`

#### Returns

`this`

***

### addTexture()

> **addTexture**(`binding`, `visibility`, `options?`): `this`

Defined in: [src/material/material-layout.ts:345](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L345)

添加贴图槽位。

#### Parameters

##### binding

`number`

##### visibility

`number`

##### options?

###### sampleType?

`GPUTextureSampleType`

###### viewDimension?

[`VIEW_DIMENSION`](../../../constant/enumerations/VIEW_DIMENSION.md)

#### Returns

`this`

***

### addUniformBuffer()

> **addUniformBuffer**(`binding`, `visibility`): `this`

Defined in: [src/material/material-layout.ts:326](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L326)

添加 uniform buffer 槽位。

#### Parameters

##### binding

`number`

##### visibility

`number`

#### Returns

`this`

***

### build()

> **build**(): [`MaterialBindGroupLayout`](MaterialBindGroupLayout.md)

Defined in: [src/material/material-layout.ts:367](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L367)

编译为不可变布局对象。

#### Returns

[`MaterialBindGroupLayout`](MaterialBindGroupLayout.md)
