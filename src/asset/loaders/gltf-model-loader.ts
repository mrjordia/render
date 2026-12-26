import { ASSET_LOAD_PHASE, ASSET_TYPE } from '../asset-types';
import type { AssetDescriptor, ModelAssetOptions } from '../asset-types';
import type { AssetCreateContext } from '../asset-loader';
import type { AbstractTexture } from '../../texture/abstract-texture';
import type { GltfAssetResource } from '../formats/gltf/gltf-asset';
import type { GltfFetch } from '../formats/gltf/gltf-container';
import type { GltfMeshoptDecoder } from '../formats/gltf/gltf-meshopt';
import type {
    GltfMaterialBuildOptions,
    GltfTextureResolver,
} from '../formats/gltf/gltf-material-builder';
import type { GltfParser } from '../formats/gltf/gltf-parser';
import type { GltfParserOptions } from '../formats/gltf/gltf-parser';
import { AbstractAssetLoader, AbstractAssetLoaderConfig } from './abstract-asset-loader';
import type { ImageLoader } from './image-loader';

/** glTF 模型加载器配置。 */
export interface GltfModelLoaderConfig extends AbstractAssetLoaderConfig {
    /** 贴图依赖 Loader；默认按需加载 ImageLoader.instance，需与 store 保持一致 */
    imageLoader?: ImageLoader;
    parser?: GltfParser;
}

/**
 * glTF/GLB 模型 Loader。
 *
 * 解析交给 GltfParser；缓存、引用计数、贴图依赖释放交给 AssetStore。
 * Parser 与 ImageLoader 按需动态加载，避免仅使用 GltfLoader 时拉起整套几何/着色器依赖。
 */
export class GltfModelLoader extends AbstractAssetLoader<ASSET_TYPE.MODEL, GltfAssetResource> {
    public readonly type = ASSET_TYPE.MODEL;
    public readonly extensions = ['.gltf', '.glb'] as const;
    public readonly mimeTypes = ['model/gltf+json', 'model/gltf-binary'] as const;

    private static _instance: GltfModelLoader | null = null;
    private _imageLoader: ImageLoader | null;
    private _parser: GltfParser | null;

    constructor(config: GltfModelLoaderConfig = {}) {
        super(config);
        this._imageLoader = config.imageLoader ?? null;
        this._parser = config.parser ?? null;
    }

    public static get instance(): GltfModelLoader {
        if (!GltfModelLoader._instance) {
            GltfModelLoader._instance = new GltfModelLoader();
        }
        return GltfModelLoader._instance;
    }

    public async create(
        descriptor: AssetDescriptor<ASSET_TYPE.MODEL>,
        context: AssetCreateContext
    ): Promise<GltfAssetResource> {
        const textureAssets = new Map<AbstractTexture, number>();
        const options = this._buildParserOptions(descriptor, context, textureAssets);

        try {
            const parser = await this._getParser();
            return await parser.parse(descriptor.url, options);
        } catch (error) {
            this._releaseTextureAssets(textureAssets);
            throw error;
        }
    }

    public destroy(asset: GltfAssetResource): void {
        asset.destroy();
    }

    public async recreate(asset: GltfAssetResource): Promise<void> {
        await asset.recreate();
    }

    private async _getParser(): Promise<GltfParser> {
        if (this._parser) return this._parser;
        // @ts-ignore TS2835: 动态 import 由 webpack/ts-node 解析扩展名
        const { GltfParser } = await import('../formats/gltf/gltf-parser');
        const parser: GltfParser = new GltfParser();
        this._parser = parser;
        return parser;
    }

    private async _getImageLoader(): Promise<ImageLoader> {
        if (this._imageLoader) return this._imageLoader;
        // @ts-ignore TS2835: 动态 import 由 webpack/ts-node 解析扩展名
        const { ImageLoader } = await import('./image-loader');
        const loader: ImageLoader = new ImageLoader({
            store: this.store,
            baseUrl: this.baseUrl,
        });
        this._imageLoader = loader;
        return loader;
    }

    private _buildParserOptions(
        descriptor: AssetDescriptor<ASSET_TYPE.MODEL>,
        context: AssetCreateContext,
        textureAssets: Map<AbstractTexture, number>
    ): GltfParserOptions {
        const options: ModelAssetOptions = descriptor.options ?? {};
        const format = options.formatOptions ?? {};
        const customFetch = format.fetch as GltfFetch | undefined;
        const customResolver = format.textureResolver as GltfTextureResolver | undefined;
        const meshoptDecoder = format.meshoptDecoder as GltfMeshoptDecoder | undefined;

        const gltfFetch: GltfFetch = customFetch ?? (url =>
            context.fetch(url, { signal: context.signal })
        );
        const textureResolver = customResolver
            ?? this._createDefaultTextureResolver(context, textureAssets);

        return {
            fetch: gltfFetch,
            baseUrl: options.baseUrl ?? this.baseUrl,
            maxBones: options.maxBones,
            defaultWrapMode: options.defaultWrapMode,
            generateTangents: options.generateTangents,
            material: format.material as GltfMaterialBuildOptions | undefined,
            textureResolver,
            deferWebGPUInit: format.deferWebGPUInit as boolean | undefined,
            meshoptDecoder,
            textureAssets,
        };
    }

    private _createDefaultTextureResolver(
        context: AssetCreateContext,
        textureAssets: Map<AbstractTexture, number>
    ): GltfTextureResolver {
        return async (_textureIndex, image, textureOptions, cacheKey, name) => {
            const imageLoader = await this._getImageLoader();
            const imageOptions = { ...textureOptions, recreateSource: 'keep-data' as const };
            const imageDescriptor: AssetDescriptor<ASSET_TYPE.IMAGE> = image?.data
                ? {
                    type: ASSET_TYPE.IMAGE,
                    url: name,
                    key: cacheKey,
                    source: {
                        kind: 'data',
                        data: image.data,
                        mimeType: image.mimeType ?? undefined,
                    },
                    options: imageOptions,
                }
                : {
                    type: ASSET_TYPE.IMAGE,
                    url: image?.resolvedUri ?? image?.uri ?? name,
                    key: cacheKey,
                    options: imageOptions,
                };

            const asset = await imageLoader.load(imageDescriptor, {
                signal: context.signal,
                onProgress: progress => context.report({
                    phase: ASSET_LOAD_PHASE.DEPENDENCIES,
                    loaded: progress.loaded,
                    total: progress.total,
                    ratio: progress.ratio,
                    item: name,
                }),
            });

            textureAssets.set(asset, (textureAssets.get(asset) ?? 0) + 1);
            return asset;
        };
    }

    private _releaseTextureAssets(textureAssets: Map<AbstractTexture, number>): void {
        for (const [texture, count] of textureAssets) {
            for (let i = 0; i < count; i++) {
                try {
                    texture.release();
                } catch (error) {
                    console.warn('[GltfModelLoader] 释放贴图依赖失败', error);
                }
            }
        }
        textureAssets.clear();
    }
}
