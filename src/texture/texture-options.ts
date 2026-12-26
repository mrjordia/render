import { TEXTURE_FORMAT } from '../constant';
import type {
    TEXTURE_FILTER_MODE,
    TEXTURE_WRAP_MODE,
} from '../constant';
import type { COLOR_SPACE } from '../color/color-space';

/** 纹理创建选项；从 TextureManager 拆出，避免 asset 契约层间接依赖 Engine。 */
export interface TextureCreateOptions {
    width: number;
    height: number;
    format: GPUTextureFormat;
    /** 颜色空间；颜色贴图 sRGB，数据贴图 linear；省略按 linear 处理。 */
    colorSpace?: COLOR_SPACE;
    /** 缩小时的过滤模式。 */
    minFilter: TEXTURE_FILTER_MODE;
    /** 放大时的过滤模式。 */
    magFilter: TEXTURE_FILTER_MODE;
    /** mipmap 层间过滤模式。 */
    mipFilter: TEXTURE_FILTER_MODE;
    /** U 方向环绕模式。 */
    wrapU: TEXTURE_WRAP_MODE;
    /** V 方向环绕模式。 */
    wrapV: TEXTURE_WRAP_MODE;
    /** 是否生成完整 mip 链；支持任意宽高（NPOT），但仅对受内置 compute mip 支持的格式且 `sampleCount === 1` 时生效。 */
    generateMipmap: boolean;
    /**
     * 各向异性过滤等级；`0` / `1` 表示关闭，有效范围 1..16。
     * 大于 1 时 `minFilter / magFilter / mipFilter` 需均为 `LINEAR`，否则运行时规范化为 1。
     */
    anisotropy: number;
    sampleCount: number;
    /** 纹理 UV 默认偏移（缺省 `[0, 0]`）。 */
    uvOffset: [number, number];
    /** 纹理 UV 默认缩放（缺省 `[1, 1]`）。 */
    uvScale: [number, number];
    /** 纹理 UV 默认旋转（弧度，缺省 `0`）。 */
    uvRotation: number;
}

/**
 * 判断是否为 2 的幂（通用尺寸工具；不再限制纹理 mip 生成）。
 * @param n 待判定值
 * @returns 是 2 的幂返回 `true`
 * @group 纹理
 */
export function isPowerOfTwo(n: number): boolean {
    return n > 0 && (n & (n - 1)) === 0;
}

/**
 * 根据宽高计算最大 mip 层级数（`floor(log2(max(width, height))) + 1`）。
 * @param width 宽度（像素）
 * @param height 高度（像素）
 * @returns 最大 mip 层级数
 * @group 纹理
 */
export function calcMaxMipLevel(width: number, height: number): number {
    const maxDim = Math.max(width, height);
    return Math.floor(Math.log2(maxDim)) + 1;
}

/**
 * 判断 WebGPU 纹理格式是否支持内置 compute mip 生成。
 *
 * @param format 纹理格式
 * @returns 支持返回 `true`
 * @group 纹理
 */
export function supportsMipComputeFormat(format: GPUTextureFormat): boolean {
    return format === TEXTURE_FORMAT.RGBA_8_UNORM;
}

/**
 * 解析纹理实际启用的 mip 层级数，并规范化 `generateMipmap` 选项。
 *
 * @remarks
 * - 不要求宽高为 2 的幂，按 `floor(log2(max(width, height))) + 1` 计算；
 * - 仅当 `generateMipmap` 为 `true`、采样数为 1 且格式受内置 mip compute 支持时启用；
 * - 不满足条件时关闭 `options.generateMipmap`；格式或采样数不支持时输出告警，1×1 纹理静默关闭。
 *
 * @param name 纹理名称（用于告警）
 * @param width 宽度（像素）
 * @param height 高度（像素）
 * @param options 纹理创建选项（至少包含 `generateMipmap` / `format` / `sampleCount`）
 * @returns 实际 mip 层级数（至少 `1`）
 * @group 纹理
 */
export function configureMipmapGeneration(
    name: string,
    width: number,
    height: number,
    options: Pick<TextureCreateOptions, 'generateMipmap' | 'format' | 'sampleCount'>
): number {
    if (!options.generateMipmap) return 1;
    if (width <= 0 || height <= 0) {
        options.generateMipmap = false;
        return 1;
    }

    const sampleCount = options.sampleCount ?? 1;
    if (sampleCount !== 1) {
        console.warn(`[${name}] sampleCount=${sampleCount} 不支持自动生成 mip，已关闭 generateMipmap`);
        options.generateMipmap = false;
        return 1;
    }
    if (!supportsMipComputeFormat(options.format)) {
        console.warn(`[${name}] 纹理格式 ${options.format} 不支持内置 mip compute 生成，已关闭 generateMipmap`);
        options.generateMipmap = false;
        return 1;
    }

    const mipCount = calcMaxMipLevel(width, height);
    if (mipCount <= 1) {
        options.generateMipmap = false;
        return 1;
    }
    return mipCount;
}
