[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [core/scene](../README.md) / SceneConfig

# Interface: SceneConfig

Defined in: [src/core/scene.ts:45](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/scene.ts#L45)

场景配置。

## Properties

### background?

> `optional` **background?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`SceneBackground`](../type-aliases/SceneBackground.md)\>

Defined in: [src/core/scene.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/scene.ts#L55)

天空盒；`null` = 不画（保留清屏色）。

***

### environment?

> `optional` **environment?**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`Environment`](../../../environment/environment/classes/Environment.md)\>

Defined in: [src/core/scene.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/scene.ts#L53)

全局环境：`null` = 不启用（既有示例零变化）。

由 `EnvironmentRegistry` 生成；材质侧还需 `useEnvironment = true` 才会使用。

***

### environmentRotation?

> `optional` **environmentRotation?**: `number`

Defined in: [src/core/scene.ts:62](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/scene.ts#L62)

环境（IBL + 天空）绕 +Y 的旋转弧度。默认 0。

只影响**采样方向**（SH / specular cube / 天空），不重新预过滤：
同一份 `Environment` 可被不同场景以不同朝向使用。

***

### fog

> **fog**: [`Nullable`](../../../util/nullable/type-aliases/Nullable.md)\<[`FogConfig`](FogConfig.md)\>

Defined in: [src/core/scene.ts:47](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/scene.ts#L47)

雾配置；null 表示无雾
