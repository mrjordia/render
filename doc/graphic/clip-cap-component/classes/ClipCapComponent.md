[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [graphic/clip-cap-component](../README.md) / ClipCapComponent

# Class: ClipCapComponent

Defined in: [src/graphic/clip-cap-component.ts:106](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L106)

裁剪封口（capping）组件。

使用方式：给**被裁剪的实体**添加本组件（实体上需已有 `MeshComponent`）：
```ts
const cap = new ClipCapComponent({ plane: worldPlane, color: new Color3(0.9, 0.5, 0.2) });
entity.addComponent(cap);

// 需要贴图 / PBR 光照时传材质模板（组件内部克隆，模板不被修改/渲染）
entity.addComponent(new ClipCapComponent({ plane: worldPlane, capMaterial: new MeshStandardMaterial({ ... }) }));
```

工作方式（全部在同一 `renderingGroupId` 内完成）：
1. **mask 趟**：复制目标材质为 `MASK_WRITE` 变体（背面 + 不写颜色 + 写模板），
   挂在目标的子实体上（局部变换为单位矩阵 → 世界变换一致）；
2. **cap 趟**：平面上的一块四边形（`PlaneGeometry`），`TEST_EQUAL` 只填充模板区域，
   `depthCompare = LESS` 保证不覆盖更近的表面；
3. 绘制顺序由 `sortOrder` 保证：不透明物体(0) → mask(1000) → cap(1001) → 透明物体；
4. mask / cap 内部实体的 `layerMask` 每帧同步为 target 的 `layerMask`，保证与目标同层可见。

cap 材质：
- `color/opacity` 是快捷路径（内置 `MeshBasicMaterial`，默认不受雾影响）；
- `capMaterial` 传入模板时由 `createPassVariant()` 克隆，外观完全由模板决定；
  组件强制模板测试 / 参考值 / 颜色写 / 绘制顺序，并清空裁剪平面；
- `target.material` 支持任意 `AbstractMeshMaterial` 子类；使用 `ShaderMaterial` 作为目标时需声明
  `features.fragment.clipping` 并在 shader 中通过公共 clip-planes chunk 执行裁剪，封口才会生效；
- `capMaterial` 模板同样支持 `ShaderMaterial`（`clone()` / `createPassVariant()` 保留 shader / features /
  资源状态）；
- 运行时可通过 `cap.capMaterial` 调整外观（`albedoColor` / 贴图等）。

由 `ClipCapSystem` 每帧调用 [sync](#sync)（优先级 4800，位于 Transform 之后、Render 之前）。

限制：
- 多材质目标（`target.materials.length > 1`）不支持：挂载时告警并跳过封口；运行时目标变为多材质时
  禁用 mask / cap 并告警一次，避免材质 / 裁剪平面语义不一致；
- 仅支持**世界空间**裁剪平面（`material.clipPlanes`），本地裁剪暂不封口；
- 目标为封闭网格时效果最好；多个封口请使用不同的 `stencilReference`；
- 面片按目标世界包围盒放大生成，依赖包围体保守性（实例批暂不支持）；
- cap 贴图使用面片 UV（0..1 包围盒映射），会按面片拉伸。

## Extends

- [`Component`](../../../core/component/classes/Component.md)

## Constructors

### Constructor

> **new ClipCapComponent**(`config`): `ClipCapComponent`

Defined in: [src/graphic/clip-cap-component.ts:151](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L151)

#### Parameters

##### config

[`ClipCapComponentConfig`](../interfaces/ClipCapComponentConfig.md)

#### Returns

`ClipCapComponent`

#### Overrides

[`Component`](../../../core/component/classes/Component.md).[`constructor`](../../../core/component/classes/Component.md#constructor)

## Properties

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/core/component.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L27)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`enabled`](../../../core/component/classes/Component.md#enabled)

***

### entity

> **entity**: [`Entity`](../../../core/entity/classes/Entity.md) \| `null` = `null`

Defined in: [src/core/component.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L26)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`entity`](../../../core/component/classes/Component.md#entity)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/component.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L23)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`id`](../../../core/component/classes/Component.md#id)

***

### name

> `readonly` **name**: `string`

Defined in: [src/core/component.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L24)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`name`](../../../core/component/classes/Component.md#name)

***

### type

> `readonly` **type**: [`COMPONENT_TYPE`](../../../constant/enumerations/COMPONENT_TYPE.md)

Defined in: [src/core/component.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L25)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`type`](../../../core/component/classes/Component.md#type)

## Accessors

### capMaterial

#### Get Signature

> **get** **capMaterial**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractMeshMaterial`](../../../material/abstract-mesh-material/classes/AbstractMeshMaterial.md)\>

Defined in: [src/graphic/clip-cap-component.ts:176](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L176)

内部 cap 材质（克隆实例）。
可在运行时调整外观（`albedoColor` / 贴图等），模板状态（模板测试、参考值、颜色写、绘制顺序）会被强制。

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractMeshMaterial`](../../../material/abstract-mesh-material/classes/AbstractMeshMaterial.md)\>

***

### maskMaterial

#### Get Signature

> **get** **maskMaterial**(): [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractMeshMaterial`](../../../material/abstract-mesh-material/classes/AbstractMeshMaterial.md)\>

Defined in: [src/graphic/clip-cap-component.ts:181](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L181)

内部 mask 材质（目标材质的绘制趟变体），用于排查模板配置

##### Returns

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`AbstractMeshMaterial`](../../../material/abstract-mesh-material/classes/AbstractMeshMaterial.md)\>

***

### plane

#### Get Signature

> **get** **plane**(): [`Plane`](../../../math/plane/classes/Plane.md)

Defined in: [src/graphic/clip-cap-component.ts:191](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L191)

世界空间裁剪平面（引用语义：移动平面后由 `ClipCapSystem` 自动跟随）

##### Returns

[`Plane`](../../../math/plane/classes/Plane.md)

#### Set Signature

> **set** **plane**(`value`): `void`

Defined in: [src/graphic/clip-cap-component.ts:193](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L193)

##### Parameters

###### value

[`Plane`](../../../math/plane/classes/Plane.md)

##### Returns

`void`

***

### stencilReference

#### Get Signature

> **get** **stencilReference**(): `number`

Defined in: [src/graphic/clip-cap-component.ts:186](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L186)

实际使用的模板参考值（`stencilReference: 'auto'` 时由静态池分配）

##### Returns

`number`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/graphic/clip-cap-component.ts:515](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L515)

释放组件资源；由 Entity.destroy() 级联调用。
共享资源（geometry/material）默认不由组件销毁，由资产所有者负责。

#### Returns

`void`

#### Overrides

[`Component`](../../../core/component/classes/Component.md).[`destroy`](../../../core/component/classes/Component.md#destroy)

***

### onAttach()

> **onAttach**(`entity`): `void`

Defined in: [src/graphic/clip-cap-component.ts:195](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L195)

#### Parameters

##### entity

[`Entity`](../../../core/entity/classes/Entity.md)

#### Returns

`void`

#### Overrides

[`Component`](../../../core/component/classes/Component.md).[`onAttach`](../../../core/component/classes/Component.md#onattach)

***

### onDetach()

> **onDetach**(): `void`

Defined in: [src/core/component.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/component.ts#L38)

#### Returns

`void`

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`onDetach`](../../../core/component/classes/Component.md#ondetach)

***

### sync()

> **sync**(): `void`

Defined in: [src/graphic/clip-cap-component.ts:381](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/graphic/clip-cap-component.ts#L381)

每帧同步：刷新 mask 趟的裁剪平面、cap 面片的变换与启用状态。
由 `ClipCapSystem` 自动调用；手动驱动渲染循环时也可直接调用。

#### Returns

`void`
