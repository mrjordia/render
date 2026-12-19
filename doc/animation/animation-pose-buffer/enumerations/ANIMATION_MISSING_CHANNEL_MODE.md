[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-pose-buffer](../README.md) / ANIMATION\_MISSING\_CHANNEL\_MODE

# Enumeration: ANIMATION\_MISSING\_CHANNEL\_MODE

Defined in: [src/animation/animation-pose-buffer.ts:7](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L7)

缺失骨骼通道时的处理策略

## Enumeration Members

### BASE

> **BASE**: `"base"`

Defined in: [src/animation/animation-pose-buffer.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L13)

缺失通道的权重回落到下层姿态

***

### BIND

> **BIND**: `"bind"`

Defined in: [src/animation/animation-pose-buffer.ts:9](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L9)

将缺失通道视为绑定姿态参与权重（旧行为）

***

### SKIP

> **SKIP**: `"skip"`

Defined in: [src/animation/animation-pose-buffer.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-pose-buffer.ts#L11)

缺失通道不参与该通道的权重归一化
