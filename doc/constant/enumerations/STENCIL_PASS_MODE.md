[**@fubojiao/render API文档**](../../README.md)

***

[@fubojiao/render API文档](../../modules.md) / [constant](../README.md) / STENCIL\_PASS\_MODE

# Enumeration: STENCIL\_PASS\_MODE

Defined in: [src/constant.ts:254](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L254)

语义化模板模式（会进入管线特征签名）。

参考值（stencil reference）是 **动态状态**，通过 `RenderPassEncoder.setStencilReference`
按 draw 设置（`material.stencilReference`），不产生管线变体。

采用语义化枚举而不是开放 compare/ops，是为了把管线变体数量控制在有限集合内；
需要新语义时在此枚举追加，并在 `resolveStencilState` 中定义对应状态。

## Enumeration Members

### MASK\_WRITE

> **MASK\_WRITE**: `"mask-write"`

Defined in: [src/constant.ts:258](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L258)

写入遮罩：always + replace，写掩码 0xFF（封口 mask 趟 / 遮罩写入）

***

### NONE

> **NONE**: `"none"`

Defined in: [src/constant.ts:256](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L256)

关闭（默认）：compare=always，所有操作 keep，写掩码 0（等价于未启用模板）

***

### TEST\_EQUAL

> **TEST\_EQUAL**: `"test-equal"`

Defined in: [src/constant.ts:260](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L260)

引用值相等才通过：equal + keep，只读（封口填充 / 遮罩内绘制）

***

### TEST\_NOT\_EQUAL

> **TEST\_NOT\_EQUAL**: `"test-not-equal"`

Defined in: [src/constant.ts:262](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L262)

引用值不等才通过：not-equal + keep，只读（遮罩外绘制 / portal）
