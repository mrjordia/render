import { ASSET_TYPE } from '../asset-types';
import type {
    AssetDescriptor,
    AssetProgress,
    RetryPolicy,
} from '../asset-types';
import type {
    AssetLoadOptions,
    AssetScheduler,
} from '../asset-loader';
import { GltfModelLoader } from './gltf-model-loader';
import type { ANIMATION_WRAP } from '../../constant';
import type { GltfAssetResource } from '../formats/gltf/gltf-asset';
import type { GltfFetch } from '../formats/gltf/gltf-container';
import type { GltfMeshoptDecoder } from '../formats/gltf/gltf-meshopt';
import type {
    GltfMaterialBuildOptions,
    GltfTextureResolver,
} from '../formats/gltf/gltf-material-builder';
import type { GltfParser } from '../formats/gltf/gltf-parser';
import type { GltfParserOptions } from '../formats/gltf/gltf-parser';

/** glTF 加载选项。 */
export interface GltfLoadOptions {
    /** 自定义 glTF 容器 fetch；函数不会参与自动 key */
    fetch?: GltfFetch;
    /** 相对资源基准目录 */
    baseUrl?: string;
    /** 最大骨骼数，默认 MAX_BONES */
    maxBones?: number;
    /** 动画默认循环模式 */
    defaultWrapMode?: ANIMATION_WRAP;
    /** 是否自动生成切线，默认 true */
    generateTangents?: boolean;
    /** 材质构建选项 */
    material?: GltfMaterialBuildOptions;
    /** 自定义纹理解析器；函数不会参与自动 key */
    textureResolver?: GltfTextureResolver;
    /** 延迟 GPU 初始化，仅供测试或自行控制上传时机 */
    deferWebGPUInit?: boolean;
    /**
     * 可选的 `EXT_meshopt_compression` 外部解码器；不提供时核心不会自动加载 WASM。
     * 自定义 decoder 不参与自动缓存 key，使用共享缓存时建议同时提供稳定 `key`。
     */
    meshoptDecoder?: GltfMeshoptDecoder;
    /** 显式缓存 key；自定义 resolver/fetch 时建议提供 */
    key?: string;
    signal?: AbortSignal;
    onProgress?: (progress: AssetProgress) => void;
    retry?: RetryPolicy;
    timeoutMs?: number;
    scheduler?: AssetScheduler | null;
}

/**
 * glTF/GLB 兼容 facade。
 *
 * - load() 保持原有分散入口；
 * - 内部委托 GltfModelLoader → AssetStore 共享缓存/引用计数；
 * - parse() 提供无缓存的高级解析入口。
 */
export class GltfLoader {
    private static _instance: GltfLoader | null = null;

    public static get instance(): GltfLoader {
        if (!GltfLoader._instance) {
            GltfLoader._instance = new GltfLoader();
        }
        return GltfLoader._instance;
    }

    private readonly _loader: GltfModelLoader;
    private _parser: GltfParser | null;

    constructor(
        loader: GltfModelLoader = GltfModelLoader.instance,
        parser?: GltfParser
    ) {
        this._loader = loader;
        this._parser = parser ?? null;
    }

    /** 加载并解析 glTF/GLB，返回可复用的模型资源 */
    public load(
        url: string,
        options: GltfLoadOptions = {}
    ): Promise<GltfAssetResource> {
        return this._loader.load(
            this._toDescriptor(url, options),
            this._toLoadOptions(options)
        );
    }

    /** 直接使用统一描述符加载，供 AssetSystem / 高级调用方使用 */
    public loadDescriptor(
        descriptor: AssetDescriptor<ASSET_TYPE.MODEL>,
        options?: AssetLoadOptions
    ): Promise<GltfAssetResource> {
        return this._loader.load(descriptor, options);
    }

    /** 无缓存解析；返回资产带 +1 引用，调用方需 release */
    public async parse(
        url: string,
        options: GltfLoadOptions = {}
    ): Promise<GltfAssetResource> {
        const parser = await this._getParser();
        const asset = await parser.parse(url, this._toParserOptions(options));
        asset.retain();
        return asset;
    }

    /** 释放一次引用；实际销毁由 AssetStore 决定 */
    public release(asset: GltfAssetResource): void {
        asset.release();
    }

    private async _getParser(): Promise<GltfParser> {
        if (this._parser) return this._parser;
        // @ts-ignore TS2835: 动态 import 由 webpack/ts-node 解析扩展名
        const { GltfParser } = await import('../formats/gltf/gltf-parser');
        const parser: GltfParser = new GltfParser();
        this._parser = parser;
        return parser;
    }

    private _toDescriptor(
        url: string,
        options: GltfLoadOptions
    ): AssetDescriptor<ASSET_TYPE.MODEL> {
        return {
            type: ASSET_TYPE.MODEL,
            url,
            key: options.key,
            signal: options.signal,
            options: {
                baseUrl: options.baseUrl,
                maxBones: options.maxBones,
                defaultWrapMode: options.defaultWrapMode,
                generateTangents: options.generateTangents,
                formatOptions: {
                    fetch: options.fetch,
                    material: options.material,
                    textureResolver: options.textureResolver,
                    deferWebGPUInit: options.deferWebGPUInit,
                    meshoptDecoder: options.meshoptDecoder,
                },
            },
        };
    }

    private _toLoadOptions(options: GltfLoadOptions): AssetLoadOptions {
        return {
            signal: options.signal,
            onProgress: options.onProgress,
            retry: options.retry,
            timeoutMs: options.timeoutMs,
            scheduler: options.scheduler,
        };
    }

    private _toParserOptions(options: GltfLoadOptions): GltfParserOptions {
        return {
            fetch: options.fetch,
            baseUrl: options.baseUrl,
            maxBones: options.maxBones,
            defaultWrapMode: options.defaultWrapMode,
            generateTangents: options.generateTangents,
            material: options.material,
            textureResolver: options.textureResolver,
            deferWebGPUInit: options.deferWebGPUInit,
            meshoptDecoder: options.meshoptDecoder,
        };
    }
}
