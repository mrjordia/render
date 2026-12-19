[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/pass/post-chain-pass](../README.md) / resolvePostCamera

# Function: resolvePostCamera()

> **resolvePostCamera**(`viewport`): \{ `aspect`: `number`; `far`: `number`; `near`: `number`; `tanHalfFov`: `number`; \} \| `undefined`

Defined in: [src/core/pass/post-chain-pass.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/pass/post-chain-pass.ts#L57)

从视口解析后处理所需的相机参数。

- 只支持透视相机：正交相机的 NDC→视空间映射不同，交给 effect 自行降级；
- 相机实体缺少 `CAMERA` 组件、或 `aspect` 非法时返回 `undefined`。

## Parameters

### viewport

[`Viewport`](../../../viewport/classes/Viewport.md)

## Returns

\{ `aspect`: `number`; `far`: `number`; `near`: `number`; `tanHalfFov`: `number`; \} \| `undefined`
