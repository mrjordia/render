[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [graphic/lod-mesh-component](../README.md) / LODSelectable

# Interface: LODSelectable

Defined in: [src/graphic/lod-mesh-component.ts:54](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/graphic/lod-mesh-component.ts#L54)

`RenderSystem` 识别的 LOD 协议。

用结构类型判定（`typeof comp.selectLOD === 'function'`），不强制组件继承，
避免 `core/system` 与具体组件实现产生强耦合。

## Methods

### selectLOD()

> **selectLOD**(`viewZ`): `void`

Defined in: [src/graphic/lod-mesh-component.ts:55](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/graphic/lod-mesh-component.ts#L55)

#### Parameters

##### viewZ

`number`

#### Returns

`void`
