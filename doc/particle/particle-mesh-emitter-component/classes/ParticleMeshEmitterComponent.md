[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [particle/particle-mesh-emitter-component](../README.md) / ParticleMeshEmitterComponent

# Class: ParticleMeshEmitterComponent

Defined in: [src/particle/particle-mesh-emitter-component.ts:31](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter-component.ts#L31)

CPU 网格粒子组件：实例化网格 + 粒子模拟。

- 用户提供几何体与网格材质（Lambert / Standard / Basic），组件负责每帧写入实例矩阵/颜色；
- 自动获得实例化的光照、阴影、包围体与设备恢复能力；
- `startSize/endSize` 表示缩放倍数（相对几何体本地尺寸）；
- 颜色 alpha 淡出需要材质开启 `instanceColorAlpha`（组件默认开启）；
- 仅 LOCAL 空间、仅 FIXED 包围体（避免每帧 O(n) 聚合）。

## Extends

- [`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md)

## Constructors

### Constructor

> **new ParticleMeshEmitterComponent**(`geometry`, `material`, `emitterConfig?`, `config?`): `ParticleMeshEmitterComponent`

Defined in: [src/particle/particle-mesh-emitter-component.ts:35](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter-component.ts#L35)

#### Parameters

##### geometry

[`AbstractGeometry`](../../../geometry/abstract-geometry/classes/AbstractGeometry.md)

##### material

[`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

##### emitterConfig?

`Partial`\<[`ParticleEmitterConfig`](../../particle-config/interfaces/ParticleEmitterConfig.md)\> = `{}`

##### config?

`Partial`\<[`ParticleMeshGraphicConfig`](../interfaces/ParticleMeshGraphicConfig.md)\> = `{}`

#### Returns

`ParticleMeshEmitterComponent`

#### Overrides

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`constructor`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#constructor)

## Properties

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/core/component.ts:27](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/component.ts#L27)

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`enabled`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#enabled)

***

### entity

> **entity**: [`Entity`](../../../core/entity/classes/Entity.md) \| `null` = `null`

Defined in: [src/core/component.ts:26](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/component.ts#L26)

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`entity`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#entity)

***

### geometry

> **geometry**: [`AbstractGeometry`](../../../geometry/abstract-geometry/classes/AbstractGeometry.md)

Defined in: [src/graphic/graphic-component.ts:75](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L75)

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`geometry`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#geometry)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/component.ts:23](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/component.ts#L23)

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`id`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#id)

***

### meshEmitter

> `readonly` **meshEmitter**: [`ParticleMeshEmitter`](../../particle-mesh-emitter/classes/ParticleMeshEmitter.md)

Defined in: [src/particle/particle-mesh-emitter-component.ts:33](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter-component.ts#L33)

***

### name

> `readonly` **name**: `string`

Defined in: [src/core/component.ts:24](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/component.ts#L24)

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`name`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#name)

***

### ownsGeometry

> **ownsGeometry**: `boolean` = `false`

Defined in: [src/graphic/graphic-component.ts:89](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L89)

资源所有权标记。
默认 false：glTF 实例会共享同一份 geometry/material，组件销毁时绝不能触碰；
只有"自己 new 出来、确定独占"的资源才应置为 true。

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`ownsGeometry`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#ownsgeometry)

***

### ownsMaterial

> **ownsMaterial**: `boolean` = `false`

Defined in: [src/graphic/graphic-component.ts:90](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L90)

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`ownsMaterial`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#ownsmaterial)

***

### renderingGroupId

> **renderingGroupId**: `number` = `0`

Defined in: [src/graphic/graphic-component.ts:82](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L82)

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`renderingGroupId`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#renderinggroupid)

***

### renderOrder

> **renderOrder**: `number` = `0`

Defined in: [src/graphic/graphic-component.ts:81](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L81)

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`renderOrder`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#renderorder)

***

### type

> `readonly` **type**: [`COMPONENT_TYPE`](../../../constant/enumerations/COMPONENT_TYPE.md)

Defined in: [src/core/component.ts:25](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/component.ts#L25)

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`type`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#type)

## Accessors

### aliveCount

#### Get Signature

> **get** **aliveCount**(): `number`

Defined in: [src/particle/particle-mesh-emitter-component.ts:87](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter-component.ts#L87)

##### Returns

`number`

***

### capacity

#### Get Signature

> **get** **capacity**(): `number`

Defined in: [src/graphic/instanced-mesh-component.ts:80](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/instanced-mesh-component.ts#L80)

实例容量

##### Returns

`number`

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`capacity`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#capacity)

***

### castShadow

#### Get Signature

> **get** **castShadow**(): `boolean`

Defined in: [src/graphic/graphic-component.ts:259](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L259)

##### Returns

`boolean`

#### Set Signature

> **set** **castShadow**(`value`): `void`

Defined in: [src/graphic/graphic-component.ts:263](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L263)

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`BaseLineComponent`](../../../graphic/base-line-component/classes/BaseLineComponent.md).[`castShadow`](../../../graphic/base-line-component/classes/BaseLineComponent.md#castshadow)

***

### count

#### Get Signature

> **get** **count**(): `number`

Defined in: [src/graphic/instanced-mesh-component.ts:75](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/instanced-mesh-component.ts#L75)

有效实例数

##### Returns

`number`

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`count`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#count)

***

### instanceBuffer

#### Get Signature

> **get** **instanceBuffer**(): [`InstanceBuffer`](../../../geometry/instance-buffer/classes/InstanceBuffer.md)

Defined in: [src/graphic/instanced-mesh-component.ts:70](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/instanced-mesh-component.ts#L70)

批独占的实例缓冲（矩阵/颜色/容量/脏区）

##### Returns

[`InstanceBuffer`](../../../geometry/instance-buffer/classes/InstanceBuffer.md)

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`instanceBuffer`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#instancebuffer)

***

### layerMask

#### Get Signature

> **get** **layerMask**(): `number`

Defined in: [src/graphic/graphic-component.ts:299](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L299)

渲染层掩码（32 位）。

##### Remarks

未显式指定时继承 [Entity.layerMask](../../../core/entity/classes/Entity.md#layermask)；实体默认第 0 层。
显式指定（构造配置或 setter）后覆盖实体层，可用 [clearLayerMaskOverride](../../../graphic/graphic-component/classes/GraphicComponent.md#clearlayermaskoverride) 恢复继承。

可见性判定为 `(component.layerMask & camera.layerMask) !== 0`，
由渲染系统、阴影 Pass 与射线拾取共同读取。
该字段是纯状态读写，**不会**触发场景版本号、空间索引重建或管线重建。

##### Returns

`number`

#### Set Signature

> **set** **layerMask**(`value`): `void`

Defined in: [src/graphic/graphic-component.ts:304](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L304)

##### Parameters

###### value

`number`

##### Returns

`void`

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`layerMask`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#layermask)

***

### localAabb

#### Get Signature

> **get** **localAabb**(): [`Aabb`](../../../math/aabb/classes/Aabb.md)

Defined in: [src/particle/particle-mesh-emitter-component.ts:95](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter-component.ts#L95)

阴影范围计算用 AABB（本地空间）。
语义同 [localBoundingSphere](../../../graphic/graphic-component/classes/GraphicComponent.md#localboundingsphere)：默认取几何体，实例化组件覆盖为聚合包围盒。

##### Returns

[`Aabb`](../../../math/aabb/classes/Aabb.md)

#### Overrides

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`localAabb`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#localaabb)

***

### localBoundingSphere

#### Get Signature

> **get** **localBoundingSphere**(): [`Sphere`](../../../math/sphere/classes/Sphere.md)

Defined in: [src/particle/particle-mesh-emitter-component.ts:91](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter-component.ts#L91)

剔除用包围球（本地空间）。
默认取几何体的模型包围球；实例化组件覆盖为"全部实例聚合"的包围球，
从而保持几何体的包围体语义不被污染。

##### Returns

[`Sphere`](../../../math/sphere/classes/Sphere.md)

#### Overrides

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`localBoundingSphere`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#localboundingsphere)

***

### material

#### Get Signature

> **get** **material**(): [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

Defined in: [src/graphic/graphic-component.ts:133](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L133)

主材质访问器（`materials[0]`）。

##### Remarks

getter 始终返回材质数组首项；setter 仅替换主材质槽位（不改变其余材质），
兼容既有 `component.material = material` 单材质用法。需要替换全部材质请使用 [setMaterials](../../../graphic/graphic-component/classes/GraphicComponent.md#setmaterials)。

##### Returns

[`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

#### Set Signature

> **set** **material**(`value`): `void`

Defined in: [src/graphic/graphic-component.ts:137](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L137)

##### Parameters

###### value

[`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

##### Returns

`void`

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`material`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#material)

***

### materials

#### Get Signature

> **get** **materials**(): readonly [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)[]

Defined in: [src/graphic/graphic-component.ts:144](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L144)

当前材质数组（只读视图；至少包含一个材质；顺序即子网格 `materialIndex` 槽位顺序）。

##### Returns

readonly [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)[]

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`materials`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#materials)

***

### passMaterials

#### Get Signature

> **get** **passMaterials**(): readonly [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)[]

Defined in: [src/graphic/graphic-component.ts:231](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L231)

额外绘制趟材质（只读视图）

##### Returns

readonly [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)[]

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`passMaterials`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#passmaterials)

***

### pickable

#### Get Signature

> **get** **pickable**(): `boolean`

Defined in: [src/graphic/graphic-component.ts:280](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L280)

是否参与射线 / 交互查询（默认 `true`）。

##### Remarks

与 [visible](../../../graphic/graphic-component/classes/GraphicComponent.md#visible) 正交，是本库四个独立开关中的一个：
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

Defined in: [src/graphic/graphic-component.ts:284](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L284)

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`pickable`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#pickable)

***

### receiveShadow

#### Get Signature

> **get** **receiveShadow**(): `boolean`

Defined in: [src/graphic/graphic-component.ts:251](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L251)

##### Returns

`boolean`

#### Set Signature

> **set** **receiveShadow**(`value`): `void`

Defined in: [src/graphic/graphic-component.ts:255](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L255)

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`BaseLineComponent`](../../../graphic/base-line-component/classes/BaseLineComponent.md).[`receiveShadow`](../../../graphic/base-line-component/classes/BaseLineComponent.md#receiveshadow)

***

### renderable

#### Get Signature

> **get** **renderable**(): [`RenderableGeometry`](../../../geometry/renderable-geometry/interfaces/RenderableGeometry.md)

Defined in: [src/graphic/instanced-mesh-component.ts:110](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/instanced-mesh-component.ts#L110)

本次绘制的顶点输入源。
默认直接使用几何体；实例化组件覆盖为"几何体 + 实例缓冲"的组合对象，
渲染层因此无需感知实例化细节。

##### Returns

[`RenderableGeometry`](../../../geometry/renderable-geometry/interfaces/RenderableGeometry.md)

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`renderable`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#renderable)

***

### visible

#### Get Signature

> **get** **visible**(): `boolean`

Defined in: [src/graphic/graphic-component.ts:327](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L327)

可见性开关（与 three.js `Object3D.visible` / Babylon `isVisible` 同名）。

**它是 `Component.enabled` 的访问器别名，不是独立状态**：
 - `visible = false` ⇒ 不产生渲染项、不投射也不接收阴影（与对标引擎一致）；
 - 不进入管线特征签名（`abstract-material.ts` 的 `featureKey`），不触发管线重建；
 - 动画 / 变换等其它组件继续工作 —— 需要"只停某一个组件"时直接用组件级 `enabled`。

##### Returns

`boolean`

#### Set Signature

> **set** **visible**(`value`): `void`

Defined in: [src/graphic/graphic-component.ts:331](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L331)

##### Parameters

###### value

`boolean`

##### Returns

`void`

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`visible`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#visible)

## Methods

### addPassMaterial()

> **addPassMaterial**(`material`): `void`

Defined in: [src/graphic/graphic-component.ts:236](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L236)

追加一个绘制趟（重复材质忽略）；变更在下一帧生效

#### Parameters

##### material

[`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

#### Returns

`void`

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`addPassMaterial`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#addpassmaterial)

***

### burst()

> **burst**(`count?`): `this`

Defined in: [src/particle/particle-mesh-emitter-component.ts:125](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter-component.ts#L125)

#### Parameters

##### count?

`number`

#### Returns

`this`

***

### clear()

> **clear**(): `this`

Defined in: [src/particle/particle-mesh-emitter-component.ts:120](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter-component.ts#L120)

#### Returns

`this`

***

### clearLayerMaskOverride()

> **clearLayerMaskOverride**(): `void`

Defined in: [src/graphic/graphic-component.ts:315](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L315)

清除组件级 layerMask 覆盖，恢复为跟随 [Entity.layerMask](../../../core/entity/classes/Entity.md#layermask)。

#### Returns

`void`

#### Remarks

清除后不会自动改写组件当前缓存值，下一次读取 `layerMask` 时返回实体层。

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`clearLayerMaskOverride`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#clearlayermaskoverride)

***

### clearPassMaterials()

> **clearPassMaterials**(): `void`

Defined in: [src/graphic/graphic-component.ts:247](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L247)

#### Returns

`void`

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`clearPassMaterials`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#clearpassmaterials)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/particle/particle-mesh-emitter-component.ts:135](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter-component.ts#L135)

按所有权标记释放独占的 geometry/material；共享资源不受影响

#### Returns

`void`

#### Overrides

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`destroy`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#destroy)

***

### flush()

> **flush**(): `this`

Defined in: [src/graphic/instanced-mesh-component.ts:105](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/instanced-mesh-component.ts#L105)

#### Returns

`this`

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`flush`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#flush)

***

### getMaterialAt()

> **getMaterialAt**(`index`): [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

Defined in: [src/graphic/graphic-component.ts:191](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L191)

按材质槽位取材质；越界（负数 / 非整数 / >= 数组长度）回退主材质 `materials[0]` 并告警一次。

#### Parameters

##### index

`number`

#### Returns

[`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`getMaterialAt`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#getmaterialat)

***

### onAttach()

> **onAttach**(`entity`): `void`

Defined in: [src/core/component.ts:34](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/component.ts#L34)

#### Parameters

##### entity

[`Entity`](../../../core/entity/classes/Entity.md)

#### Returns

`void`

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`onAttach`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#onattach)

***

### onDetach()

> **onDetach**(): `void`

Defined in: [src/core/component.ts:38](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/component.ts#L38)

#### Returns

`void`

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`onDetach`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#ondetach)

***

### pause()

> **pause**(): `this`

Defined in: [src/particle/particle-mesh-emitter-component.ts:104](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter-component.ts#L104)

#### Returns

`this`

***

### play()

> **play**(): `this`

Defined in: [src/particle/particle-mesh-emitter-component.ts:99](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter-component.ts#L99)

#### Returns

`this`

***

### prewarm()

> **prewarm**(`seconds`): `this`

Defined in: [src/particle/particle-mesh-emitter-component.ts:130](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter-component.ts#L130)

#### Parameters

##### seconds

`number`

#### Returns

`this`

***

### removePassMaterial()

> **removePassMaterial**(`material`): `void`

Defined in: [src/graphic/graphic-component.ts:241](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L241)

#### Parameters

##### material

[`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

#### Returns

`void`

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`removePassMaterial`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#removepassmaterial)

***

### resolveMaterialForSubMesh()

> **resolveMaterialForSubMesh**(`subMesh`): [`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

Defined in: [src/graphic/graphic-component.ts:200](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L200)

按子网格描述解析材质；等价于 `getMaterialAt(subMesh.materialIndex)`。
越界时回退主材质并告警一次。

#### Parameters

##### subMesh

`Pick`\<[`GeometrySubMesh`](../../../geometry/geometry-sub-mesh/interfaces/GeometrySubMesh.md), `"materialIndex"`\>

#### Returns

[`AbstractMaterial`](../../../material/abstract-material/classes/AbstractMaterial.md)

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`resolveMaterialForSubMesh`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#resolvematerialforsubmesh)

***

### resolveMaterialIndex()

> **resolveMaterialIndex**(`index`): `number`

Defined in: [src/graphic/graphic-component.ts:210](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L210)

解析材质槽位下标：合法时原样返回；越界时告警一次并回退 `0`（主材质）。

#### Parameters

##### index

`number`

#### Returns

`number`

#### Remarks

返回值为 `materials` 数组中的实际下标，供拾取命中（`RayHit.materialIndex`）等场景复用。

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`resolveMaterialIndex`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#resolvematerialindex)

***

### restart()

> **restart**(): `this`

Defined in: [src/particle/particle-mesh-emitter-component.ts:115](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter-component.ts#L115)

#### Returns

`this`

***

### setColorAt()

> **setColorAt**(`index`, `color`): `this`

Defined in: [src/graphic/instanced-mesh-component.ts:100](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/instanced-mesh-component.ts#L100)

#### Parameters

##### index

`number`

##### color

[`Color4`](../../../math/color4/classes/Color4.md)

#### Returns

`this`

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`setColorAt`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#setcolorat)

***

### setCount()

> **setCount**(`count`): `this`

Defined in: [src/graphic/instanced-mesh-component.ts:84](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/instanced-mesh-component.ts#L84)

#### Parameters

##### count

`number`

#### Returns

`this`

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`setCount`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#setcount)

***

### setMaterialAt()

> **setMaterialAt**(`index`, `material`): `void`

Defined in: [src/graphic/graphic-component.ts:177](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L177)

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

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`setMaterialAt`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#setmaterialat)

***

### setMaterials()

> **setMaterials**(`materials`): `void`

Defined in: [src/graphic/graphic-component.ts:155](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/graphic-component.ts#L155)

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

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`setMaterials`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#setmaterials)

***

### setMatrices()

> **setMatrices**(`data`): `this`

Defined in: [src/graphic/instanced-mesh-component.ts:95](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/instanced-mesh-component.ts#L95)

批量写入（列主序平铺，长度必须是 16 的倍数）

#### Parameters

##### data

`Float32Array`

#### Returns

`this`

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`setMatrices`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#setmatrices)

***

### setMatrixAt()

> **setMatrixAt**(`index`, `matrix`): `this`

Defined in: [src/graphic/instanced-mesh-component.ts:89](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/graphic/instanced-mesh-component.ts#L89)

#### Parameters

##### index

`number`

##### matrix

[`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

#### Returns

`this`

#### Inherited from

[`InstancedMeshComponent`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md).[`setMatrixAt`](../../../graphic/instanced-mesh-component/classes/InstancedMeshComponent.md#setmatrixat)

***

### stop()

> **stop**(): `this`

Defined in: [src/particle/particle-mesh-emitter-component.ts:109](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter-component.ts#L109)

#### Returns

`this`

***

### update()

> **update**(`delta`): `void`

Defined in: [src/particle/particle-mesh-emitter-component.ts:77](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/particle/particle-mesh-emitter-component.ts#L77)

由 ParticleSystem 每帧调用

#### Parameters

##### delta

`number`

#### Returns

`void`
