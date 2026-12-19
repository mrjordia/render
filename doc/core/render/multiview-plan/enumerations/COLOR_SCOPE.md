[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/multiview-plan](../README.md) / COLOR\_SCOPE

# Enumeration: COLOR\_SCOPE

Defined in: [src/core/render/multiview-plan.ts:97](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L97)

说明共享模式下只能有一套 `exposure / toneMapping / dither / hdrFormat / outputColorSpace`，
因此共享成立时等价于「组级颜色」，否则为「视图级颜色」。

## Enumeration Members

### AUTO

> **AUTO**: `"auto"`

Defined in: [src/core/render/multiview-plan.ts:99](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L99)

自动：共享时组级，否则视图级。

***

### GROUP

> **GROUP**: `"group"`

Defined in: [src/core/render/multiview-plan.ts:101](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L101)

组级：要求所有 Canvas 输出视口输出参数一致；不一致则退出共享。

***

### VIEW

> **VIEW**: `"view"`

Defined in: [src/core/render/multiview-plan.ts:103](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L103)

视图级：每个视口按自身配置输出 → 无法共享场景目标。
