[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/pass/shadow-pass](../README.md) / ShadowPass

# Class: ShadowPass

Defined in: [src/core/pass/shadow-pass.ts:117](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/shadow-pass.ts#L117)

阴影 Pass：为投射阴影的灯光渲染阴影贴图（方向光级联 / 点光 cube）。

## Remarks

早于几何 Pass 执行；阴影任务按视口隔离，避免多视口重复编译 / 覆盖阴影图。

支持材质自定义阴影覆盖（`AbstractMaterial.getShadowShaderSource` / `ShaderMaterial.shadow`）：
自定义阴影管线按材质阴影签名 + 几何顶点布局签名 + define 组合缓存，复用既有阴影绑定组
（group 0 动态阴影矩阵、group 1 骨骼）与完整几何顶点布局；未提供或创建失败时回退标准阴影管线。

**多材质子网格**：
- 无 `subMeshes` 或全部子网格材质均为标准阴影时：仍只提交一次完整索引范围的阴影绘制；
- 任一子网格材质提供自定义阴影时：按子网格拆分 `ShadowCasterItem`，使用对应材质阴影管线与
  `firstIndex / indexCount / baseVertex` 范围；同组件子网格共享同一动态 uniform 槽位；
- 阴影 AABB / 级联范围继续使用组件 `localAabb`。

## Extends

- [`RenderPass`](../../render-pass/classes/RenderPass.md)

## Constructors

### Constructor

> **new ShadowPass**(): `ShadowPass`

#### Returns

`ShadowPass`

#### Inherited from

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`constructor`](../../render-pass/classes/RenderPass.md#constructor)

## Properties

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/core/pass/render-pass.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/render-pass.ts#L19)

#### Inherited from

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`enabled`](../../render-pass/classes/RenderPass.md#enabled)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/pass/render-pass.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/render-pass.ts#L15)

#### Inherited from

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`id`](../../render-pass/classes/RenderPass.md#id)

***

### name

> `readonly` **name**: [`SHADOW`](../../../../constant/enumerations/PASS_NAME.md#shadow) = `PASS_NAME.SHADOW`

Defined in: [src/core/pass/shadow-pass.ts:118](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/shadow-pass.ts#L118)

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`name`](../../render-pass/classes/RenderPass.md#name)

***

### priority

> `readonly` **priority**: [`SHADOW`](../../../../constant/enumerations/PASS_PRIORITY.md#shadow) = `PASS_PRIORITY.SHADOW`

Defined in: [src/core/pass/shadow-pass.ts:119](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/shadow-pass.ts#L119)

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`priority`](../../render-pass/classes/RenderPass.md#priority)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/pass/shadow-pass.ts:1146](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/shadow-pass.ts#L1146)

#### Returns

`void`

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`destroy`](../../render-pass/classes/RenderPass.md#destroy)

***

### prepare()

> **prepare**(`renderer`, `viewport?`): `void`

Defined in: [src/core/pass/shadow-pass.ts:513](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/shadow-pass.ts#L513)

#### Parameters

##### renderer

[`Renderer`](../../../renderer/classes/Renderer.md)

##### viewport?

[`Viewport`](../../../viewport/classes/Viewport.md)

#### Returns

`void`

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`prepare`](../../render-pass/classes/RenderPass.md#prepare)

***

### render()

> **render**(`renderer`, `viewport`): `void`

Defined in: [src/core/pass/shadow-pass.ts:1143](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/shadow-pass.ts#L1143)

#### Parameters

##### renderer

[`Renderer`](../../../renderer/classes/Renderer.md)

##### viewport

[`Viewport`](../../../viewport/classes/Viewport.md)

#### Returns

`void`

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`render`](../../render-pass/classes/RenderPass.md#render)
