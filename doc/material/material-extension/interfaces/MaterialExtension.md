[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-extension](../README.md) / MaterialExtension

# Interface: MaterialExtension\<TState\>

Defined in: [src/material/material-extension.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L62)

材质扩展定义（挂载到 `MeshBasicMaterial` / `MeshLambertMaterial` / `MeshStandardMaterial`）。

## Remarks

定义对象在 `addExtension()` 后视为**不可变**；修改 `globals` / 钩子代码 / defines / schema
需要移除后重新添加。每材质的运行时状态（uniform 值、贴图引用、自定义 state）由引擎维护。

命名与资源约定（冻结）：
- `name` 在单个材质内唯一；非法字符在生成 WGSL 标识符时归一化为 `_`，归一化后冲突的扩展会被拒绝；
- `uniforms` 字段名与 `textures` 贴图名在材质内全局唯一，多个扩展不得重名（冲突时拒绝新扩展）；
- 钩子代码以函数体形式提供（需自行 `return`），参数名由 `MATERIAL_HOOKS[hookName].paramName` 定义，
  引擎包装为唯一函数名 `ext_<safeName>_<hookName>`；
- 生成的 WGSL 绑定：
  - uniform UBO 位于 group 3 binding 8，结构体 `MaterialExtensionParams`，变量 `materialExtensionParams`，
    字段按声明的 `uniforms` schema 命名；
  - 自定义贴图位于 binding 9..12，变量名 = 贴图名；声明自定义采样器时采样器变量 = `<贴图名>Sampler`，
    否则使用默认采样器变量 `textureSampler`（binding 1）；
- `globals` 代码中定义的函数 / 常量名由扩展作者负责避免与引擎符号及其他扩展冲突；
- 扩展钩子函数按 `priority` 升序执行（数值越小越先执行），相同优先级按注册顺序；
- 顶点位移与片元 discard 不会改变 `ShadowPass` 投影几何与 CPU 射线拾取；
  `MaterialExtension` 不提供阴影覆盖（需要匹配阴影时请使用 `ShaderMaterial.shadow`）。

## Type Parameters

### TState

`TState` = `unknown`

可选每材质状态类型（通过 `createState` 创建、`cloneState` 复制）

## Properties

### cloneState?

> `optional` **cloneState?**: (`state`) => `TState`

Defined in: [src/material/material-extension.ts:88](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L88)

克隆扩展状态（可选；省略时克隆材质与源材质共享同一 state 引用）

#### Parameters

##### state

`TState`

#### Returns

`TState`

***

### createState?

> `optional` **createState?**: () => `TState`

Defined in: [src/material/material-extension.ts:86](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L86)

创建每材质独立状态（可选；省略时 state 为 undefined）

#### Returns

`TState`

***

### defines?

> `readonly` `optional` **defines?**: readonly `string`[]

Defined in: [src/material/material-extension.ts:68](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L68)

额外 shader define（存在性开关，必须是合法 WGSL/预处理器标识符）

***

### fragment?

> `readonly` `optional` **fragment?**: `Partial`\<`Record`\<[`MaterialFragmentHookName`](../../material-hooks/type-aliases/MaterialFragmentHookName.md), `string`\>\>

Defined in: [src/material/material-extension.ts:84](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L84)

片元钩子实现（键为 [MaterialFragmentHookName](../../material-hooks/type-aliases/MaterialFragmentHookName.md)，值为函数体 WGSL）。
当前材质不支持的钩子会告警并忽略。

***

### globals?

> `readonly` `optional` **globals?**: `string`

Defined in: [src/material/material-extension.ts:74](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L74)

扩展辅助 WGSL 代码（辅助函数 / 常量 / 结构体；插入在钩子函数之前）

***

### name

> `readonly` **name**: `string`

Defined in: [src/material/material-extension.ts:64](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L64)

扩展名称（单材质内唯一，用于 `getExtension` / `removeExtension`）

***

### onAttach?

> `optional` **onAttach?**: (`state`, `context`) => `void`

Defined in: [src/material/material-extension.ts:90](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L90)

扩展成功挂载回调（克隆材质时对新材质同样触发）

#### Parameters

##### state

`TState`

##### context

[`MaterialExtensionLifecycleContext`](MaterialExtensionLifecycleContext.md)

#### Returns

`void`

***

### onDetach?

> `optional` **onDetach?**: (`state`, `context`) => `void`

Defined in: [src/material/material-extension.ts:92](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L92)

扩展移除 / 材质销毁前回调

#### Parameters

##### state

`TState`

##### context

[`MaterialExtensionLifecycleContext`](MaterialExtensionLifecycleContext.md)

#### Returns

`void`

***

### priority?

> `readonly` `optional` **priority?**: `number`

Defined in: [src/material/material-extension.ts:66](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L66)

执行优先级（默认 0；数值越小越先执行）

***

### textures?

> `readonly` `optional` **textures?**: `Readonly`\<`Record`\<`string`, [`MaterialTextureDecl`](../../material-schema/interfaces/MaterialTextureDecl.md)\>\>

Defined in: [src/material/material-extension.ts:72](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L72)

扩展自定义贴图声明（最多 4 个，binding 9..12；自定义采样器 binding 13..16）

***

### uniforms?

> `readonly` `optional` **uniforms?**: `Readonly`\<`Record`\<`string`, [`MaterialUniformFieldDecl`](../../material-schema/interfaces/MaterialUniformFieldDecl.md)\>\>

Defined in: [src/material/material-extension.ts:70](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L70)

扩展 uniform 声明（合并写入 group 3 binding 8 的独立 UBO）

***

### vertex?

> `readonly` `optional` **vertex?**: `Partial`\<`Record`\<[`MaterialVertexHookName`](../../material-hooks/type-aliases/MaterialVertexHookName.md), `string`\>\>

Defined in: [src/material/material-extension.ts:79](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-extension.ts#L79)

顶点钩子实现（键为 [MaterialVertexHookName](../../material-hooks/type-aliases/MaterialVertexHookName.md)，值为函数体 WGSL）。
当前材质不支持的钩子会告警并忽略。
