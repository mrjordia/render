import { GPUTextureResource } from "../core/resource/gpu-texture-resource";
import { GPUTexturePool } from "../core/render/gpu-texture-pool";
import { AbstractTexture } from "./abstract-texture";
import { TextureCreateOptions, configureMipmapGeneration } from "./texture-options";
import { TEXTURE_FILTER_MODE, TEXTURE_FORMAT, TEXTURE_WRAP_MODE } from "../constant";
import { COLOR_SPACE } from '../color/color-space';
import { getGPUDevice } from '../core/gpu-device-provider';

/**
 * 视频纹理选项。
 * @group 纹理
 */
export interface VideoTextureOptions extends TextureCreateOptions {
    video: HTMLVideoElement;
    autoUpdate?: boolean;
}

/**
 * 视频纹理（以 `HTMLVideoElement` 为源，逐帧上传当前画面）。
 * @group 纹理
 */
export class VideoTexture extends AbstractTexture<VideoTextureOptions> {
    private autoUpdate: boolean;
    private resizeHandler: () => void;

    constructor(name: string, video: HTMLVideoElement, autoUpdate: boolean, opt: TextureCreateOptions) {
        super(name, "video", { ...opt, video, autoUpdate });
        this.autoUpdate = autoUpdate;

        this.resizeHandler = this.handleVideoResize.bind(this);
        this.options.video.addEventListener("resize", this.resizeHandler);
    }

    public get video(): HTMLVideoElement {
        return this.options.video;
    }

    protected setDescriptor(options: VideoTextureOptions): GPUTextureDescriptor {
        const w = options.video.videoWidth || options.video.width;
        const h = options.video.videoHeight || options.video.height;
        const mipCount = configureMipmapGeneration(this.name, w, h, options);
        let usage = GPUTextureUsage.TEXTURE_BINDING
            | GPUTextureUsage.COPY_DST
            | GPUTextureUsage.RENDER_ATTACHMENT;

        if (mipCount > 1) {
            usage |= GPUTextureUsage.STORAGE_BINDING;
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

    protected generateTextureResource(options: VideoTextureOptions): GPUTextureResource {
        const texRes = GPUTexturePool.instance.get(this.descriptor);
        this._uploadVideoFrame(texRes, options.video);
        return texRes;
    }

    public resize(width: number, height: number): void {
    }

    public static create(
        name: string,
        video: HTMLVideoElement,
        autoUpdate: boolean,
        partialOpt?: Partial<TextureCreateOptions>
    ): VideoTexture {
        const defaultOpt: TextureCreateOptions = {
            width: video.videoWidth || video.width,
            height: video.videoHeight || video.height,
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
        const tex = new VideoTexture(name, video, autoUpdate, opt);
        tex.incRef();
        if (tex.mipLevelCount > 1) {
            tex.generateMipmap();
        }
        return tex;
    }

    public updateVideo(): void {
        if (this.destroyed) return;
        this._uploadVideoFrame(this.texRes, this.options.video);
    }

    /** 设备丢失/尺寸变化后重建 GPU 纹理并上传当前帧。 */
    public recreate(): void {
        if (this.destroyed) return;
        this.texRes = this.generateTextureResource({ ...this.options });
        if (this.mipLevelCount > 1) {
            this.generateMipmap();
        }
        this.markRecreated();
    }

    public get autoFrameUpdate(): boolean {
        return this.autoUpdate;
    }

    public setAutoUpdate(enable: boolean): void {
        this.autoUpdate = enable;
    }

    private handleVideoResize(): void {
        if (this.destroyed) return;
        GPUTexturePool.instance.release(this.texRes);
        this.texRes = this.generateTextureResource({
            ...this.options
        });
        if (this.mipLevelCount > 1) {
            this.generateMipmap();
        }
    }

    private _uploadVideoFrame(texRes: GPUTextureResource, video: HTMLVideoElement): void {
        if (this.destroyed) return;
        // 核心校验：必须有宽高 + 至少存在一帧解码画面
        if (!video) return;
        const w = video.videoWidth;
        const h = video.videoHeight;
        if (w === 0 || h === 0) return;
        // readyState >=2 = HAVE_CURRENT_DATA，浏览器存在可读取帧
        if (video.readyState < 2) return;

        const [texW, texH] = texRes.descriptor.size as [number, number];
        getGPUDevice().queue.copyExternalImageToTexture(
            { source: video },
            { texture: texRes.texture, mipLevel: 0 },
            [texW, texH]
        );
    }

    public destroy(): void {
        if (this.destroyed) return;
        // 解绑视频事件防止内存泄漏
        this.options.video.removeEventListener("resize", this.resizeHandler);
        GPUTexturePool.instance.release(this.texRes);
        this.finalizeDestroy();
    }
}