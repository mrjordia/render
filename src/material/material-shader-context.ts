import {
    COLOR_PIPELINE_MODE,
    DEFAULT_COLOR_MANAGEMENT,
    ResolvedColorManagementConfig,
} from '../color/color-management';

/**
 * 只包含会影响 shader define 的颜色管理状态；不进入材质 UBO。
 *
 * @remarks
 * 材质按该上下文决定输出变换 define：`HDR` 输出线性 HDR（由 `OutputPass` 处理）；
 * `LDR_SRGB` / `AUTO` 产生 `OUTPUT_TONEMAP`，并在 `encodeOutput = true`（直接写 Canvas 且无后处理）时
 * 追加 `OUTPUT_SRGB`。
 *
 * 自定义材质 / `ShaderMaterial` 必须遵守该契约：使用引擎 helper 时按引擎注入的 define 调用
 * `finalizeColor`；显式 raw 输出则自行完成色调映射与 sRGB 编码，否则在 HDR / 后处理视口下颜色会不一致。
 *
 * `ShaderMaterial` 在 `features.fragment.colorOutput: 'engine'`（默认）时自动
 * `#include "common/method/tonemap"` 注入这些 define 并提供 `finalizeColor`；选择 `'raw'` 时引擎不注入
 * 输出 define 与 helper，需要用户自行处理（`common/method/color` 提供 sRGB / 线性转换函数）。
 * @group 材质
 */
export interface MaterialShaderContext {
    /** 已解析的颜色管理配置。 */
    colorManagement: ResolvedColorManagementConfig;
    /** 是否由材质直接编码到 Canvas（LDR_SRGB 且无 RenderTarget/后处理）。 */
    encodeOutput: boolean;
}

/**
 * 单测 / 直接调用材质时的默认上下文：AUTO，产生默认解码 / 输出 define。
 * @group 材质
 */
export const DEFAULT_MATERIAL_SHADER_CONTEXT: MaterialShaderContext = Object.freeze({
    colorManagement: DEFAULT_COLOR_MANAGEMENT,
    encodeOutput: false,
});

/**
 * 判断当前上下文是否启用 sRGB 输入解码。
 * @param context 材质着色器上下文（可选）
 * @returns 提供上下文即视为启用
 * @group 材质
 */
export function isSrgbDecodeEnabled(context?: MaterialShaderContext): boolean {
    return !!context;
}

/**
 * 判断当前上下文是否需要由材质做最终 sRGB 编码（LDR 且直接输出到 Canvas）。
 * @param context 材质着色器上下文（可选）
 * @returns 需要材质编码返回 `true`
 * @group 材质
 */
export function isSrgbOutputEnabled(context?: MaterialShaderContext): boolean {
    return !!context
        && context.encodeOutput
        && context.colorManagement.mode !== COLOR_PIPELINE_MODE.HDR;
}
