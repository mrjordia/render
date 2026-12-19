[**@fubojiao/render API文档**](../../README.md)

***

[@fubojiao/render API文档](../../modules.md) / [constant](../README.md) / UNIFORM\_BUFFER\_SIZE

# Variable: UNIFORM\_BUFFER\_SIZE

> `const` **UNIFORM\_BUFFER\_SIZE**: `512` = `512`

Defined in: [src/constant.ts:505](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/constant.ts#L505)

材质 UBO 分配字节数。

512B 布局（与 `material/clip-plane.ts` 中的常量必须严格一致）：
  0..15     albedo + opacity
  16..31    PBR 参数（metallic / roughness / reflection；basic、lambert 用 pad 占位）
  32..47    clipParams（世界平面数 / 本地平面数 / clipIntersection 标志 / epsilon）
  48..175   worldClipPlanes[8]（世界空间裁剪平面，xyz 法线 + w 常数项）
  176..303  localClipPlanes[8]（对象/实例批本地空间裁剪平面）
  304..511  预留区（新字段必须从 304 起追加并登记，避免偏移漂移）

扩展 / 自定义材质参数必须使用 group 3 的 binding 8 独立 UBO，
不向本 UBO 的预留区追加字段。
