import { TEXTURE_FILTER_MODE, TEXTURE_WRAP_MODE } from '../constant';
import type { TextureCreateOptions } from './texture-options';

/**
 * 采样器规范化所需的纹理选项子集。
 * @group 纹理
 */
export type TextureSamplerOptions = Pick<
    TextureCreateOptions,
    'minFilter' | 'magFilter' | 'mipFilter' | 'wrapU' | 'wrapV' | 'anisotropy'
>;

/** WebGPU 默认限制下 `maxAnisotropy` 的最大值。 */
export const MAX_TEXTURE_ANISOTROPY = 16;

/**
 * 纹理采样器规范化结果。
 * @group 纹理
 */
export interface NormalizedTextureSampler {
    /** 可直接传给 `GPUDevice.createSampler()` 的规范化描述符 */
    readonly descriptor: GPUSamplerDescriptor;
    /** 确定性缓存键（不受 `label` 影响） */
    readonly cacheKey: string;
    /** 实际生效的各向异性等级（1 表示关闭） */
    readonly anisotropy: number;
    /** 规格化过程中的告警（例如非法 anisotropy 被回退） */
    readonly warnings: readonly string[];
}

/**
 * 将纹理选项中的采样参数规范化为 WebGPU 采样器描述符与缓存键。
 *
 * @remarks
 * - `mipFilter` 映射到 WebGPU `mipmapFilter`，`wrapU / wrapV` 映射到 `addressModeU / addressModeV`，
 *   `addressModeW` 固定为 `clamp-to-edge`；
 * - `anisotropy` 有效范围为 1..16（`0` 视为 1）；大于 16 时钳制并记录告警；
 * - WebGPU 要求 `maxAnisotropy > 1` 时 `minFilter / magFilter / mipmapFilter` 均为 `linear`，
 *   不满足时回退为 1 并记录告警；
 * - 规范化结果不包含 `label`，保证等价采样器命中同一缓存项。
 *
 * @param options 纹理采样参数
 * @returns 规范化描述符、缓存键、生效 anisotropy 与告警
 * @group 纹理
 */
export function normalizeTextureSamplerOptions(options: TextureSamplerOptions): NormalizedTextureSampler {
    const warnings: string[] = [];
    const minFilter = options.minFilter ?? TEXTURE_FILTER_MODE.NEAREST;
    const magFilter = options.magFilter ?? TEXTURE_FILTER_MODE.NEAREST;
    const mipFilter = options.mipFilter ?? TEXTURE_FILTER_MODE.NEAREST;
    const wrapU = options.wrapU ?? TEXTURE_WRAP_MODE.CLAMP_TO_EDGE;
    const wrapV = options.wrapV ?? TEXTURE_WRAP_MODE.CLAMP_TO_EDGE;

    let anisotropy = 1;
    const rawAnisotropy = options.anisotropy;
    if (typeof rawAnisotropy === 'number' && Number.isFinite(rawAnisotropy) && rawAnisotropy >= 1) {
        const requested = Math.floor(rawAnisotropy);
        if (requested > MAX_TEXTURE_ANISOTROPY) {
            warnings.push(
                `[TextureSampler] anisotropy ${rawAnisotropy} 超过上限 ${MAX_TEXTURE_ANISOTROPY}，已钳制`
            );
            anisotropy = MAX_TEXTURE_ANISOTROPY;
        } else {
            anisotropy = Math.max(1, requested);
        }
    }
    if (
        anisotropy > 1 &&
        (minFilter !== TEXTURE_FILTER_MODE.LINEAR ||
            magFilter !== TEXTURE_FILTER_MODE.LINEAR ||
            mipFilter !== TEXTURE_FILTER_MODE.LINEAR)
    ) {
        warnings.push(
            '[TextureSampler] anisotropy > 1 需要 minFilter / magFilter / mipFilter 均为 linear，已回退为 1'
        );
        anisotropy = 1;
    }

    const descriptor: GPUSamplerDescriptor = {
        addressModeU: wrapU,
        addressModeV: wrapV,
        addressModeW: TEXTURE_WRAP_MODE.CLAMP_TO_EDGE,
        magFilter,
        minFilter,
        mipmapFilter: mipFilter,
        maxAnisotropy: anisotropy,
    };

    return {
        descriptor,
        cacheKey: createTextureSamplerCacheKey(descriptor),
        anisotropy,
        warnings,
    };
}

/**
 * 生成采样器描述符的确定性缓存键。
 *
 * @remarks
 * 省略字段按 WebGPU 默认值参与规范化；`label` 不参与缓存键。
 * 同一键保证采样行为一致，可用于共享 `GPUSampler` 资源。
 *
 * @param descriptor 采样器描述符
 * @returns 稳定的缓存键字符串
 * @group 纹理
 */
export function createTextureSamplerCacheKey(descriptor: GPUSamplerDescriptor): string {
    const minFilter = descriptor.minFilter ?? TEXTURE_FILTER_MODE.NEAREST;
    const magFilter = descriptor.magFilter ?? TEXTURE_FILTER_MODE.NEAREST;
    const mipmapFilter = descriptor.mipmapFilter ?? TEXTURE_FILTER_MODE.NEAREST;
    const addressModeU = descriptor.addressModeU ?? TEXTURE_WRAP_MODE.CLAMP_TO_EDGE;
    const addressModeV = descriptor.addressModeV ?? TEXTURE_WRAP_MODE.CLAMP_TO_EDGE;
    const addressModeW = descriptor.addressModeW ?? TEXTURE_WRAP_MODE.CLAMP_TO_EDGE;
    const maxAnisotropy = descriptor.maxAnisotropy ?? 1;
    const compare = descriptor.compare ?? 'none';
    const lodMinClamp = descriptor.lodMinClamp ?? 0;
    const lodMaxClamp = descriptor.lodMaxClamp ?? 32;

    return [
        `min=${minFilter}`,
        `mag=${magFilter}`,
        `mip=${mipmapFilter}`,
        `u=${addressModeU}`,
        `v=${addressModeV}`,
        `w=${addressModeW}`,
        `aniso=${maxAnisotropy}`,
        `cmp=${compare}`,
        `lod=${lodMinClamp},${lodMaxClamp}`,
    ].join('|');
}
