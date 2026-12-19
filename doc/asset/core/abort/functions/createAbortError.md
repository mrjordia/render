[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [asset/core/abort](../README.md) / createAbortError

# Function: createAbortError()

> **createAbortError**(`message?`): `Error`

Defined in: [src/asset/core/abort.ts:5](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/asset/core/abort.ts#L5)

统一的中止错误工具。
浏览器与 Node 均可能提供 DOMException；没有时退回普通 Error。

## Parameters

### message?

`string` = `'Aborted'`

## Returns

`Error`
