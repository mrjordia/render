[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/raycast/intersector-registry](../README.md) / IntersectorRegistry

# Class: IntersectorRegistry

Defined in: [src/core/raycast/intersector-registry.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersector-registry.ts#L33)

相交器注册表（射线体系的扩展点）。

## Remarks

**为什么用拓扑而不是 `COMPONENT_TYPE` 作主键**：组件类型枚举只是 ECS 的槽位键
（`base-line-component` 甚至复用了 `COMPONENT_TYPE.MESH`），无法表达"顶点如何组成图元"；
而 `AbstractMaterial.topology` 是每个材质族都必须实现的抽象成员，且已驱动真实渲染管线，
判定口径与画法因此天然一致。

解析顺序：**组件类型 → 几何构造函数（含原型链）→ 图元拓扑**；
任一层返回非 `null` 即停止，全部未命中由 `Raycaster` 落到包围体兜底。

注册表是**实例级**的（`raycaster.intersectors`），不提供模块级可写单例，
避免多引擎 / 多测试之间互相污染。

## Constructors

### Constructor

> **new IntersectorRegistry**(): `IntersectorRegistry`

#### Returns

`IntersectorRegistry`

## Accessors

### revision

#### Get Signature

> **get** **revision**(): `number`

Defined in: [src/core/raycast/intersector-registry.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersector-registry.ts#L42)

变更版本号；`Raycaster` 据此丢弃按组件缓存的解析结果

##### Returns

`number`

## Methods

### clear()

> **clear**(): `this`

Defined in: [src/core/raycast/intersector-registry.ts:113](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersector-registry.ts#L113)

清空全部注册（内置相交器也会被移除）

#### Returns

`this`

***

### registerByComponent()

> **registerByComponent**(`type`, `factory`, `priority?`): `this`

Defined in: [src/core/raycast/intersector-registry.ts:77](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersector-registry.ts#L77)

按组件类型注册（最高优先层，用于覆盖特定组件的判定方式）。

#### Parameters

##### type

[`COMPONENT_TYPE`](../../../../constant/enumerations/COMPONENT_TYPE.md)

组件类型

##### factory

[`IntersectorFactory`](../../ray-intersector/type-aliases/IntersectorFactory.md)

相交器工厂

##### priority?

`number` = `0`

优先级（默认 0）

#### Returns

`this`

自身，支持链式调用

***

### registerByGeometry()

> **registerByGeometry**(`ctor`, `factory`, `priority?`): `this`

Defined in: [src/core/raycast/intersector-registry.ts:65](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersector-registry.ts#L65)

按几何构造函数注册（优先级高于拓扑；子类沿原型链匹配）。

#### Parameters

##### ctor

[`GeometryConstructor`](../type-aliases/GeometryConstructor.md)

几何体构造函数

##### factory

[`IntersectorFactory`](../../ray-intersector/type-aliases/IntersectorFactory.md)

相交器工厂

##### priority?

`number` = `0`

优先级（默认 0）

#### Returns

`this`

自身，支持链式调用

***

### registerByTopology()

> **registerByTopology**(`topology`, `factory`, `priority?`): `this`

Defined in: [src/core/raycast/intersector-registry.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersector-registry.ts#L53)

按图元拓扑注册（最低优先层，覆盖网格 / 线 / 原始点等通用情况）。

#### Parameters

##### topology

[`TOPOLOGY`](../../../../constant/enumerations/TOPOLOGY.md)

图元拓扑

##### factory

[`IntersectorFactory`](../../ray-intersector/type-aliases/IntersectorFactory.md)

相交器工厂

##### priority?

`number` = `0`

优先级（越大越先命中，默认 0）

#### Returns

`this`

自身，支持链式调用

***

### resolve()

> **resolve**(`target`): [`RayIntersector`](../../ray-intersector/interfaces/RayIntersector.md) \| `null`

Defined in: [src/core/raycast/intersector-registry.ts:126](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersector-registry.ts#L126)

解析目标应使用的相交器。

#### Parameters

##### target

[`IntersectTarget`](../../ray-intersector/interfaces/IntersectTarget.md)

目标描述（组件 + 几何体 + 材质）

#### Returns

[`RayIntersector`](../../ray-intersector/interfaces/RayIntersector.md) \| `null`

相交器；三层均未命中返回 `null`

***

### unregisterByComponent()

> **unregisterByComponent**(`type`, `factory?`): `this`

Defined in: [src/core/raycast/intersector-registry.ts:108](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersector-registry.ts#L108)

注销按组件类型注册的相交器。

#### Parameters

##### type

[`COMPONENT_TYPE`](../../../../constant/enumerations/COMPONENT_TYPE.md)

组件类型

##### factory?

[`IntersectorFactory`](../../ray-intersector/type-aliases/IntersectorFactory.md)

指定则只移除该工厂；省略则清空该键全部注册

#### Returns

`this`

自身，支持链式调用

***

### unregisterByGeometry()

> **unregisterByGeometry**(`ctor`, `factory?`): `this`

Defined in: [src/core/raycast/intersector-registry.ts:98](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersector-registry.ts#L98)

注销按几何构造函数注册的相交器。

#### Parameters

##### ctor

[`GeometryConstructor`](../type-aliases/GeometryConstructor.md)

几何体构造函数

##### factory?

[`IntersectorFactory`](../../ray-intersector/type-aliases/IntersectorFactory.md)

指定则只移除该工厂；省略则清空该键全部注册

#### Returns

`this`

自身，支持链式调用

***

### unregisterByTopology()

> **unregisterByTopology**(`topology`, `factory?`): `this`

Defined in: [src/core/raycast/intersector-registry.ts:88](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersector-registry.ts#L88)

注销按拓扑注册的相交器。

#### Parameters

##### topology

[`TOPOLOGY`](../../../../constant/enumerations/TOPOLOGY.md)

图元拓扑

##### factory?

[`IntersectorFactory`](../../ray-intersector/type-aliases/IntersectorFactory.md)

指定则只移除该工厂；省略则清空该键全部注册

#### Returns

`this`

自身，支持链式调用

***

### createDefault()

> `static` **createDefault**(): `IntersectorRegistry`

Defined in: [src/core/raycast/intersector-registry.ts:150](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/raycast/intersector-registry.ts#L150)

创建带内置相交器的默认注册表。

#### Returns

`IntersectorRegistry`

新的注册表实例

#### Remarks

内置六项：五类拓扑（三角形列表 / 三角带 / 线段列表 / 折线 / 点）各一个，
外加 **billboard 点的几何级覆盖**——它的绘制拓扑是 `TRIANGLE_LIST`（以 quad 绘制），
语义却是"实例位置 + 尺寸"，只按拓扑分发会被误当成网格求交。
