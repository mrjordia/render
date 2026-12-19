[**luli.js API文档**](../../../../../README.md)

***

[luli.js API文档](../../../../../modules.md) / [asset/formats/gltf/gltf-material-builder](../README.md) / resolveGltfTextureColorSpace

# Function: resolveGltfTextureColorSpace()

> **resolveGltfTextureColorSpace**(`slot`): [`COLOR_SPACE`](../../../../../color/color-space/enumerations/COLOR_SPACE.md)

Defined in: [src/asset/formats/gltf/gltf-material-builder.ts:57](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/asset/formats/gltf/gltf-material-builder.ts#L57)

按纹理槽返回其应使用的颜色空间（baseColor / emissive 为 sRGB，其余为线性）。

## Parameters

### slot

[`GltfColorTextureSlot`](../type-aliases/GltfColorTextureSlot.md)

纹理槽

## Returns

[`COLOR_SPACE`](../../../../../color/color-space/enumerations/COLOR_SPACE.md)

对应颜色空间
