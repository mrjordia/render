[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/multiview-plan](../README.md) / SHARE\_FALLBACK\_REASON

# Enumeration: SHARE\_FALLBACK\_REASON

Defined in: [src/core/render/multiview-plan.ts:53](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L53)

未共享的原因（诊断用）。

## Enumeration Members

### COLOR\_SCOPE\_VIEW

> **COLOR\_SCOPE\_VIEW**: `"color-scope-view"`

Defined in: [src/core/render/multiview-plan.ts:79](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L79)

`colorScope = view`：颜色按视图独立，无法共享场景目标。

***

### EMPTY\_SIZE

> **EMPTY\_SIZE**: `"empty-size"`

Defined in: [src/core/render/multiview-plan.ts:73](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L73)

Canvas 像素尺寸 <= 0。

***

### HDR\_UNSUPPORTED

> **HDR\_UNSUPPORTED**: `"hdr-unsupported"`

Defined in: [src/core/render/multiview-plan.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L61)

设备不支持 HDR（`rgba16float` RenderAttachment）。

***

### NONE

> **NONE**: `"none"`

Defined in: [src/core/render/multiview-plan.ts:55](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L55)

已共享，无回退。

***

### OUTPUT\_CONFIG\_MISMATCH

> **OUTPUT\_CONFIG\_MISMATCH**: `"output-config-mismatch"`

Defined in: [src/core/render/multiview-plan.ts:71](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L71)

输出参数（曝光/tonemap/dither/格式…）不一致。

***

### PARTIAL\_SHARE\_UNSUPPORTED

> **PARTIAL\_SHARE\_UNSUPPORTED**: `"partial-share-unsupported"`

Defined in: [src/core/render/multiview-plan.ts:77](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L77)

请求了颜色/深度分离的「部分共享」；首期不支持。

***

### POLICY\_PRIVATE

> **POLICY\_PRIVATE**: `"policy-private"`

Defined in: [src/core/render/multiview-plan.ts:57](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L57)

策略要求私有。

***

### TARGET\_CREATE\_FAILED

> **TARGET\_CREATE\_FAILED**: `"target-create-failed"`

Defined in: [src/core/render/multiview-plan.ts:75](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L75)

共享目标创建失败。

***

### TOO\_FEW\_CANVAS\_VIEWPORTS

> **TOO\_FEW\_CANVAS\_VIEWPORTS**: `"too-few-canvas-viewports"`

Defined in: [src/core/render/multiview-plan.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L59)

Canvas 输出视口少于 2 个。

***

### VIEW\_HAS\_OUTPUT\_TARGET

> **VIEW\_HAS\_OUTPUT\_TARGET**: `"view-has-output-target"`

Defined in: [src/core/render/multiview-plan.ts:67](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L67)

该视口有 `outputTarget`。

***

### VIEW\_HAS\_POST\_PROCESS

> **VIEW\_HAS\_POST\_PROCESS**: `"view-has-post-process"`

Defined in: [src/core/render/multiview-plan.ts:69](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L69)

该视口有后处理。

***

### VIEW\_HAS\_RENDER\_TARGET

> **VIEW\_HAS\_RENDER\_TARGET**: `"view-has-render-target"`

Defined in: [src/core/render/multiview-plan.ts:65](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L65)

该视口有独立 `renderTarget`。

***

### VIEW\_NOT\_HDR

> **VIEW\_NOT\_HDR**: `"view-not-hdr"`

Defined in: [src/core/render/multiview-plan.ts:63](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/multiview-plan.ts#L63)

该视口不是 HDR。
