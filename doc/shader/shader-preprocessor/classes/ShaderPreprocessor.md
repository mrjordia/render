[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [shader/shader-preprocessor](../README.md) / ShaderPreprocessor

# Class: ShaderPreprocessor

Defined in: [src/shader/shader-preprocessor.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/shader/shader-preprocessor.ts#L22)

着色器预处理器：轻量文本预处理并生成最终 WGSL 源码（不是完整 WGSL 宏系统）。

## Remarks

仅支持以下指令与替换（内置材质、`MaterialExtension` 与 `ShaderMaterial` 共用同一子集）：
- `#include "path"`：从 [ShaderLibrary](../../shader-library/classes/ShaderLibrary.md) 获取源文并内联（同一路径在一次处理中只包含一次）；
- `#ifdef NAME` / `#else` / `#endif`：按 define 集合启用分支，支持嵌套栈；
  不支持 `#ifndef`、`#elif`、`#define`、表达式与函数宏；
- `#{key}`：通过 [ShaderPublic](../../shader-public/classes/ShaderPublic.md) 替换为绑定 / 常量 / location 等数值，缺失键按 0 替换并告警。

自定义 / 扩展材质不得依赖未列出的预处理语法；需要常量表达式时在 TS 侧拼接或使用占位符。

## Constructors

### Constructor

> **new ShaderPreprocessor**(): `ShaderPreprocessor`

#### Returns

`ShaderPreprocessor`

## Methods

### process()

> `static` **process**(`source`, `defines?`, `shaderPublic?`): `string`

Defined in: [src/shader/shader-preprocessor.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/shader/shader-preprocessor.ts#L36)

#### Parameters

##### source

`string`

##### defines?

[`ShaderDefineSet`](../type-aliases/ShaderDefineSet.md) = `...`

##### shaderPublic?

[`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`ShaderPublic`](../../shader-public/classes/ShaderPublic.md)\> = `null`

#### Returns

`string`
