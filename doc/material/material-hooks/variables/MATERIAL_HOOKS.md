[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-hooks](../README.md) / MATERIAL\_HOOKS

# Variable: MATERIAL\_HOOKS

> `const` **MATERIAL\_HOOKS**: `Readonly`\<`Record`\<[`MaterialHookName`](../type-aliases/MaterialHookName.md), [`MaterialHookContract`](../interfaces/MaterialHookContract.md)\>\>

Defined in: [src/material/material-hooks.ts:77](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-hooks.ts#L77)

材质扩展钩子契约表（冻结）。

## Remarks

内置 `basic` / `lambert` / `standard` WGSL 模板在约定位置通过 `#ifdef <define>` 条件调用
`<functionName>`；未启用任何扩展时这些块会被预处理器移除，不产生额外函数调用。

`MaterialExtension` 组合器启用某钩子时负责：
1. 生成与 [MaterialHookContract.wgslSignature](../interfaces/MaterialHookContract.md#wgslsignature) 匹配的组合函数 `<functionName>`，
   在该函数内部按扩展优先级依次调用各扩展的钩子实现；
2. 将 [MaterialHookContract.define](../interfaces/MaterialHookContract.md#define) 加入 shader define 集合；
3. 保证组合函数可访问扩展声明的 uniform / 贴图绑定（binding 8..16）。

钩子函数只允许修改约定参数并返回；不得读写引擎私有全局状态或依赖未声明的绑定。
顶点位移 / 片元 discard 不会改变 `ShadowPass` 的投影几何与基于 CPU 几何的射线拾取。
