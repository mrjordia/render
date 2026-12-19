[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [graphic/lod-mesh-component](../README.md) / LODMeshComponent

# Class: LODMeshComponent

Defined in: [src/graphic/lod-mesh-component.ts:71](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/lod-mesh-component.ts#L71)

LOD 网格组件。

设计要点：
 - **级别是每视口派生值**：`selectLOD(viewZ)` 只影响"紧接着的那次读取"，
   渲染系统必须在同一次迭代内先选择再读 `material` / `renderable`；
 - `localBoundingSphere` / `localAabb` 返回**全部级别的并集**，
   使剔除与空间索引不随切级抖动；
 - 距离口径复用 `RenderSystem` 的视图空间 Z（与雾一致）；
 - 每个级别持有 `(geometry, material?)` 或 `(geometry, materials?)`；切换级别时通过 `setMaterials()`
   同步组件材质数组，旧级别多余材质槽不会残留；单材质行为与旧版完全兼容；
 - 与 `MeshComponent` 的差别：后者单几何（可多材质），本组件持有“多套 (geometry, materials)”级别。

## Extends

- [`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md)

## Implements

- [`LODSelectable`](../interfaces/LODSelectable.md)

## Constructors

### Constructor

> **new LODMeshComponent**(`config`): `LODMeshComponent`

Defined in: [src/graphic/lod-mesh-component.ts:85](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/lod-mesh-component.ts#L85)

#### Parameters

##### config

`Partial`\<[`LODMeshComponentConfig`](../interfaces/LODMeshComponentConfig.md)\> & `object`

#### Returns

`LODMeshComponent`

#### Overrides

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`constructor`](../../graphic-component/classes/GraphicComponent.md#constructor)

## Properties

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/core/component.ts:27](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L27)

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`enabled`](../../graphic-component/classes/GraphicComponent.md#enabled)

***

### entity

> **entity**: [`Entity`](../../../core/entity/classes/Entity.md) \| `null` = `null`

Defined in: [src/core/component.ts:26](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L26)

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`entity`](../../graphic-component/classes/GraphicComponent.md#entity)

***

### geometry

> **geometry**: [`AbstractGeometry`](../../../geometry/abstract-geometry/classes/AbstractGeometry.md)

Defined in: [src/graphic/graphic-component.ts:75](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L75)

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`geometry`](../../graphic-component/classes/GraphicComponent.md#geometry)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/component.ts:23](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L23)

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`id`](../../graphic-component/classes/GraphicComponent.md#id)

***

### name

> `readonly` **name**: `string`

Defined in: [src/core/component.ts:24](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L24)

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`name`](../../graphic-component/classes/GraphicComponent.md#name)

***

### onLevelChanged?

> `optional` **onLevelChanged?**: (`level`) => `void`

Defined in: [src/graphic/lod-mesh-component.ts:78](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/lod-mesh-component.ts#L78)

级别变化回调

#### Parameters

##### level

`number`

#### Returns

`void`

***

### ownsGeometry

> **ownsGeometry**: `boolean` = `false`

Defined in: [src/graphic/graphic-component.ts:89](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L89)

资源所有权标记。
默认 false：glTF 实例会共享同一份 geometry/material，组件销毁时绝不能触碰；
只有"自己 new 出来、确定独占"的资源才应置为 true。

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`ownsGeometry`](../../graphic-component/classes/GraphicComponent.md#ownsgeometry)

***

### ownsMaterial

> **ownsMaterial**: `boolean` = `false`

Defined in: [src/graphic/graphic-component.ts:90](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L90)

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`ownsMaterial`](../../graphic-component/classes/GraphicComponent.md#ownsmaterial)

***

### renderingGroupId

> **renderingGroupId**: `number` = `0`

Defined in: [src/graphic/graphic-component.ts:82](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L82)

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`renderingGroupId`](../../graphic-component/classes/GraphicComponent.md#renderinggroupid)

***

### renderOrder

> **renderOrder**: `number` = `0`

Defined in: [src/graphic/graphic-component.ts:81](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L81)

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`renderOrder`](../../graphic-component/classes/GraphicComponent.md#renderorder)

***

### type

> `readonly` **type**: [`COMPONENT_TYPE`](../../../constant/enumerations/COMPONENT_TYPE.md)

Defined in: [src/core/component.ts:25](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L25)

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`type`](../../graphic-component/classes/GraphicComponent.md#type)

## Accessors

### castShadow

#### Get Signature

> **get** **castShadow**(): `boolean`

Defined in: [src/graphic/graphic-component.ts:259](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L259)

##### Returns

`boolean`

#### Set Signature

> **set** **castShadow**(`value`): `void`

Defined in: [src/graphic/graphic-component.ts:263](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L263)

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`BaseLineComponent`](../../base-line-component/classes/BaseLineComponent.md).[`castShadow`](../../base-line-component/classes/BaseLineComponent.md#castshadow)

***

### hysteresis

#### Get Signature

> **get** **hysteresis**(): `number`

Defined in: [src/graphic/lod-mesh-component.ts:106](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/lod-mesh-component.ts#L106)

滞回系数

##### Returns

`number`

***

### layerMask

#### Get Signature

> **get** **layerMask**(): `number`

Defined in: [src/graphic/graphic-component.ts:299](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L299)

渲染层掩码（32 位）。

##### Remarks

未显式指定时继承 [Entity.layerMask](../../../core/entity/classes/Entity.md#layermask)；实体默认第 0 层。
显式指定（构造配置或 setter）后覆盖实体层，可用 [clearLayerMaskOverride](../../graphic-component/classes/GraphicComponent.md#clearlayermaskoverride) 恢复继承。

可见性判定为 `(component.layerMask & camera.layerMask) !== 0`，
由渲染系统、阴影 Pass 与射线拾取共同读取。
该字段是纯状态读写，**不会**触发场景版本号、空间索引重建或管线重建。

##### Returns

`number`

#### Set Signature

> **set** **layerMask**(`value`): `void`

Defined in: [src/graphic/graphic-component.ts:304](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L304)

##### Parameters

###### value

`number`

##### Returns

`void`

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`layerMask`](../../graphic-component/classes/GraphicComponent.md#layermask)

***

### level

#### Get Signature

> **get** **level**(): `number`

Defined in: [src/graphic/lod-mesh-component.ts:96](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/lod-mesh-component.ts#L96)

当前级别下标

##### Returns

`number`

***

### levels

#### Get Signature

> **get** **levels**(): readonly [`LODLevel`](../interfaces/LODLevel.md)[]

Defined in: [src/graphic/lod-mesh-component.ts:101](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/lod-mesh-component.ts#L101)

级别列表（只读）

##### Returns

readonly [`LODLevel`](../interfaces/LODLevel.md)[]

***

### localAabb

#### Get Signature

> **get** **localAabb**(): [`Aabb`](../../../math/aabb/classes/Aabb.md)

Defined in: [src/graphic/lod-mesh-component.ts:167](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/lod-mesh-component.ts#L167)

阴影范围计算用 AABB（本地空间）。
语义同 [localBoundingSphere](../../graphic-component/classes/GraphicComponent.md#localboundingsphere)：默认取几何体，实例化组件覆盖为聚合包围盒。

##### Returns

[`Aabb`](../../../math/aabb/classes/Aabb.md)

#### Overrides

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`localAabb`](../../graphic-component/classes/GraphicComponent.md#localaabb)

***

### localBoundingSphere

#### Get Signature

> **get** **localBoundingSphere**(): [`Sphere`](../../../math/sphere/classes/Sphere.md)

Defined in: [src/graphic/lod-mesh-component.ts:162](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/lod-mesh-component.ts#L162)

剔除用包围球（本地空间）。
默认取几何体的模型包围球；实例化组件覆盖为"全部实例聚合"的包围球，
从而保持几何体的包围体语义不被污染。

##### Returns

[`Sphere`](../../../math/sphere/classes/Sphere.md)

#### Overrides

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`localBoundingSphere`](../../graphic-component/classes/GraphicComponent.md#localboundingsphere)

***

### material

#### Get Signature

> **get** **material**(): [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

Defined in: [src/graphic/graphic-component.ts:133](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L133)

主材质访问器（`materials[0]`）。

##### Remarks

getter 始终返回材质数组首项；setter 仅替换主材质槽位（不改变其余材质），
兼容既有 `component.material = material` 单材质用法。需要替换全部材质请使用 [setMaterials](../../graphic-component/classes/GraphicComponent.md#setmaterials)。

##### Returns

[`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

#### Set Signature

> **set** **material**(`value`): `void`

Defined in: [src/graphic/graphic-component.ts:137](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L137)

##### Parameters

###### value

[`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

##### Returns

`void`

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`material`](../../graphic-component/classes/GraphicComponent.md#material)

***

### materials

#### Get Signature

> **get** **materials**(): readonly [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)[]

Defined in: [src/graphic/graphic-component.ts:144](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L144)

当前材质数组（只读视图；至少包含一个材质；顺序即子网格 `materialIndex` 槽位顺序）。

##### Returns

readonly [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)[]

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`materials`](../../graphic-component/classes/GraphicComponent.md#materials)

***

### passMaterials

#### Get Signature

> **get** **passMaterials**(): readonly [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)[]

Defined in: [src/graphic/graphic-component.ts:231](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L231)

额外绘制趟材质（只读视图）

##### Returns

readonly [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)[]

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`passMaterials`](../../graphic-component/classes/GraphicComponent.md#passmaterials)

***

### pickable

#### Get Signature

> **get** **pickable**(): `boolean`

Defined in: [src/graphic/graphic-component.ts:280](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L280)

是否参与射线 / 交互查询（默认 `true`）。

##### Remarks

与 [visible](../../graphic-component/classes/GraphicComponent.md#visible) 正交，是本库四个独立开关中的一个：
 - `entity.enabled`：整棵子树不渲染、不更新、不可拾取；
 - `component.visible`（= `enabled`）：该组件不渲染、不可拾取；
 - `layerMask`：按相机过滤可见性，**不影响**全局启用状态与拾取开关；
 - `pickable`：**照常渲染 / 投影 / 剔除，但射线打不到**。

由 `core/raycast` 的候选过滤读取（`RaycastOptions.pickableOnly`，默认 `true`）；
该字段是纯状态读写，**不会**触发场景版本号或空间索引重建。

##### Returns

`boolean`

#### Set Signature

> **set** **pickable**(`value`): `void`

Defined in: [src/graphic/graphic-component.ts:284](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L284)

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`pickable`](../../graphic-component/classes/GraphicComponent.md#pickable)

***

### receiveShadow

#### Get Signature

> **get** **receiveShadow**(): `boolean`

Defined in: [src/graphic/graphic-component.ts:251](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L251)

##### Returns

`boolean`

#### Set Signature

> **set** **receiveShadow**(`value`): `void`

Defined in: [src/graphic/graphic-component.ts:255](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L255)

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`BaseLineComponent`](../../base-line-component/classes/BaseLineComponent.md).[`receiveShadow`](../../base-line-component/classes/BaseLineComponent.md#receiveshadow)

***

### renderable

#### Get Signature

> **get** **renderable**(): [`RenderableGeometry`](../../../geometry/renderable-geometry/interfaces/RenderableGeometry.md)

Defined in: [src/graphic/lod-mesh-component.ts:158](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/lod-mesh-component.ts#L158)

本次绘制的顶点输入源。
默认直接使用几何体；实例化组件覆盖为"几何体 + 实例缓冲"的组合对象，
渲染层因此无需感知实例化细节。

##### Returns

[`RenderableGeometry`](../../../geometry/renderable-geometry/interfaces/RenderableGeometry.md)

#### Overrides

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`renderable`](../../graphic-component/classes/GraphicComponent.md#renderable)

***

### visible

#### Get Signature

> **get** **visible**(): `boolean`

Defined in: [src/graphic/graphic-component.ts:327](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L327)

可见性开关（与 three.js `Object3D.visible` / Babylon `isVisible` 同名）。

**它是 `Component.enabled` 的访问器别名，不是独立状态**：
 - `visible = false` ⇒ 不产生渲染项、不投射也不接收阴影（与对标引擎一致）；
 - 不进入管线特征签名（`abstract-material.ts` 的 `featureKey`），不触发管线重建；
 - 动画 / 变换等其它组件继续工作 —— 需要"只停某一个组件"时直接用组件级 `enabled`。

##### Returns

`boolean`

#### Set Signature

> **set** **visible**(`value`): `void`

Defined in: [src/graphic/graphic-component.ts:331](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L331)

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`visible`](../../graphic-component/classes/GraphicComponent.md#visible)

## Methods

### addPassMaterial()

> **addPassMaterial**(`material`): `void`

Defined in: [src/graphic/graphic-component.ts:236](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L236)

追加一个绘制趟（重复材质忽略）；变更在下一帧生效

#### Parameters

##### material

[`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

#### Returns

`void`

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`addPassMaterial`](../../graphic-component/classes/GraphicComponent.md#addpassmaterial)

***

### clearLayerMaskOverride()

> **clearLayerMaskOverride**(): `void`

Defined in: [src/graphic/graphic-component.ts:315](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L315)

清除组件级 layerMask 覆盖，恢复为跟随 [Entity.layerMask](../../../core/entity/classes/Entity.md#layermask)。

#### Returns

`void`

#### Remarks

清除后不会自动改写组件当前缓存值，下一次读取 `layerMask` 时返回实体层。

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`clearLayerMaskOverride`](../../graphic-component/classes/GraphicComponent.md#clearlayermaskoverride)

***

### clearPassMaterials()

> **clearPassMaterials**(): `void`

Defined in: [src/graphic/graphic-component.ts:247](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L247)

#### Returns

`void`

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`clearPassMaterials`](../../graphic-component/classes/GraphicComponent.md#clearpassmaterials)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/graphic/lod-mesh-component.ts:208](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/lod-mesh-component.ts#L208)

释放状态的只是缓存标记；级别几何体 / 材质默认共享，由资产所有者管理

#### Returns

`void`

#### Overrides

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`destroy`](../../graphic-component/classes/GraphicComponent.md#destroy)

***

### getMaterialAt()

> **getMaterialAt**(`index`): [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

Defined in: [src/graphic/graphic-component.ts:191](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L191)

按材质槽位取材质；越界（负数 / 非整数 / >= 数组长度）回退主材质 `materials[0]` 并告警一次。

#### Parameters

##### index

`number`

#### Returns

[`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`getMaterialAt`](../../graphic-component/classes/GraphicComponent.md#getmaterialat)

***

### onAttach()

> **onAttach**(`entity`): `void`

Defined in: [src/core/component.ts:34](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L34)

#### Parameters

##### entity

[`Entity`](../../../core/entity/classes/Entity.md)

#### Returns

`void`

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`onAttach`](../../graphic-component/classes/GraphicComponent.md#onattach)

***

### onDetach()

> **onDetach**(): `void`

Defined in: [src/core/component.ts:38](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L38)

#### Returns

`void`

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`onDetach`](../../graphic-component/classes/GraphicComponent.md#ondetach)

***

### removePassMaterial()

> **removePassMaterial**(`material`): `void`

Defined in: [src/graphic/graphic-component.ts:241](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L241)

#### Parameters

##### material

[`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

#### Returns

`void`

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`removePassMaterial`](../../graphic-component/classes/GraphicComponent.md#removepassmaterial)

***

### resolveMaterialForSubMesh()

> **resolveMaterialForSubMesh**(`subMesh`): [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

Defined in: [src/graphic/graphic-component.ts:200](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L200)

按子网格描述解析材质；等价于 `getMaterialAt(subMesh.materialIndex)`。
越界时回退主材质并告警一次。

#### Parameters

##### subMesh

`Pick`\<[`GeometrySubMesh`](../../../geometry/geometry-sub-mesh/interfaces/GeometrySubMesh.md), `"materialIndex"`\>

#### Returns

[`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`resolveMaterialForSubMesh`](../../graphic-component/classes/GraphicComponent.md#resolvematerialforsubmesh)

***

### resolveMaterialIndex()

> **resolveMaterialIndex**(`index`): `number`

Defined in: [src/graphic/graphic-component.ts:210](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L210)

解析材质槽位下标：合法时原样返回；越界时告警一次并回退 `0`（主材质）。

#### Parameters

##### index

`number`

#### Returns

`number`

#### Remarks

返回值为 `materials` 数组中的实际下标，供拾取命中（`RayHit.materialIndex`）等场景复用。

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`resolveMaterialIndex`](../../graphic-component/classes/GraphicComponent.md#resolvematerialindex)

***

### selectLOD()

> **selectLOD**(`viewZ`): `void`

Defined in: [src/graphic/lod-mesh-component.ts:116](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/lod-mesh-component.ts#L116)

按视图空间 Z 选级（`viewZ` 为**负值**，与 `RenderSystem` 口径一致）。

只影响随后的 getter 读取；不写回任何全局状态，因此同一帧两个视口
可以各自得到自己的级别（调用方必须"选择后立即读取"）。

#### Parameters

##### viewZ

`number`

#### Returns

`void`

#### Implementation of

[`LODSelectable`](../interfaces/LODSelectable.md).[`selectLOD`](../interfaces/LODSelectable.md#selectlod)

***

### setMaterialAt()

> **setMaterialAt**(`index`, `material`): `void`

Defined in: [src/graphic/graphic-component.ts:177](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L177)

替换指定材质槽位（下标必须已存在）。

#### Parameters

##### index

`number`

##### material

[`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

#### Returns

`void`

#### Throws

下标不是整数、越界或材质对象非法时抛错

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`setMaterialAt`](../../graphic-component/classes/GraphicComponent.md#setmaterialat)

***

### setMaterials()

> **setMaterials**(`materials`): `void`

Defined in: [src/graphic/graphic-component.ts:155](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/graphic/graphic-component.ts#L155)

替换组件材质数组。

#### Parameters

##### materials

readonly [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)[]

#### Returns

`void`

#### Remarks

必须为非空数组且每项为合法材质对象；会复制数组（外部数组后续修改不影响组件），
并清空越界回退告警缓存。材质数组变化在下一帧渲染生效。

#### Inherited from

[`GraphicComponent`](../../graphic-component/classes/GraphicComponent.md).[`setMaterials`](../../graphic-component/classes/GraphicComponent.md#setmaterials)
