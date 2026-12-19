[**@fubojiao/render API文档**](../../README.md)

***

[@fubojiao/render API文档](../../modules.md) / [constant](../README.md) / MATERIAL\_BINDING\_SLOT

# Enumeration: MATERIAL\_BINDING\_SLOT

Defined in: [src/constant.ts:397](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L397)

材质 BindGroup（group 3）内的冻结 binding 槽位编号。

## Remarks

与 [MATERIAL\_BIND\_GROUP\_INDEX](MATERIAL_BIND_GROUP_INDEX.md).MATERIAL 配套使用：
- `MATERIAL_UBO`：内置材质 UBO；
- `DEFAULT_SAMPLER`：默认共享采样器；
- `BUILTIN_TEXTURE_START`..`BUILTIN_TEXTURE_END`：内置贴图槽（albedo=2 .. lightmap=7）；
- `EXTENSION_UBO`：扩展 / 自定义材质参数 UBO（独立于内置 512B 材质 UBO）；
- `CUSTOM_TEXTURE_START`：自定义贴图槽起始，最多 [MAX\_CUSTOM\_MATERIAL\_TEXTURES](../variables/MAX_CUSTOM_MATERIAL_TEXTURES.md) 个；
- `CUSTOM_SAMPLER_START`：自定义采样器槽起始，最多 [MAX\_CUSTOM\_MATERIAL\_SAMPLERS](../variables/MAX_CUSTOM_MATERIAL_SAMPLERS.md) 个；
- `RESERVED_START` 及以后：引擎保留，材质作者不得占用。

## Enumeration Members

### BUILTIN\_TEXTURE\_END

> **BUILTIN\_TEXTURE\_END**: `7`

Defined in: [src/constant.ts:401](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L401)

***

### BUILTIN\_TEXTURE\_START

> **BUILTIN\_TEXTURE\_START**: `2`

Defined in: [src/constant.ts:400](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L400)

***

### CUSTOM\_SAMPLER\_START

> **CUSTOM\_SAMPLER\_START**: `13`

Defined in: [src/constant.ts:404](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L404)

***

### CUSTOM\_TEXTURE\_START

> **CUSTOM\_TEXTURE\_START**: `9`

Defined in: [src/constant.ts:403](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L403)

***

### DEFAULT\_SAMPLER

> **DEFAULT\_SAMPLER**: `1`

Defined in: [src/constant.ts:399](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L399)

***

### EXTENSION\_UBO

> **EXTENSION\_UBO**: `8`

Defined in: [src/constant.ts:402](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L402)

***

### MATERIAL\_UBO

> **MATERIAL\_UBO**: `0`

Defined in: [src/constant.ts:398](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L398)

***

### RESERVED\_START

> **RESERVED\_START**: `17`

Defined in: [src/constant.ts:405](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L405)
