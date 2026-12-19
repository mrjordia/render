[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [particle/particle-mesh-emitter-component](../README.md) / ParticleMeshGraphicConfig

# Interface: ParticleMeshGraphicConfig

Defined in: [src/particle/particle-mesh-emitter-component.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-mesh-emitter-component.ts#L14)

网格粒子发射器组件的图形配置。

## Extends

- [`InstancedMeshComponentConfig`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md)

## Properties

### autoFlush?

> `optional` **autoFlush?**: `boolean`

Defined in: [src/graphic/instanced-mesh-component.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/instanced-mesh-component.ts#L24)

读取 renderable 时自动提交实例缓冲脏区，默认 true

#### Inherited from

[`InstancedMeshComponentConfig`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md).[`autoFlush`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md#autoflush)

***

### capacity?

> `optional` **capacity?**: `number`

Defined in: [src/graphic/instanced-mesh-component.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/instanced-mesh-component.ts#L18)

初始实例容量（按 2 倍自动增长），默认 64

#### Inherited from

[`InstancedMeshComponentConfig`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md).[`capacity`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md#capacity)

***

### castShadow

> **castShadow**: `boolean`

Defined in: [src/graphic/graphic-component.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/graphic-component.ts#L18)

#### Inherited from

[`InstancedMeshComponentConfig`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md).[`castShadow`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md#castshadow)

***

### colorSpace?

> `optional` **colorSpace?**: [`COLOR_SPACE`](../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/graphic/instanced-mesh-component.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/instanced-mesh-component.ts#L22)

每实例颜色输入空间；默认 SRGB。

#### Inherited from

[`InstancedMeshComponentConfig`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md).[`colorSpace`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md#colorspace)

***

### instanceColorAlpha

> **instanceColorAlpha**: `boolean`

Defined in: [src/particle/particle-mesh-emitter-component.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/particle/particle-mesh-emitter-component.ts#L19)

是否把每实例颜色 alpha 乘进最终 alpha（默认 true）。
仅对 `AbstractMeshMaterial` 生效；共享材质时会影响所有使用方。

***

### layerMask?

> `optional` **layerMask?**: `number`

Defined in: [src/graphic/graphic-component.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/graphic-component.ts#L39)

渲染层掩码（32 位）。

#### Remarks

省略时**继承** `Entity.layerMask`（实体默认第 0 层）；
显式提供时覆盖实体层，适用于同一实体上的不同图形组件需要不同可见性的场景。
相机通过 `AbstractCameraComponent.layerMask` 选择可见层，
判定条件为 `(component.layerMask & camera.layerMask) !== 0`。

#### Inherited from

[`InstancedMeshComponentConfig`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md).[`layerMask`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md#layermask)

***

### name?

> `optional` **name?**: `string`

Defined in: [src/core/component.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L11)

组件名称（可选，便于调试与日志）。

#### Inherited from

[`InstancedMeshComponentConfig`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md).[`name`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md#name)

***

### ownsGeometry?

> `optional` **ownsGeometry?**: `boolean`

Defined in: [src/graphic/graphic-component.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/graphic-component.ts#L20)

是否由组件负责销毁 geometry（默认 false，共享资源由资产/调用方管理）

#### Inherited from

[`InstancedMeshComponentConfig`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md).[`ownsGeometry`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md#ownsgeometry)

***

### ownsMaterial?

> `optional` **ownsMaterial?**: `boolean`

Defined in: [src/graphic/graphic-component.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/graphic-component.ts#L22)

是否由组件负责销毁 material（默认 false）

#### Inherited from

[`InstancedMeshComponentConfig`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md).[`ownsMaterial`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md#ownsmaterial)

***

### passMaterials?

> `optional` **passMaterials?**: [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)[]

Defined in: [src/graphic/graphic-component.ts:48](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/graphic-component.ts#L48)

额外的绘制趟材质：同一几何体 / 同一世界变换再画 N 次。

典型用途：stencil 遮罩写入、X-ray 高亮、描边外壳、CSG 多趟。
每趟的绘制顺序由 `material.renderOrder` + 组件 `renderOrder` 决定
（排序首关键字 `sortOrder`，位于混合桶内）。
额外趟不参与阴影投射（阴影按组件采集一次）。

#### Inherited from

[`InstancedMeshComponentConfig`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md).[`passMaterials`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md#passmaterials)

***

### pickable?

> `optional` **pickable?**: `boolean`

Defined in: [src/graphic/graphic-component.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/graphic-component.ts#L29)

是否参与射线 / 交互查询（默认 `true`）。

与 `visible` / `enabled` 正交：关掉它不影响渲染与剔除，
只让该组件"看得见但点不到"（gizmo、辅助线、背景板等）。

#### Inherited from

[`InstancedMeshComponentConfig`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md).[`pickable`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md#pickable)

***

### receiveShadow

> **receiveShadow**: `boolean`

Defined in: [src/graphic/graphic-component.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/graphic-component.ts#L17)

#### Inherited from

[`InstancedMeshComponentConfig`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md).[`receiveShadow`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md#receiveshadow)

***

### renderingGroupId

> **renderingGroupId**: `number`

Defined in: [src/graphic/graphic-component.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/graphic-component.ts#L16)

#### Inherited from

[`InstancedMeshComponentConfig`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md).[`renderingGroupId`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md#renderinggroupid)

***

### renderOrder

> **renderOrder**: `number`

Defined in: [src/graphic/graphic-component.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/graphic-component.ts#L15)

#### Inherited from

[`InstancedMeshComponentConfig`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md).[`renderOrder`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md#renderorder)

***

### withColor?

> `optional` **withColor?**: `boolean`

Defined in: [src/graphic/instanced-mesh-component.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/instanced-mesh-component.ts#L20)

是否启用每实例颜色（决定实例布局 stride 与 USE_INSTANCE_COLOR），构造后不可更改

#### Inherited from

[`InstancedMeshComponentConfig`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md).[`withColor`](../../../graphic/instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md#withcolor)
