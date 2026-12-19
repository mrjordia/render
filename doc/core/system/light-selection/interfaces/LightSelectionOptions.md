[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/system/light-selection](../README.md) / LightSelectionOptions

# Interface: LightSelectionOptions

Defined in: [src/core/system/light-selection.ts:30](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/light-selection.ts#L30)

灯预算选择的输入。

## Properties

### budget

> **budget**: `number`

Defined in: [src/core/system/light-selection.ts:38](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/light-selection.ts#L38)

预算（槽位数，通常 `MAX_LIGHTS`）

***

### cameraPosition

> **cameraPosition**: [`Vector3`](../../../../math/vector3/classes/Vector3.md) \| `null`

Defined in: [src/core/system/light-selection.ts:34](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/light-selection.ts#L34)

相机世界位置；`null` 表示无相机上下文（退化为按收集顺序取前 N）

***

### frustum

> **frustum**: [`Frustum`](../../../../math/frustum/classes/Frustum.md) \| `null`

Defined in: [src/core/system/light-selection.ts:36](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/light-selection.ts#L36)

相机视锥；`null` 表示不做粗筛

***

### hysteresis

> **hysteresis**: `number`

Defined in: [src/core/system/light-selection.ts:42](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/light-selection.ts#L42)

迟滞系数（0 ~ 1）；0 表示无迟滞

***

### lights

> **lights**: readonly [`AbstractLightComponent`](../../../../light/abstract-light-component/classes/AbstractLightComponent.md)[]

Defined in: [src/core/system/light-selection.ts:32](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/light-selection.ts#L32)

本帧收集到的全部灯（`LightSystem.currentLights`）

***

### previous

> **previous**: `ReadonlySet`\<`string`\> \| `null`

Defined in: [src/core/system/light-selection.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/system/light-selection.ts#L40)

上一帧入选的灯 id（迟滞用）
