import { GPUTexturePool } from "../core/render/gpu-texture-pool";
import { TextureCreateOptions, configureMipmapGeneration } from "./texture-options";
import { TextureManager } from "./texture-manager";
import { AbstractTexture } from "./abstract-texture";
import { GPUTextureResource } from "../core/resource/gpu-texture-resource";
import { getGPUDevice } from '../core/gpu-device-provider';
import { ASSET_TYPE } from "../asset/asset-types";
import type { Asset } from "../asset/asset-types";
import { decodeImageBitmapFromSource } from "./image-source";
import type { ImageTextureSource } from "./image-source";
import { TEXTURE_FILTER_MODE, TEXTURE_FORMAT, TEXTURE_WRAP_MODE } from "../constant";
import { COLOR_SPACE } from '../color/color-space';

/**
 * 图片纹理选项。
 * @group 纹理
 */
export interface ImageTextureOptions extends TextureCreateOptions {
    bitmap: ImageBitmap
}

/**
 * 图片纹理（以 `HTMLImageElement` / `ImageBitmap` 为源，实现 {@link Asset} 以接入资产引用计数）。
 * @group 纹理
 */
export class ImageTexture extends AbstractTexture<ImageTextureOptions> implements Asset {
    public assetKey = '';
    public readonly assetType = ASSET_TYPE.IMAGE;
    private _source: ImageTextureSource | null;

    constructor(
        name: string,
        url: string,
        bitmap: ImageBitmap,
        opt: TextureCreateOptions,
        source: ImageTextureSource | null = null
    ) {
        super(name, url, { ...opt, bitmap: bitmap });
        this._source = source;
        bitmap.close();
    }

    public get source(): ImageTextureSource | null {
        return this._source;
    }

    protected setDescriptor(options: ImageTextureOptions): GPUTextureDescriptor {
        const w = options.bitmap.width;
        const h = options.bitmap.height;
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
        };
    }

    protected generateTextureResource(options: ImageTextureOptions): GPUTextureResource {
        const texRes = GPUTexturePool.instance.get(this.descriptor);
        // 上传原图Mip0
        getGPUDevice().queue.copyExternalImageToTexture(
            { source: options.bitmap },
            { texture: texRes.texture, mipLevel: 0 },
            [options.bitmap.width, options.bitmap.height]
        );
        return texRes;
    }

    public resize(width: number, height: number): void {
    }

    private static getDefaultOptions(
        partialOpt?: Partial<TextureCreateOptions>
    ): TextureCreateOptions {
        const defaultOpt: TextureCreateOptions = {
            width: 0,
            height: 0,
            format: TEXTURE_FORMAT.RGBA_8_UNORM,
            colorSpace: COLOR_SPACE.SRGB,
            minFilter: TEXTURE_FILTER_MODE.LINEAR,
            magFilter: TEXTURE_FILTER_MODE.LINEAR,
            mipFilter: TEXTURE_FILTER_MODE.NEAREST,
            wrapU: TEXTURE_WRAP_MODE.REPEAT,
            wrapV: TEXTURE_WRAP_MODE.REPEAT,
            generateMipmap: false,
            anisotropy: 0,
            sampleCount: 1,
            uvOffset: [0, 0],
            uvScale: [1, 1],
            uvRotation: 0,
        };
        return { ...defaultOpt, ...partialOpt };
    }

    /**
     * 从已解码的 ImageBitmap 创建纹理。
     * 供 GLB bufferView / data URI 内嵌图片复用。
     */
    public static createFromBitmap(
        name: string,
        sourcePath: string,
        bitmap: ImageBitmap,
        partialOpt?: Partial<TextureCreateOptions>,
        source: ImageTextureSource | null = null
    ): ImageTexture {
        const opt = this.getDefaultOptions(partialOpt);
        const tex = new ImageTexture(name, sourcePath, bitmap, opt, source);
        tex.retain();
        if (tex.mipLevelCount > 1) tex.generateMipmap();
        return tex;
    }

    /** @deprecated 使用 ImageLoader.instance.load() */
    public static async load(name: string, url: string, partialOpt?: Partial<TextureCreateOptions>): Promise<ImageTexture> {
        try {
            const res = await fetch(url);
            const blob = await res.blob();
            const bitmap = await createImageBitmap(blob);
            return this.createFromBitmap(
                name,
                url,
                bitmap,
                partialOpt,
                { kind: 'url', url }
            );
        } catch (err) {
            console.warn(`图片加载失败: ${url}，使用品红兜底纹理`, err);
            return TextureManager.instance.getMagentaTexture() as unknown as ImageTexture;
        }
    }

    /** 设备丢失/来源变更后重新解码并上传；尺寸需与原图一致。 */
    public async recreate(): Promise<void> {
        if (this.destroyed || !this._source) return;

        const bitmap = await decodeImageBitmapFromSource(this._source);
        try {
            this.options.bitmap = bitmap;
            this.texRes = this.generateTextureResource(this.options);
            if (this.mipLevelCount > 1) {
                this.generateMipmap();
            }
            this.markRecreated();
        } finally {
            bitmap.close();
        }
    }

    public destroy(): void {
        if (this.destroyed) return;
        this._source = null;
        GPUTexturePool.instance.release(this.texRes);
        this.finalizeDestroy();
    }
}