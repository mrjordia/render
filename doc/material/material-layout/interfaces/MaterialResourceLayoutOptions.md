[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-layout](../README.md) / MaterialResourceLayoutOptions

# Interface: MaterialResourceLayoutOptions

Defined in: [src/material/material-layout.ts:432](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L432)

扩展 / 自定义资源布局的可见性选项。

## Properties

### defaultSamplerVisibility?

> `optional` **defaultSamplerVisibility?**: `number`

Defined in: [src/material/material-layout.ts:442](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L442)

binding 1 默认采样器可见阶段；省略时与 `samplerVisibility` 一致。

***

### includeDefaultSampler?

> `optional` **includeDefaultSampler?**: `boolean`

Defined in: [src/material/material-layout.ts:440](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L440)

是否声明 binding 1 默认共享采样器，默认 false。

***

### label?

> `optional` **label?**: `string`

Defined in: [src/material/material-layout.ts:444](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L444)

layout label（不参与签名）

***

### samplerVisibility?

> `optional` **samplerVisibility?**: `number`

Defined in: [src/material/material-layout.ts:438](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L438)

自定义采样器槽可见阶段，默认 FRAGMENT。

***

### textureVisibility?

> `optional` **textureVisibility?**: `number`

Defined in: [src/material/material-layout.ts:436](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L436)

自定义贴图槽可见阶段，默认 FRAGMENT。

***

### uniformVisibility?

> `optional` **uniformVisibility?**: `number`

Defined in: [src/material/material-layout.ts:434](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-layout.ts#L434)

binding 8 参数 UBO 可见阶段，默认 VERTEX | FRAGMENT。
