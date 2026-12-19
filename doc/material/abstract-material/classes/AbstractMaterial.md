[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [material/abstract-material](../README.md) / AbstractMaterial

# Abstract Class: AbstractMaterial

Defined in: [src/material/abstract-material.ts:161](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L161)

材质抽象基类。

## Remarks

负责材质 UBO / BindGroup 的创建与缓存、混合 / 深度 / 模板等管线状态，
以及设备丢失后的统一重建（内部注册表）。混合 / 深度写 / 颜色写 / 模板模式变化会触发管线重建。

**材质作者契约（冻结）**

适用于 `MaterialExtension`、`ShaderMaterial` 与低层 `AbstractMaterial` 子类：
- **绑定布局**：材质资源只能放入 group 3，槽位分配遵循 `MATERIAL_BIND_GROUP_INDEX` 的说明。
  扩展 / 自定义材质参数使用 binding 8 的独立 UBO，贴图槽 9..12、采样器槽 13..16；不得新增 bind group。
- **管线失效**：会改变 WGSL 源码、define、顶点布局需求、绑定布局或管线状态的变化都必须反映到
  `featureKey`（或通过修订号进入管线缓存键），并保证 `needsUpdate()` 能触发管线重建；
  opacity / 颜色等只写 uniform 的数值不得进入 `featureKey`。
- **绑定失效**：仅绑定资源变化（贴图 / UBO 替换）调用 `invalidateBindGroup()`；会改变 shader define 的
  贴图 / 颜色空间 / 开关变化同时调用 `invalidateFeatureKey()`；动态增删绑定点调用 `invalidateBindGroupLayout()`。
- **资源与设备恢复**：UBO 使用 `GPUBufferResource` 保存完整 CPU 数据源，`recreate()` 后必须能回放当前参数；
  共享贴图由资产 / 调用方管理，材质销毁不得释放非独占资源。
- **克隆语义**：`clone()` 必须复制材质状态并为变体创建独立 UBO / BindGroup；贴图按引用共享；
  `createPassVariant()` 生成的变体用于 `passMaterials` 与 `ClipCapComponent` 等绘制趟。
- **低层逃生舱**：子类必须实现 `getShaderCode`、`setBindGroupEntries`、`initUniformBuffer`、
  `updateMaterialParamsInternal`，并在影响管线的属性变化时正确失效 `featureKey` / BindGroup；
  优先复用 schema 与布局辅助工具，不要硬编码私有偏移或依赖自动编号的 binding 顺序；
  覆盖 `getShaderCode` 时应同步覆盖 `getShaderDefines` 以提供准确管线诊断。
- **共享管线**：基于 schema 的新材质可覆盖 `sharedPipelineKey` 与 `getSharedBindGroupLayout`，
  让相同程序的多个材质实例共享 `GPUBindGroupLayout` 与管线缓存。
- **阴影投射覆盖**：可覆盖 [AbstractMaterial.getShadowShaderSource](#getshadowshadersource) 返回自定义阴影着色器；
  阴影 Pass 仅复用 group 0（阴影矩阵动态 UBO）与 group 1（骨骼）绑定及几何顶点布局，
  不绑定主渲染的材质 group 3。返回 `null`（默认）时使用引擎标准阴影管线。
  `MaterialExtension` 不提供阴影覆盖，需要匹配顶点位移 / alpha discard 时使用 `ShaderMaterial.shadow`。

**低层逃生舱（AbstractMaterial 子类化）**

普通材质优先使用 `MaterialExtension`（扩展内置网格材质）或 `ShaderMaterial`（完整自定义 WGSL）。
仅当需要非网格拓扑、特殊绑定或高度定制的管线路径时，才直接继承 `AbstractMaterial`：
- **绑定布局**：只能使用材质 group 3 与 `MATERIAL_BINDING_SLOT` 冻结槽位（0 基础 UBO、1 默认采样器、
  2..7 内置贴图、8 扩展 / 自定义 UBO、9..12 自定义贴图、13..16 自定义采样器）；不得新增 bind group
  或占用 17+ 保留槽位。布局辅助使用 `MaterialBindGroupLayoutBuilder` / `buildMaterialResourceBindGroupLayout`；
- **uniform 与回退**：优先复用 `MaterialUniformWriter` 打包字段；缺失贴图 / 采样器分别使用
  `resolveMaterialTextureView` / `resolveMaterialDefaultSampler` 回退，贴图归调用方所有；
- **必须实现的方法**：`getShaderCode`、`getShaderDefines`、`setBindGroupEntries`、`initUniformBuffer`、
  `updateMaterialParamsInternal`、`clone`；影响管线对象的属性变化才进入 `computeFeatureKey()`，
  仅 uniform 数值变化调用 `queueUpdateParams()` / `updateMaterialParamsInternal()`；
- **设备丢失恢复**：`initUniformBuffer()` 推荐调用 `initUniformBufferResource()` 创建 UBO，
  `updateMaterialParamsInternal()` 使用 `writeUniformBufferData()` 整块上传当前参数；`recreate()` 会自动
  重建 `_uniformBufferRes` 并失效 BindGroup。子类额外创建的 GPU 资源需在 `recreate()` 重建并在 `destroy()` 释放；
- **克隆**：`clone()` 复制材质状态并为变体创建独立 UBO / BindGroup，共享贴图引用；
  `destroy()` 先释放自有资源再调用 `super.destroy()`。

最小实现示例：
```ts
const resources = compileMaterialResourceSchema({
    uniforms: { tint: { type: 'vec4', value: [1, 1, 1, 1] } },
});
const layout = buildMaterialResourceBindGroupLayout(resources);

class SolidColorMaterial extends AbstractMaterial {
    public readonly topology = TOPOLOGY.TRIANGLE_LIST;
    private readonly _writer = new MaterialUniformWriter(resources.uniforms);
    private readonly _wgsl = generateMaterialResourceWgsl(resources);
    private readonly _layout = layout;

    public constructor() { super({ name: 'SolidColorMaterial' }); }

    public getShaderDefines(geometry: RenderableGeometry, context?: MaterialShaderContext): string[] {
        void geometry;
        const defines: string[] = [];
        this.collectOutputDefines(defines, context);
        return defines;
    }

    public getShaderCode(geometry: RenderableGeometry, context?: MaterialShaderContext): string {
        void geometry;
        const shader = `#include "common/method/tonemap"
#include "common/binding/camera"
#include "common/binding/transform"
${this._wgsl}
@vertex fn vertexMain(@location(#{positionLocation}) pos: vec3f) -> @builtin(position) vec4f {
    return camera.viewProjection * transform.world * vec4f(pos, 1.0);
}
@fragment fn fragmentMain() -> @location(0) vec4f {
    return vec4f(finalizeColor(materialParams.tint.rgb), materialParams.tint.a);
}`;
        ShaderManager.initialize();
        return ShaderPreprocessor.process(shader, new Set(this.getShaderDefines(geometry, context)), this._shaderPublic);
    }

    public setTint(value: ReadonlyArray<number>): void {
        this._writer.set('tint', value);
        this.writeUniformBufferData(this._writer.data);
    }

    protected getSharedBindGroupLayout(): MaterialBindGroupLayout { return this._layout; }
    protected initUniformBuffer(): void { this.initUniformBufferResource(this._writer.layout.size); }
    protected updateMaterialParamsInternal(): void { this.writeUniformBufferData(this._writer.data); }
    protected setBindGroupEntries(): void {
        this.addBindGroupEntryAt(
            MATERIAL_BINDING_SLOT.EXTENSION_UBO,
            MATERIAL_BIND_RESOURCE_KIND.UBO,
            GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
            { buffer: this._uniformBufferRes!.buffer, offset: 0, size: this._writer.layout.size },
        );
    }

    public clone(): SolidColorMaterial {
        const variant = new SolidColorMaterial();
        variant.setTint(this._writer.get('tint') as number[]);
        return variant;
    }
}
```

网格材质扩展钩子、`ShaderMaterial` 配置与颜色输出契约见 `AbstractMeshMaterial`。

## Extended by

- [`AbstractMeshMaterial`](../../abstract-mesh-material/classes/AbstractMeshMaterial.md)
- [`BaseLineMaterial`](../../base-line-material/classes/BaseLineMaterial.md)
- [`BasePointsMaterial`](../../base-points-material/classes/BasePointsMaterial.md)
- [`PointsMaterial`](../../points-material/classes/PointsMaterial.md)

## Constructors

### Constructor

> **new AbstractMaterial**(`config?`): `AbstractMaterial`

Defined in: [src/material/abstract-material.ts:211](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L211)

#### Parameters

##### config?

`Partial`\<[`AbstractMaterialConfig`](../interfaces/AbstractMaterialConfig.md)\>

#### Returns

`AbstractMaterial`

## Properties

### \_bindGroup

> **\_bindGroup**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`GPUBindGroup`\> = `null`

Defined in: [src/material/abstract-material.ts:171](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L171)

***

### blend

> **blend**: `boolean` = `true`

Defined in: [src/material/abstract-material.ts:168](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L168)

***

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/material/abstract-material.ts:167](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L167)

***

### id

> `readonly` **id**: `string`

Defined in: [src/material/abstract-material.ts:166](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L166)

***

### name

> `readonly` **name**: `string`

Defined in: [src/material/abstract-material.ts:165](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L165)

***

### renderOrder

> **renderOrder**: `number` = `0`

Defined in: [src/material/abstract-material.ts:169](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L169)

***

### BINDING\_SAMPLER

> `readonly` `static` **BINDING\_SAMPLER**: `1` = `1`

Defined in: [src/material/abstract-material.ts:208](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L208)

***

### BINDING\_SAMPLER\_KEY

> `readonly` `static` **BINDING\_SAMPLER\_KEY**: `"bindingMaterialSampler"` = `'bindingMaterialSampler'`

Defined in: [src/material/abstract-material.ts:209](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L209)

***

### BINDING\_UBO

> `readonly` `static` **BINDING\_UBO**: `0` = `0`

Defined in: [src/material/abstract-material.ts:206](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L206)

***

### BINDING\_UBO\_KEY

> `readonly` `static` **BINDING\_UBO\_KEY**: `"bindingMaterialUbo"` = `'bindingMaterialUbo'`

Defined in: [src/material/abstract-material.ts:207](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L207)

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

***

### bindGroup

#### Get Signature

> **get** **bindGroup**(): `GPUBindGroup`

Defined in: [src/material/abstract-material.ts:345](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L345)

##### Returns

`GPUBindGroup`

***

### bindGroupLayout

#### Get Signature

> **get** **bindGroupLayout**(): `GPUBindGroupLayout`

Defined in: [src/material/abstract-material.ts:473](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L473)

##### Returns

`GPUBindGroupLayout`

***

### bindGroupLayoutDescriptor

#### Get Signature

> **get** **bindGroupLayoutDescriptor**(): `GPUBindGroupLayoutDescriptor`

Defined in: [src/material/abstract-material.ts:413](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L413)

##### Returns

`GPUBindGroupLayoutDescriptor`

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

***

### featureKey

#### Get Signature

> **get** **featureKey**(): `string`

Defined in: [src/material/abstract-material.ts:263](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L263)

惰性计算的管线特征签名

##### Returns

`string`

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

***

### sharedBindGroupLayoutSignature

#### Get Signature

> **get** **sharedBindGroupLayoutSignature**(): `string` \| `null`

Defined in: [src/material/abstract-material.ts:327](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L327)

当前共享绑定布局签名；未使用共享布局（或尚未创建绑定）时为 `null`。

##### Returns

`string` \| `null`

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

***

### stencilEnabled

#### Get Signature

> **get** **stencilEnabled**(): `boolean`

Defined in: [src/material/abstract-material.ts:674](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L674)

是否启用模板（NONE 之外的所有模式）

##### Returns

`boolean`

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

***

### topology

#### Get Signature

> **get** `abstract` **topology**(): [`TOPOLOGY`](../../../constant/enumerations/TOPOLOGY.md)

Defined in: [src/material/abstract-material.ts:343](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L343)

##### Returns

[`TOPOLOGY`](../../../constant/enumerations/TOPOLOGY.md)

***

### uniformBufferRes

#### Get Signature

> **get** **uniformBufferRes**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`GPUBufferResource`](../../../core/resource/gpu-buffer-resource/classes/GPUBufferResource.md)\>

Defined in: [src/material/abstract-material.ts:692](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L692)

当前材质 UBO 资源；尚未创建时为 `null`。低层子类通常绑定到 group 3 binding 0 或自定义 UBO 槽位。

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`GPUBufferResource`](../../../core/resource/gpu-buffer-resource/classes/GPUBufferResource.md)\>

***

### version

#### Get Signature

> **get** **version**(): `number`

Defined in: [src/material/abstract-material.ts:238](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L238)

##### Returns

`number`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/material/abstract-material.ts:895](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L895)

销毁材质并释放其自有 GPU 资源。

#### Returns

`void`

#### Remarks

基类释放材质 UBO、BindGroup 布局与 `ShaderPublic`；低层子类覆盖时应先释放自己创建的
GPU 资源（额外 UBO / 采样器等），最后调用 `super.destroy()`。共享贴图归调用方所有，
不应在此处销毁。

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

***

### invalidateBindGroupLayout()

> **invalidateBindGroupLayout**(): `void`

Defined in: [src/material/abstract-material.ts:404](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L404)

使 BindGroupLayout 也失效（子类若动态增删 / 变更绑定点集合时调用）。

#### Returns

`void`

#### Remarks

与 [invalidateBindGroup](#invalidatebindgroup) 的区别：本方法释放布局资源并清空共享布局引用，
下一次创建 BindGroup 时会按新的 `bindGroupLayoutDescriptor` / 共享布局重新构建；
一般仅改变绑定资源、不改变绑定点集合的材质只需调用 `invalidateBindGroup()`。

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

***

### recreate()

> **recreate**(): `void`

Defined in: [src/material/abstract-material.ts:851](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L851)

设备丢失恢复后重建材质 GPU 状态。
Uniform Buffer 由 ResourceManager 统一重建，这里重新上传参数并失效旧 BindGroup。

#### Returns

`void`

#### Remarks

独占布局会被释放并在下次创建 BindGroup 时重建；共享布局资源由 ResourceManager
原地重建，这里保留引用与引用计数，避免设备恢复后共享缓存失联。

低层子类覆盖时：先重建自己额外创建的 GPU 资源并回放当前 CPU 数据，再调用
`super.recreate()`；非独占贴图不得在这里销毁或重建，由资产 / 调用方负责。

***

### clearSharedLayoutCache()

> `static` **clearSharedLayoutCache**(): `void`

Defined in: [src/material/abstract-material.ts:869](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L869)

释放在进程内共享的材质绑定布局缓存（引擎销毁时调用）。

#### Returns

`void`

***

### recreateAll()

> `static` **recreateAll**(): `void`

Defined in: [src/material/abstract-material.ts:874](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/material/abstract-material.ts#L874)

设备丢失恢复时重建全部已创建材质

#### Returns

`void`
