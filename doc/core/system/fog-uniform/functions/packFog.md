[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/system/fog-uniform](../README.md) / packFog

# Function: packFog()

> **packFog**(`fog`, `out?`, `linearize?`): `Float32Array`

Defined in: [src/core/system/fog-uniform.ts:49](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/fog-uniform.ts#L49)

把雾配置规范化并打包为 fog UBO 数据（8 个 float）。

布局：
  [0..2] 雾色 rgb（0-1，按 0xRRGGBB 解析）
  [3]    启用标志（0/1）
  [4]    near（视图空间 Z，单位与世界一致）
  [5]    far（保证 far >= near + 1e-3）
  [6]    density（>= 0）
  [7]    类型：0 线性 / 1 FogExp2 / 2 经典指数

## Parameters

### fog

[`Nullable`](../../../../util/nullable/type-aliases/Nullable.md)\<[`FogConfig`](../../../scene/interfaces/FogConfig.md)\>

### out?

`Float32Array`\<`ArrayBufferLike`\>

可选复用数组（避免每帧分配），长度需为 [FOG\_UNIFORM\_FLOATS](../variables/FOG_UNIFORM_FLOATS.md)

### linearize?

`boolean` = `false`

是否把 sRGB 雾色转换为线性（新颜色管线为 true；保留 false 供纯函数测试）

## Returns

`Float32Array`
