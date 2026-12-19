[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [texture/image-source](../README.md) / decodeImageBitmapFromBytes

# Function: decodeImageBitmapFromBytes()

> **decodeImageBitmapFromBytes**(`data`, `mimeType`): `Promise`\<`ImageBitmap`\>

Defined in: [src/texture/image-source.ts:36](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/texture/image-source.ts#L36)

从字节创建 ImageBitmap；字节会被复制，避免引用调用方缓冲区。

## Parameters

### data

`Uint8Array`

### mimeType

`string` \| `null`

## Returns

`Promise`\<`ImageBitmap`\>
