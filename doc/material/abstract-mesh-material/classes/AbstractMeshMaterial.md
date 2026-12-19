[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [material/abstract-mesh-material](../README.md) / AbstractMeshMaterial

# Abstract Class: AbstractMeshMaterial

Defined in: [src/material/abstract-mesh-material.ts:280](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L280)

网格材质抽象基类：在 [AbstractMaterial](../../abstract-material/classes/AbstractMaterial.md) 基础上处理顶点 / 实例 / 蒙皮 / 裁剪等网格专属逻辑。

## Remarks

负责创建法线/顶点属性布局、实例矩阵与实例颜色绑定、裁剪平面 UBO 打包，
并支持通过 `createPassVariant` 派生绘制趟变体（如模板 mask / 封口填充趟）。

**MaterialExtension 契约（冻结）**

适用于 `MeshBasicMaterial`、`MeshLambertMaterial`、`MeshStandardMaterial`：
- 扩展由不可变定义 + 每材质运行时 uniform 状态组成；同一材质可叠加多个扩展，按 `priority`
  升序执行（数值越小越先执行，同优先级按注册顺序）。
- 扩展 `name` 在单个材质内唯一；重复添加同名扩展告警并忽略。资源 schema 非法或超限时拒绝整个扩展；
  当前材质不支持的钩子告警并忽略该钩子。
- 钩子以固定签名的 WGSL 函数体形式提供，引擎按扩展名生成唯一函数并注入调用；扩展提供的辅助代码
  不得与引擎公共符号或其他扩展重名。

可用钩子：
| 钩子 | 适用材质 | 语义 |
| --- | --- | --- |
| `vertexPosition(localPos: vec3f) -> vec3f` | 全部 | 蒙皮后、实例 / 世界矩阵前的模型空间位置 |
| `vertexNormal(localNormal: vec3f) -> vec3f` | Lambert / Standard | 蒙皮后、法线矩阵前的模型空间法线 |
| `vertexWorldPosition(worldPos: vec3f) -> vec3f` | 全部 | 实例 / 世界矩阵后、投影前的世界空间位置 |
| `fragmentAlbedo(albedo: vec3f) -> vec3f` | 全部 | 线性空间；贴图 / 材质色 / 实例色 / 顶点色合成后、光照前 |
| `fragmentNormal(normalWorld: vec3f) -> vec3f` | Lambert / Standard | 世界空间；法线贴图与背面翻转后、光照前 |
| `fragmentSurface(surface: vec3f) -> vec3f` | Standard | `x=metallic, y=roughness, z=ao`；贴图采样后、光照前 |
| `fragmentAfterLit(color: vec3f) -> vec3f` | 全部 | 线性空间；内置光照 / IBL / lightmap / ambient 后，雾与 `finalizeColor` 前 |
| `fragmentBeforeOutput(output: vec4f) -> vec4f` | 全部 | 雾与 `finalizeColor` 后、最终返回前（最终输出空间，用于 alpha / discard / 最终调整） |

扩展资源契约：
- `defines` 为存在性开关（仅支持 `#ifdef` 集合语义）；
- `uniforms` 支持 `f32 / i32 / u32 / vec2 / vec3 / vec4 / mat3 / mat4`（v1 不支持数组），
  合并进 group 3 binding 8 的独立参数 UBO；每材质独立运行时值，CPU 数据保留用于设备丢失恢复；
- `textures` 最多 4 个槽位（binding 9..12，2D / cube），可选独立采样器（binding 13..16）；
  未声明采样器时使用 binding 1 默认采样器；缺失贴图回退默认资源；`colorSpace` 作为元数据进入 `featureKey`，
  引擎不自动解码，扩展 shader 使用公共颜色转换函数处理；
- 扩展不拥有贴图；`clone()` 复制运行时 uniform 状态并共享贴图引用，`createPassVariant()` 保留扩展。

已知边界：扩展修改顶点位置或片元 discard 不会改变 `ShadowPass` 的投影几何，也不影响基于 CPU 几何的射线拾取；
`MaterialExtension` 不提供阴影覆盖，需要匹配阴影时请使用 `ShaderMaterial.shadow` 配置。

**ShaderMaterial 契约（冻结）**

`ShaderMaterial` 基于本类实现，提供完整的自定义顶点 / 片元 WGSL：
- 配置项：`vertexShader`、`fragmentShader`（WGSL 源码，使用预处理器子集）、`defines`、`uniforms`、
  `textures`、`features` 与继承自 [AbstractMaterial](../../abstract-material/classes/AbstractMaterial.md) 的渲染状态；
- 绑定与 uniform 布局沿用同一 group 3 槽位契约（0 基础 UBO / 1 默认采样器 / 8 自定义参数 UBO /
  9..12 自定义贴图 / 13..16 自定义采样器）；由 schema 自动生成 WGSL 声明与 BindGroupLayout，
  用户不手写 binding 编号；内置材质专用槽位 2..7 不可用；
- 引擎自动 `#include` `common/binding/basic-ubo`、`common/binding/texture-sampler`，
  `colorOutput: 'engine'` 时自动 `#include` `common/method/tonemap`；保留 WGSL 标识符
  `ubo`、`textureSampler`、`materialParams`（贴图变量名 / `<贴图名>Sampler` 不得冲突）；
- `features.vertex` 支持 `skinning`、`instancing`、`instanceColor`、`vertexColors`、`tangents`、`uv2`；
  `features.fragment` 支持 `fog`、`clipping`、`colorOutput`（`'engine'` / `'raw'`）。引擎按声明追加
  对应 define、填充标准属性 location 占位符，并在几何体不具备对应属性时给出明确校验错误；
- 公共能力通过公共 chunk 接入（裁剪 `common/method/clip-planes`、雾 `common/method/fog`、
  灯光 / 接收阴影 / IBL `common/binding/light-in` / `common/method/calculate-shadow` /
  `common/binding/environment` 等），允许用户自写光照循环或完全替换光照模型；
- `colorOutput: 'engine'` 时引擎按 `MaterialShaderContext` 注入 `OUTPUT_HDR` / `OUTPUT_TONEMAP` /
  `OUTPUT_SRGB` 并提供 `finalizeColor`，用户 shader 调用该 helper 完成色调映射 / 编码；
  `'raw'` 表示不注入输出 define / helper，用户自行负责输出空间，在 HDR / 后处理视口下需自行保证一致性；
- `ShaderMaterial` 不再叠加 `MaterialExtension`（`addExtension` 告警并返回 `null`）；
- 同样遵守 `clone()` / `createPassVariant()` / 设备丢失恢复契约；`passMaterials` 与 `ClipCapComponent`
  可直接配合使用（`ClipCapComponent` 目标材质需开启 `features.fragment.clipping` 并在 shader 中裁剪）；
  顶点位移与片元 discard 默认不改变 `ShadowPass` 投射几何，`Viewport.pick` / `Raycaster` 仍基于 CPU 几何
  （可用 `IntersectorRegistry` 注册自定义 `RayIntersector`）；
- 可选 `shadow` 配置可覆盖阴影投射 shader（自定义顶点位移 / alpha discard 匹配）：仅复用阴影 Pass
  既有绑定组（group 0 阴影矩阵、group 1 骨骼）与几何顶点属性，不能访问材质 group 3 资源；
  未提供时回退标准阴影管线。

**低层网格材质子类契约（逃生舱）**

需要完全自定义网格材质且无法用 `MaterialExtension` / `ShaderMaterial` 表达时，可直接继承本类：
- 材质 UBO 使用 `_materialUboData`（512B 暂存）+ `writeClipPlaneUniformData()` + `writeMaterialUbo()`；
  `initUniformBuffer()` 调用 `initUniformBufferResource()`，`updateMaterialParamsInternal()` 仅在
  `_uniformBufferRes` 存在时整块上传；
- 绑定继续遵守 group 3 冻结槽位：binding 0 基础 UBO、1 默认采样器、2..7 内置贴图、8 扩展 / 自定义 UBO、
  9..12 自定义贴图、13..16 自定义采样器；缺失资源用 `resolveMaterialTextureView` /
  `resolveMaterialDefaultSampler` 回退；需要独立参数 UBO 时复用 `MaterialUniformWriter` 与
  `MaterialBindGroupLayoutBuilder`；
- define 收集使用 `collectClipDefines` / `collectVertexColorDefines` / `collectOutputDefines`；
  扩展相关 define / WGSL / 绑定 / 克隆分别调用 `collectExtensionDefines`、`prepareMaterialExtensionWgsl`、
  `appendExtensionBindGroupEntries`、`cloneExtensionsTo`；
- 影响管线的开关（裁剪有无、顶点色、侧面、颜色空间、扩展变化等）必须进入 `featureKey`；
  uniform 数值更新只调用 `queueUpdateParams()`；
- `clone()` 必须复制全部材质状态、裁剪平面与扩展，创建独立 UBO / BindGroup 并共享贴图；
  `destroy()` 先释放自有资源再调用 `super.destroy()`；`recreate()` 重放额外 GPU 资源后调用 `super.recreate()`。

最小实现骨架：
```ts
class FlatTintMaterial extends AbstractMeshMaterial {
    public getShaderDefines(geometry: RenderableGeometry, context?: MaterialShaderContext): string[] {
        const defines: string[] = [];
        if (geometry.isSkinned) defines.push('USE_SKINNING');
        if (geometry.isInstanced) defines.push('USE_INSTANCING');
        if (this.fogEnabled) defines.push('USE_FOG');
        this.collectClipDefines(defines);
        this.collectVertexColorDefines(defines, geometry);
        this.collectOutputDefines(defines, context);
        this.collectExtensionDefines(defines);
        return defines;
    }

    public getShaderCode(geometry: RenderableGeometry, context?: MaterialShaderContext): string {
        this.prepareMaterialExtensionWgsl();
        return ShaderManager.get(
            ['basic/vertex', 'basic/fragment'],
            this.getShaderDefines(geometry, context),
            this._shaderPublic,
        );
    }

    protected initUniformBuffer(): void { this.initUniformBufferResource(); }
    protected updateMaterialParamsInternal(): void {
        if (!this._uniformBufferRes) return;
        const data = this._materialUboData;
        data.fill(0);
        data[0] = this._albedoColor.r;
        data[1] = this._albedoColor.g;
        data[2] = this._albedoColor.b;
        data[3] = this._opacity;
        this.writeClipPlaneUniformData();
        this.writeMaterialUbo();
    }
    protected setBindGroupEntries(): void {
        this.addBindGroupEntry(
            MATERIAL_BIND_RESOURCE_KIND.UBO,
            GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
            { buffer: this._uniformBufferRes!.buffer, offset: 0, size: UNIFORM_BUFFER_SIZE },
        );
        this.addBindGroupEntry(
            MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
            GPUShaderStage.FRAGMENT,
            resolveMaterialDefaultSampler(),
        );
        this.appendExtensionBindGroupEntries();
    }
    // clone(): 复制状态 / 裁剪平面 / 扩展，创建独立 UBO 与 BindGroup 并调用 cloneExtensionsTo()
}
```

## Extends

- [`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md)

## Extended by

- [`MeshBasicMaterial`](../../mesh-basic-material/classes/MeshBasicMaterial.md)
- [`MeshLambertMaterial`](../../mesh-lambert-material/classes/MeshLambertMaterial.md)
- [`MeshStandardMaterial`](../../mesh-standard-material/classes/MeshStandardMaterial.md)
- [`ShaderMaterial`](../../shader-material/classes/ShaderMaterial.md)

## Constructors

### Constructor

> **new AbstractMeshMaterial**(`config?`): `AbstractMeshMaterial`

Defined in: [src/material/abstract-mesh-material.ts:333](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L333)

#### Parameters

##### config?

`Partial`\<[`AbstractMeshMaterialConfig`](../interfaces/AbstractMeshMaterialConfig.md)\> = `{}`

#### Returns

`AbstractMeshMaterial`

#### Overrides

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`constructor`](../../abstract-material/classes/AbstractMaterial.md#constructor)

## Properties

### \_bindGroup

> **\_bindGroup**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`GPUBindGroup`\> = `null`

Defined in: [src/material/abstract-material.ts:171](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L171)

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`_bindGroup`](../../abstract-material/classes/AbstractMaterial.md#_bindgroup)

***

### blend

> **blend**: `boolean` = `true`

Defined in: [src/material/abstract-material.ts:168](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L168)

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`blend`](../../abstract-material/classes/AbstractMaterial.md#blend)

***

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/material/abstract-material.ts:167](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L167)

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`enabled`](../../abstract-material/classes/AbstractMaterial.md#enabled)

***

### id

> `readonly` **id**: `string`

Defined in: [src/material/abstract-material.ts:166](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L166)

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`id`](../../abstract-material/classes/AbstractMaterial.md#id)

***

### name

> `readonly` **name**: `string`

Defined in: [src/material/abstract-material.ts:165](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L165)

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`name`](../../abstract-material/classes/AbstractMaterial.md#name)

***

### renderOrder

> **renderOrder**: `number` = `0`

Defined in: [src/material/abstract-material.ts:169](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L169)

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`renderOrder`](../../abstract-material/classes/AbstractMaterial.md#renderorder)

***

### BINDING\_SAMPLER

> `readonly` `static` **BINDING\_SAMPLER**: `1` = `1`

Defined in: [src/material/abstract-material.ts:208](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L208)

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`BINDING_SAMPLER`](../../abstract-material/classes/AbstractMaterial.md#binding_sampler)

***

### BINDING\_SAMPLER\_KEY

> `readonly` `static` **BINDING\_SAMPLER\_KEY**: `"bindingMaterialSampler"` = `'bindingMaterialSampler'`

Defined in: [src/material/abstract-material.ts:209](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L209)

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`BINDING_SAMPLER_KEY`](../../abstract-material/classes/AbstractMaterial.md#binding_sampler_key)

***

### BINDING\_TEXTURE\_ALBEDO

> `readonly` `static` **BINDING\_TEXTURE\_ALBEDO**: `2` = `2`

Defined in: [src/material/abstract-mesh-material.ts:282](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L282)

***

### BINDING\_TEXTURE\_ALBEDO\_KEY

> `readonly` `static` **BINDING\_TEXTURE\_ALBEDO\_KEY**: `"bindingMaterialTextureAlbedo"` = `'bindingMaterialTextureAlbedo'`

Defined in: [src/material/abstract-mesh-material.ts:283](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L283)

***

### BINDING\_UBO

> `readonly` `static` **BINDING\_UBO**: `0` = `0`

Defined in: [src/material/abstract-material.ts:206](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L206)

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`BINDING_UBO`](../../abstract-material/classes/AbstractMaterial.md#binding_ubo)

***

### BINDING\_UBO\_KEY

> `readonly` `static` **BINDING\_UBO\_KEY**: `"bindingMaterialUbo"` = `'bindingMaterialUbo'`

Defined in: [src/material/abstract-material.ts:207](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L207)

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`BINDING_UBO_KEY`](../../abstract-material/classes/AbstractMaterial.md#binding_ubo_key)

***

### INSTANCE\_COLOR\_LOCATION\_KEY

> `readonly` `static` **INSTANCE\_COLOR\_LOCATION\_KEY**: `"instanceColor"` = `INSTANCE_SHADER_KEYS.COLOR`

Defined in: [src/material/abstract-mesh-material.ts:290](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L290)

***

### INSTANCE\_MATRIX\_0\_LOCATION\_KEY

> `readonly` `static` **INSTANCE\_MATRIX\_0\_LOCATION\_KEY**: `"instanceMatrix0"` = `INSTANCE_SHADER_KEYS.MATRIX_0`

Defined in: [src/material/abstract-mesh-material.ts:286](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L286)

实例矩阵 4 列与实例颜色的 shader location 占位符键

***

### INSTANCE\_MATRIX\_1\_LOCATION\_KEY

> `readonly` `static` **INSTANCE\_MATRIX\_1\_LOCATION\_KEY**: `"instanceMatrix1"` = `INSTANCE_SHADER_KEYS.MATRIX_1`

Defined in: [src/material/abstract-mesh-material.ts:287](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L287)

***

### INSTANCE\_MATRIX\_2\_LOCATION\_KEY

> `readonly` `static` **INSTANCE\_MATRIX\_2\_LOCATION\_KEY**: `"instanceMatrix2"` = `INSTANCE_SHADER_KEYS.MATRIX_2`

Defined in: [src/material/abstract-mesh-material.ts:288](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L288)

***

### INSTANCE\_MATRIX\_3\_LOCATION\_KEY

> `readonly` `static` **INSTANCE\_MATRIX\_3\_LOCATION\_KEY**: `"instanceMatrix3"` = `INSTANCE_SHADER_KEYS.MATRIX_3`

Defined in: [src/material/abstract-mesh-material.ts:289](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L289)

## Accessors

### albedoColor

#### Get Signature

> **get** **albedoColor**(): [`Color3`](../../../math/color3/classes/Color3.md)

Defined in: [src/material/abstract-material.ts:480](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L480)

##### Returns

[`Color3`](../../../math/color3/classes/Color3.md)

#### Set Signature

> **set** **albedoColor**(`color`): `void`

Defined in: [src/material/abstract-material.ts:559](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L559)

##### Parameters

###### color

[`Color3`](../../../math/color3/classes/Color3.md)

##### Returns

`void`

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`albedoColor`](../../abstract-material/classes/AbstractMaterial.md#albedocolor)

***

### albedoColorSpace

#### Get Signature

> **get** **albedoColorSpace**(): [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/material/abstract-material.ts:483](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L483)

albedoColor 的输入颜色空间。

##### Returns

[`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

#### Set Signature

> **set** **albedoColorSpace**(`value`): `void`

Defined in: [src/material/abstract-material.ts:485](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L485)

##### Parameters

###### value

[`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

##### Returns

`void`

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`albedoColorSpace`](../../abstract-material/classes/AbstractMaterial.md#albedocolorspace)

***

### bindGroup

#### Get Signature

> **get** **bindGroup**(): `GPUBindGroup`

Defined in: [src/material/abstract-material.ts:345](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L345)

##### Returns

`GPUBindGroup`

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`bindGroup`](../../abstract-material/classes/AbstractMaterial.md#bindgroup)

***

### bindGroupLayout

#### Get Signature

> **get** **bindGroupLayout**(): `GPUBindGroupLayout`

Defined in: [src/material/abstract-material.ts:473](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L473)

##### Returns

`GPUBindGroupLayout`

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`bindGroupLayout`](../../abstract-material/classes/AbstractMaterial.md#bindgrouplayout)

***

### bindGroupLayoutDescriptor

#### Get Signature

> **get** **bindGroupLayoutDescriptor**(): `GPUBindGroupLayoutDescriptor`

Defined in: [src/material/abstract-material.ts:413](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L413)

##### Returns

`GPUBindGroupLayoutDescriptor`

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`bindGroupLayoutDescriptor`](../../abstract-material/classes/AbstractMaterial.md#bindgrouplayoutdescriptor)

***

### blendMode

#### Get Signature

> **get** **blendMode**(): [`BLEND_MODE`](../../../constant/enumerations/BLEND_MODE.md)

Defined in: [src/material/abstract-material.ts:620](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L620)

混合模式（仅在 `blend = true` 时生效）。
变化会改变管线特征签名，触发一次管线重建。

##### Returns

[`BLEND_MODE`](../../../constant/enumerations/BLEND_MODE.md)

#### Set Signature

> **set** **blendMode**(`mode`): `void`

Defined in: [src/material/abstract-material.ts:624](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L624)

##### Parameters

###### mode

[`BLEND_MODE`](../../../constant/enumerations/BLEND_MODE.md)

##### Returns

`void`

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`blendMode`](../../abstract-material/classes/AbstractMaterial.md#blendmode)

***

### clipEpsilon

#### Get Signature

> **get** **clipEpsilon**(): `number`

Defined in: [src/material/abstract-mesh-material.ts:492](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L492)

裁剪边缘 epsilon（世界单位，用于抑制共面 z-fighting）

##### Returns

`number`

#### Set Signature

> **set** **clipEpsilon**(`value`): `void`

Defined in: [src/material/abstract-mesh-material.ts:494](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L494)

##### Parameters

###### value

`number`

##### Returns

`void`

***

### clipIntersection

#### Get Signature

> **get** **clipIntersection**(): `boolean`

Defined in: [src/material/abstract-mesh-material.ts:482](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L482)

多平面组合语义：false=并集（任一平面外即丢弃），true=交集（全部平面外才丢弃）

##### Returns

`boolean`

#### Set Signature

> **set** **clipIntersection**(`value`): `void`

Defined in: [src/material/abstract-mesh-material.ts:485](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L485)

切换组合语义只写 uniform，不重建管线

##### Parameters

###### value

`boolean`

##### Returns

`void`

***

### clipPlanes

#### Get Signature

> **get** **clipPlanes**(): readonly [`Plane`](../../../math/plane/classes/Plane.md)[]

Defined in: [src/material/abstract-mesh-material.ts:410](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L410)

世界空间裁剪平面（只读视图；移动平面后请调用 [updateClipPlanes](#updateclipplanes)）

##### Returns

readonly [`Plane`](../../../math/plane/classes/Plane.md)[]

#### Set Signature

> **set** **clipPlanes**(`planes`): `void`

Defined in: [src/material/abstract-mesh-material.ts:417](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L417)

设置世界空间裁剪平面。
仅"空 ↔ 非空"切换会失效管线特征签名（产生/移除 `USE_CLIP_PLANES_WORLD` 变体）；
平面数量与数值变化只写 uniform，不会重建管线。

##### Parameters

###### planes

readonly [`Plane`](../../../math/plane/classes/Plane.md)[] \| `null` \| `undefined`

##### Returns

`void`

***

### colorWrite

#### Get Signature

> **get** **colorWrite**(): `boolean`

Defined in: [src/material/abstract-material.ts:635](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L635)

是否写入颜色（默认 true）。
`false` 时管线 `writeMask = 0`，适合模板遮罩/封口 mask 趟：只写深度/模板，不写颜色。
变化会改变管线特征签名。

##### Returns

`boolean`

#### Set Signature

> **set** **colorWrite**(`value`): `void`

Defined in: [src/material/abstract-material.ts:639](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L639)

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`ShaderMaterial`](../../shader-material/classes/ShaderMaterial.md).[`colorWrite`](../../shader-material/classes/ShaderMaterial.md#colorwrite)

***

### depthCompare

#### Get Signature

> **get** **depthCompare**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`DEPTH_COMPARE_MODE`](../../../constant/enumerations/DEPTH_COMPARE_MODE.md)\>

Defined in: [src/material/abstract-material.ts:652](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L652)

深度比较覆盖。
- null（默认）：沿用视口 `depthOptions.depthCompare`；
- 其他值：该材质使用自己的比较函数（如 mask 趟用 `LESS`、封口面用 `ALWAYS`）。

变化会改变管线特征签名。

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`DEPTH_COMPARE_MODE`](../../../constant/enumerations/DEPTH_COMPARE_MODE.md)\>

#### Set Signature

> **set** **depthCompare**(`value`): `void`

Defined in: [src/material/abstract-material.ts:656](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L656)

##### Parameters

###### value

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`DEPTH_COMPARE_MODE`](../../../constant/enumerations/DEPTH_COMPARE_MODE.md)\>

##### Returns

`void`

#### Inherited from

[`ShaderMaterial`](../../shader-material/classes/ShaderMaterial.md).[`depthCompare`](../../shader-material/classes/ShaderMaterial.md#depthcompare)

***

### depthWriteEnabled

#### Get Signature

> **get** **depthWriteEnabled**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`boolean`\>

Defined in: [src/material/abstract-material.ts:606](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L606)

深度写覆盖。
- null（默认）：沿用视口 `depthOptions.depthWriteEnabled`；
- false：适合半透明粒子/特效，避免互相深度裁剪；
- true：强制写入深度。

变化会改变管线特征签名（缓存键），触发一次管线重建。

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`boolean`\>

#### Set Signature

> **set** **depthWriteEnabled**(`value`): `void`

Defined in: [src/material/abstract-material.ts:610](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L610)

##### Parameters

###### value

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`boolean`\>

##### Returns

`void`

#### Inherited from

[`ShaderMaterial`](../../shader-material/classes/ShaderMaterial.md).[`depthWriteEnabled`](../../shader-material/classes/ShaderMaterial.md#depthwriteenabled)

***

### extensionNames

#### Get Signature

> **get** **extensionNames**(): readonly `string`[]

Defined in: [src/material/abstract-mesh-material.ts:599](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L599)

当前已挂载扩展名称（按注册顺序）。

##### Returns

readonly `string`[]

***

### featureKey

#### Get Signature

> **get** **featureKey**(): `string`

Defined in: [src/material/abstract-material.ts:263](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L263)

惰性计算的管线特征签名

##### Returns

`string`

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`featureKey`](../../abstract-material/classes/AbstractMaterial.md#featurekey)

***

### fogEnabled

#### Get Signature

> **get** **fogEnabled**(): `boolean`

Defined in: [src/material/abstract-material.ts:585](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L585)

##### Returns

`boolean`

#### Set Signature

> **set** **fogEnabled**(`value`): `void`

Defined in: [src/material/abstract-material.ts:592](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L592)

材质级雾开关。
关闭后该材质编译出的着色器不包含雾代码（不定义 `USE_FOG`），
因此会改变管线特征签名并触发一次管线重建；用于 UI / 线框等需要排除雾的物体。

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`fogEnabled`](../../abstract-material/classes/AbstractMaterial.md#fogenabled)

***

### hasLocalClipPlanes

#### Get Signature

> **get** **hasLocalClipPlanes**(): `boolean`

Defined in: [src/material/abstract-mesh-material.ts:479](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L479)

是否启用对象本地空间裁剪（对应编译开关 `USE_CLIP_PLANES_LOCAL`）

##### Returns

`boolean`

***

### hasWorldClipPlanes

#### Get Signature

> **get** **hasWorldClipPlanes**(): `boolean`

Defined in: [src/material/abstract-mesh-material.ts:476](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L476)

是否启用世界空间裁剪（对应编译开关 `USE_CLIP_PLANES_WORLD`）

##### Returns

`boolean`

***

### instanceColorAlpha

#### Get Signature

> **get** **instanceColorAlpha**(): `boolean`

Defined in: [src/material/abstract-mesh-material.ts:371](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L371)

每实例颜色 alpha 开关。
开启后片元会把 `instanceColor.a` 乘进最终 alpha（并在接近 0 时 discard）；
会改变管线特征签名，需与 `geometry.hasInstanceColor` 同时成立才生效。

##### Returns

`boolean`

#### Set Signature

> **set** **instanceColorAlpha**(`value`): `void`

Defined in: [src/material/abstract-mesh-material.ts:375](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L375)

##### Parameters

###### value

`boolean`

##### Returns

`void`

***

### localClipPlanes

#### Get Signature

> **get** **localClipPlanes**(): readonly [`Plane`](../../../math/plane/classes/Plane.md)[]

Defined in: [src/material/abstract-mesh-material.ts:422](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L422)

对象本地空间裁剪平面（只读视图）

##### Returns

readonly [`Plane`](../../../math/plane/classes/Plane.md)[]

#### Set Signature

> **set** **localClipPlanes**(`planes`): `void`

Defined in: [src/material/abstract-mesh-material.ts:425](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L425)

设置对象本地空间裁剪平面（语义同 [clipPlanes](#clipplanes)，影响 `USE_CLIP_PLANES_LOCAL`）

##### Parameters

###### planes

readonly [`Plane`](../../../math/plane/classes/Plane.md)[] \| `null` \| `undefined`

##### Returns

`void`

***

### opacity

#### Get Signature

> **get** **opacity**(): `number`

Defined in: [src/material/abstract-material.ts:571](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L571)

##### Returns

`number`

#### Set Signature

> **set** **opacity**(`opacity`): `void`

Defined in: [src/material/abstract-material.ts:564](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L564)

##### Parameters

###### opacity

`number`

##### Returns

`void`

#### Inherited from

[`ShaderMaterial`](../../shader-material/classes/ShaderMaterial.md).[`opacity`](../../shader-material/classes/ShaderMaterial.md#opacity)

***

### sharedBindGroupLayoutSignature

#### Get Signature

> **get** **sharedBindGroupLayoutSignature**(): `string` \| `null`

Defined in: [src/material/abstract-material.ts:327](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L327)

当前共享绑定布局签名；未使用共享布局（或尚未创建绑定）时为 `null`。

##### Returns

`string` \| `null`

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`sharedBindGroupLayoutSignature`](../../abstract-material/classes/AbstractMaterial.md#sharedbindgrouplayoutsignature)

***

### sharedPipelineKey

#### Get Signature

> **get** **sharedPipelineKey**(): `string` \| `null`

Defined in: [src/material/abstract-material.ts:320](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L320)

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

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`sharedPipelineKey`](../../abstract-material/classes/AbstractMaterial.md#sharedpipelinekey)

***

### side

#### Get Signature

> **get** **side**(): [`MESH_MATERIAL_SIDE`](../../../constant/enumerations/MESH_MATERIAL_SIDE.md)

Defined in: [src/material/abstract-material.ts:573](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L573)

##### Returns

[`MESH_MATERIAL_SIDE`](../../../constant/enumerations/MESH_MATERIAL_SIDE.md)

#### Set Signature

> **set** **side**(`value`): `void`

Defined in: [src/material/abstract-material.ts:579](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L579)

面朝向（决定 cullMode）。变化会触发管线重建。
供多趟绘制变体使用（如封口 mask 趟需要画背面 → `MESH_MATERIAL_SIDE.BACK`）。

##### Parameters

###### value

[`MESH_MATERIAL_SIDE`](../../../constant/enumerations/MESH_MATERIAL_SIDE.md)

##### Returns

`void`

#### Inherited from

[`ShaderMaterial`](../../shader-material/classes/ShaderMaterial.md).[`side`](../../shader-material/classes/ShaderMaterial.md#side)

***

### stencilEnabled

#### Get Signature

> **get** **stencilEnabled**(): `boolean`

Defined in: [src/material/abstract-material.ts:674](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L674)

是否启用模板（NONE 之外的所有模式）

##### Returns

`boolean`

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`stencilEnabled`](../../abstract-material/classes/AbstractMaterial.md#stencilenabled)

***

### stencilMode

#### Get Signature

> **get** **stencilMode**(): [`STENCIL_PASS_MODE`](../../../constant/enumerations/STENCIL_PASS_MODE.md)

Defined in: [src/material/abstract-material.ts:663](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L663)

语义化模板模式（进入管线特征签名）

##### Returns

[`STENCIL_PASS_MODE`](../../../constant/enumerations/STENCIL_PASS_MODE.md)

#### Set Signature

> **set** **stencilMode**(`mode`): `void`

Defined in: [src/material/abstract-material.ts:667](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L667)

##### Parameters

###### mode

[`STENCIL_PASS_MODE`](../../../constant/enumerations/STENCIL_PASS_MODE.md)

##### Returns

`void`

#### Inherited from

[`ShaderMaterial`](../../shader-material/classes/ShaderMaterial.md).[`stencilMode`](../../shader-material/classes/ShaderMaterial.md#stencilmode)

***

### stencilReference

#### Get Signature

> **get** **stencilReference**(): `number`

Defined in: [src/material/abstract-material.ts:683](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L683)

动态模板参考值（0-255）。
WebGPU 通过 `RenderPassEncoder.setStencilReference` 按 draw 设置，
因此修改它 **不会** 重建管线。

##### Returns

`number`

#### Set Signature

> **set** **stencilReference**(`value`): `void`

Defined in: [src/material/abstract-material.ts:687](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L687)

##### Parameters

###### value

`number`

##### Returns

`void`

#### Inherited from

[`ShaderMaterial`](../../shader-material/classes/ShaderMaterial.md).[`stencilReference`](../../shader-material/classes/ShaderMaterial.md#stencilreference)

***

### topology

#### Get Signature

> **get** **topology**(): [`TOPOLOGY`](../../../constant/enumerations/TOPOLOGY.md)

Defined in: [src/material/abstract-mesh-material.ts:362](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L362)

网格材质默认使用三角形列表拓扑；特殊拓扑请继承 `AbstractMaterial` 并返回对应 `TOPOLOGY`。

##### Returns

[`TOPOLOGY`](../../../constant/enumerations/TOPOLOGY.md)

#### Overrides

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`topology`](../../abstract-material/classes/AbstractMaterial.md#topology)

***

### uniformBufferRes

#### Get Signature

> **get** **uniformBufferRes**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`GPUBufferResource`](../../../core/resource/gpu-buffer-resource/classes/GPUBufferResource.md)\>

Defined in: [src/material/abstract-material.ts:692](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L692)

当前材质 UBO 资源；尚未创建时为 `null`。低层子类通常绑定到 group 3 binding 0 或自定义 UBO 槽位。

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`GPUBufferResource`](../../../core/resource/gpu-buffer-resource/classes/GPUBufferResource.md)\>

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`uniformBufferRes`](../../abstract-material/classes/AbstractMaterial.md#uniformbufferres)

***

### version

#### Get Signature

> **get** **version**(): `number`

Defined in: [src/material/abstract-material.ts:238](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L238)

##### Returns

`number`

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`version`](../../abstract-material/classes/AbstractMaterial.md#version)

***

### vertexColorAlpha

#### Get Signature

> **get** **vertexColorAlpha**(): `boolean`

Defined in: [src/material/abstract-mesh-material.ts:399](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L399)

是否把顶点色 alpha 乘进最终 alpha（默认 false）。
只有 `vertexColors` 生效且材质透明时才有实际效果；切换会重建一次管线。

##### Returns

`boolean`

#### Set Signature

> **set** **vertexColorAlpha**(`value`): `void`

Defined in: [src/material/abstract-mesh-material.ts:403](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L403)

##### Parameters

###### value

`boolean`

##### Returns

`void`

***

### vertexColors

#### Get Signature

> **get** **vertexColors**(): `boolean`

Defined in: [src/material/abstract-mesh-material.ts:385](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L385)

是否启用几何体自带的每顶点颜色（默认 true）。
仅在几何体 `hasVertexColors` 时生效（`USE_VERTEX_COLOR`）；切换会重建一次管线。

##### Returns

`boolean`

#### Set Signature

> **set** **vertexColors**(`value`): `void`

Defined in: [src/material/abstract-mesh-material.ts:389](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L389)

##### Parameters

###### value

`boolean`

##### Returns

`void`

## Methods

### addClipPlane()

> **addClipPlane**(`plane`): `void`

Defined in: [src/material/abstract-mesh-material.ts:429](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L429)

#### Parameters

##### plane

[`Plane`](../../../math/plane/classes/Plane.md)

#### Returns

`void`

***

### addExtension()

> **addExtension**\<`TState`\>(`extension`): [`MaterialExtensionHandle`](../../material-extension/interfaces/MaterialExtensionHandle.md)\<`TState`\> \| `null`

Defined in: [src/material/abstract-mesh-material.ts:613](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L613)

添加材质扩展。

#### Type Parameters

##### TState

`TState` = `unknown`

#### Parameters

##### extension

[`MaterialExtension`](../../material-extension/interfaces/MaterialExtension.md)\<`TState`\>

扩展定义（挂载后视为不可变）

#### Returns

[`MaterialExtensionHandle`](../../material-extension/interfaces/MaterialExtensionHandle.md)\<`TState`\> \| `null`

扩展操作句柄；失败返回 `null`

#### Remarks

- 重复名称 / 归一化后标识符冲突 / 资源字段或贴图名冲突 / schema 非法时告警并返回 `null`；
- 当前材质不支持的钩子告警并忽略该钩子；
- 成功后会重建扩展 WGSL 与资源布局，并使 `featureKey` / BindGroupLayout 失效。

***

### addLocalClipPlane()

> **addLocalClipPlane**(`plane`): `void`

Defined in: [src/material/abstract-mesh-material.ts:452](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L452)

#### Parameters

##### plane

[`Plane`](../../../math/plane/classes/Plane.md)

#### Returns

`void`

***

### clearClipPlanes()

> **clearClipPlanes**(): `void`

Defined in: [src/material/abstract-mesh-material.ts:445](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L445)

#### Returns

`void`

***

### clearLocalClipPlanes()

> **clearLocalClipPlanes**(): `void`

Defined in: [src/material/abstract-mesh-material.ts:468](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L468)

#### Returns

`void`

***

### clone()

> `abstract` **clone**(): `AbstractMeshMaterial`

Defined in: [src/material/abstract-mesh-material.ts:567](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L567)

复制材质：贴图按引用共享、裁剪平面数组复制。
用于生成绘制趟变体或需要独立管线状态的副本。

#### Returns

`AbstractMeshMaterial`

***

### createPassVariant()

> **createPassVariant**(`overrides?`): `AbstractMeshMaterial`

Defined in: [src/material/abstract-mesh-material.ts:583](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L583)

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

[`MaterialPassVariantOverrides`](../interfaces/MaterialPassVariantOverrides.md) = `{}`

#### Returns

`AbstractMeshMaterial`

***

### destroy()

> **destroy**(): `void`

Defined in: [src/material/abstract-mesh-material.ts:1247](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L1247)

销毁：先通知剩余扩展 detach 并释放扩展 UBO / 采样器资源与扩展记录，再调用基类销毁。

#### Returns

`void`

#### Overrides

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`destroy`](../../abstract-material/classes/AbstractMaterial.md#destroy)

***

### getExtension()

> **getExtension**\<`TState`\>(`name`): [`MaterialExtensionHandle`](../../material-extension/interfaces/MaterialExtensionHandle.md)\<`TState`\> \| `null`

Defined in: [src/material/abstract-mesh-material.ts:635](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L635)

按名称获取扩展操作句柄；不存在返回 `null`。

#### Type Parameters

##### TState

`TState` = `unknown`

#### Parameters

##### name

`string`

#### Returns

[`MaterialExtensionHandle`](../../material-extension/interfaces/MaterialExtensionHandle.md)\<`TState`\> \| `null`

***

### getShaderCode()

> `abstract` **getShaderCode**(`geometry`, `context?`): `string`

Defined in: [src/material/abstract-material.ts:762](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L762)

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

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`getShaderCode`](../../abstract-material/classes/AbstractMaterial.md#getshadercode)

***

### getShaderDefines()

> **getShaderDefines**(`geometry`, `context?`): `string`[]

Defined in: [src/material/abstract-material.ts:774](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L774)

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

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`getShaderDefines`](../../abstract-material/classes/AbstractMaterial.md#getshaderdefines)

***

### getShadowShaderSource()

> **getShadowShaderSource**(`geometry`): [`MaterialShadowShaderSource`](../../material-shadow/interfaces/MaterialShadowShaderSource.md) \| `null`

Defined in: [src/material/abstract-material.ts:793](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L793)

可选：返回该材质自定义阴影投射着色器来源（`null` 表示使用引擎标准阴影管线）。

#### Parameters

##### geometry

[`RenderableGeometry`](../../../geometry/renderable-geometry/interfaces/RenderableGeometry.md)

当前投射体几何（可用于按几何能力生成变体）

#### Returns

[`MaterialShadowShaderSource`](../../material-shadow/interfaces/MaterialShadowShaderSource.md) \| `null`

#### Remarks

默认返回 `null`，内置材质与 `MaterialExtension` 均不覆盖。`ShaderMaterial` 在提供
`shadow` 配置时覆盖本方法。返回对象的 `signature` 会进入阴影 Pass 的管线缓存键；
自定义阴影 shader 只能访问阴影 Pass 既有绑定组（group 0 阴影矩阵、group 1 骨骼）与
几何顶点属性，不能访问主渲染材质 group 3 的 uniform / 贴图。

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`getShadowShaderSource`](../../abstract-material/classes/AbstractMaterial.md#getshadowshadersource)

***

### invalidateBindGroup()

> **invalidateBindGroup**(): `void`

Defined in: [src/material/abstract-material.ts:277](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L277)

使缓存的 BindGroup 失效（保留绑定布局）。

#### Returns

`void`

#### Remarks

仅用于绑定资源替换（贴图 / UBO 数据源等）而不改变 shader define / 管线状态的场景；
布局与管线缓存继续复用。

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`invalidateBindGroup`](../../abstract-material/classes/AbstractMaterial.md#invalidatebindgroup)

***

### invalidateBindGroupLayout()

> **invalidateBindGroupLayout**(): `void`

Defined in: [src/material/abstract-material.ts:404](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L404)

使 BindGroupLayout 也失效（子类若动态增删 / 变更绑定点集合时调用）。

#### Returns

`void`

#### Remarks

与 [invalidateBindGroup](../../abstract-material/classes/AbstractMaterial.md#invalidatebindgroup) 的区别：本方法释放布局资源并清空共享布局引用，
下一次创建 BindGroup 时会按新的 `bindGroupLayoutDescriptor` / 共享布局重新构建；
一般仅改变绑定资源、不改变绑定点集合的材质只需调用 `invalidateBindGroup()`。

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`invalidateBindGroupLayout`](../../abstract-material/classes/AbstractMaterial.md#invalidatebindgrouplayout)

***

### invalidateFeatureKey()

> **invalidateFeatureKey**(): `void`

Defined in: [src/material/abstract-material.ts:289](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L289)

使管线特征签名失效。

#### Returns

`void`

#### Remarks

会改变 shader define / WGSL 变体 / 管线状态的材质属性变化（`side`、`fogEnabled`、
深度 / 模板 / 顶点色 / 裁剪开关、贴图有无及颜色空间等）必须调用。
下一次读取 `featureKey` 会重新计算，PipelineManager 将按新签名重建管线并回收旧管线。

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`invalidateFeatureKey`](../../abstract-material/classes/AbstractMaterial.md#invalidatefeaturekey)

***

### needsUpdate()

> **needsUpdate**(): `void`

Defined in: [src/material/abstract-material.ts:302](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L302)

标记材质需要更新：递增 `version` 并失效 `featureKey` 与 BindGroup。

#### Returns

`void`

#### Remarks

PipelineManager 的管线缓存键包含非共享材质的 `version` 与 `featureKey`；
调用后下一次绘制会创建新管线并回收该材质旧管线缓存。
共享管线材质（`sharedPipelineKey !== null`）不按实例 `version` 分桶，
需将修订信息包含在 `sharedPipelineKey` 或 `featureKey` 中。

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`needsUpdate`](../../abstract-material/classes/AbstractMaterial.md#needsupdate)

***

### recreate()

> **recreate**(): `void`

Defined in: [src/material/abstract-mesh-material.ts:1238](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L1238)

设备丢失恢复：基础材质资源重建后，重新创建扩展 UBO 并回放当前扩展 uniform 数据。

#### Returns

`void`

#### Overrides

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`recreate`](../../abstract-material/classes/AbstractMaterial.md#recreate)

***

### removeClipPlane()

> **removeClipPlane**(`plane`): `void`

Defined in: [src/material/abstract-mesh-material.ts:437](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L437)

#### Parameters

##### plane

[`Plane`](../../../math/plane/classes/Plane.md)

#### Returns

`void`

***

### removeExtension()

> **removeExtension**(`name`): `boolean`

Defined in: [src/material/abstract-mesh-material.ts:623](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L623)

按名称移除已挂载扩展；找到并移除返回 `true`。

#### Parameters

##### name

`string`

#### Returns

`boolean`

***

### removeLocalClipPlane()

> **removeLocalClipPlane**(`plane`): `void`

Defined in: [src/material/abstract-mesh-material.ts:460](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L460)

#### Parameters

##### plane

[`Plane`](../../../math/plane/classes/Plane.md)

#### Returns

`void`

***

### updateClipPlanes()

> **updateClipPlanes**(): `void`

Defined in: [src/material/abstract-mesh-material.ts:505](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-mesh-material.ts#L505)

平面数值被外部修改后手动刷新 uniform（例如每帧移动剖切面）。
只上传数据，不重建管线、不失效 BindGroup。

#### Returns

`void`

***

### clearSharedLayoutCache()

> `static` **clearSharedLayoutCache**(): `void`

Defined in: [src/material/abstract-material.ts:869](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L869)

释放在进程内共享的材质绑定布局缓存（引擎销毁时调用）。

#### Returns

`void`

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`clearSharedLayoutCache`](../../abstract-material/classes/AbstractMaterial.md#clearsharedlayoutcache)

***

### recreateAll()

> `static` **recreateAll**(): `void`

Defined in: [src/material/abstract-material.ts:874](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L874)

设备丢失恢复时重建全部已创建材质

#### Returns

`void`

#### Inherited from

[`AbstractMaterial`](../../abstract-material/classes/AbstractMaterial.md).[`recreateAll`](../../abstract-material/classes/AbstractMaterial.md#recreateall)
