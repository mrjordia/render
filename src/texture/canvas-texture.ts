import { GPUTextureResource } from "../core/resource/gpu-texture-resource";
import { GPUTexturePool } from "../core/render/gpu-texture-pool";
import { AbstractTexture } from "./abstract-texture";
import { TextureCreateOptions, configureMipmapGeneration } from "./texture-options";
import { TEXTURE_FILTER_MODE, TEXTURE_FORMAT, TEXTURE_WRAP_MODE } from "../constant";
import { COLOR_SPACE } from '../color/color-space';
import { getGPUDevice } from '../core/gpu-device-provider';

/**
 * 画布纹理选项。
 * @group 纹理
 */
export interface CanvasTextureOptions extends TextureCreateOptions {
    canvas: HTMLCanvasElement | OffscreenCanvas,
}

/**
 * 画布纹理（以 `HTMLCanvasElement` 为源，按需重新上传内容）。
 * @group 纹理
 */
export class CanvasTexture extends AbstractTexture<CanvasTextureOptions> {
    private readonly _canvas: HTMLCanvasElement | OffscreenCanvas;

    constructor(name: string, canvas: HTMLCanvasElement | OffscreenCanvas, opt: TextureCreateOptions) {
        super(name, "canvas", { ...opt, canvas: canvas });
        this._canvas = canvas;
    }

    protected setDescriptor(options: CanvasTextureOptions): GPUTextureDescriptor {
        const w = options.width || options.canvas.width;
        const h = options.height || options.canvas.height;
        const mipCount = configureMipmapGeneration(this.name, w, h, options);
        let usage = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT;
        if (mipCount > 1) {
            usage |= GPUTextureUsage.STORAGE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT;
        }
        this._mipLevelCount = mipCount;
        return {
            size: [w, h],
            format: options.format,
            usage,
            sampleCount: options.sampleCount ?? 1,
            mipLevelCount: mipCount
        } as GPUTextureDescriptor;
    }

    protected generateTextureResource(options: CanvasTextureOptions): GPUTextureResource {
        const texRes = GPUTexturePool.instance.get(this.descriptor);
        this._uploadCanvas(texRes, options.canvas);
        return texRes;
    }

    public resize(width: number, height: number): void {
        super.resize(width, height);
        const nextDescriptor = this.setDescriptor(this.options);
        Object.assign(this.descriptor, nextDescriptor);
        GPUTexturePool.instance.release(this.texRes);
        this.texRes = GPUTexturePool.instance.get(this.descriptor);
        this._uploadCanvas(this.texRes, this.options.canvas);
        if (this.mipLevelCount > 1) {
            this.generateMipmap();
        }
    }

    // 静态创建
    public static create(name: string, canvas: HTMLCanvasElement | OffscreenCanvas, partialOpt?: Partial<TextureCreateOptions>): CanvasTexture {
        const defaultOpt: TextureCreateOptions = {
            width: canvas.width,
            height: canvas.height,
            format: TEXTURE_FORMAT.RGBA_8_UNORM,
            colorSpace: COLOR_SPACE.SRGB,
            minFilter: TEXTURE_FILTER_MODE.LINEAR,
            magFilter: TEXTURE_FILTER_MODE.LINEAR,
            mipFilter: TEXTURE_FILTER_MODE.NEAREST,
            wrapU: TEXTURE_WRAP_MODE.CLAMP_TO_EDGE,
            wrapV: TEXTURE_WRAP_MODE.CLAMP_TO_EDGE,
            generateMipmap: false,
            anisotropy: 0,
            sampleCount: 1,
            uvOffset: [0, 0],
            uvScale: [1, 1],
            uvRotation: 0,
        };
        const opt = { ...defaultOpt, ...partialOpt };
        const tex = new CanvasTexture(name, canvas, opt);
        tex.incRef();
        if (tex.mipLevelCount > 1) {
            tex.generateMipmap();
        }
        return tex;
    }

    // 同步刷新Canvas内容到纹理Mip0
    public updateCanvas(): void {
        this._uploadCanvas(this.texRes, this._canvas);
    }

    private _uploadCanvas(texRes: GPUTextureResource, canvas: HTMLCanvasElement | OffscreenCanvas): void {
        const [w, h] = texRes.descriptor.size as [number, number];
        getGPUDevice().queue.copyExternalImageToTexture(
            { source: canvas },
            { texture: texRes.texture, mipLevel: 0 },
            [w, h]
        );
    }

    public recreate(): void {
        if (this.destroyed) return;
        this.texRes = this.generateTextureResource({ ...this.options });
        if (this.mipLevelCount > 1) {
            this.generateMipmap();
        }
        this.markRecreated();
    }

    public destroy(): void {
        if (this.destroyed) return;
        GPUTexturePool.instance.release(this.texRes);
        this.finalizeDestroy();
    }
}