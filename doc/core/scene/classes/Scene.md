[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [core/scene](../README.md) / Scene

# Class: Scene

Defined in: [src/core/scene.ts:81](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/scene.ts#L81)

场景：实体树的根容器，并持有全局配置（雾 / 环境 IBL / 天空盒）。

## Remarks

通过 [Scene.add](#add)/[Scene.remove](#remove) 管理根实体，[Scene.queryEntities](#queryentities) 支持按名称 / 组件检索。
结构变化（实体 / 组件增删）会自增 `revision`，供按结构建缓存的消费者（如空间索引）判断是否重建。
空间索引为 opt-in，见 [Scene.createSpatialIndex](#createspatialindex)。

## Example

```ts
const scene = new Scene({ fog: { type: FOG_TYPE.LINEAR, color: 0x000000, near: 10, far: 100, density: null } });
const root = new Entity('root');
scene.add(root);
```

## Constructors

### Constructor

> **new Scene**(`config?`): `Scene`

Defined in: [src/core/scene.ts:167](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/scene.ts#L167)

#### Parameters

##### config?

`Partial`\<[`SceneConfig`](../interfaces/SceneConfig.md)\> = `{}`

#### Returns

`Scene`

## Properties

### config

> **config**: `Required`\<[`SceneConfig`](../interfaces/SceneConfig.md)\>

Defined in: [src/core/scene.ts:82](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/scene.ts#L82)

## Accessors

### raycaster

#### Get Signature

> **get** **raycaster**(): [`Raycaster`](../../raycast/raycaster/classes/Raycaster.md)

Defined in: [src/core/scene.ts:157](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/scene.ts#L157)

当前射线查询器（**懒创建**，使用默认选项）。

##### Remarks

懒创建使"没用到拾取"的场景零开销；需要自定义默认选项时先调 [createRaycaster](#createraycaster)。

##### Returns

[`Raycaster`](../../raycast/raycaster/classes/Raycaster.md)

***

### revision

#### Get Signature

> **get** **revision**(): `number`

Defined in: [src/core/scene.ts:95](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/scene.ts#L95)

结构版本号（只读）

##### Returns

`number`

***

### rootEntities

#### Get Signature

> **get** **rootEntities**(): [`Entity`](../../entity/classes/Entity.md)[]

Defined in: [src/core/scene.ts:177](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/scene.ts#L177)

##### Returns

[`Entity`](../../entity/classes/Entity.md)[]

***

### spatialIndex

#### Get Signature

> **get** **spatialIndex**(): [`SpatialIndex`](../../spatial/spatial-index/classes/SpatialIndex.md) \| `null`

Defined in: [src/core/scene.ts:113](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/scene.ts#L113)

##### Returns

[`SpatialIndex`](../../spatial/spatial-index/classes/SpatialIndex.md) \| `null`

## Methods

### add()

> **add**(`entity`, `parent?`): `this`

Defined in: [src/core/scene.ts:179](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/scene.ts#L179)

#### Parameters

##### entity

[`Entity`](../../entity/classes/Entity.md)

##### parent?

[`Entity`](../../entity/classes/Entity.md)

#### Returns

`this`

***

### clear()

> **clear**(): `this`

Defined in: [src/core/scene.ts:256](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/scene.ts#L256)

#### Returns

`this`

***

### createRaycaster()

> **createRaycaster**(`options?`): [`Raycaster`](../../raycast/raycaster/classes/Raycaster.md)

Defined in: [src/core/scene.ts:145](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/scene.ts#L145)

创建（或替换）射线查询器。

#### Parameters

##### options?

[`RaycastOptions`](../../raycast/raycast-options/interfaces/RaycastOptions.md)

默认查询选项（可被单次调用覆盖）

#### Returns

[`Raycaster`](../../raycast/raycaster/classes/Raycaster.md)

新建的查询器

#### Remarks

与 [createSpatialIndex](#createspatialindex) 对称：都属于"场景级查询加速 / 服务"，由场景拥有生命周期。
已有实例会被 `destroy()` 后替换。注册自定义相交器请使用 `scene.raycaster.intersectors`。

***

### createSpatialIndex()

> **createSpatialIndex**(`options?`): [`SpatialIndex`](../../spatial/spatial-index/classes/SpatialIndex.md)

Defined in: [src/core/scene.ts:122](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/scene.ts#L122)

创建（或替换）空间索引。

**opt-in**：默认不创建 —— 对 <1k 物体的场景，构建 + 维护成本高于线性遍历

#### Parameters

##### options?

[`SpatialIndexOptions`](../../spatial/spatial-index/interfaces/SpatialIndexOptions.md)

#### Returns

[`SpatialIndex`](../../spatial/spatial-index/classes/SpatialIndex.md)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/core/scene.ts:270](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/scene.ts#L270)

#### Returns

`void`

***

### destroyRaycaster()

> **destroyRaycaster**(): `void`

Defined in: [src/core/scene.ts:162](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/scene.ts#L162)

#### Returns

`void`

***

### destroySpatialIndex()

> **destroySpatialIndex**(): `void`

Defined in: [src/core/scene.ts:128](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/scene.ts#L128)

#### Returns

`void`

***

### getEntityById()

> **getEntityById**(`id`): [`Entity`](../../entity/classes/Entity.md) \| `null`

Defined in: [src/core/scene.ts:252](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/scene.ts#L252)

#### Parameters

##### id

`string`

#### Returns

[`Entity`](../../entity/classes/Entity.md) \| `null`

***

### invalidate()

> **invalidate**(): `this`

Defined in: [src/core/scene.ts:105](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/scene.ts#L105)

手动通知"结构已变化"。

正常路径已由 `Scene.add/remove/clear/destroy` 与 `Entity.addComponent/removeComponent/
add/remove/destroy` 自动触发；此方法仅用于无法被这些钩子覆盖的场景。

#### Returns

`this`

***

### queryEntities()

> **queryEntities**(`options`): [`Entity`](../../entity/classes/Entity.md)[]

Defined in: [src/core/scene.ts:229](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/scene.ts#L229)

#### Parameters

##### options

[`EntityQueryOptions`](../../entity/interfaces/EntityQueryOptions.md)

#### Returns

[`Entity`](../../entity/classes/Entity.md)[]

***

### remove()

> **remove**(`entity`): `this`

Defined in: [src/core/scene.ts:204](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/scene.ts#L204)

#### Parameters

##### entity

[`Entity`](../../entity/classes/Entity.md)

#### Returns

`this`
