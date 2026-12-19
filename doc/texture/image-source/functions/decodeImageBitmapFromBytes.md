[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [texture/image-source](../README.md) / decodeImageBitmapFromBytes

# Function: decodeImageBitmapFromBytes()

> **decodeImageBitmapFromBytes**(`data`, `mimeType`): `Promise`\<`ImageBitmap`\>

Defined in: [src/texture/image-source.ts:36](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/texture/image-source.ts#L36)

从字节创建 ImageBitmap；字节会被复制，避免引用调用方缓冲区。

## Parameters

### data

`Uint8Array`

### mimeType

`string` \| `null`

## Returns

`Promise`\<`ImageBitmap`\>
