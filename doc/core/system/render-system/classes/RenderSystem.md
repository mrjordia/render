[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/system/render-system](../README.md) / RenderSystem

# Class: RenderSystem

Defined in: [src/core/system/render-system.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/render-system.ts#L41)

渲染系统：遍历场景、按相机层与视锥剔除可渲染对象，并按材质 / 排序键收集绘制命令（供 `GeometryPass` 提交）。

## Remarks

**多材质子网格契约**：
- 有 `renderable.subMeshes` 时按子网格为每个 `GeometrySubMesh` 产出一个主 `RenderItem`，
  使用 `graphicComponent.getMaterialAt(subMesh.materialIndex)` 解析材质并附带子网格 `drawRange`；
- 无 `subMeshes` 时保持单绘制项；`materials.length > 1` 但无 `subMeshes` 时告警一次并仅使用主材质；
- `passMaterials` 仍按整几何体额外绘制，不按子网格拆分。

## Extends

- [`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md)

## Constructors

### Constructor

> **new RenderSystem**(`renderer`): `RenderSystem`

Defined in: [src/core/system/render-system.ts:50](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/render-system.ts#L50)

#### Parameters

##### renderer

[`Renderer`](../../../renderer/classes/Renderer.md)

#### Returns

`RenderSystem`

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`constructor`](../../abstract-system/classes/AbstractSystem.md#constructor)

## Properties

### id

> `readonly` **id**: `string`

Defined in: [src/core/system/abstract-system.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/abstract-system.ts#L12)

#### Inherited from

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`id`](../../abstract-system/classes/AbstractSystem.md#id)

***

### priority

> `readonly` **priority**: `number` = `SYSTEM_PRIORITY.RENDER`

Defined in: [src/core/system/render-system.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/render-system.ts#L43)

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`priority`](../../abstract-system/classes/AbstractSystem.md#priority)

***

### type

> `readonly` **type**: [`RENDER`](../../../../constant/enumerations/SYSTEM_TYPE.md#render) = `SYSTEM_TYPE.RENDER`

Defined in: [src/core/system/render-system.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/render-system.ts#L42)

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`type`](../../abstract-system/classes/AbstractSystem.md#type)

## Methods

### collectDrawCommands()

> **collectDrawCommands**(`renderer`, `entities`, `viewport`): `void`

Defined in: [src/core/system/render-system.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/render-system.ts#L55)

#### Parameters

##### renderer

[`Renderer`](../../../renderer/classes/Renderer.md)

##### entities

[`Entity`](../../../entity/classes/Entity.md)[]

##### viewport

[`Viewport`](../../../viewport/classes/Viewport.md)

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [src/core/system/render-system.ts:266](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/render-system.ts#L266)

#### Returns

`void`

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`destroy`](../../abstract-system/classes/AbstractSystem.md#destroy)

***

### render()

> **render**(): `void`

Defined in: [src/core/system/render-system.ts:245](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/render-system.ts#L245)

#### Returns

`void`

#### Overrides

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`render`](../../abstract-system/classes/AbstractSystem.md#render)

***

### update()?

> `optional` **update**(`delta`, `entities`, `frameId?`): `void`

Defined in: [src/core/system/abstract-system.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/abstract-system.ts#L27)

#### Parameters

##### delta

`number`

帧间隔（秒）

##### entities

[`Entity`](../../../entity/classes/Entity.md)[]

场景根实体

##### frameId?

`number`

引擎帧号；用于跨 Viewport 去重，可省略

#### Returns

`void`

#### Inherited from

[`AbstractSystem`](../../abstract-system/classes/AbstractSystem.md).[`update`](../../abstract-system/classes/AbstractSystem.md#update)
