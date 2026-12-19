[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [graphic/graphic-component](../README.md) / GraphicComponentConfig

# Interface: GraphicComponentConfig

Defined in: [src/graphic/graphic-component.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/graphic-component.ts#L14)

图形组件基础配置（几何 / 材质 / 可见性 / 渲染顺序等）。

## Extends

- [`ComponentConfig`](../../../core/component/interfaces/ComponentConfig.md)

## Extended by

- [`BaseLineComponentConfig`](../../base-line-component/interfaces/BaseLineComponentConfig.md)
- [`BasePointsComponentConfig`](../../base-points-component/interfaces/BasePointsComponentConfig.md)
- [`InstancedMeshComponentConfig`](../../instanced-mesh-component/interfaces/InstancedMeshComponentConfig.md)
- [`LODMeshComponentConfig`](../../lod-mesh-component/interfaces/LODMeshComponentConfig.md)
- [`MeshComponentConfig`](../../mesh-component/interfaces/MeshComponentConfig.md)
- [`PointsComponentConfig`](../../points-component/interfaces/PointsComponentConfig.md)
- [`ParticleGraphicConfig`](../../../particle/particle-emitter-component/interfaces/ParticleGraphicConfig.md)
- [`ParticleGpuGraphicConfig`](../../../particle/particle-gpu-emitter-component/interfaces/ParticleGpuGraphicConfig.md)

## Properties

### castShadow

> **castShadow**: `boolean`

Defined in: [src/graphic/graphic-component.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/graphic-component.ts#L18)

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

***

### name?

> `optional` **name?**: `string`

Defined in: [src/core/component.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L11)

组件名称（可选，便于调试与日志）。

#### Inherited from

[`ComponentConfig`](../../../core/component/interfaces/ComponentConfig.md).[`name`](../../../core/component/interfaces/ComponentConfig.md#name)

***

### ownsGeometry?

> `optional` **ownsGeometry?**: `boolean`

Defined in: [src/graphic/graphic-component.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/graphic-component.ts#L20)

是否由组件负责销毁 geometry（默认 false，共享资源由资产/调用方管理）

***

### ownsMaterial?

> `optional` **ownsMaterial?**: `boolean`

Defined in: [src/graphic/graphic-component.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/graphic-component.ts#L22)

是否由组件负责销毁 material（默认 false）

***

### passMaterials?

> `optional` **passMaterials?**: [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)[]

Defined in: [src/graphic/graphic-component.ts:48](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/graphic-component.ts#L48)

额外的绘制趟材质：同一几何体 / 同一世界变换再画 N 次。

典型用途：stencil 遮罩写入、X-ray 高亮、描边外壳、CSG 多趟。
每趟的绘制顺序由 `material.renderOrder` + 组件 `renderOrder` 决定
（排序首关键字 `sortOrder`，位于混合桶内）。
额外趟不参与阴影投射（阴影按组件采集一次）。

***

### pickable?

> `optional` **pickable?**: `boolean`

Defined in: [src/graphic/graphic-component.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/graphic-component.ts#L29)

是否参与射线 / 交互查询（默认 `true`）。

与 `visible` / `enabled` 正交：关掉它不影响渲染与剔除，
只让该组件"看得见但点不到"（gizmo、辅助线、背景板等）。

***

### receiveShadow

> **receiveShadow**: `boolean`

Defined in: [src/graphic/graphic-component.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/graphic-component.ts#L17)

***

### renderingGroupId

> **renderingGroupId**: `number`

Defined in: [src/graphic/graphic-component.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/graphic-component.ts#L16)

***

### renderOrder

> **renderOrder**: `number`

Defined in: [src/graphic/graphic-component.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/graphic-component.ts#L15)
