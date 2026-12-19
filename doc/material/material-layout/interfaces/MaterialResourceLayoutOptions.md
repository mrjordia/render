[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [material/material-layout](../README.md) / MaterialResourceLayoutOptions

# Interface: MaterialResourceLayoutOptions

Defined in: src/material/material-layout.ts:432

扩展 / 自定义资源布局的可见性选项。

## Properties

### defaultSamplerVisibility?

> `optional` **defaultSamplerVisibility?**: `number`

Defined in: src/material/material-layout.ts:442

binding 1 默认采样器可见阶段；省略时与 `samplerVisibility` 一致。

***

### includeDefaultSampler?

> `optional` **includeDefaultSampler?**: `boolean`

Defined in: src/material/material-layout.ts:440

是否声明 binding 1 默认共享采样器，默认 false。

***

### label?

> `optional` **label?**: `string`

Defined in: src/material/material-layout.ts:444

layout label（不参与签名）

***

### samplerVisibility?

> `optional` **samplerVisibility?**: `number`

Defined in: src/material/material-layout.ts:438

自定义采样器槽可见阶段，默认 FRAGMENT。

***

### textureVisibility?

> `optional` **textureVisibility?**: `number`

Defined in: src/material/material-layout.ts:436

自定义贴图槽可见阶段，默认 FRAGMENT。

***

### uniformVisibility?

> `optional` **uniformVisibility?**: `number`

Defined in: src/material/material-layout.ts:434

binding 8 参数 UBO 可见阶段，默认 VERTEX | FRAGMENT。
