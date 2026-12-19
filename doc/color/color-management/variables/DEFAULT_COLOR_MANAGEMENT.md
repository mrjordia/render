[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [color/color-management](../README.md) / DEFAULT\_COLOR\_MANAGEMENT

# Variable: DEFAULT\_COLOR\_MANAGEMENT

> `const` **DEFAULT\_COLOR\_MANAGEMENT**: [`ResolvedColorManagementConfig`](../type-aliases/ResolvedColorManagementConfig.md)

Defined in: [src/color/color-management.ts:67](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/color/color-management.ts#L67)

默认值：
- 管线 AUTO（支持 HDR 时 HDR，否则 LDR_SRGB）；
- 工作空间 LINEAR_SRGB / 输出 SRGB / 输入默认 SRGB；
- HDR 格式 rgba16float；
- 色调映射 ACES_FILMIC（默认）；
- 曝光 0，dither 关闭，HDR 失败回退 LDR 开启。
