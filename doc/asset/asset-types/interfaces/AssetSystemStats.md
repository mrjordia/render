[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [asset/asset-types](../README.md) / AssetSystemStats

# Interface: AssetSystemStats

Defined in: [src/asset/asset-types.ts:235](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L235)

资源系统统计。
由 AssetStore 填充，AssetSystem.stats() 聚合返回。

## Properties

### failed

> **failed**: `number`

Defined in: [src/asset/asset-types.ts:243](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L243)

加载失败的条目数

***

### idle

> **idle**: `number`

Defined in: [src/asset/asset-types.ts:245](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L245)

引用归零、等待空闲释放的条目数

***

### loading

> **loading**: `number`

Defined in: [src/asset/asset-types.ts:239](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L239)

正在加载的条目数

***

### ready

> **ready**: `number`

Defined in: [src/asset/asset-types.ts:241](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L241)

已就绪的条目数

***

### total

> **total**: `number`

Defined in: [src/asset/asset-types.ts:237](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L237)

缓存中的条目总数（含 loading / ready / failed / idle）

***

### totalBytes

> **totalBytes**: `number`

Defined in: [src/asset/asset-types.ts:247](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/asset-types.ts#L247)

估算的 CPU/GPU 字节数；无法统计时为 0
