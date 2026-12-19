[**luli.js API文档**](../../../../../README.md)

***

[luli.js API文档](../../../../../modules.md) / [core/raycast/intersectors/intersect-utils](../README.md) / InstancePointSource

# Interface: InstancePointSource

Defined in: [src/core/raycast/intersectors/intersect-utils.ts:97](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/raycast/intersectors/intersect-utils.ts#L97)

结构性读取点的实例数据（`PointsGeometry` 提供）。

## Remarks

用结构类型探测而非 `instanceof`，使自定义点几何体只要实现这两个访问器即可复用
`BillboardPointIntersector`。

## Properties

### instanceCount

> `readonly` **instanceCount**: `number`

Defined in: [src/core/raycast/intersectors/intersect-utils.ts:98](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/raycast/intersectors/intersect-utils.ts#L98)

## Methods

### getInstancePositionAt()

> **getInstancePositionAt**(`index`, `out`): `boolean`

Defined in: [src/core/raycast/intersectors/intersect-utils.ts:99](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/raycast/intersectors/intersect-utils.ts#L99)

#### Parameters

##### index

`number`

##### out

[`Vector3`](../../../../../math/vector3/classes/Vector3.md)

#### Returns

`boolean`

***

### getInstanceSizeAt()

> **getInstanceSizeAt**(`index`): `number`

Defined in: [src/core/raycast/intersectors/intersect-utils.ts:100](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/raycast/intersectors/intersect-utils.ts#L100)

#### Parameters

##### index

`number`

#### Returns

`number`
