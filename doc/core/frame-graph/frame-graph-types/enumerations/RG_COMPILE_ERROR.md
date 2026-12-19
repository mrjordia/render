[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-types](../README.md) / RG\_COMPILE\_ERROR

# Enumeration: RG\_COMPILE\_ERROR

Defined in: [src/core/frame-graph/frame-graph-types.ts:206](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L206)

编译错误码。

## Enumeration Members

### CYCLE

> **CYCLE**: `"cycle"`

Defined in: [src/core/frame-graph/frame-graph-types.ts:216](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L216)

Pass 依赖存在环。

***

### DUPLICATE\_PASS

> **DUPLICATE\_PASS**: `"duplicate-pass"`

Defined in: [src/core/frame-graph/frame-graph-types.ts:210](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L210)

Pass 重复声明。

***

### DUPLICATE\_RESOURCE

> **DUPLICATE\_RESOURCE**: `"duplicate-resource"`

Defined in: [src/core/frame-graph/frame-graph-types.ts:208](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L208)

资源重复声明。

***

### UNKNOWN\_PASS\_AFTER

> **UNKNOWN\_PASS\_AFTER**: `"unknown-pass-after"`

Defined in: [src/core/frame-graph/frame-graph-types.ts:214](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L214)

`after` 引用了不存在的 Pass。

***

### UNKNOWN\_RESOURCE

> **UNKNOWN\_RESOURCE**: `"unknown-resource"`

Defined in: [src/core/frame-graph/frame-graph-types.ts:212](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-types.ts#L212)

引用了未声明的资源。
