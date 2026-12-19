[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [particle/particle-buffer](../README.md) / PARTICLE\_INSTANCE\_FLOATS

# Variable: PARTICLE\_INSTANCE\_FLOATS

> `const` **PARTICLE\_INSTANCE\_FLOATS**: `16` = `16`

Defined in: [src/particle/particle-buffer.ts:14](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/particle/particle-buffer.ts#L14)

每颗粒子的交错浮点数：位置(3) + 颜色(4) + 尺寸(1) + 图集 UV rect(4) + 杂项(4)。
杂项 = (旋转弧度, 生命进度 0..1, 保留, 保留)，供专用粒子着色器使用。
交错存储让整批实例数据只需一次上传，且顶点布局只占 1 个槽位。
