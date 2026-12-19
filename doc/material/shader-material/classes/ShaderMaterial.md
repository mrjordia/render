[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [material/shader-material](../README.md) / ShaderMaterial

# Class: ShaderMaterial

Defined in: [src/material/shader-material.ts:383](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L383)

完全自定义 WGSL 的网格材质（网格路径：`MeshComponent` / 蒙皮 / 实例化 / `passMaterials`）。

## Remarks

**定位**：相比 `MaterialExtension`（扩展内置材质）与低层 `AbstractMaterial` 子类化，
`ShaderMaterial` 提供完整的自定义顶点 / 片元 WGSL，同时由引擎负责绑定布局、UBO / 贴图管理、
管线缓存与诊断、颜色输出上下文、设备恢复与克隆语义。`ShaderMaterial` **不支持叠加
`MaterialExtension`**（`addExtension` / `getExtension` 始终告警并返回 `null`）。

**绑定与资源约定（冻结）**：材质资源固定在 group 3，不新增 bind group；
- binding 0：材质基础 UBO（自动 `#include "common/binding/basic-ubo"`，变量 `ubo`，由继承的
  `albedoColor` / `opacity` / 裁剪平面参数填充）；
- binding 1：默认共享采样器（自动 `#include "common/binding/texture-sampler"`，变量 `textureSampler`）；
- binding 8：`uniforms` schema 生成的独立参数 UBO，结构体
  [SHADER\_MATERIAL\_UBO\_STRUCT\_NAME](../variables/SHADER_MATERIAL_UBO_STRUCT_NAME.md)（`ShaderMaterialParams`），变量
  [SHADER\_MATERIAL\_UBO\_VARIABLE\_NAME](../variables/SHADER_MATERIAL_UBO_VARIABLE_NAME.md)（`materialParams`）；字段通过
  `materialParams.<field>` 访问；
- binding 9..12：`textures` schema 声明的自定义贴图（最多 4 个），变量名 = 贴图名；
  声明自定义采样器的贴图额外占用 binding 13..16（变量名 `<贴图名>Sampler`），
  未声明自定义采样器时直接使用 `textureSampler`；贴图缺失回退引擎默认空纹理；
- binding 17+ 引擎预留。内置贴图槽位 2..7 不用于 `ShaderMaterial`，请用 `textures` schema 声明。

自动生成 / 保留的 WGSL 变量名：`ubo`、`textureSampler`、`materialParams`
（以及贴图名 / `<贴图名>Sampler`）由引擎声明，用户 shader 不得重复声明；
贴图名不得与上述保留名冲突。

**WGSL 组装**：顶点 / 片元源码与自动生成声明拼接后交给 [ShaderPreprocessor](../../../shader/shader-preprocessor/classes/ShaderPreprocessor.md) 处理，
支持 `#include "..."`、`#ifdef / #else / #endif`、`#{key}` 占位符（不是完整 WGSL 宏系统）。
引擎已通过 `ShaderPublic` 自动填充标准顶点属性 location、bind group / binding 索引与常量上限，
可复用的占位符包括：
`#{positionLocation}`、`#{uvLocation}`、`#{normalLocation}`、`#{tangentLocation}`、
`#{vertexColorLocation}`、`#{uv2Location}`、`#{jointsLocation}`、`#{weightsLocation}`、
`#{instanceMatrix0}` .. `#{instanceMatrix3}`、`#{instanceColor}`，以及 `common/binding/*` /
`common/method/*` / `common/constants` 使用的 bind group、binding、最大数量占位符。

**features 语义**：声明为 `true` 的顶点特性会校验几何体是否具备对应能力（不满足时
`getShaderCode` / `getShaderDefines` 抛出带材质名与能力说明的错误，由 `PipelineManager`
记录为可读诊断），满足后追加对应 define：`USE_SKINNING`、`USE_INSTANCING`、
`USE_INSTANCE_COLOR`、`USE_VERTEX_COLOR`、`USE_TANGENT`、`USE_UV2`；
继承的 `instanceColorAlpha` / `vertexColorAlpha` 为 `true` 时分别追加
`USE_INSTANCE_COLOR_ALPHA` / `USE_VERTEX_COLOR_ALPHA`。
片元 `fog` 在 `fogEnabled` 为 `true` 时追加 `USE_FOG`；`clipping` 依据实际裁剪平面追加
`USE_CLIP_PLANES_WORLD` / `USE_CLIP_PLANES_LOCAL`；`colorOutput: 'engine'` 时按
[MaterialShaderContext](../../material-shader-context/interfaces/MaterialShaderContext.md) 追加 `OUTPUT_HDR` / `OUTPUT_TONEMAP` / `OUTPUT_SRGB`，
并自动 `#include "common/method/tonemap"` 提供 `finalizeColor`。
输入颜色空间（例如 `textures.colorSpace`）仅作为元数据进入 `featureKey`，
引擎不会自动解码；需要时使用 `common/method/color` 中的转换函数。

**引擎特性接入与公共 chunk**：
- 自动 include：`common/binding/basic-ubo`（`ubo`）、`common/binding/texture-sampler`
  （`textureSampler`），以及 `colorOutput: 'engine'` 时的 `common/method/tonemap`
  （`finalizeColor`）。用户 shader 不要重复声明这些变量，也不要 `#include` 内置材质专用
  binding chunk（如 `common/binding/standard-ubo`、`common/binding/texture-albedo` 等）：
  group 3 的 binding 2..7 不在此材质布局中，自定义资源请通过 `uniforms` / `textures` schema 声明。
- 变换 / 蒙皮 / 实例化：`common/binding/camera`、`common/binding/transform`、
  `common/binding/skeleton` + `common/method/skinning`、`common/method/instancing`；
  `features.vertex.*` 为 `true` 时引擎校验几何能力并追加对应 define。
- 裁剪平面：声明 `features.fragment.clipping = true` 并设置 `clipPlanes` / `localClipPlanes` 后，
  `#include "common/method/clip-planes"`，调用 `clippedByWorldPlanes(worldPos)` /
  `clippedByLocalPlanes(objectPos)`（`ubo.clipParams` 与平面数组已由自动 include 的基础 UBO 提供）；
  `positionObject` 语义（普通=模型空间、蒙皮=骨架空间、实例批=批内本地空间）需由用户顶点 shader 计算并传递。
- 雾：声明 `features.fragment.fog = true` 且 `fogEnabled = true` 时，
  `#include "common/method/fog"` 并调用 `applyFog(color, worldPos)`；雾参数来自视口雾配置。
- 灯光 / 接收阴影 / IBL：可 `#include "common/binding/light-in"`（含 `common/constants`）、
  `common/method/calculate-shadow`、`common/binding/environment` 等公共 chunk，自行编写光照循环或
  完全替换光照模型；接收阴影时结合 `GraphicComponent.receiveShadow`（`transform.receiveShadow`）与
  `calculateShadow(worldPos, light)`；IBL 可调用 `shIrradiance` / `environmentSpecular`
  （`environment.params.z` 表示场景是否有环境）。
- 颜色输出：`colorOutput: 'engine'` 时调用 `finalizeColor` 即完成曝光 / 色调映射 / sRGB 编码；
  `'raw'` 不注入任何输出 define 与 helper，用户需自行处理色调映射与 sRGB 编码（HDR、LDR 与后处理视口
  输出空间不同，容易产生颜色不一致），需要转换函数可 `#include "common/method/color"`。

**运行期更新**：`uniforms` / `textures` schema 固定；通过 `setUniform` / `getUniform`、
`setTexture` / `getTexture` 修改运行时值（只更新绑定资源 / UBO，不重建管线）。
修改 `vertexShader` / `fragmentShader` / `defines` / `features` 会使 `needsUpdate()` 生效，
下一次绘制重建管线；`features` setter 以传入对象整体替换（`vertexColors` 属性代理
`features.vertex.vertexColors`）。初始 `defines` 与 `features` 会进入 `featureKey`，连同 shader
源码 hash、资源 schema 与共享布局签名共同保证管线缓存正确失效。

**生命周期与边界**：`clone()` 复制 shader / define / feature / 当前 uniform 值并共享贴图引用、
拥有独立 UBO / BindGroup；`createPassVariant()` 保留 shader 与资源状态；设备丢失恢复后
扩展 UBO 会从 CPU 数据源回放当前 uniform 值。材质不拥有贴图生命周期。
`passMaterials` 与 `ClipCapComponent` 均基于 `createPassVariant()` / `clone()` 工作，可直接配合
`ShaderMaterial`：作为 `ClipCapComponent` 目标材质时需声明 `features.fragment.clipping` 并在 shader 中
执行裁剪；作为 `capMaterial` 模板时组件会克隆保留 shader / features / 资源状态。
顶点位移与片元 discard 不会改变 `ShadowPass` 的阴影投射几何（投射阴影默认使用几何的标准阴影管线）；
`Viewport.pick` / `Raycaster` 仍基于 CPU 几何与 `material.topology`，不受 shader 影响，
如需按自定义几何/位移做拾取，可通过 `scene.raycaster.intersectors.registerByGeometry(...)` /
`registerByComponent(...)` 或组件 `getIntersector()` 提供自定义 `RayIntersector`。

**阴影投射覆盖（`shadow` 配置）**：默认阴影投射使用引擎标准几何阴影管线，不匹配自定义顶点位移 /
alpha discard。配置 `shadow.vertexShader` / `shadow.fragmentShader` 后，`ShadowPass` 会为投射体使用
自定义阴影管线（按阴影签名 + 几何顶点布局签名缓存；无配置或管线创建失败时回退标准阴影管线）。
自定义阴影 shader 只能复用阴影 Pass 既有绑定组与几何顶点属性：
- `#include "common/binding/shadow-matrix"`：group 0 binding 0 `shadowMatrices`，字段
  `mvp`（lightVP × 实体世界）、`world`（实体世界矩阵）、`lightViewProjection`（光源视图投影）；
  实例化时先乘实例矩阵 `world = shadowMatrices.world * instanceMat`；
- `USE_SKINNING` 时 `#include "common/binding/skeleton-shadow"` 与 `common/method/skinning`（group 1 骨骼）；
- 顶点属性使用与主 shader 相同的 `#{positionLocation}` / `#{uvLocation}` / `#{normalLocation}` /
  `#{tangentLocation}` / `#{vertexColorLocation}` / `#{uv2Location}` / `#{jointsLocation}` /
  `#{weightsLocation}` / `#{instanceMatrix0}`..`#{instanceMatrix3}` / `#{instanceColor}` 占位符；
- **不能访问主材质 group 3 资源**：自定义阴影 shader 无法读取 `materialParams` / `uniforms` / 自定义贴图。
阴影 Pass 自动追加几何能力 define：`USE_SKINNING`（蒙皮且骨骼组件启用）、`USE_INSTANCING`、
`USE_INSTANCE_COLOR`、`USE_VERTEX_COLOR`、`USE_TANGENT`、`USE_UV2`，并追加 `shadow.defines`。
`shadow.fragmentShader` 必须是深度专用片元入口（无颜色输出，返回 `void`，可使用 `discard`）；
只提供 `fragmentShader` 时标准阴影顶点不输出 varying。自定义阴影管线状态固定与标准阴影一致
（`cullMode = FRONT`、`depthBias = 2`、`depthBiasSlopeScale = 1.2`）。`clone()` / `createPassVariant()`
会保留 `shadow` 配置；`MaterialExtension` 不提供阴影覆盖，若扩展修改了顶点位移或 discard，
请改用 `ShaderMaterial` 并在 `shadow` 中实现一致的投影逻辑。

示例：
```ts
const material = new ShaderMaterial({
    name: 'tint',
    vertexShader: `
        #include "common/binding/camera"
        #include "common/binding/transform"
        @vertex fn vertexMain(@location(#{positionLocation}) pos: vec3f) -> @builtin(position) vec4f {
            return camera.viewProjection * transform.world * vec4f(pos, 1.0);
        }`,
    fragmentShader: `
        @fragment fn fragmentMain() -> @location(0) vec4f {
            return vec4f(finalizeColor(materialParams.tint), materialParams.opacity);
        }`,
    uniforms: {
        tint: { type: 'vec3', value: [1, 0.5, 0.2] },
        opacity: { type: 'f32', value: 1 },
    },
});
material.setUniform('tint', [0.2, 0.8, 1]);
```

## Extends

- [`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md)

## Constructors

### Constructor

> **new ShaderMaterial**(`config`): `ShaderMaterial`

Defined in: [src/material/shader-material.ts:401](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L401)

#### Parameters

##### config

`Partial`\<[`ShaderMaterialConfig`](../interfaces/ShaderMaterialConfig.md)\> & `Pick`\<[`ShaderMaterialConfig`](../interfaces/ShaderMaterialConfig.md), `"vertexShader"` \| `"fragmentShader"`\>

#### Returns

`ShaderMaterial`

#### Overrides

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`constructor`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#constructor)

## Properties

### \_bindGroup

> **\_bindGroup**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`GPUBindGroup`\> = `null`

Defined in: [src/material/abstract-material.ts:171](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L171)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`_bindGroup`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#_bindgroup)

***

### blend

> **blend**: `boolean` = `true`

Defined in: [src/material/abstract-material.ts:168](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L168)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`blend`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#blend)

***

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/material/abstract-material.ts:167](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L167)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`enabled`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#enabled)

***

### id

> `readonly` **id**: `string`

Defined in: [src/material/abstract-material.ts:166](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L166)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`id`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#id)

***

### name

> `readonly` **name**: `string`

Defined in: [src/material/abstract-material.ts:165](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L165)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`name`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#name)

***

### renderOrder

> **renderOrder**: `number` = `0`

Defined in: [src/material/abstract-material.ts:169](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L169)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`renderOrder`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#renderorder)

***

### BINDING\_SAMPLER

> `readonly` `static` **BINDING\_SAMPLER**: `1` = `1`

Defined in: [src/material/abstract-material.ts:208](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L208)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`BINDING_SAMPLER`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#binding_sampler)

***

### BINDING\_SAMPLER\_KEY

> `readonly` `static` **BINDING\_SAMPLER\_KEY**: `"bindingMaterialSampler"` = `'bindingMaterialSampler'`

Defined in: [src/material/abstract-material.ts:209](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L209)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`BINDING_SAMPLER_KEY`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#binding_sampler_key)

***

### BINDING\_TEXTURE\_ALBEDO

> `readonly` `static` **BINDING\_TEXTURE\_ALBEDO**: `2` = `2`

Defined in: [src/material/abstract-mesh-material.ts:282](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L282)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`BINDING_TEXTURE_ALBEDO`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#binding_texture_albedo)

***

### BINDING\_TEXTURE\_ALBEDO\_KEY

> `readonly` `static` **BINDING\_TEXTURE\_ALBEDO\_KEY**: `"bindingMaterialTextureAlbedo"` = `'bindingMaterialTextureAlbedo'`

Defined in: [src/material/abstract-mesh-material.ts:283](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L283)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`BINDING_TEXTURE_ALBEDO_KEY`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#binding_texture_albedo_key)

***

### BINDING\_UBO

> `readonly` `static` **BINDING\_UBO**: `0` = `0`

Defined in: [src/material/abstract-material.ts:206](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L206)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`BINDING_UBO`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#binding_ubo)

***

### BINDING\_UBO\_KEY

> `readonly` `static` **BINDING\_UBO\_KEY**: `"bindingMaterialUbo"` = `'bindingMaterialUbo'`

Defined in: [src/material/abstract-material.ts:207](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L207)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`BINDING_UBO_KEY`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#binding_ubo_key)

***

### INSTANCE\_COLOR\_LOCATION\_KEY

> `readonly` `static` **INSTANCE\_COLOR\_LOCATION\_KEY**: `"instanceColor"` = `INSTANCE_SHADER_KEYS.COLOR`

Defined in: [src/material/abstract-mesh-material.ts:290](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L290)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`INSTANCE_COLOR_LOCATION_KEY`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#instance_color_location_key)

***

### INSTANCE\_MATRIX\_0\_LOCATION\_KEY

> `readonly` `static` **INSTANCE\_MATRIX\_0\_LOCATION\_KEY**: `"instanceMatrix0"` = `INSTANCE_SHADER_KEYS.MATRIX_0`

Defined in: [src/material/abstract-mesh-material.ts:286](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L286)

实例矩阵 4 列与实例颜色的 shader location 占位符键

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`INSTANCE_MATRIX_0_LOCATION_KEY`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#instance_matrix_0_location_key)

***

### INSTANCE\_MATRIX\_1\_LOCATION\_KEY

> `readonly` `static` **INSTANCE\_MATRIX\_1\_LOCATION\_KEY**: `"instanceMatrix1"` = `INSTANCE_SHADER_KEYS.MATRIX_1`

Defined in: [src/material/abstract-mesh-material.ts:287](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L287)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`INSTANCE_MATRIX_1_LOCATION_KEY`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#instance_matrix_1_location_key)

***

### INSTANCE\_MATRIX\_2\_LOCATION\_KEY

> `readonly` `static` **INSTANCE\_MATRIX\_2\_LOCATION\_KEY**: `"instanceMatrix2"` = `INSTANCE_SHADER_KEYS.MATRIX_2`

Defined in: [src/material/abstract-mesh-material.ts:288](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L288)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`INSTANCE_MATRIX_2_LOCATION_KEY`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#instance_matrix_2_location_key)

***

### INSTANCE\_MATRIX\_3\_LOCATION\_KEY

> `readonly` `static` **INSTANCE\_MATRIX\_3\_LOCATION\_KEY**: `"instanceMatrix3"` = `INSTANCE_SHADER_KEYS.MATRIX_3`

Defined in: [src/material/abstract-mesh-material.ts:289](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L289)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`INSTANCE_MATRIX_3_LOCATION_KEY`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#instance_matrix_3_location_key)

## Accessors

### albedoColor

#### Get Signature

> **get** **albedoColor**(): [`Color3`](../../../math/color3/classes/Color3.md)

Defined in: [src/material/abstract-material.ts:480](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L480)

##### Returns

[`Color3`](../../../math/color3/classes/Color3.md)

#### Set Signature

> **set** **albedoColor**(`color`): `void`

Defined in: [src/material/abstract-material.ts:559](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L559)

##### Parameters

###### color

[`Color3`](../../../math/color3/classes/Color3.md)

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`albedoColor`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#albedocolor)

***

### albedoColorSpace

#### Get Signature

> **get** **albedoColorSpace**(): [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/material/abstract-material.ts:483](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L483)

albedoColor 的输入颜色空间。

##### Returns

[`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

#### Set Signature

> **set** **albedoColorSpace**(`value`): `void`

Defined in: [src/material/abstract-material.ts:485](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L485)

##### Parameters

###### value

[`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`albedoColorSpace`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#albedocolorspace)

***

### bindGroup

#### Get Signature

> **get** **bindGroup**(): `GPUBindGroup`

Defined in: [src/material/abstract-material.ts:345](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L345)

##### Returns

`GPUBindGroup`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`bindGroup`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#bindgroup)

***

### bindGroupLayout

#### Get Signature

> **get** **bindGroupLayout**(): `GPUBindGroupLayout`

Defined in: [src/material/abstract-material.ts:473](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L473)

##### Returns

`GPUBindGroupLayout`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`bindGroupLayout`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#bindgrouplayout)

***

### bindGroupLayoutDescriptor

#### Get Signature

> **get** **bindGroupLayoutDescriptor**(): `GPUBindGroupLayoutDescriptor`

Defined in: [src/material/abstract-material.ts:413](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L413)

##### Returns

`GPUBindGroupLayoutDescriptor`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`bindGroupLayoutDescriptor`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#bindgrouplayoutdescriptor)

***

### blendMode

#### Get Signature

> **get** **blendMode**(): [`BLEND_MODE`](../../../constant/enumerations/BLEND_MODE.md)

Defined in: [src/material/abstract-material.ts:620](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L620)

混合模式（仅在 `blend = true` 时生效）。
变化会改变管线特征签名，触发一次管线重建。

##### Returns

[`BLEND_MODE`](../../../constant/enumerations/BLEND_MODE.md)

#### Set Signature

> **set** **blendMode**(`mode`): `void`

Defined in: [src/material/abstract-material.ts:624](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L624)

##### Parameters

###### mode

[`BLEND_MODE`](../../../constant/enumerations/BLEND_MODE.md)

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`blendMode`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#blendmode)

***

### clipEpsilon

#### Get Signature

> **get** **clipEpsilon**(): `number`

Defined in: [src/material/abstract-mesh-material.ts:492](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L492)

裁剪边缘 epsilon（世界单位，用于抑制共面 z-fighting）

##### Returns

`number`

#### Set Signature

> **set** **clipEpsilon**(`value`): `void`

Defined in: [src/material/abstract-mesh-material.ts:494](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L494)

##### Parameters

###### value

`number`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`clipEpsilon`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#clipepsilon)

***

### clipIntersection

#### Get Signature

> **get** **clipIntersection**(): `boolean`

Defined in: [src/material/abstract-mesh-material.ts:482](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L482)

多平面组合语义：false=并集（任一平面外即丢弃），true=交集（全部平面外才丢弃）

##### Returns

`boolean`

#### Set Signature

> **set** **clipIntersection**(`value`): `void`

Defined in: [src/material/abstract-mesh-material.ts:485](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L485)

切换组合语义只写 uniform，不重建管线

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`clipIntersection`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#clipintersection)

***

### clipPlanes

#### Get Signature

> **get** **clipPlanes**(): readonly [`Plane`](../../../math/plane/classes/Plane.md)[]

Defined in: [src/material/abstract-mesh-material.ts:410](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L410)

世界空间裁剪平面（只读视图；移动平面后请调用 [updateClipPlanes](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#updateclipplanes)）

##### Returns

readonly [`Plane`](../../../math/plane/classes/Plane.md)[]

#### Set Signature

> **set** **clipPlanes**(`planes`): `void`

Defined in: [src/material/abstract-mesh-material.ts:417](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L417)

设置世界空间裁剪平面。
仅"空 ↔ 非空"切换会失效管线特征签名（产生/移除 `USE_CLIP_PLANES_WORLD` 变体）；
平面数量与数值变化只写 uniform，不会重建管线。

##### Parameters

###### planes

readonly [`Plane`](../../../math/plane/classes/Plane.md)[] \| `null` \| `undefined`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`clipPlanes`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#clipplanes)

***

### colorWrite

#### Get Signature

> **get** **colorWrite**(): `boolean`

Defined in: [src/material/abstract-material.ts:635](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L635)

是否写入颜色（默认 true）。
`false` 时管线 `writeMask = 0`，适合模板遮罩/封口 mask 趟：只写深度/模板，不写颜色。
变化会改变管线特征签名。

##### Returns

`boolean`

#### Set Signature

> **set** **colorWrite**(`value`): `void`

Defined in: [src/material/abstract-material.ts:639](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L639)

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`colorWrite`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#colorwrite)

***

### defines

#### Get Signature

> **get** **defines**(): readonly `string`[]

Defined in: [src/material/shader-material.ts:513](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L513)

当前额外 shader define（副本）。

##### Returns

readonly `string`[]

#### Set Signature

> **set** **defines**(`value`): `void`

Defined in: [src/material/shader-material.ts:514](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L514)

##### Parameters

###### value

readonly `string`[] \| `null` \| `undefined`

##### Returns

`void`

***

### depthCompare

#### Get Signature

> **get** **depthCompare**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`DEPTH_COMPARE_MODE`](../../../constant/enumerations/DEPTH_COMPARE_MODE.md)\>

Defined in: [src/material/abstract-material.ts:652](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L652)

深度比较覆盖。
- null（默认）：沿用视口 `depthOptions.depthCompare`；
- 其他值：该材质使用自己的比较函数（如 mask 趟用 `LESS`、封口面用 `ALWAYS`）。

变化会改变管线特征签名。

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`DEPTH_COMPARE_MODE`](../../../constant/enumerations/DEPTH_COMPARE_MODE.md)\>

#### Set Signature

> **set** **depthCompare**(`value`): `void`

Defined in: [src/material/abstract-material.ts:656](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L656)

##### Parameters

###### value

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`DEPTH_COMPARE_MODE`](../../../constant/enumerations/DEPTH_COMPARE_MODE.md)\>

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`depthCompare`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#depthcompare)

***

### depthWriteEnabled

#### Get Signature

> **get** **depthWriteEnabled**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`boolean`\>

Defined in: [src/material/abstract-material.ts:606](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L606)

深度写覆盖。
- null（默认）：沿用视口 `depthOptions.depthWriteEnabled`；
- false：适合半透明粒子/特效，避免互相深度裁剪；
- true：强制写入深度。

变化会改变管线特征签名（缓存键），触发一次管线重建。

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`boolean`\>

#### Set Signature

> **set** **depthWriteEnabled**(`value`): `void`

Defined in: [src/material/abstract-material.ts:610](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L610)

##### Parameters

###### value

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`boolean`\>

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`depthWriteEnabled`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#depthwriteenabled)

***

### extensionNames

#### Get Signature

> **get** **extensionNames**(): readonly `string`[]

Defined in: [src/material/shader-material.ts:931](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L931)

ShaderMaterial 不支持 `MaterialExtension`，固定返回空列表。

##### Returns

readonly `string`[]

#### Overrides

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`extensionNames`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#extensionnames)

***

### featureKey

#### Get Signature

> **get** **featureKey**(): `string`

Defined in: [src/material/abstract-material.ts:263](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L263)

惰性计算的管线特征签名

##### Returns

`string`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`featureKey`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#featurekey)

***

### features

#### Get Signature

> **get** **features**(): [`ShaderMaterialFeatures`](../interfaces/ShaderMaterialFeatures.md)

Defined in: [src/material/shader-material.ts:523](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L523)

当前引擎特性声明（规范化副本）。

##### Returns

[`ShaderMaterialFeatures`](../interfaces/ShaderMaterialFeatures.md)

#### Set Signature

> **set** **features**(`value`): `void`

Defined in: [src/material/shader-material.ts:527](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L527)

##### Parameters

###### value

[`ShaderMaterialFeatures`](../interfaces/ShaderMaterialFeatures.md) \| `null` \| `undefined`

##### Returns

`void`

***

### fogEnabled

#### Get Signature

> **get** **fogEnabled**(): `boolean`

Defined in: [src/material/abstract-material.ts:585](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L585)

##### Returns

`boolean`

#### Set Signature

> **set** **fogEnabled**(`value`): `void`

Defined in: [src/material/abstract-material.ts:592](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L592)

材质级雾开关。
关闭后该材质编译出的着色器不包含雾代码（不定义 `USE_FOG`），
因此会改变管线特征签名并触发一次管线重建；用于 UI / 线框等需要排除雾的物体。

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`fogEnabled`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#fogenabled)

***

### fragmentShader

#### Get Signature

> **get** **fragmentShader**(): `string`

Defined in: [src/material/shader-material.ts:501](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L501)

当前片元 WGSL 源码。

##### Returns

`string`

#### Set Signature

> **set** **fragmentShader**(`value`): `void`

Defined in: [src/material/shader-material.ts:502](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L502)

##### Parameters

###### value

`string`

##### Returns

`void`

***

### hasLocalClipPlanes

#### Get Signature

> **get** **hasLocalClipPlanes**(): `boolean`

Defined in: [src/material/abstract-mesh-material.ts:479](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L479)

是否启用对象本地空间裁剪（对应编译开关 `USE_CLIP_PLANES_LOCAL`）

##### Returns

`boolean`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`hasLocalClipPlanes`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#haslocalclipplanes)

***

### hasWorldClipPlanes

#### Get Signature

> **get** **hasWorldClipPlanes**(): `boolean`

Defined in: [src/material/abstract-mesh-material.ts:476](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L476)

是否启用世界空间裁剪（对应编译开关 `USE_CLIP_PLANES_WORLD`）

##### Returns

`boolean`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`hasWorldClipPlanes`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#hasworldclipplanes)

***

### instanceColorAlpha

#### Get Signature

> **get** **instanceColorAlpha**(): `boolean`

Defined in: [src/material/abstract-mesh-material.ts:371](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L371)

每实例颜色 alpha 开关。
开启后片元会把 `instanceColor.a` 乘进最终 alpha（并在接近 0 时 discard）；
会改变管线特征签名，需与 `geometry.hasInstanceColor` 同时成立才生效。

##### Returns

`boolean`

#### Set Signature

> **set** **instanceColorAlpha**(`value`): `void`

Defined in: [src/material/abstract-mesh-material.ts:375](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L375)

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`instanceColorAlpha`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#instancecoloralpha)

***

### localClipPlanes

#### Get Signature

> **get** **localClipPlanes**(): readonly [`Plane`](../../../math/plane/classes/Plane.md)[]

Defined in: [src/material/abstract-mesh-material.ts:422](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L422)

对象本地空间裁剪平面（只读视图）

##### Returns

readonly [`Plane`](../../../math/plane/classes/Plane.md)[]

#### Set Signature

> **set** **localClipPlanes**(`planes`): `void`

Defined in: [src/material/abstract-mesh-material.ts:425](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L425)

设置对象本地空间裁剪平面（语义同 [clipPlanes](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#clipplanes)，影响 `USE_CLIP_PLANES_LOCAL`）

##### Parameters

###### planes

readonly [`Plane`](../../../math/plane/classes/Plane.md)[] \| `null` \| `undefined`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`localClipPlanes`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#localclipplanes)

***

### opacity

#### Get Signature

> **get** **opacity**(): `number`

Defined in: [src/material/abstract-material.ts:571](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L571)

##### Returns

`number`

#### Set Signature

> **set** **opacity**(`opacity`): `void`

Defined in: [src/material/abstract-material.ts:564](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L564)

##### Parameters

###### opacity

`number`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`opacity`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#opacity)

***

### shadow

#### Get Signature

> **get** **shadow**(): [`ShaderMaterialShadowConfig`](../../material-shadow/interfaces/ShaderMaterialShadowConfig.md) \| `null`

Defined in: [src/material/shader-material.ts:553](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L553)

当前自定义阴影投射配置（规范化副本；`null` 表示使用引擎标准阴影管线）。

##### See

[ShaderMaterialShadowConfig](../../material-shadow/interfaces/ShaderMaterialShadowConfig.md)

##### Returns

[`ShaderMaterialShadowConfig`](../../material-shadow/interfaces/ShaderMaterialShadowConfig.md) \| `null`

#### Set Signature

> **set** **shadow**(`value`): `void`

Defined in: [src/material/shader-material.ts:565](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L565)

设置自定义阴影投射配置。修改会改变 [shadowSignature](#shadowsignature)，阴影 Pass 在下次
`prepare` 按新签名重建阴影管线；不会重建主渲染管线。

##### Parameters

###### value

[`ShaderMaterialShadowConfig`](../../material-shadow/interfaces/ShaderMaterialShadowConfig.md) \| `null` \| `undefined`

##### Returns

`void`

***

### shadowSignature

#### Get Signature

> **get** **shadowSignature**(): `string` \| `null`

Defined in: [src/material/shader-material.ts:572](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L572)

当前自定义阴影签名；`null` 表示使用标准阴影管线。

##### Returns

`string` \| `null`

***

### sharedBindGroupLayoutSignature

#### Get Signature

> **get** **sharedBindGroupLayoutSignature**(): `string` \| `null`

Defined in: [src/material/abstract-material.ts:327](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L327)

当前共享绑定布局签名；未使用共享布局（或尚未创建绑定）时为 `null`。

##### Returns

`string` \| `null`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`sharedBindGroupLayoutSignature`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#sharedbindgrouplayoutsignature)

***

### sharedPipelineKey

#### Get Signature

> **get** **sharedPipelineKey**(): `string` \| `null`

Defined in: [src/material/abstract-material.ts:320](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L320)

可选共享管线键：返回非空字符串时，管线缓存按该键跨材质实例共享，
而不是按 `material.id` + `version` 独立缓存。

##### Remarks

默认返回 `null`（每个材质实例独立管线，保持既有行为）。
基于 schema 的新材质（如 `ShaderMaterial`）可覆盖本 getter 返回由
shader 内容 / defines / features / 布局签名组成的稳定程序签名；
相同键要求 shader 源码、`featureKey`、绑定布局槽位与管线状态完全一致，
且任何影响管线的修订都必须改变该键或 `featureKey`。

##### Returns

`string` \| `null`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`sharedPipelineKey`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#sharedpipelinekey)

***

### side

#### Get Signature

> **get** **side**(): [`MESH_MATERIAL_SIDE`](../../../constant/enumerations/MESH_MATERIAL_SIDE.md)

Defined in: [src/material/abstract-material.ts:573](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L573)

##### Returns

[`MESH_MATERIAL_SIDE`](../../../constant/enumerations/MESH_MATERIAL_SIDE.md)

#### Set Signature

> **set** **side**(`value`): `void`

Defined in: [src/material/abstract-material.ts:579](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L579)

面朝向（决定 cullMode）。变化会触发管线重建。
供多趟绘制变体使用（如封口 mask 趟需要画背面 → `MESH_MATERIAL_SIDE.BACK`）。

##### Parameters

###### value

[`MESH_MATERIAL_SIDE`](../../../constant/enumerations/MESH_MATERIAL_SIDE.md)

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`side`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#side)

***

### stencilEnabled

#### Get Signature

> **get** **stencilEnabled**(): `boolean`

Defined in: [src/material/abstract-material.ts:674](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L674)

是否启用模板（NONE 之外的所有模式）

##### Returns

`boolean`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`stencilEnabled`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#stencilenabled)

***

### stencilMode

#### Get Signature

> **get** **stencilMode**(): [`STENCIL_PASS_MODE`](../../../constant/enumerations/STENCIL_PASS_MODE.md)

Defined in: [src/material/abstract-material.ts:663](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L663)

语义化模板模式（进入管线特征签名）

##### Returns

[`STENCIL_PASS_MODE`](../../../constant/enumerations/STENCIL_PASS_MODE.md)

#### Set Signature

> **set** **stencilMode**(`mode`): `void`

Defined in: [src/material/abstract-material.ts:667](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L667)

##### Parameters

###### mode

[`STENCIL_PASS_MODE`](../../../constant/enumerations/STENCIL_PASS_MODE.md)

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`stencilMode`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#stencilmode)

***

### stencilReference

#### Get Signature

> **get** **stencilReference**(): `number`

Defined in: [src/material/abstract-material.ts:683](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L683)

动态模板参考值（0-255）。
WebGPU 通过 `RenderPassEncoder.setStencilReference` 按 draw 设置，
因此修改它 **不会** 重建管线。

##### Returns

`number`

#### Set Signature

> **set** **stencilReference**(`value`): `void`

Defined in: [src/material/abstract-material.ts:687](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L687)

##### Parameters

###### value

`number`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`stencilReference`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#stencilreference)

***

### textureNames

#### Get Signature

> **get** **textureNames**(): readonly `string`[]

Defined in: [src/material/shader-material.ts:588](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L588)

已声明的贴图名（按 schema 声明顺序）。

##### Returns

readonly `string`[]

***

### topology

#### Get Signature

> **get** **topology**(): [`TOPOLOGY`](../../../constant/enumerations/TOPOLOGY.md)

Defined in: [src/material/abstract-mesh-material.ts:362](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L362)

网格材质默认使用三角形列表拓扑；特殊拓扑请继承 `AbstractMaterial` 并返回对应 `TOPOLOGY`。

##### Returns

[`TOPOLOGY`](../../../constant/enumerations/TOPOLOGY.md)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`topology`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#topology)

***

### uniformBufferRes

#### Get Signature

> **get** **uniformBufferRes**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`GPUBufferResource`](../../../core/resource/gpu-buffer-resource/classes/GPUBufferResource.md)\>

Defined in: [src/material/abstract-material.ts:692](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L692)

当前材质 UBO 资源；尚未创建时为 `null`。低层子类通常绑定到 group 3 binding 0 或自定义 UBO 槽位。

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`GPUBufferResource`](../../../core/resource/gpu-buffer-resource/classes/GPUBufferResource.md)\>

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`uniformBufferRes`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#uniformbufferres)

***

### uniformNames

#### Get Signature

> **get** **uniformNames**(): readonly `string`[]

Defined in: [src/material/shader-material.ts:583](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L583)

已声明的 uniform 字段名（按 schema 声明顺序）。

##### Returns

readonly `string`[]

***

### version

#### Get Signature

> **get** **version**(): `number`

Defined in: [src/material/abstract-material.ts:238](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L238)

##### Returns

`number`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`version`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#version)

***

### vertexColorAlpha

#### Get Signature

> **get** **vertexColorAlpha**(): `boolean`

Defined in: [src/material/abstract-mesh-material.ts:399](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L399)

是否把顶点色 alpha 乘进最终 alpha（默认 false）。
只有 `vertexColors` 生效且材质透明时才有实际效果；切换会重建一次管线。

##### Returns

`boolean`

#### Set Signature

> **set** **vertexColorAlpha**(`value`): `void`

Defined in: [src/material/abstract-mesh-material.ts:403](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L403)

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`vertexColorAlpha`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#vertexcoloralpha)

***

### vertexColors

#### Get Signature

> **get** **vertexColors**(): `boolean`

Defined in: [src/material/shader-material.ts:538](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L538)

顶点色开关代理到 `features.vertex.vertexColors`（供 `createPassVariant` 等沿用）。

##### Returns

`boolean`

#### Set Signature

> **set** **vertexColors**(`value`): `void`

Defined in: [src/material/shader-material.ts:541](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L541)

是否启用几何体自带的每顶点颜色（默认 true）。
仅在几何体 `hasVertexColors` 时生效（`USE_VERTEX_COLOR`）；切换会重建一次管线。

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Overrides

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`vertexColors`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#vertexcolors)

***

### vertexShader

#### Get Signature

> **get** **vertexShader**(): `string`

Defined in: [src/material/shader-material.ts:489](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L489)

当前顶点 WGSL 源码。

##### Returns

`string`

#### Set Signature

> **set** **vertexShader**(`value`): `void`

Defined in: [src/material/shader-material.ts:490](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L490)

##### Parameters

###### value

`string`

##### Returns

`void`

## Methods

### addClipPlane()

> **addClipPlane**(`plane`): `void`

Defined in: [src/material/abstract-mesh-material.ts:429](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L429)

#### Parameters

##### plane

[`Plane`](../../../math/plane/classes/Plane.md)

#### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`addClipPlane`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#addclipplane)

***

### addExtension()

> **addExtension**\<`TState`\>(`extension`): [`MaterialExtensionHandle`](../../material-extension/interfaces/MaterialExtensionHandle.md)\<`TState`\> \| `null`

Defined in: [src/material/shader-material.ts:938](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L938)

ShaderMaterial 不支持叠加 `MaterialExtension`；调用会告警并返回 `null`。

#### Type Parameters

##### TState

`TState` = `unknown`

#### Parameters

##### extension

[`MaterialExtension`](../../material-extension/interfaces/MaterialExtension.md)\<`TState`\>

#### Returns

[`MaterialExtensionHandle`](../../material-extension/interfaces/MaterialExtensionHandle.md)\<`TState`\> \| `null`

#### Overrides

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`addExtension`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#addextension)

***

### addLocalClipPlane()

> **addLocalClipPlane**(`plane`): `void`

Defined in: [src/material/abstract-mesh-material.ts:452](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L452)

#### Parameters

##### plane

[`Plane`](../../../math/plane/classes/Plane.md)

#### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`addLocalClipPlane`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#addlocalclipplane)

***

### clearClipPlanes()

> **clearClipPlanes**(): `void`

Defined in: [src/material/abstract-mesh-material.ts:445](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L445)

#### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`clearClipPlanes`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#clearclipplanes)

***

### clearLocalClipPlanes()

> **clearLocalClipPlanes**(): `void`

Defined in: [src/material/abstract-mesh-material.ts:468](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L468)

#### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`clearLocalClipPlanes`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#clearlocalclipplanes)

***

### clone()

> **clone**(): `ShaderMaterial`

Defined in: [src/material/shader-material.ts:883](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L883)

复制材质：复制 shader / defines / features / 当前 uniform 值，贴图按引用共享，
渲染状态与裁剪平面一并复制。变体拥有独立 UBO / BindGroup，不拥有贴图。

#### Returns

`ShaderMaterial`

#### Overrides

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`clone`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#clone)

***

### createPassVariant()

> **createPassVariant**(`overrides?`): [`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md)

Defined in: [src/material/abstract-mesh-material.ts:583](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L583)

生成绘制趟变体：复制本材质并覆盖管线/排序状态。
变体拥有独立 UBO 与 BindGroup，但共享贴图；销毁时调用 `destroy()`（不会销毁共享贴图）。

典型用法（封口 mask 趟）：
```ts
const mask = material.createPassVariant({
    side: MESH_MATERIAL_SIDE.BACK,
    colorWrite: false, blend: false,
    depthWriteEnabled: false, depthCompare: DEPTH_COMPARE_MODE.LESS,
    stencilMode: STENCIL_PASS_MODE.MASK_WRITE, renderOrder: 1000,
});
```

#### Parameters

##### overrides?

[`MaterialPassVariantOverrides`](../../abstract-mesh-material/interfaces/MaterialPassVariantOverrides.md) = `{}`

#### Returns

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md)

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`createPassVariant`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#createpassvariant)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/material/shader-material.ts:958](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L958)

销毁：先通知剩余扩展 detach 并释放扩展 UBO / 采样器资源与扩展记录，再调用基类销毁。

#### Returns

`void`

#### Overrides

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`destroy`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#destroy)

***

### getExtension()

> **getExtension**\<`TState`\>(`name`): [`MaterialExtensionHandle`](../../material-extension/interfaces/MaterialExtensionHandle.md)\<`TState`\> \| `null`

Defined in: [src/material/shader-material.ts:953](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L953)

ShaderMaterial 不支持 `MaterialExtension`，始终返回 `null`。

#### Type Parameters

##### TState

`TState` = `unknown`

#### Parameters

##### name

`string`

#### Returns

[`MaterialExtensionHandle`](../../material-extension/interfaces/MaterialExtensionHandle.md)\<`TState`\> \| `null`

#### Overrides

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`getExtension`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#getextension)

***

### getShaderCode()

> **getShaderCode**(`geometry`, `context?`): `string`

Defined in: [src/material/shader-material.ts:682](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L682)

返回当前几何体 / 颜色上下文对应的完整 WGSL 源码。

#### Parameters

##### geometry

[`RenderableGeometry`](../../../geometry/renderable-geometry/interfaces/RenderableGeometry.md)

当前可渲染几何体（用于按几何能力生成变体）

##### context?

[`MaterialShaderContext`](../../material-shader-context/interfaces/MaterialShaderContext.md)

当前视口颜色管理上下文

#### Returns

`string`

#### Remarks

低层子类契约：
- 在编译 / 预处理前设置本次变体所需的自定义 `ShaderPublic` 占位符（顶点属性 location、自定义 binding 等）；
- 使用 `ShaderManager.get(...)` 或 `ShaderPreprocessor.process(source, defines, this._shaderPublic)` 生成最终 WGSL；
- 参与引擎颜色管理时，按 `context` 使用 `collectOutputDefines(defines, context)` 追加 `OUTPUT_*` define，
  并在 shader 中调用对应 helper（如 `finalizeColor`）或自行按约定完成转换；
- 返回值只依赖当前几何体 / 上下文 / 管线特征，不能包含每帧变化的 uniform 数值。

#### Overrides

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`getShaderCode`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#getshadercode)

***

### getShaderDefines()

> **getShaderDefines**(`geometry`, `context?`): `string`[]

Defined in: [src/material/shader-material.ts:678](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L678)

返回当前几何体 / 颜色上下文下 `getShaderCode` 使用的 define 列表（用于管线诊断输出）。

#### Parameters

##### geometry

[`RenderableGeometry`](../../../geometry/renderable-geometry/interfaces/RenderableGeometry.md)

##### context?

[`MaterialShaderContext`](../../material-shader-context/interfaces/MaterialShaderContext.md)

#### Returns

`string`[]

#### Remarks

默认返回空数组。覆盖 `getShaderCode` 的内置 / 自定义材质应同步覆盖本方法，
使 `PipelineManager` 在创建管线失败时能报告完整的 define 组合。

#### Overrides

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`getShaderDefines`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#getshaderdefines)

***

### getShadowShaderSource()

> **getShadowShaderSource**(`geometry`): [`MaterialShadowShaderSource`](../../material-shadow/interfaces/MaterialShadowShaderSource.md) \| `null`

Defined in: [src/material/shader-material.ts:577](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L577)

向阴影 Pass 暴露当前自定义阴影着色器来源（未配置 `shadow` 时返回 `null`）。

#### Parameters

##### geometry

[`RenderableGeometry`](../../../geometry/renderable-geometry/interfaces/RenderableGeometry.md)

#### Returns

[`MaterialShadowShaderSource`](../../material-shadow/interfaces/MaterialShadowShaderSource.md) \| `null`

#### Overrides

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`getShadowShaderSource`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#getshadowshadersource)

***

### getTexture()

> **getTexture**(`name`): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/material/shader-material.ts:733](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L733)

读取自定义贴图当前引用（未设置时为 `null`）。

#### Parameters

##### name

`string`

#### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

***

### getUniform()

> **getUniform**(`name`): `number` \| `number`[]

Defined in: [src/material/shader-material.ts:711](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L711)

读取自定义 uniform 字段当前值（标量为 number，向量 / 矩阵为列主序分量数组）。

#### Parameters

##### name

`string`

#### Returns

`number` \| `number`[]

***

### invalidateBindGroup()

> **invalidateBindGroup**(): `void`

Defined in: [src/material/abstract-material.ts:277](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L277)

使缓存的 BindGroup 失效（保留绑定布局）。

#### Returns

`void`

#### Remarks

仅用于绑定资源替换（贴图 / UBO 数据源等）而不改变 shader define / 管线状态的场景；
布局与管线缓存继续复用。

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`invalidateBindGroup`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#invalidatebindgroup)

***

### invalidateBindGroupLayout()

> **invalidateBindGroupLayout**(): `void`

Defined in: [src/material/abstract-material.ts:404](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L404)

使 BindGroupLayout 也失效（子类若动态增删 / 变更绑定点集合时调用）。

#### Returns

`void`

#### Remarks

与 [invalidateBindGroup](../../abstract-material/classes/AbstractMaterial.md#invalidatebindgroup) 的区别：本方法释放布局资源并清空共享布局引用，
下一次创建 BindGroup 时会按新的 `bindGroupLayoutDescriptor` / 共享布局重新构建；
一般仅改变绑定资源、不改变绑定点集合的材质只需调用 `invalidateBindGroup()`。

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`invalidateBindGroupLayout`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#invalidatebindgrouplayout)

***

### invalidateFeatureKey()

> **invalidateFeatureKey**(): `void`

Defined in: [src/material/abstract-material.ts:289](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L289)

使管线特征签名失效。

#### Returns

`void`

#### Remarks

会改变 shader define / WGSL 变体 / 管线状态的材质属性变化（`side`、`fogEnabled`、
深度 / 模板 / 顶点色 / 裁剪开关、贴图有无及颜色空间等）必须调用。
下一次读取 `featureKey` 会重新计算，PipelineManager 将按新签名重建管线并回收旧管线。

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`invalidateFeatureKey`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#invalidatefeaturekey)

***

### needsUpdate()

> **needsUpdate**(): `void`

Defined in: [src/material/abstract-material.ts:302](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L302)

标记材质需要更新：递增 `version` 并失效 `featureKey` 与 BindGroup。

#### Returns

`void`

#### Remarks

PipelineManager 的管线缓存键包含非共享材质的 `version` 与 `featureKey`；
调用后下一次绘制会创建新管线并回收该材质旧管线缓存。
共享管线材质（`sharedPipelineKey !== null`）不按实例 `version` 分桶，
需将修订信息包含在 `sharedPipelineKey` 或 `featureKey` 中。

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`needsUpdate`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#needsupdate)

***

### recreate()

> **recreate**(): `void`

Defined in: [src/material/shader-material.ts:843](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L843)

设备丢失恢复：基础材质资源重建后，重新创建扩展 UBO 并回放当前扩展 uniform 数据。

#### Returns

`void`

#### Overrides

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`recreate`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#recreate)

***

### removeClipPlane()

> **removeClipPlane**(`plane`): `void`

Defined in: [src/material/abstract-mesh-material.ts:437](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L437)

#### Parameters

##### plane

[`Plane`](../../../math/plane/classes/Plane.md)

#### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`removeClipPlane`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#removeclipplane)

***

### removeExtension()

> **removeExtension**(`name`): `boolean`

Defined in: [src/material/shader-material.ts:947](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L947)

ShaderMaterial 不支持 `MaterialExtension`，始终返回 `false`。

#### Parameters

##### name

`string`

#### Returns

`boolean`

#### Overrides

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`removeExtension`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#removeextension)

***

### removeLocalClipPlane()

> **removeLocalClipPlane**(`plane`): `void`

Defined in: [src/material/abstract-mesh-material.ts:460](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L460)

#### Parameters

##### plane

[`Plane`](../../../math/plane/classes/Plane.md)

#### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`removeLocalClipPlane`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#removelocalclipplane)

***

### setTexture()

> **setTexture**(`name`, `texture`): `this`

Defined in: [src/material/shader-material.ts:719](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L719)

替换自定义贴图（贴图归调用方所有，不由材质销毁；仅失效 BindGroup）。

#### Parameters

##### name

`string`

##### texture

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

#### Returns

`this`

***

### setUniform()

> **setUniform**(`name`, `value`): `this`

Defined in: [src/material/shader-material.ts:701](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/shader-material.ts#L701)

更新自定义 uniform 字段值（写入 CPU 数据源并在 UBO 已创建时立即上传）。

#### Parameters

##### name

`string`

##### value

[`MaterialUniformInput`](../../material-schema/type-aliases/MaterialUniformInput.md)

#### Returns

`this`

***

### updateClipPlanes()

> **updateClipPlanes**(): `void`

Defined in: [src/material/abstract-mesh-material.ts:505](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-mesh-material.ts#L505)

平面数值被外部修改后手动刷新 uniform（例如每帧移动剖切面）。
只上传数据，不重建管线、不失效 BindGroup。

#### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`updateClipPlanes`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#updateclipplanes)

***

### clearSharedLayoutCache()

> `static` **clearSharedLayoutCache**(): `void`

Defined in: [src/material/abstract-material.ts:869](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L869)

释放在进程内共享的材质绑定布局缓存（引擎销毁时调用）。

#### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`clearSharedLayoutCache`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#clearsharedlayoutcache)

***

### recreateAll()

> `static` **recreateAll**(): `void`

Defined in: [src/material/abstract-material.ts:874](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/material/abstract-material.ts#L874)

设备丢失恢复时重建全部已创建材质

#### Returns

`void`

#### Inherited from

[`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md).[`recreateAll`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md#recreateall)
