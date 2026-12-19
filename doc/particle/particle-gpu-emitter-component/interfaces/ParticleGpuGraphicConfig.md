[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [particle/particle-gpu-emitter-component](../README.md) / ParticleGpuGraphicConfig

# Interface: ParticleGpuGraphicConfig

Defined in: [src/particle/particle-gpu-emitter-component.ts:23](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-gpu-emitter-component.ts#L23)

GPU 粒子发射器组件的图形配置。

## Extends

- [`GraphicComponentConfig`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md)

## Properties

### albedoTexture

> **albedoTexture**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/particle/particle-gpu-emitter-component.ts:24](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-gpu-emitter-component.ts#L24)

***

### blendMode

> **blendMode**: [`BLEND_MODE`](../../../constant/enumerations/BLEND_MODE.md)

Defined in: [src/particle/particle-gpu-emitter-component.ts:30](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-gpu-emitter-component.ts#L30)

***

### castShadow

> **castShadow**: `boolean`

Defined in: [src/graphic/graphic-component.ts:18](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L18)

#### Inherited from

[`GraphicComponentConfig`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md).[`castShadow`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md#castshadow)

***

### depthWriteEnabled

> **depthWriteEnabled**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`boolean`\>

Defined in: [src/particle/particle-gpu-emitter-component.ts:29](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-gpu-emitter-component.ts#L29)

***

### fogEnabled

> **fogEnabled**: `boolean`

Defined in: [src/particle/particle-gpu-emitter-component.ts:28](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-gpu-emitter-component.ts#L28)

***

### layerMask?

> `optional` **layerMask?**: `number`

Defined in: [src/graphic/graphic-component.ts:39](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L39)

渲染层掩码（32 位）。

#### Remarks

省略时**继承** `Entity.layerMask`（实体默认第 0 层）；
显式提供时覆盖实体层，适用于同一实体上的不同图形组件需要不同可见性的场景。
相机通过 `AbstractCameraComponent.layerMask` 选择可见层，
判定条件为 `(component.layerMask & camera.layerMask) !== 0`。

#### Inherited from

[`GraphicComponentConfig`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md).[`layerMask`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md#layermask)

***

### material

> **material**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`ParticleMaterial`](../../particle-material/classes/ParticleMaterial.md)\>

Defined in: [src/particle/particle-gpu-emitter-component.ts:26](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-gpu-emitter-component.ts#L26)

可选：共享材质；提供时组件不再自建

***

### name?

> `optional` **name?**: `string`

Defined in: [src/core/component.ts:11](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/component.ts#L11)

组件名称（可选，便于调试与日志）。

#### Inherited from

[`GraphicComponentConfig`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md).[`name`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md#name)

***

### ownsGeometry?

> `optional` **ownsGeometry?**: `boolean`

Defined in: [src/graphic/graphic-component.ts:20](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L20)

是否由组件负责销毁 geometry（默认 false，共享资源由资产/调用方管理）

#### Inherited from

[`GraphicComponentConfig`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md).[`ownsGeometry`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md#ownsgeometry)

***

### ownsMaterial?

> `optional` **ownsMaterial?**: `boolean`

Defined in: [src/graphic/graphic-component.ts:22](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L22)

是否由组件负责销毁 material（默认 false）

#### Inherited from

[`GraphicComponentConfig`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md).[`ownsMaterial`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md#ownsmaterial)

***

### passMaterials?

> `optional` **passMaterials?**: [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)[]

Defined in: [src/graphic/graphic-component.ts:48](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L48)

额外的绘制趟材质：同一几何体 / 同一世界变换再画 N 次。

典型用途：stencil 遮罩写入、X-ray 高亮、描边外壳、CSG 多趟。
每趟的绘制顺序由 `material.renderOrder` + 组件 `renderOrder` 决定
（排序首关键字 `sortOrder`，位于混合桶内）。
额外趟不参与阴影投射（阴影按组件采集一次）。

#### Inherited from

[`GraphicComponentConfig`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md).[`passMaterials`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md#passmaterials)

***

### pickable?

> `optional` **pickable?**: `boolean`

Defined in: [src/graphic/graphic-component.ts:29](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L29)

是否参与射线 / 交互查询（默认 `true`）。

与 `visible` / `enabled` 正交：关掉它不影响渲染与剔除，
只让该组件"看得见但点不到"（gizmo、辅助线、背景板等）。

#### Inherited from

[`GraphicComponentConfig`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md).[`pickable`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md#pickable)

***

### receiveShadow

> **receiveShadow**: `boolean`

Defined in: [src/graphic/graphic-component.ts:17](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L17)

#### Inherited from

[`GraphicComponentConfig`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md).[`receiveShadow`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md#receiveshadow)

***

### renderingGroupId

> **renderingGroupId**: `number`

Defined in: [src/graphic/graphic-component.ts:16](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L16)

#### Inherited from

[`GraphicComponentConfig`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md).[`renderingGroupId`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md#renderinggroupid)

***

### renderOrder

> **renderOrder**: `number`

Defined in: [src/graphic/graphic-component.ts:15](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L15)

#### Inherited from

[`GraphicComponentConfig`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md).[`renderOrder`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md#renderorder)

***

### rotationEnabled

> **rotationEnabled**: `boolean`

Defined in: [src/particle/particle-gpu-emitter-component.ts:32](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-gpu-emitter-component.ts#L32)

是否启用旋转；省略时由发射器旋转参数推导

***

### sizeMode

> **sizeMode**: [`PARTICLE_SIZE_MODE`](../../particle-config/enumerations/PARTICLE_SIZE_MODE.md)

Defined in: [src/particle/particle-gpu-emitter-component.ts:27](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-gpu-emitter-component.ts#L27)
