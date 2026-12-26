import { HdrTexture } from '../texture/hdr-texture';
import { HdrCubeTexture } from '../texture/hdr-cube-texture';
import { computeBrdfLut } from './brdf-lut';
import { prefilterSpecularCube, roughnessToMip, specularMipCount } from './pmrem';
import { projectEquirectToSh9, SH_FLOAT_COUNT } from './sh9';
import { TEXTURE_FORMAT } from '../constant';

/** 环境贴图的 CPU 侧源数据（设备恢复 / 重新预过滤用）。 */
export interface EquirectSource {
    type: 'equirect';
    width: number;
    height: number;
    /** RGBA 线性 float */
    data: Float32Array;
}

/** 环境（IBL）构建选项。 */
export interface EnvironmentBuildOptions {
    /** specular cube 面尺寸（默认 64；128 会明显拉长 CPU 预过滤时间） */
    faceSize?: number;
    /** mip 数（默认由 faceSize 推出，最小 mip 为 4） */
    mipCount?: number;
    /** 覆盖默认 GGX 采样表（索引 = mip） */
    samples?: number[];
    /** SH9 投影的采样步长（默认自动：把宽度收敛到 ≤128） */
    shStride?: number;
    /** 保留 CPU 侧源数据（设备恢复免重新解码），默认 true */
    keepSource?: boolean;
    /** 格式：默认 rgba16float */
    format?: string;
}

/**
 * 已解析的环境构建选项（内部使用）。
 * @group 环境
 */
export interface EnvironmentResolvedOptions {
    faceSize: number;
    mipCount: number;
    samples?: number[];
    shStride: number;
    keepSource: boolean;
    format: string;
}

const DEFAULT_FACE_SIZE = 64;
const DEFAULT_LUT_SIZE = 64;
const DEFAULT_LUT_SAMPLES = 128;

/**
 * 一个全局环境：预过滤镜面 cube + SH9 漫反射 + 平均色。
 *
 * 生命周期：由 `EnvironmentRegistry` 持有，材质/场景只持引用；
 * `release()` 销毁 GPU 资源，`rebuild()` 用保留的源数据重建。
 */
export class Environment {
    public readonly key: string;
    public readonly specularCube: HdrCubeTexture;
    public readonly sh9: Float32Array;
    public readonly mipCount: number;
    public readonly averageColor: [number, number, number];
    public readonly faceSize: number;
    /** CPU 侧源数据；`keepSource: false` 时为 null（无法 rebuild） */
    public readonly source: EquirectSource | null;
    private readonly _options: EnvironmentResolvedOptions;

    /** @internal 由 `buildEnvironmentFromEquirect` / Registry 创建 */
    constructor(
        key: string,
        specularCube: HdrCubeTexture,
        sh9: Float32Array,
        averageColor: [number, number, number],
        source: EquirectSource | null,
        options: EnvironmentResolvedOptions
    ) {
        this.key = key;
        this.specularCube = specularCube;
        this.sh9 = sh9;
        this.averageColor = averageColor;
        this.source = source;
        this._options = options;
        this.faceSize = options.faceSize;
        this.mipCount = options.mipCount;
    }

    /** 材质侧查询：`roughness` → 采样用的 mip 级。 */
    public roughnessToMipLevel(roughness: number): number {
        return roughnessToMip(roughness, this.mipCount);
    }

    /** 设备丢失后重建 GPU 资源（需要保留源数据）。 */
    public rebuild(): void {
        if (!this.source) {
            console.warn(`[Environment] ${this.key} 未保留源数据，无法重建`);
            return;
        }
        if (!this.specularCube.destroyed) {
            this.specularCube.recreate();
        }
    }

    public release(): void {
        if (!this.specularCube.destroyed) this.specularCube.destroy();
    }

    /** 估算显存（rgba16float cube 含 mip）。 */
    public estimateBytes(): number {
        const bpp = this._options.format === TEXTURE_FORMAT.RGBA_32_FLOAT ? 16 : 8;
        let bytes = 0;
        for (let mip = 0; mip < this.mipCount; mip++) {
            const dim = Math.max(1, Math.floor(this.faceSize / (1 << mip)));
            bytes += dim * dim * 6 * bpp;
        }
        return bytes;
    }

    /** shader 用的 9 × vec4 打包（rgb + 填充）。 */
    public packSh9(): Float32Array {
        const out = new Float32Array(SH_FLOAT_COUNT + 9);   // 9 × vec4
        for (let c = 0; c < 9; c++) {
            out[c * 4] = this.sh9[c * 3];
            out[c * 4 + 1] = this.sh9[c * 3 + 1];
            out[c * 4 + 2] = this.sh9[c * 3 + 2];
        }
        return out;
    }
}

function resolveOptions(options: EnvironmentBuildOptions = {}): EnvironmentResolvedOptions {
    const faceSize = Math.max(8, Math.floor(options.faceSize ?? DEFAULT_FACE_SIZE));
    return {
        faceSize,
        mipCount: Math.max(1, Math.floor(options.mipCount ?? specularMipCount(faceSize))),
        samples: options.samples,
        shStride: Math.max(1, Math.floor(options.shStride ?? 1)),
        keepSource: options.keepSource !== false,
        format: options.format ?? TEXTURE_FORMAT.RGBA_16_FLOAT,
    };
}

/**
 * 由 equirect 线性数据构建环境（CPU 预过滤 + 上传）。
 *
 * 成本（默认 64² / 5 mips）：SH9 + 预过滤合计约 1M 次采样，量级 ~100ms；
 * 一次构建、可跨材质/场景共享，适合放在加载阶段而不是每帧。
 */
export function buildEnvironmentFromEquirect(
    source: EquirectSource,
    options: EnvironmentBuildOptions = {},
    key?: string
): Environment {
    const resolved = resolveOptions(options);
    const envKey = key ?? `equirect:${source.width}x${source.height}:${resolved.faceSize}`;

    const stride = resolved.shStride > 1
        ? resolved.shStride
        : Math.max(1, Math.ceil(source.width / 128));

    const shResult = projectEquirectToSh9(source.width, source.height, source.data, stride);

    const faces = prefilterSpecularCube(
        source.width,
        source.height,
        source.data,
        resolved.faceSize,
        { mipCount: resolved.mipCount, samples: resolved.samples }
    );

    const cube = new HdrCubeTexture(
        `env:${envKey}`,
        envKey,
        faces,
        resolved.faceSize,
        { format: resolved.format as never }
    );

    return new Environment(
        envKey,
        cube,
        shResult.sh,
        shResult.averageColor,
        resolved.keepSource ? source : null,
        resolved
    );
}
