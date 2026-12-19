[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [graphic/lod-mesh-component](../README.md) / LODSelectable

# Interface: LODSelectable

Defined in: [src/graphic/lod-mesh-component.ts:54](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/lod-mesh-component.ts#L54)

`RenderSystem` 识别的 LOD 协议。

用结构类型判定（`typeof comp.selectLOD === 'function'`），不强制组件继承，
避免 `core/system` 与具体组件实现产生强耦合。

## Methods

### selectLOD()

> **selectLOD**(`viewZ`): `void`

Defined in: [src/graphic/lod-mesh-component.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/lod-mesh-component.ts#L55)

#### Parameters

##### viewZ

`number`

#### Returns

`void`
