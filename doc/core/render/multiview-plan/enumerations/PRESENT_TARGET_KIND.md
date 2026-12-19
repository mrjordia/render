[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/render/multiview-plan](../README.md) / PRESENT\_TARGET\_KIND

# Enumeration: PRESENT\_TARGET\_KIND

Defined in: [src/core/render/multiview-plan.ts:28](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/render/multiview-plan.ts#L28)

最终输出目标形态。

## Enumeration Members

### CANVAS

> **CANVAS**: `"canvas"`

Defined in: [src/core/render/multiview-plan.ts:32](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/render/multiview-plan.ts#L32)

输出到 Canvas。

***

### NONE

> **NONE**: `"none"`

Defined in: [src/core/render/multiview-plan.ts:30](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/render/multiview-plan.ts#L30)

无需 OutputPass（材质已直接编码，或无线可输出）。

***

### OUTPUT\_TARGET

> **OUTPUT\_TARGET**: `"output-target"`

Defined in: [src/core/render/multiview-plan.ts:36](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/render/multiview-plan.ts#L36)

输出到 `outputTarget`。

***

### RENDER\_TARGET

> **RENDER\_TARGET**: `"render-target"`

Defined in: [src/core/render/multiview-plan.ts:34](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/render/multiview-plan.ts#L34)

输出到 `renderTarget`（无后处理时即为最终目标）。
