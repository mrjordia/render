[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [environment/environment](../README.md) / buildEnvironmentFromEquirect

# Function: buildEnvironmentFromEquirect()

> **buildEnvironmentFromEquirect**(`source`, `options?`, `key?`): [`Environment`](../classes/Environment.md)

Defined in: [src/environment/environment.ts:143](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/environment/environment.ts#L143)

由 equirect 线性数据构建环境（CPU 预过滤 + 上传）。

成本（默认 64² / 5 mips）：SH9 + 预过滤合计约 1M 次采样，量级 ~100ms；
一次构建、可跨材质/场景共享，适合放在加载阶段而不是每帧。

## Parameters

### source

[`EquirectSource`](../interfaces/EquirectSource.md)

### options?

[`EnvironmentBuildOptions`](../interfaces/EnvironmentBuildOptions.md) = `{}`

### key?

`string`

## Returns

[`Environment`](../classes/Environment.md)
