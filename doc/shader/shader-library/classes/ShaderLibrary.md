[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [shader/shader-library](../README.md) / ShaderLibrary

# Class: ShaderLibrary

Defined in: [src/shader/shader-library.ts:109](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/shader/shader-library.ts#L109)

着色器库：注册 / 查询命名的 WGSL 着色器源。

## Remarks

材质作者可依赖的稳定公共 chunk（随 npm 版本保持语义兼容）：
- 常量：`common/constants`（`MAX_LIGHTS` / `LIGHT_TYPE_*` 等）；
- 绑定：`common/binding/camera`、`common/binding/transform`、`common/binding/light-in`、
  `common/binding/environment`、`common/binding/output`、`common/binding/fog`、`common/binding/skeleton`、
  `common/binding/shadow-matrix`（自定义阴影 shader 用）、`common/binding/basic-ubo`、
  `common/binding/standard-ubo`、`common/binding/texture-*`；
- 方法：`common/method/color`、`common/method/tonemap`、`common/method/fog`、`common/method/clip-planes`、
  `common/method/calculate-shadow`、`common/method/instancing`、`common/method/skinning`、
  `common/method/distribution-ggx`、`common/method/geometry-smith`、`common/method/fresnel-schlick`；
- 顶点输出：`common/vertex-out/mesh-basic`、`common/vertex-out/mesh-lambert`、`common/vertex-out/mesh-standard`。

供 `MaterialExtension` 与 `ShaderMaterial` 使用的注意事项：
- 扩展 / 自定义材质的 group 3 布局不含内置贴图槽 2..7，不要 `#include` 声明这些槽位的
  `common/binding/texture-*` 或 `common/binding/standard-ubo`；资源请通过材质 schema 声明；
- `ShaderMaterial` 已自动 `#include` `common/binding/basic-ubo`、`common/binding/texture-sampler`，
  `colorOutput: 'engine'` 时自动 `#include` `common/method/tonemap`，重复 include 会按路径去重；
- 灯光 / 接收阴影 / IBL 可直接 `#include` `common/binding/light-in`、`common/method/calculate-shadow`、
  `common/binding/environment`（后两者依赖 camera / light 组绑定，按需同时 include `common/binding/camera`）；

其余路径（base-line / base-point / particle / skybox / shadow / post 等）属于引擎内部实现，
可能随版本调整。通过 `ShaderManager.registerShader` 注册外部着色器时应使用独立命名空间前缀，
避免与内置名称冲突。

## Constructors

### Constructor

> **new ShaderLibrary**(): `ShaderLibrary`

#### Returns

`ShaderLibrary`

## Methods

### getShaderSource()

> `static` **getShaderSource**(`key`): `string` \| `undefined`

Defined in: [src/shader/shader-library.ts:198](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/shader/shader-library.ts#L198)

#### Parameters

##### key

`string`

#### Returns

`string` \| `undefined`

***

### initBuiltins()

> `static` **initBuiltins**(): `void`

Defined in: [src/shader/shader-library.ts:112](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/shader/shader-library.ts#L112)

#### Returns

`void`

***

### registerShaderSource()

> `static` **registerShaderSource**(`key`, `code`): `void`

Defined in: [src/shader/shader-library.ts:194](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/shader/shader-library.ts#L194)

#### Parameters

##### key

`string`

##### code

`string`

#### Returns

`void`
