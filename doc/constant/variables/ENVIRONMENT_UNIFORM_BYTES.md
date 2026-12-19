[**luli.js API文档**](../../README.md)

***

[luli.js API文档](../../modules.md) / [constant](../README.md) / ENVIRONMENT\_UNIFORM\_BYTES

# Variable: ENVIRONMENT\_UNIFORM\_BYTES

> `const` **ENVIRONMENT\_UNIFORM\_BYTES**: `160` = `160`

Defined in: [src/constant.ts:489](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/constant.ts#L489)

`EnvironmentUniform` 字节数：`sh: array<vec4f, 9>`（144B）+ `params: vec4f`（16B）。

`params = (intensity, specularMipCount, flags, rotation)`；
flags bit0 = 有 specular cube、bit1 = 有 SH9。
