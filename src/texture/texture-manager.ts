import { ImageTexture } from "./image-texture";
import { SolidTexture } from "./solid-texture";
import { SOLID_TEXTURE_TYPE } from "../constant";
import { CanvasTexture } from "./canvas-texture";
import { VideoTexture } from "./video-texture";
import { BaseTexture, BaseTextureOptions } from "./base-texture";
import { SolidCubeTexture } from "./solid-cube-texture";
import { getMipComputePipelines, initMipComputePipelines, resetMipComputePipelines } from "./mip-compute";
import type { AbstractTexture } from "./abstract-texture";

import type { TextureCreateOptions } from './texture-options';
export type { TextureCreateOptions } from './texture-options';
export { isPowerOfTwo, calcMaxMipLevel } from './texture-options';

/**
 * @internal
 * 纹理创建工具与默认纹理缓存。
 * 用户入口为 AssetSystem / ImageLoader / VideoLoader；本类不再从根入口导出。
 * @group 纹理
 */
export class TextureManager {
    private static _instance: TextureManager;
    private readonly _imageCache = new Map<string, ImageTexture>();
    private readonly _allTextures = new Set<AbstractTexture<TextureCreateOptions>>();
    private readonly _solidTexCache = new Map<SOLID_TEXTURE_TYPE, SolidTexture>();
    /** mip 降采样计算管线（线性）。 */
    public get mipComputePipeline(): GPUComputePipeline | null {
        return getMipComputePipelines().linearPipeline;
    }
    /** mip 降采样 BindGroup 布局（线性）。 */
    public get mipBindGroupLayout(): GPUBindGroupLayout | null {
        return getMipComputePipelines().linearLayout;
    }
    /** mip 降采样计算管线（sRGB 感知）。 */
    public get mipComputePipelineSrgb(): GPUComputePipeline | null {
        return getMipComputePipelines().srgbPipeline;
    }
    /** mip 降采样 BindGroup 布局（sRGB 感知）。 */
    public get mipBindGroupLayoutSrgb(): GPUBindGroupLayout | null {
        return getMipComputePipelines().srgbLayout;
    }

    /** 单例（懒创建）。 */
    public static get instance(): TextureManager {
        if (!TextureManager._instance) {
            TextureManager._instance = new TextureManager();
        }
        return TextureManager._instance;
    }

    private constructor() { }

    /** 初始化（惰性创建）mip 降采样计算管线与布局（线性 + sRGB 两套）。 */
    public initMipComputePipeline(): void {
        initMipComputePipelines();
    }

    /** 获取缓存的白色 1×1 纹理（缺省贴图兜底）。 */
    public getWhiteTexture(): SolidTexture {
        const typ = SOLID_TEXTURE_TYPE.WHITE;
        if (this._solidTexCache.has(typ)) return this._solidTexCache.get(typ)!;
        const tex = SolidTexture.create(typ);
        this._solidTexCache.set(typ, tex);
        this._allTextures.add(tex);
        return tex;
    }
    /** 获取缓存的品红 1×1 纹理（错误/缺失贴图兜底）。 */
    public getMagentaTexture(): SolidTexture {
        const typ = SOLID_TEXTURE_TYPE.MAGENTA;
        if (this._solidTexCache.has(typ)) return this._solidTexCache.get(typ)!;
        const tex = SolidTexture.create(typ);
        this._solidTexCache.set(typ, tex);
        this._allTextures.add(tex);
        return tex;
    }
    /** 获取缓存的默认法线纹理（0.5,0.5,1）。 */
    public getDefaultNormalTexture(): SolidTexture {
        const typ = SOLID_TEXTURE_TYPE.NORMAL_DEFAULT;
        if (this._solidTexCache.has(typ)) return this._solidTexCache.get(typ)!;
        const tex = SolidTexture.create(typ);
        this._solidTexCache.set(typ, tex);
        this._allTextures.add(tex);
        return tex;
    }

    /** 获取黑色纯色 cube 纹理（环境兜底）。 */
    public getEmptyCubeTexture(): SolidCubeTexture {
        const tex = SolidCubeTexture.createBlackCube();
        this._allTextures.add(tex);
        return tex;
    }

    /** @deprecated 使用 ImageLoader.instance.load()，并交由 AssetStore 管理缓存 */
    public async loadImageTexture(
        name: string,
        url: string,
        opt?: Partial<TextureCreateOptions>,
        cacheKey: string = `${url}|${opt?.colorSpace ?? ''}`
    ): Promise<ImageTexture> {
        if (this._imageCache.has(cacheKey)) {
            const cacheTex = this._imageCache.get(cacheKey)!;
            cacheTex.incRef();
            return cacheTex;
        }
        const tex = await ImageTexture.load(name, url, opt);
        this._imageCache.set(cacheKey, tex);
        this._allTextures.add(tex);
        tex.incRef();
        return tex;
    }

    /**
     * 从内嵌字节（GLB bufferView / data URI）加载图片纹理。
     * cacheKey 用于区分同一图片在不同 sampler 下的纹理实例。
     * @deprecated 使用 ImageLoader.instance.load() 的 data 源
     */
    public async loadImageTextureFromData(
        name: string,
        data: Uint8Array,
        mimeType: string | null,
        opt?: Partial<TextureCreateOptions>,
        cacheKey: string = `${name}|${opt?.colorSpace ?? ''}`
    ): Promise<ImageTexture> {
        if (this._imageCache.has(cacheKey)) {
            const cacheTex = this._imageCache.get(cacheKey)!;
            cacheTex.incRef();
            return cacheTex;
        }

        try {
            const buffer = data.buffer.slice(
                data.byteOffset,
                data.byteOffset + data.byteLength
            ) as ArrayBuffer;
            const blob = new Blob([buffer], {
                type: mimeType ?? 'application/octet-stream',
            });
            const bitmap = await createImageBitmap(blob);
            const tex = ImageTexture.createFromBitmap(name, cacheKey, bitmap, opt);
            this._imageCache.set(cacheKey, tex);
            this._allTextures.add(tex);
            tex.incRef();
            return tex;
        } catch (err) {
            console.warn(`内嵌图片创建失败: ${name}，使用品红兜底纹理`, err);
            return this.getMagentaTexture() as unknown as ImageTexture;
        }
    }

    /** @deprecated 使用 VideoLoader.instance.load()，它会管理媒体元素与帧回调 */
    public async loadVideoTexture(name: string, videoUrl: string, partialOpt?: Partial<TextureCreateOptions & { autoUpdate?: boolean; muted?: boolean; loop?: boolean }>): Promise<VideoTexture> {
        const { autoUpdate = true, muted = true, loop = false, ...texOpt } = partialOpt ?? {};

        const video = document.createElement("video");
        video.crossOrigin = "anonymous";
        video.muted = muted;
        video.loop = loop;
        video.preload = "auto";
        video.src = videoUrl;

        await new Promise((resolve, reject) => {
            video.addEventListener("loadedmetadata", resolve);
            video.addEventListener("error", reject);
        });

        video.play().catch(err => console.warn("视频自动播放受限", err));

        const tex = VideoTexture.create(name, video, autoUpdate, texOpt);
        this._allTextures.add(tex);
        tex.incRef();
        return tex;
    }

    /**
     * 创建基础（可写 / 渲染附件）纹理并登记管理。
     * @param name 名称
     * @param opt 纹理选项
     * @returns 基础纹理
     */
    public createBaseTexture(name: string, opt: Partial<BaseTextureOptions>): BaseTexture {
        const tex = BaseTexture.create(name, opt);
        this._allTextures.add(tex);
        return tex;
    }

    /**
     * 创建画布纹理并登记管理。
     * @param name 名称
     * @param canvas 画布源
     * @param opt 纹理选项
     * @returns 画布纹理
     */
    public createCanvasTexture(name: string, canvas: HTMLCanvasElement | OffscreenCanvas, opt?: Partial<TextureCreateOptions>): CanvasTexture {
        const tex = CanvasTexture.create(name, canvas, opt);
        this._allTextures.add(tex);
        return tex;
    }

    /** 设备丢失：仅重置与新设备相关的计算管线，不销毁缓存中的纹理对象。 */
    public onDeviceLost(): void {
        resetMipComputePipelines();
    }

    /** 释放与新设备相关的计算管线（等价于 `onDeviceLost`）。 */
    public release(): void {
        this.onDeviceLost();
    }

    /** 销毁并清空全部缓存纹理与 mip 管线。 */
    public destroy(): void {
        this._allTextures.forEach(tex => tex.destroy());
        this._allTextures.clear();
        this._imageCache.clear();
        this._solidTexCache.clear();
        resetMipComputePipelines();
    }
}