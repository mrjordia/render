[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/hook/hook-registry](../README.md) / HookDedupeMode

# Type Alias: HookDedupeMode

> **HookDedupeMode** = `"none"` \| `"hook"` \| `"scene"`

Defined in: [src/core/hook/hook-registry.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L19)

钩子去重模式。

- `none`：每次派发都执行（默认）；
- `hook`：同一注册项每帧最多执行一次，用于同一相位被重复派发的防御；
- `scene`：同一「引擎 + 场景 + 名称」每帧最多执行一次，用于同一场景被多个视口渲染时
  避免同名逻辑重复执行（例如物理步进）。名称是逻辑钩子的标识，跨视口注册同一逻辑钩子时
  请显式传入相同的 `name`。
