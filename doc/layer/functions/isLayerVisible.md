[**luli.js API文档**](../../README.md)

***

[luli.js API文档](../../modules.md) / [layer](../README.md) / isLayerVisible

# Function: isLayerVisible()

> **isLayerVisible**(`objectMask`, `cameraMask`): `boolean`

Defined in: [src/layer.ts:99](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/layer.ts#L99)

判断对象层与相机层是否相交。

## Parameters

### objectMask

`number`

对象侧掩码

### cameraMask

`number`

相机侧掩码

## Returns

`boolean`

任一位相交返回 `true`

## Remarks

这是渲染、阴影与拾取共用的唯一可见性判定入口，避免各模块自行实现位运算导致语义漂移。
