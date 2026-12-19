[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [graphic/clip-cap-component](../README.md) / ClipCapComponentConfig

# Interface: ClipCapComponentConfig

Defined in: [src/graphic/clip-cap-component.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L25)

裁剪封口组件配置。

## Extends

- [`ComponentConfig`](../../../core/component/interfaces/ComponentConfig.md)

## Properties

### capMaterial?

> `optional` **capMaterial?**: [`AbstractMeshMaterial`](../../../material/abstract-mesh-material/classes/AbstractMeshMaterial.md)

Defined in: [src/graphic/clip-cap-component.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L33)

自定义截面材质（模板）。
组件内部会 `createPassVariant()` 克隆一份私有实例：**不修改、不销毁传入材质**，
贴图 / PBR / 混合模式 / fog 等外观完全由它决定。

***

### capMaterialOverrides?

> `optional` **capMaterialOverrides?**: [`MaterialPassVariantOverrides`](../../../material/abstract-mesh-material/interfaces/MaterialPassVariantOverrides.md)

Defined in: [src/graphic/clip-cap-component.ts:35](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L35)

克隆后先应用的外观覆盖（如 `{ blend: true }`）；模板状态仍会被强制

***

### capRenderOrder?

> `optional` **capRenderOrder?**: `number`

Defined in: [src/graphic/clip-cap-component.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L59)

cap 趟绘制顺序（默认 1001）

***

### capSide?

> `optional` **capSide?**: [`MESH_MATERIAL_SIDE`](../../../constant/enumerations/MESH_MATERIAL_SIDE.md)

Defined in: [src/graphic/clip-cap-component.ts:41](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L41)

cap 面朝向；优先级：本字段 > `capMaterialOverrides.side` > `DOUBLE`

***

### color?

> `optional` **color?**: [`Color3`](../../../math/color3/classes/Color3.md)

Defined in: [src/graphic/clip-cap-component.ts:37](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L37)

快捷方式：未指定 `capMaterial` 时生效（默认橙色）

***

### depthCompare?

> `optional` **depthCompare?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`DEPTH_COMPARE_MODE`](../../../constant/enumerations/DEPTH_COMPARE_MODE.md)\>

Defined in: [src/graphic/clip-cap-component.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L43)

深度比较；优先级：本字段 > overrides > `LESS`（传 null 表示沿用视口）

***

### depthWriteEnabled?

> `optional` **depthWriteEnabled?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<`boolean`\>

Defined in: [src/graphic/clip-cap-component.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L45)

是否写深度；优先级：本字段 > overrides > `true`

***

### maskRenderOrder?

> `optional` **maskRenderOrder?**: `number`

Defined in: [src/graphic/clip-cap-component.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L57)

mask 趟绘制顺序（默认 1000）

***

### name?

> `optional` **name?**: `string`

Defined in: [src/core/component.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L11)

组件名称（可选，便于调试与日志）。

#### Inherited from

[`ComponentConfig`](../../../core/component/interfaces/ComponentConfig.md).[`name`](../../../core/component/interfaces/ComponentConfig.md#name)

***

### opacity?

> `optional` **opacity?**: `number`

Defined in: [src/graphic/clip-cap-component.ts:39](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L39)

快捷方式透明度（默认 1）

***

### plane

> **plane**: [`Plane`](../../../math/plane/classes/Plane.md)

Defined in: [src/graphic/clip-cap-component.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L27)

世界空间裁剪平面（需与目标材质的世界裁剪平面一致）

***

### sizeScale?

> `optional` **sizeScale?**: `number`

Defined in: [src/graphic/clip-cap-component.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L47)

面片尺寸放大系数（默认 1.2，需覆盖整个截面）

***

### stencilReference?

> `optional` **stencilReference?**: `number` \| `"auto"`

Defined in: [src/graphic/clip-cap-component.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L55)

模板参考值。
- `'auto'`（默认）：创建组件时从 1..255 的静态池自动分配，destroy 时释放；
- `number`：显式指定（夹取到 1..255；与其它封口重复时会告警）。

多个封口共用同一参考值会互相填充（重叠区可能闪烁），因此推荐保持 `'auto'`。

***

### target?

> `optional` **target?**: [`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md)

Defined in: [src/graphic/clip-cap-component.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L61)

目标网格组件；省略时自动取同一实体上的 MESH 组件
