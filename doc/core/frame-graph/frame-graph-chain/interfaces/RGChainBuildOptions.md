[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-chain](../README.md) / RGChainBuildOptions

# Interface: RGChainBuildOptions

Defined in: [src/core/frame-graph/frame-graph-chain.ts:68](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L68)

后处理链构建选项。

## Properties

### effects

> **effects**: readonly [`RGPostEffect`](RGPostEffect.md)[]

Defined in: [src/core/frame-graph/frame-graph-chain.ts:77](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L77)

效果列表（按数组顺序执行）。

***

### externalResources?

> `optional` **externalResources?**: readonly [`RGTextureDesc`](../../frame-graph-types/interfaces/RGTextureDesc.md)[]

Defined in: [src/core/frame-graph/frame-graph-chain.ts:85](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L85)

额外的**外部**资源声明（例如 `scene.depth`）。

由 `PostChainPass` 根据实际可用性注入；`ctx.hasInput()` 据此判断。

***

### height

> **height**: `number`

Defined in: [src/core/frame-graph/frame-graph-chain.ts:75](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L75)

***

### input

> **input**: `string`

Defined in: [src/core/frame-graph/frame-graph-chain.ts:70](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L70)

链输入资源名（通常是 `scene.color`）。

***

### inputFormat?

> `optional` **inputFormat?**: `string`

Defined in: [src/core/frame-graph/frame-graph-chain.ts:72](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L72)

链输入资源的格式（用于字节估算；默认 `POST_CHAIN_FORMAT`）。

***

### prefix?

> `optional` **prefix?**: `string`

Defined in: [src/core/frame-graph/frame-graph-chain.ts:79](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L79)

输出资源名前缀，默认 `post`（最终资源为 `<prefix>.<i>.out`）。

***

### prepasses?

> `optional` **prepasses?**: readonly ([`RGPassDesc`](../../frame-graph-types/interfaces/RGPassDesc.md) & `object`)[]

Defined in: [src/core/frame-graph/frame-graph-chain.ts:94](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L94)

链开始前的**前置 Pass**（S4：MSAA 深度解析）。

用于「把外部资源转换成 effect 需要的形态」——例如把多采样深度
解析成单采样 `r32float`。前置 Pass 按数组顺序排在所有 effect Pass 之前。

***

### preResources?

> `optional` **preResources?**: readonly [`RGTextureDesc`](../../frame-graph-types/interfaces/RGTextureDesc.md)[]

Defined in: [src/core/frame-graph/frame-graph-chain.ts:102](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L102)

前置 Pass 产出的**瞬态资源声明**（S4）。

与 `externalResources` 的区别：这里声明的是链内 transient，
会参与别名规划；名字必须由 effect 通过 `hasInput()` 能识别
（深度解析即复用 `scene.depth` 这个逻辑名）。

***

### unavailableInputs?

> `optional` **unavailableInputs?**: readonly `string`[]

Defined in: [src/core/frame-graph/frame-graph-chain.ts:87](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L87)

不可用的外部输入名（`hasInput()` 返回 false）。

***

### width

> **width**: `number`

Defined in: [src/core/frame-graph/frame-graph-chain.ts:74](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-chain.ts#L74)

「全分辨率」基准尺寸。
