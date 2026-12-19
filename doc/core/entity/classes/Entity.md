[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [core/entity](../README.md) / Entity

# Class: Entity

Defined in: [src/core/entity.ts:40](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L40)

场景实体（Ecs 中的节点 / 对象）。

## Remarks

每个实体自带一个 [TransformComponent](../../transform-component/classes/TransformComponent.md)，并可挂载多种 [Component](../../component/classes/Component.md)（每种类型最多一个）；
但每种图形子类共享同一个图形槽位，**最多承载一个 [GraphicComponent](../../../graphic/graphic-component/classes/GraphicComponent.md)**，多图形组合请使用父子实体。
支持父子层级（[Entity.add](#add)/[Entity.remove](#remove)），世界矩阵由 `TransformSystem` 每帧计算。
组件增删 / 子树增删会触发所属场景的结构版本号自增（`Scene.revision`）。

## Constructors

### Constructor

> **new Entity**(`name`): `Entity`

Defined in: [src/core/entity.ts:178](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L178)

#### Parameters

##### name

`string`

#### Returns

`Entity`

## Properties

### children

> **children**: `Entity`[] = `[]`

Defined in: [src/core/entity.ts:45](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L45)

***

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/core/entity.ts:46](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L46)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/entity.ts:42](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L42)

***

### name

> **name**: `string` = `'Entity'`

Defined in: [src/core/entity.ts:43](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L43)

***

### parent

> **parent**: `Entity` \| `null` = `null`

Defined in: [src/core/entity.ts:44](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L44)

***

### pickable

> **pickable**: `boolean` = `true`

Defined in: [src/core/entity.ts:56](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L56)

是否参与射线 / 交互查询（默认 `true`，按祖先链 AND 级联）。

#### Remarks

与 [enabled](#enabled) 正交：`enabled = false` 时整棵子树既不渲染也不可拾取；
`pickable = false` 只让整棵子树"看得见但点不到"（一整棵 gizmo 树只需在根节点关闭）。
由 `core/raycast` 读取：线性遍历时直接剪枝子树，索引路径上逐候选检查祖先链。

## Accessors

### layer

#### Get Signature

> **get** **layer**(): `number`

Defined in: [src/core/entity.ts:92](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L92)

渲染层索引快捷方式（`0 ~ 31`）。

##### Remarks

- 读取：掩码为单层时返回该层索引，多层或空掩码返回 `-1`；
- 写入：等价于 `layerMask = 1 << index`，非法索引告警并保持原值；
- 仅影响本实体上**未显式指定** `layerMask` 的图形组件。

##### Returns

`number`

#### Set Signature

> **set** **layer**(`index`): `void`

Defined in: [src/core/entity.ts:96](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L96)

##### Parameters

###### index

`number`

##### Returns

`void`

***

### layerMask

#### Get Signature

> **get** **layerMask**(): `number`

Defined in: [src/core/entity.ts:76](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L76)

渲染层掩码（32 位）。

##### Remarks

可组合多位表达"同时属于多个层"；`0` 表示该实体的非显式图形组件对所有相机都不可见。
读取时始终返回归一化后的 32 位无符号值。

##### Returns

`number`

#### Set Signature

> **set** **layerMask**(`value`): `void`

Defined in: [src/core/entity.ts:80](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L80)

##### Parameters

###### value

`number`

##### Returns

`void`

***

### ownerScene

#### Get Signature

> **get** **ownerScene**(): [`Scene`](../../scene/classes/Scene.md) \| `null`

Defined in: [src/core/entity.ts:160](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L160)

所属场景；未加入任何场景时为 null

##### Returns

[`Scene`](../../scene/classes/Scene.md) \| `null`

***

### position

#### Get Signature

> **get** **position**(): [`Vector3`](../../../math/vector3/classes/Vector3.md)

Defined in: [src/core/entity.ts:142](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L142)

##### Returns

[`Vector3`](../../../math/vector3/classes/Vector3.md)

***

### rotation

#### Get Signature

> **get** **rotation**(): [`Quaternion`](../../../math/quaternion/classes/Quaternion.md)

Defined in: [src/core/entity.ts:145](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L145)

##### Returns

[`Quaternion`](../../../math/quaternion/classes/Quaternion.md)

***

### scale

#### Get Signature

> **get** **scale**(): [`Vector3`](../../../math/vector3/classes/Vector3.md)

Defined in: [src/core/entity.ts:148](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L148)

##### Returns

[`Vector3`](../../../math/vector3/classes/Vector3.md)

***

### transformComponent

#### Get Signature

> **get** **transformComponent**(): [`TransformComponent`](../../transform-component/classes/TransformComponent.md)

Defined in: [src/core/entity.ts:155](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L155)

##### Returns

[`TransformComponent`](../../transform-component/classes/TransformComponent.md)

***

### worldMatrix

#### Get Signature

> **get** **worldMatrix**(): [`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

Defined in: [src/core/entity.ts:151](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L151)

##### Returns

[`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

## Methods

### add()

> **add**(`child`): `this`

Defined in: [src/core/entity.ts:262](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L262)

#### Parameters

##### child

`Entity`

#### Returns

`this`

***

### addComponent()

> **addComponent**(`component`): `this`

Defined in: [src/core/entity.ts:194](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L194)

挂载组件。

#### Parameters

##### component

[`Component`](../../component/classes/Component.md)

待挂载组件

#### Returns

`this`

当前实体，便于链式调用

#### Remarks

每种 [COMPONENT\_TYPE](../../../constant/enumerations/COMPONENT_TYPE.md) 最多一个组件；此外每个实体最多挂载一个
[GraphicComponent](../../../graphic/graphic-component/classes/GraphicComponent.md)（Mesh / Points / LOD / 实例化 / 粒子等所有图形子类共享该槽位）。
重复类型或再次添加图形组件会被忽略并输出警告；多图形组合请使用父子实体。

***

### bindOwnerScene()

> **bindOwnerScene**(`scene`): `void`

Defined in: [src/core/entity.ts:171](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L171)

绑定 / 解绑所属场景，并递归覆盖整棵子树。

**内部 API**：由 `Scene.add` / `Scene.remove` / `Entity.add` / `Entity.remove` 调用，
调用方负责随后触发一次 `Scene.invalidate()`（避免逐节点重复自增版本号）。
递归是必要的：子树可能来自另一个场景（跨场景移动实体），必须整体改绑。

#### Parameters

##### scene

[`Scene`](../../scene/classes/Scene.md) \| `null`

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [src/core/entity.ts:291](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L291)

递归销毁实体：子实体 → 组件资源 → 从父实体移除。

#### Returns

`void`

***

### forEachComponent()

> **forEachComponent**(`visitor`): `void`

Defined in: [src/core/entity.ts:248](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L248)

遍历本实体挂载的全部组件（不复制、不分配数组）。

#### Parameters

##### visitor

(`component`) => `void`

访问回调，按 `Map` 的插入顺序调用

#### Returns

`void`

#### Remarks

供需要"枚举所有组件"的通用查询使用（如射线粗相位的线性遍历路径）；
业务代码通常应按 [COMPONENT\_TYPE](../../../constant/enumerations/COMPONENT_TYPE.md) 用 [getComponent](#getcomponent) 精确取用。
遍历期间不得增删组件（`Map` 的迭代语义不保证此时的行为）。

***

### getComponent()

> **getComponent**\<`T`\>(`type`): `T` \| `null`

Defined in: [src/core/entity.ts:221](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L221)

#### Type Parameters

##### T

`T` *extends* [`Component`](../../component/classes/Component.md)

#### Parameters

##### type

[`COMPONENT_TYPE`](../../../constant/enumerations/COMPONENT_TYPE.md)

#### Returns

`T` \| `null`

***

### getComponentInHierarchy()

> **getComponentInHierarchy**\<`T`\>(`type`): `T` \| `null`

Defined in: [src/core/entity.ts:229](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L229)

沿当前实体到父链查找组件。
用于 glTF 多 primitive：Skeleton/Animation 挂在节点实体上，Mesh 挂在 primitive 子实体上。

#### Type Parameters

##### T

`T` *extends* [`Component`](../../component/classes/Component.md)

#### Parameters

##### type

[`COMPONENT_TYPE`](../../../constant/enumerations/COMPONENT_TYPE.md)

#### Returns

`T` \| `null`

***

### remove()

> **remove**(`child`): `this`

Defined in: [src/core/entity.ts:274](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L274)

#### Parameters

##### child

`Entity`

#### Returns

`this`

***

### removeComponent()

> **removeComponent**(`type`): `this`

Defined in: [src/core/entity.ts:252](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L252)

#### Parameters

##### type

[`COMPONENT_TYPE`](../../../constant/enumerations/COMPONENT_TYPE.md)

#### Returns

`this`

***

### setLayerRecursive()

> **setLayerRecursive**(`layer`): `this`

Defined in: [src/core/entity.ts:113](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L113)

递归设置本实体与整棵子树的层索引。

#### Parameters

##### layer

`number`

层索引（`0 ~ 31`）

#### Returns

`this`

当前实体，便于链式调用

#### Remarks

只修改各实体的 `layerMask`，不会覆盖图形组件显式指定的 `layerMask`；
不触发场景结构版本号、空间索引重建或管线重建。

***

### update()

> **update**(`delta`): `void`

Defined in: [src/core/entity.ts:286](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/entity.ts#L286)

#### Parameters

##### delta

`number`

#### Returns

`void`
