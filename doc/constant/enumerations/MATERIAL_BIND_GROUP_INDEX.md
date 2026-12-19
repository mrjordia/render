[**@fubojiao/render API文档**](../../README.md)

***

[@fubojiao/render API文档](../../modules.md) / [constant](../README.md) / MATERIAL\_BIND\_GROUP\_INDEX

# Enumeration: MATERIAL\_BIND\_GROUP\_INDEX

Defined in: [src/constant.ts:376](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L376)

材质相关 BindGroup 的组索引（与 WGSL `@group` 一致）。

## Remarks

材质绑定固定使用 [MATERIAL\_BIND\_GROUP\_INDEX.MATERIAL](#material)（group 3）。
WebGPU 默认 `maxBindGroups = 4` 已被 camera / light / transform / material 用满，
`MaterialExtension`、`ShaderMaterial` 与低层自定义材质均**不得**新增 bind group。

group 3 内的 binding 槽位契约（冻结；扩展 / 自定义材质须遵守）：
- `0`：材质 UBO（512B，布局见 [UNIFORM\_BUFFER\_SIZE](../variables/UNIFORM_BUFFER_SIZE.md) 与 `material/clip-plane.ts`）；
- `1`：默认共享采样器；
- `2..7`：引擎内置贴图槽（albedo=2、normal=3、metallicRoughness=4、ao=5、reflection cube=6、lightmap=7）；
  各内置材质只声明实际使用的槽位；
- `8`：扩展 / 自定义材质参数 UBO（独立绑定，不占用 512B 材质 UBO 的预留区）；
- `9..12`：自定义贴图槽（最多 4 个，2D / cube，按声明顺序分配）；未声明槽位不进入布局，
  缺失贴图回退默认空纹理；
- `13..16`：自定义采样器槽（最多 4 个，与自定义贴图槽一一对应）；省略时回退 binding 1 的默认采样器；
- `17+`：预留给引擎，材质作者不得占用。

槽位数量按 WebGPU 默认限制（每阶段 uniform buffer 12、采样纹理 16、采样器 16）核算；
新增槽位前必须重新核算各 shader 阶段的资源总数。

## Enumeration Members

### CAMERA

> **CAMERA**: `0`

Defined in: [src/constant.ts:377](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L377)

***

### LIGHT

> **LIGHT**: `1`

Defined in: [src/constant.ts:378](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L378)

***

### MATERIAL

> **MATERIAL**: `3`

Defined in: [src/constant.ts:380](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L380)

***

### TRANSFORM

> **TRANSFORM**: `2`

Defined in: [src/constant.ts:379](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L379)
