[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-types](../README.md) / RGPostCamera

# Interface: RGPostCamera

Defined in: [src/core/frame-graph/frame-graph-types.ts:195](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L195)

后处理 Pass 需要的相机参数。

只保留**视空间重建**必需的四个量，避免 effect 依赖完整相机矩阵：
- `near` / `far`：深度线性化；
- `tanHalfFov`：由 NDC 还原视空间 x/y；
- `aspect`：宽高比（与 AO 分辨率无关）。

由 `PostChainPass` 每帧从 `viewport.camera` 解析并经 `RGPassIO.camera` 下发；
解析不到（正交相机 / 无相机）时为 `undefined`，消费方应自行降级。

## Properties

### aspect

> **aspect**: `number`

Defined in: [src/core/frame-graph/frame-graph-types.ts:199](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L199)

***

### far

> **far**: `number`

Defined in: [src/core/frame-graph/frame-graph-types.ts:197](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L197)

***

### near

> **near**: `number`

Defined in: [src/core/frame-graph/frame-graph-types.ts:196](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L196)

***

### tanHalfFov

> **tanHalfFov**: `number`

Defined in: [src/core/frame-graph/frame-graph-types.ts:198](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L198)
