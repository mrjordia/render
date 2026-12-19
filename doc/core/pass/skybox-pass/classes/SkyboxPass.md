[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/pass/skybox-pass](../README.md) / SkyboxPass

# Class: SkyboxPass

Defined in: [src/core/pass/skybox-pass.ts:43](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/skybox-pass.ts#L43)

- **位置**：清屏之后、几何之前（`PASS_PRIORITY.SKYBOX = 60`）；
- **几何**：全屏三角形 + 逆 viewProjection 求方向（不建 cube mesh）；
- **深度**：走 POST_BLIT 路径（无深度附件），几何随后正常覆盖；
- **颜色**：与材质同一套输出语义 —— HDR 输出线性（交给 OutputPass），
  LDR 在这里做 exposure/tonemap/编码；
- **多视口**：用 `viewport.pixel*` 做 viewport/scissor，只填本视口区域。

## Extends

- [`RenderPass`](../../render-pass/classes/RenderPass.md)

## Constructors

### Constructor

> **new SkyboxPass**(): `SkyboxPass`

#### Returns

`SkyboxPass`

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

> `readonly` **name**: [`SKYBOX`](../../../../constant/enumerations/PASS_NAME.md#skybox) = `PASS_NAME.SKYBOX`

Defined in: [src/core/pass/skybox-pass.ts:44](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/skybox-pass.ts#L44)

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`name`](../../render-pass/classes/RenderPass.md#name)

***

### priority

> `readonly` **priority**: [`SKYBOX`](../../../../constant/enumerations/PASS_PRIORITY.md#skybox) = `PASS_PRIORITY.SKYBOX`

Defined in: [src/core/pass/skybox-pass.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/skybox-pass.ts#L45)

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`priority`](../../render-pass/classes/RenderPass.md#priority)

***

### BIND\_GROUP

> `readonly` `static` **BIND\_GROUP**: `0` = `0`

Defined in: [src/core/pass/skybox-pass.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/skybox-pass.ts#L47)

***

### CUBE\_BINDING

> `readonly` `static` **CUBE\_BINDING**: `1` = `1`

Defined in: [src/core/pass/skybox-pass.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/skybox-pass.ts#L49)

***

### SAMPLER\_BINDING

> `readonly` `static` **SAMPLER\_BINDING**: `2` = `2`

Defined in: [src/core/pass/skybox-pass.ts:50](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/skybox-pass.ts#L50)

***

### UNIFORM\_BINDING

> `readonly` `static` **UNIFORM\_BINDING**: `0` = `0`

Defined in: [src/core/pass/skybox-pass.ts:48](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/skybox-pass.ts#L48)

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/pass/skybox-pass.ts:119](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/skybox-pass.ts#L119)

#### Returns

`void`

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`destroy`](../../render-pass/classes/RenderPass.md#destroy)

***

### prepare()

> **prepare**(`renderer`, `viewport?`): `void`

Defined in: [src/core/pass/skybox-pass.ts:68](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/skybox-pass.ts#L68)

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

Defined in: [src/core/pass/skybox-pass.ts:92](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/skybox-pass.ts#L92)

#### Parameters

##### renderer

[`Renderer`](../../../renderer/classes/Renderer.md)

##### viewport

[`Viewport`](../../../viewport/classes/Viewport.md)

#### Returns

`void`

#### Overrides

[`RenderPass`](../../render-pass/classes/RenderPass.md).[`render`](../../render-pass/classes/RenderPass.md#render)
