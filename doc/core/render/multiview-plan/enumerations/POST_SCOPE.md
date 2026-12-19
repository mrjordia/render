[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/render/multiview-plan](../README.md) / POST\_SCOPE

# Enumeration: POST\_SCOPE

Defined in: [src/core/render/multiview-plan.ts:110](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/render/multiview-plan.ts#L110)

首期只实现 `NONE` 与 `VIEW`；`GROUP` 为后续（组级后处理链）预留。

## Enumeration Members

### GROUP

> **GROUP**: `"group"`

Defined in: [src/core/render/multiview-plan.ts:116](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/render/multiview-plan.ts#L116)

后处理作用于整个共享组（预留，尚未实现）。

***

### NONE

> **NONE**: `"none"`

Defined in: [src/core/render/multiview-plan.ts:112](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/render/multiview-plan.ts#L112)

无后处理。

***

### VIEW

> **VIEW**: `"view"`

Defined in: [src/core/render/multiview-plan.ts:114](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/render/multiview-plan.ts#L114)

后处理只作用于该视口（当前唯一可用的后处理形式）。
