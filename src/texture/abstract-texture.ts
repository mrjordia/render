import { Nullable } from "../util/nullable";
import { getGPUDevice } from '../core/gpu-device-provider';
import { GPUTextureResource } from "../core/resource/gpu-texture-resource";
import { GPUSamplerResource } from "../core/resource/gpu-sampler-resource";
import { AbstractResource } from "../core/resource/abstract-resource";
import { ResourceManager } from "../core/resource/resource-manager";
import { RESOURCE_TYPE } from "../constant";
import { TextureCreateOptions, supportsMipComputeFormat } from "./texture-options";
import { normalizeTextureSamplerOptions } from "./texture-sampler";
import { TextureSamplerCache } from "./sampler-cache";
import { COLOR_SPACE, resolveColorSpace } from '../color/color-space';
import { getMipComputePipelines, initMipComputePipelines } from "./mip-compute";

/**
 * 纹理抽象基类：管理 `GPUTexture`、纹理视图、采样器与销毁（继承 {@link AbstractResource}）。
 * @group 纹理
 */
export abstract class AbstractTexture<T extends TextureCreateOptions = TextureCreateOptions> extends AbstractResource {
    public readonly type = RESOURCE_TYPE.TEXTURE;
    public readonly name: string;
    public readonly sourcePath: string;
    public uvOffset: [number, number];
    public uvScale: [number, number];
    public uvRotation: number;
    protected refCount = 0;
    protected texRes!: GPUTextureResource;
    protected readonly options: T;
    protected readonly descriptor: GPUTextureDescriptor;
    protected _mipLevelCount: Nullable<number>;
    private _samplerKey: string | null = null;
    private _samplerRes: GPUSamplerResource | null = null;

    constructor(name: string, sourcePath = "", opt: T) {
        super();
        this.name = name;
        this.sourcePath = sourcePath;
        this.uvOffset = opt.uvOffset ?? [0, 0];
        this.uvScale = opt.uvScale ?? [1, 1];
        this.uvRotation = opt.uvRotation ?? 0;
        this.options = opt;
        this.descriptor = this.setDescriptor(opt);
        const texRes = this.generateTextureResource(opt);
        if (texRes) this.texRes = texRes;
        ResourceManager.instance.register(this);
    }

    public get mipLevelCount(): number {
        return this._mipLevelCount ?? 1;
    }

    protected abstract setDescriptor(options: T): GPUTextureDescriptor;

    public resize(width: number, height: number): void {
        const options = this.options;
        options.width = width;
        options.height = height;
        (this.descriptor.size as Array<number>)[0] = width;
        (this.descriptor.size as Array<number>)[1] = height;
    }

    public get textureResource(): GPUTextureResource {
        /**测试用 */
        return this.texRes;
    }

    public get format(): GPUTextureFormat {
        return this.options.format;
    }

    /** 纹理颜色空间；省略时按线性处理。 */
    public get colorSpace(): COLOR_SPACE {
        return resolveColorSpace(this.options.colorSpace);
    }

    /**
     * 规范化后的采样器缓存键（由纹理 filter / wrap / mip / anisotropy 决定）。
     * 读取该属性不会创建 GPU 采样器。
     */
    public get samplerKey(): string {
        if (this._samplerKey === null) {
            this._samplerKey = normalizeTextureSamplerOptions(this.options).cacheKey;
        }
        return this._samplerKey;
    }

    /**
     * 获取与当前纹理采样选项对应的共享 `GPUSampler`。
     *
     * @remarks
     * 首次调用时通过 {@link TextureSamplerCache} 惰性创建并按引用计数复用；
     * 资源登记在 `ResourceManager` 中，设备丢失恢复时自动重建。
     * 纹理销毁时会释放其持有的缓存引用。
     */
    public getSampler(): GPUSampler {
        if (this.destroyed) {
            throw new Error(`[AbstractTexture] 纹理 "${this.name}" 已销毁，无法获取采样器`);
        }
        if (!this._samplerRes || this._samplerRes.destroyed) {
            const acquired = TextureSamplerCache.instance.acquire(this.options);
            this._samplerRes = acquired.resource;
            this._samplerKey = acquired.key;
        }
        return this._samplerRes.sampler;
    }

    protected abstract generateTextureResource(options: T): GPUTextureResource | null;

    public get isDestroyed(): boolean {
        return this.destroyed;
    }

    /** 增加引用；AssetScope / AssetStore 使用。 */
    public retain(): this {
        if (this.destroyed) return this;
        this.refCount += 1;
        return this;
    }

    /** 释放引用；归零时销毁。 */
    public release(): void {
        if (this.destroyed) return;
        if (this.refCount > 0) {
            this.refCount -= 1;
        }
        if (this.refCount <= 0) {
            this.destroy();
        }
    }

    /** @deprecated 使用 retain() */
    public incRef(): void {
        this.retain();
    }

    /** @deprecated 使用 release() */
    public decRef(): void {
        this.release();
    }

    public getView(desc?: GPUTextureViewDescriptor): GPUTextureView {
        return this.texRes.getView(desc);
    }

    public getSize(): [number, number] {
        const size = this.texRes.descriptor.size as [number, number];
        return [size[0], size[1]];
    }

    public uploadMipData(
        data: GPUAllowSharedBufferSource,
        layout: GPUTexelCopyBufferLayout,
        extent: GPUExtent3DStrict,
        mipLevel = 0
    ): void {
        const copyTarget = { texture: this.texRes.texture, mipLevel };
        getGPUDevice().queue.writeTexture(copyTarget, data, layout, extent);
    }

    public generateMipmap(): void {
        const device = getGPUDevice();
        const texDesc = this.texRes.descriptor;
        const [w, h] = texDesc.size as [number, number];
        const totalMip = texDesc.mipLevelCount ?? 1;

        if (totalMip <= 1) {
            console.warn(`[${this.name}] mipLevelCount仅1，无需生成Mip`);
            return;
        }

        if ((texDesc.sampleCount ?? 1) !== 1) {
            console.warn(`[${this.name}] sampleCount=${texDesc.sampleCount} 不支持使用Compute生成Mip`);
            return;
        }

        if (!supportsMipComputeFormat(texDesc.format)) {
            console.warn(`[${this.name}] 纹理格式 ${texDesc.format} 不支持内置 Mip compute 生成`);
            return;
        }

        if (!(texDesc.usage & GPUTextureUsage.STORAGE_BINDING)) {
            console.warn(`[${this.name}] 纹理缺少STORAGE_BINDING用途，无法使用Compute生成Mip`);
            return;
        }

        initMipComputePipelines();

        const mipPipelines = getMipComputePipelines();
        const useSrgb = this.colorSpace === COLOR_SPACE.SRGB;
        const pipeline = useSrgb
            ? mipPipelines.srgbPipeline
            : mipPipelines.linearPipeline;
        const bindGroupLayout = useSrgb
            ? mipPipelines.srgbLayout
            : mipPipelines.linearLayout;
        if (!pipeline || !bindGroupLayout) {
            console.warn(`[${this.name}] Mip 计算管线未创建`);
            return;
        }

        const mipViews: GPUTextureView[] = [];
        const mipSizeList: [number, number][] = [];
        let curW = w;
        let curH = h;
        for (let i = 0; i < totalMip; i++) {
            const view = this.texRes.getView({
                baseMipLevel: i,
                mipLevelCount: 1
            });
            mipViews.push(view);
            mipSizeList.push([curW, curH]);
            curW = Math.max(1, Math.floor(curW / 2));
            curH = Math.max(1, Math.floor(curH / 2));
        }

        const encoder = device.createCommandEncoder();
        const computePass = encoder.beginComputePass();
        computePass.setPipeline(pipeline);

        for (let dstLvl = 1; dstLvl < totalMip; dstLvl++) {
            const srcView = mipViews[dstLvl - 1];
            const dstView = mipViews[dstLvl];
            const bindGroup = device.createBindGroup({
                layout: bindGroupLayout,
                entries: [
                    { binding: 0, resource: srcView },
                    { binding: 1, resource: dstView }
                ]
            });
            computePass.setBindGroup(0, bindGroup);
            const [outW, outH] = mipSizeList[dstLvl];
            const workX = Math.ceil(outW / 8);
            const workY = Math.ceil(outH / 8);
            computePass.dispatchWorkgroups(workX, workY, 1);
        }

        computePass.end();
        device.queue.submit([encoder.finish()]);
    }

    private _releaseSampler(): void {
        if (!this._samplerRes) return;
        const key = this._samplerKey ?? this.samplerKey;
        this._samplerRes = null;
        TextureSamplerCache.instance.release(key);
    }

    /** 由子类在释放 GPU 资源后调用，统一标记销毁并退出 ResourceManager。 */
    protected finalizeDestroy(): void {
        if (this.destroyed) return;
        this.destroyed = true;
        this._releaseSampler();
        ResourceManager.instance.unregister(this);
    }

    public abstract destroy(): void;

    /** 设备丢失/尺寸/来源变化后重建 GPU 资源。 */
    public abstract recreate(): void | Promise<void>;
}