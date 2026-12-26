import { AbstractCubeTexture, AbstractCubeTextureOptions } from './abstract-cube-texture';
import { GPUTextureResource } from '../core/resource/gpu-texture-resource';
import { GPUTexturePool } from '../core/render/gpu-texture-pool';
import { ResourceManager } from '../core/resource/resource-manager';
import {
    CUBE_FACE,
    CUBE_FACE_COUNT,
    TEXTURE_FILTER_MODE,
    TEXTURE_FORMAT,
    TEXTURE_WRAP_MODE,
    VIEW_DIMENSION,
} from '../constant';
import { COLOR_SPACE } from '../color/color-space';
import { calcMaxMipLevel } from './texture-options';
import type { ReflectionCubeTextureOptions } from '../reflection/reflection-types';

/**
 * 动态反射探针使用的可渲染立方体贴图。
 *
 * @remarks
 * - 底层为 6 层 2D array 纹理，`getView()` 以 cube 方式采样；
 * - `getFaceView(face, mip)` 返回单面单 mip 的 `2d` 视图，供反射捕获离线 pass 作为颜色附件；
 * - 纹理带完整 mip 链（用于按粗糙度选择反射清晰度），mip 链由反射捕获管线通过 render pass 生成，
 *   因此 `generateMipmap()` 不会执行 compute 生成；
 * - 创建时登记到 `ResourceManager`，支持 `recreate()` 设备恢复与 `destroy()` 释放；
 * - 由探针持有，材质（如 `MeshStandardMaterial.reflectionTexture`）只借用不销毁；
 * - `setFaceSize()` / `resize()` 会重建底层 GPU 纹理与描述符、清空面视图缓存并递增 `revision`，
 *   借用材质据此刷新 BindGroup 与 mip 层数。
 * @group 反射
 */
export class ReflectionCubeTexture extends AbstractCubeTexture<AbstractCubeTextureOptions> {
    private _requestedMipLevelCount: number | undefined;
    private readonly _faceViewCache = new Map<string, GPUTextureView>();

    public constructor(name: string, options: ReflectionCubeTextureOptions) {
        const faceSize = normalizeReflectionFaceSize(options.faceSize);
        const mipLevelCount = resolveReflectionMipLevelCount(faceSize, options.mipLevelCount);
        const resolved: AbstractCubeTextureOptions & { mipLevelCount: number } = {
            faceSize,
            width: faceSize,
            height: faceSize,
            format: options.format ?? TEXTURE_FORMAT.RGBA_16_FLOAT,
            colorSpace: COLOR_SPACE.LINEAR_SRGB,
            minFilter: TEXTURE_FILTER_MODE.LINEAR,
            magFilter: TEXTURE_FILTER_MODE.LINEAR,
            mipFilter: TEXTURE_FILTER_MODE.LINEAR,
            wrapU: TEXTURE_WRAP_MODE.CLAMP_TO_EDGE,
            wrapV: TEXTURE_WRAP_MODE.CLAMP_TO_EDGE,
            generateMipmap: false,
            anisotropy: 0,
            sampleCount: 1,
            uvOffset: [0, 0],
            uvScale: [1, 1],
            uvRotation: 0,
            mipLevelCount,
        };
        super(name, 'reflection-cube', resolved);
        this._requestedMipLevelCount = options.mipLevelCount;
    }

    public get faceSize(): number {
        return this.options.faceSize;
    }

    protected setDescriptor(options: AbstractCubeTextureOptions): GPUTextureDescriptor {
        const runtime = options as AbstractCubeTextureOptions & { mipLevelCount?: number };
        const faceSize = normalizeReflectionFaceSize(options.faceSize);
        const mipLevelCount = resolveReflectionMipLevelCount(
            faceSize,
            runtime.mipLevelCount ?? this._requestedMipLevelCount
        );
        this._mipLevelCount = mipLevelCount;
        options.faceSize = faceSize;
        options.width = faceSize;
        options.height = faceSize;
        runtime.mipLevelCount = mipLevelCount;
        return {
            size: [faceSize, faceSize, CUBE_FACE_COUNT],
            format: options.format,
            dimension: VIEW_DIMENSION.TWO_D,
            mipLevelCount,
            sampleCount: 1,
            usage: GPUTextureUsage.TEXTURE_BINDING
                | GPUTextureUsage.RENDER_ATTACHMENT
                | GPUTextureUsage.COPY_DST,
        };
    }

    public generateTextureResource(_options: AbstractCubeTextureOptions): GPUTextureResource {
        return GPUTexturePool.instance.get(this.descriptor);
    }

    /**
     * 获取单面单 mip 的 2D 渲染 / 采样视图。
     *
     * @param face cube 面索引（`CUBE_FACE` / 0..5）
     * @param mipLevel mip 层级（默认 0）
     * @returns 该面该层级的 2D 单层视图（缓存复用）
     * @throws face 或 mipLevel 越界时抛出 `RangeError`
     */
    public getFaceView(face: CUBE_FACE, mipLevel = 0): GPUTextureView {
        if (!Number.isInteger(face) || face < 0 || face >= CUBE_FACE_COUNT) {
            throw new RangeError(`[ReflectionCubeTexture] face 非法: ${String(face)}`);
        }
        if (!Number.isInteger(mipLevel) || mipLevel < 0 || mipLevel >= this.mipLevelCount) {
            throw new RangeError(
                `[ReflectionCubeTexture] mipLevel 非法: ${String(mipLevel)}（总数 ${this.mipLevelCount}）`
            );
        }
        const key = `${face}:${mipLevel}`;
        let view = this._faceViewCache.get(key);
        if (!view) {
            view = this.texRes.getView({
                dimension: VIEW_DIMENSION.TWO_D,
                baseMipLevel: mipLevel,
                mipLevelCount: 1,
                baseArrayLayer: face,
                arrayLayerCount: 1,
            });
            this._faceViewCache.set(key, view);
        }
        return view;
    }

    /**
     * 调整 cube 面边长；若尺寸变化则重建底层 GPU 纹理。
     *
     * @param faceSize 新的面边长（像素，必须为正整数）
     */
    public setFaceSize(faceSize: number): void {
        if (this.destroyed) return;
        const normalized = normalizeReflectionFaceSize(faceSize);
        if (normalized === this.options.faceSize) return;

        this._faceViewCache.clear();
        GPUTexturePool.instance.release(this.texRes);

        this.options.faceSize = normalized;
        this.options.width = normalized;
        this.options.height = normalized;
        (this.options as AbstractCubeTextureOptions & { mipLevelCount?: number }).mipLevelCount =
            resolveReflectionMipLevelCount(normalized, this._requestedMipLevelCount);
        const nextDescriptor = this.setDescriptor(this.options);
        Object.assign(this.descriptor, nextDescriptor);
        this.texRes = GPUTexturePool.instance.get(this.descriptor);
        // 视图 / 尺寸已变化：通知借用该纹理的材质重建 BindGroup 并同步 mip 数
        this.markRecreated();
    }

    /** 调整 cube 面边长（兼容 `AbstractTexture.resize` 的宽高签名，取 `width` 作为面边长）。 */
    public override resize(width: number, _height?: number): void {
        this.setFaceSize(width);
    }

    /** 动态反射探针的 mip 链由反射捕获管线生成；此方法不执行 compute 生成。 */
    public generateMipmap(): void {
        console.warn('[ReflectionCubeTexture] 动态反射探针的 mip 链由捕获管线生成，忽略 generateMipmap()');
    }

    public recreate(): void {
        if (this.destroyed) return;
        this._faceViewCache.clear();
        const previous = this.texRes;
        this.texRes = this.generateTextureResource({ ...this.options });
        if (previous && previous !== this.texRes) {
            // 释放旧纹理资源：设备恢复时旧资源可能已由 ResourceManager 重建过，避免残留双份资源
            ResourceManager.instance.release(previous);
        }
        this.markRecreated();
    }

    public destroy(): void {
        if (this.destroyed) return;
        this._faceViewCache.clear();
        GPUTexturePool.instance.release(this.texRes);
        this.finalizeDestroy();
    }
}

function normalizeReflectionFaceSize(faceSize: number): number {
    if (!Number.isFinite(faceSize) || faceSize < 1) {
        throw new RangeError(`[ReflectionCubeTexture] faceSize 非法: ${String(faceSize)}`);
    }
    return Math.floor(faceSize);
}

function resolveReflectionMipLevelCount(faceSize: number, requested?: number): number {
    const maxLevels = calcMaxMipLevel(faceSize, 1);
    if (requested === undefined) return maxLevels;
    if (!Number.isFinite(requested) || requested < 1) {
        console.warn(
            `[ReflectionCubeTexture] mipLevelCount 非法: ${String(requested)}，使用完整 mip 链 ${maxLevels}`
        );
        return maxLevels;
    }
    const rounded = Math.floor(requested);
    if (rounded > maxLevels) {
        console.warn(
            `[ReflectionCubeTexture] mipLevelCount=${rounded} 超过 faceSize=${faceSize} 的最大层数 ${maxLevels}，已钳制`
        );
        return maxLevels;
    }
    return rounded;
}
