[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [particle/particle-emitter-component](../README.md) / ParticleGraphicConfig

# Interface: ParticleGraphicConfig

Defined in: [src/particle/particle-emitter-component.ts:23](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/particle/particle-emitter-component.ts#L23)

粒子发射器组件的图形配置。

## Extends

- [`GraphicComponentConfig`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md)

## Properties

### albedoTexture

> **albedoTexture**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md)\<[`TextureCreateOptions`](../../../texture/texture-options/interfaces/TextureCreateOptions.md)\>\>

Defined in: [src/particle/particle-emitter-component.ts:25](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/particle/particle-emitter-component.ts#L25)

粒子贴图（默认白色贴图，即纯色方块）

***

### autoFlush

> **autoFlush**: `boolean`

Defined in: [src/particle/particle-emitter-component.ts:39](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/particle/particle-emitter-component.ts#L39)

update / 读取 renderable 时自动提交缓冲脏区，默认 true

***

### blendMode

> **blendMode**: [`BLEND_MODE`](../../../constant/enumerations/BLEND_MODE.md)

Defined in: [src/particle/particle-emitter-component.ts:33](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/particle/particle-emitter-component.ts#L33)

混合模式；默认 ALPHA

***

### castShadow

> **castShadow**: `boolean`

Defined in: [src/graphic/graphic-component.ts:18](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/graphic/graphic-component.ts#L18)

#### Inherited from

[`GraphicComponentConfig`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md).[`castShadow`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md#castshadow)

***

### depthWriteEnabled

> **depthWriteEnabled**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`boolean`\>

Defined in: [src/particle/particle-emitter-component.ts:31](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/particle/particle-emitter-component.ts#L31)

深度写覆盖；默认 false（半透明粒子不写深度，避免互相裁剪）

***

### fogEnabled

> **fogEnabled**: `boolean`

Defined in: [src/particle/particle-emitter-component.ts:29](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/particle/particle-emitter-component.ts#L29)

***

### layerMask?

> `optional` **layerMask?**: `number`

Defined in: [src/graphic/graphic-component.ts:39](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/graphic/graphic-component.ts#L39)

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

Defined in: [src/particle/particle-emitter-component.ts:27](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/particle/particle-emitter-component.ts#L27)

可选：共享材质；提供时组件不再自建，也不会修改其参数

***

### name?

> `optional` **name?**: `string`

Defined in: [src/core/component.ts:11](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/component.ts#L11)

组件名称（可选，便于调试与日志）。

#### Inherited from

[`GraphicComponentConfig`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md).[`name`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md#name)

***

### ownsGeometry?

> `optional` **ownsGeometry?**: `boolean`

Defined in: [src/graphic/graphic-component.ts:20](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/graphic/graphic-component.ts#L20)

是否由组件负责销毁 geometry（默认 false，共享资源由资产/调用方管理）

#### Inherited from

[`GraphicComponentConfig`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md).[`ownsGeometry`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md#ownsgeometry)

***

### ownsMaterial?

> `optional` **ownsMaterial?**: `boolean`

Defined in: [src/graphic/graphic-component.ts:22](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/graphic/graphic-component.ts#L22)

是否由组件负责销毁 material（默认 false）

#### Inherited from

[`GraphicComponentConfig`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md).[`ownsMaterial`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md#ownsmaterial)

***

### passMaterials?

> `optional` **passMaterials?**: [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)[]

Defined in: [src/graphic/graphic-component.ts:48](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/graphic/graphic-component.ts#L48)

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

Defined in: [src/graphic/graphic-component.ts:29](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/graphic/graphic-component.ts#L29)

是否参与射线 / 交互查询（默认 `true`）。

与 `visible` / `enabled` 正交：关掉它不影响渲染与剔除，
只让该组件"看得见但点不到"（gizmo、辅助线、背景板等）。

#### Inherited from

[`GraphicComponentConfig`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md).[`pickable`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md#pickable)

***

### receiveShadow

> **receiveShadow**: `boolean`

Defined in: [src/graphic/graphic-component.ts:17](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/graphic/graphic-component.ts#L17)

#### Inherited from

[`GraphicComponentConfig`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md).[`receiveShadow`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md#receiveshadow)

***

### renderingGroupId

> **renderingGroupId**: `number`

Defined in: [src/graphic/graphic-component.ts:16](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/graphic/graphic-component.ts#L16)

#### Inherited from

[`GraphicComponentConfig`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md).[`renderingGroupId`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md#renderinggroupid)

***

### renderOrder

> **renderOrder**: `number`

Defined in: [src/graphic/graphic-component.ts:15](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/graphic/graphic-component.ts#L15)

#### Inherited from

[`GraphicComponentConfig`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md).[`renderOrder`](../../../graphic/graphic-component/interfaces/GraphicComponentConfig.md#renderorder)

***

### rotationEnabled

> **rotationEnabled**: `boolean`

Defined in: [src/particle/particle-emitter-component.ts:35](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/particle/particle-emitter-component.ts#L35)

是否启用旋转；省略时由发射器旋转参数推导

***

### sizeMode

> **sizeMode**: [`PARTICLE_SIZE_MODE`](../../particle-config/enumerations/PARTICLE_SIZE_MODE.md)

Defined in: [src/particle/particle-emitter-component.ts:28](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/particle/particle-emitter-component.ts#L28)

***

### worldSpace

> **worldSpace**: `boolean`

Defined in: [src/particle/particle-emitter-component.ts:37](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/particle/particle-emitter-component.ts#L37)

是否世界空间；省略时由 simulationSpace 推导
