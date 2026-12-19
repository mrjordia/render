[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-shadow](../README.md) / MaterialShadowShaderSource

# Interface: MaterialShadowShaderSource

Defined in: [src/material/material-shadow.ts:73](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-shadow.ts#L73)

材质向阴影 Pass 暴露的自定义阴影着色器来源。

## Remarks

由 `AbstractMaterial.getShadowShaderSource()` 返回；`null` 表示使用引擎标准阴影管线。
`signature` 必须覆盖所有影响阴影 WGSL / 管线状态的输入（shader 源码、defines 等），
阴影 Pass 会将其纳入管线缓存键，签名变化时自动重建阴影管线。

## Properties

### defines

> `readonly` **defines**: readonly `string`[]

Defined in: [src/material/material-shadow.ts:81](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-shadow.ts#L81)

额外阴影 define（会与几何能力自动 define 合并去重）

***

### fragmentShader?

> `readonly` `optional` **fragmentShader?**: `string`

Defined in: [src/material/material-shadow.ts:79](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-shadow.ts#L79)

自定义阴影片元源码；省略时无片元阶段

***

### signature

> `readonly` **signature**: `string`

Defined in: [src/material/material-shadow.ts:75](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-shadow.ts#L75)

阴影着色器签名（进入阴影 Pass 管线缓存键）

***

### vertexShader?

> `readonly` `optional` **vertexShader?**: `string`

Defined in: [src/material/material-shadow.ts:77](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-shadow.ts#L77)

自定义阴影顶点源码；省略时阴影 Pass 回退到标准阴影顶点
