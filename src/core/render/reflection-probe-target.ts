import { GPUTextureResource } from '../resource/gpu-texture-resource';
import { GPUTexturePool } from './gpu-texture-pool';
import { ReflectionCubeTexture } from '../../texture/reflection-cube-texture';
import { TEXTURE_FORMAT } from '../../constant';
import type { DestroyableResource } from '../../util/destroyable';
import type { CUBE_FACE } from '../../constant';
import type { ReflectionCubeTextureOptions } from '../../reflection/reflection-types';

/**
 * 动态反射探针渲染目标配置。
 *
 * @group 反射
 */
export interface ReflectionProbeTargetOptions extends ReflectionCubeTextureOptions {
    /**
     * 深度附件格式，默认 `depth24plus-stencil8`。
     * 与内置材质当前管线深度状态保持一致，避免额外管线变体。
     */
    depthFormat?: GPUTextureFormat;
    /**
     * 设备是否支持 HDR；仅在未显式指定 `format` 时影响颜色格式选择。
     * `true` 默认 `rgba16float`，`false` 回退 `rgba8unorm`。
     */
    hdrSupported?: boolean;
    /** 调试名称 */
    name?: string;
}

/**
 * 解析反射探针颜色格式。
 *
 * @param requested 显式指定的颜色格式；提供时优先使用
 * @param hdrSupported 设备是否支持 HDR 渲染目标
 * @returns 实际使用的颜色格式
 * @group 反射
 */
export function resolveReflectionProbeColorFormat(
    requested: GPUTextureFormat | undefined,
    hdrSupported: boolean
): GPUTextureFormat {
    if (requested) return requested;
    return hdrSupported
        ? TEXTURE_FORMAT.RGBA_16_FLOAT
        : TEXTURE_FORMAT.RGBA_8_UNORM;
}

/**
 * 动态反射探针渲染目标：可渲染 cube 颜色纹理 + 共享 2D 深度纹理。
 *
 * @remarks
 * - 颜色部分由 {@link ReflectionCubeTexture} 管理（6 面 + mip 链 + 设备恢复）；
 * - 深度资源为单个面尺寸的 2D 深度纹理，6 个面顺序渲染时每面清深度复用；
 * - `getFaceView(face, mip)` 供离线渲染 pass 作为颜色附件；
 * - `getDepthView()` 供离线渲染 pass 作为深度附件；
 * - `setFaceSize()` 同时重建颜色 cube 与深度纹理；
 * - `recreate()` 用于设备丢失后重建颜色 / 深度 GPU 资源；
 * - 不负责业务材质 / 捕获管线生命周期，由反射探针或捕获 pass 持有。
 * @group 反射
 */
export class ReflectionProbeTarget implements DestroyableResource {
    public readonly name: string;
    private readonly _colorFormat: GPUTextureFormat;
    private readonly _depthFormat: GPUTextureFormat;
    private readonly _texture: ReflectionCubeTexture;
    private _faceSize: number;
    private _depthTextureRes: GPUTextureResource | null = null;
    private _depthView: GPUTextureView | null = null;
    private _depthViewRevision = -1;
    private _destroyed = false;

    public constructor(options: ReflectionProbeTargetOptions) {
        this.name = options.name ?? 'ReflectionProbeTarget';
        this._faceSize = Math.max(1, Math.floor(options.faceSize));
        this._colorFormat = resolveReflectionProbeColorFormat(
            options.format,
            options.hdrSupported ?? true
        );
        this._depthFormat = options.depthFormat ?? TEXTURE_FORMAT.DEPTH_24_PLUS_STENCIL_18;
        this._texture = new ReflectionCubeTexture(this.name + '_color', {
            faceSize: this._faceSize,
            format: this._colorFormat,
            mipLevelCount: options.mipLevelCount,
        });
        this._depthTextureRes = this._createDepthResource();
    }

    public get texture(): ReflectionCubeTexture {
        return this._texture;
    }

    public get faceSize(): number {
        return this._faceSize;
    }

    public get colorFormat(): GPUTextureFormat {
        return this._colorFormat;
    }

    public get depthFormat(): GPUTextureFormat {
        return this._depthFormat;
    }

    public get mipLevelCount(): number {
        return this._texture.mipLevelCount;
    }

    public get isDestroyed(): boolean {
        return this._destroyed;
    }

    /**
     * 获取颜色 cube 指定面 / mip 的 2D 单层视图（转发到 `ReflectionCubeTexture`）。
     * @param face cube 面索引
     * @param mipLevel mip 层级
     * @returns 2D 单层视图
     */
    public getFaceView(face: CUBE_FACE, mipLevel = 0): GPUTextureView {
        return this._texture.getFaceView(face, mipLevel);
    }

    /**
     * 共享 2D 深度附件视图；销毁后返回 `null`。
     *
     * @remarks
     * 当底层 `GPUTextureResource` 因设备恢复被 `ResourceManager.recreateAll()` 原地重建时
     * `revision` 会自增；这里按 revision 刷新缓存的深度视图，避免继续使用旧设备的 `GPUTextureView`。
     */
    public getDepthView(): GPUTextureView | null {
        if (this._destroyed || !this._depthTextureRes) return null;
        if (!this._depthView || this._depthViewRevision !== this._depthTextureRes.revision) {
            this._depthView = this._depthTextureRes.getView();
            this._depthViewRevision = this._depthTextureRes.revision;
        }
        return this._depthView;
    }

    public get depthTextureResource(): GPUTextureResource | null {
        return this._depthTextureRes;
    }

    /**
     * 调整 cube 面边长并重建颜色 / 深度资源。
     * @param faceSize 新的面边长（像素，必须为正整数）
     */
    public setFaceSize(faceSize: number): void {
        if (this._destroyed) return;
        if (!Number.isFinite(faceSize) || faceSize < 1) {
            throw new RangeError(`[ReflectionProbeTarget] faceSize 非法: ${String(faceSize)}`);
        }
        const normalized = Math.floor(faceSize);
        if (normalized === this._faceSize) return;

        this._faceSize = normalized;
        this._texture.setFaceSize(normalized);
        this._releaseDepthResource();
        this._depthTextureRes = this._createDepthResource();
    }

    /**
     * 设备丢失后重建颜色 cube 与深度资源。
     * 不改变 faceSize / format / 显式 mip 配置；深度资源原地重建并刷新缓存视图。
     */
    public recreate(): void {
        if (this._destroyed) return;
        this._texture.recreate();
        if (this._depthTextureRes) {
            this._depthTextureRes.recreate();
            this._depthView = null;
            this._depthViewRevision = -1;
        } else {
            this._depthTextureRes = this._createDepthResource();
        }
    }

    public destroy(): void {
        if (this._destroyed) return;
        this._destroyed = true;
        this._texture.destroy();
        this._releaseDepthResource();
    }

    private _createDepthResource(): GPUTextureResource {
        const descriptor: GPUTextureDescriptor = {
            size: [this._faceSize, this._faceSize],
            format: this._depthFormat,
            usage: GPUTextureUsage.RENDER_ATTACHMENT,
            sampleCount: 1,
        };
        return GPUTexturePool.instance.get(descriptor);
    }

    private _releaseDepthResource(): void {
        if (this._depthTextureRes) {
            GPUTexturePool.instance.release(this._depthTextureRes);
            this._depthTextureRes = null;
        }
        this._depthView = null;
        this._depthViewRevision = -1;
    }
}
