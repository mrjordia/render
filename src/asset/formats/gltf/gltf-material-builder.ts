import { AbstractMaterial } from '../../../material/abstract-material';
import { MeshBasicMaterial, MeshBasicMaterialConfig } from '../../../material/mesh-basic-material';
import { MeshStandardMaterial, MeshStandardMaterialConfig } from '../../../material/mesh-standard-material';
import { AbstractTexture } from '../../../texture/abstract-texture';
import { TextureManager } from '../../../texture/texture-manager';
import type { TextureCreateOptions } from '../../../texture/texture-options';
import { Color3 } from '../../../math/color3';
import { MESH_MATERIAL_SIDE, TEXTURE_FILTER_MODE, TEXTURE_WRAP_MODE } from '../../../constant';
import { COLOR_SPACE } from '../../../color/color-space';
import { TEXTURE_UV_SET } from '../../../material/texture-transform';
import type { TextureUvSet, TextureUvTransform } from '../../../material/texture-transform';
import { GltfContainer, GltfImageSource } from './gltf-container';
import {
    GLTF_TEXTURE_FILTER,
    GLTF_TEXTURE_WRAP,
    GltfPrimitive,
    GltfRoot,
    GltfSampler,
    GltfTextureInfo,
    GltfTextureTransform,
} from './gltf-types';

/** glTF 纹理解析函数：按 image / 选项创建或复用纹理。 */
export type GltfTextureResolver = (
    textureIndex: number,
    image: GltfImageSource | null,
    options: Partial<TextureCreateOptions>,
    cacheKey: string,
    name: string
) => Promise<AbstractTexture>;

/** glTF 材质构建选项。 */
export interface GltfMaterialBuildOptions {
    /**
     * alphaMode=MASK 的旧版降级方式。
     *
     * @deprecated `alphaMode=MASK` 现已默认映射为材质 `alphaTest`（使用 `alphaCutoff`，默认 0.5）。
     * 仅在显式传入 `'opaque'` / `'blend'` 时保留旧降级行为；不传时启用原生 alpha 测试。
     */
    alphaMaskFallback?: 'opaque' | 'blend';
    /** 是否将 KHR_materials_unlit 映射为 MeshBasicMaterial，默认 true */
    useUnlitBasicMaterial?: boolean;
}

interface MinFilterInfo {
    minFilter: TEXTURE_FILTER_MODE;
    mipFilter: TEXTURE_FILTER_MODE;
    generateMipmap: boolean;
}

interface LoadedGltfTextureInfo {
    readonly texture: AbstractTexture | null;
    readonly uvTransform: TextureUvTransform | null;
    readonly uvSet: TextureUvSet;
}

/** glTF 颜色类贴图槽位；baseColor/emissive 为 sRGB，其余为线性数据。 */
export type GltfColorTextureSlot =
    | 'baseColor'
    | 'emissive'
    | 'normal'
    | 'metallicRoughness'
    | 'occlusion';

/**
 * 按纹理槽返回其应使用的颜色空间（baseColor / emissive 为 sRGB，其余为线性）。
 * @param slot 纹理槽
 * @returns 对应颜色空间
 * @group 资产
 */
export function resolveGltfTextureColorSpace(slot: GltfColorTextureSlot): COLOR_SPACE {
    return slot === 'baseColor' || slot === 'emissive'
        ? COLOR_SPACE.SRGB
        : COLOR_SPACE.LINEAR_SRGB;
}

function clamp01(value: number): number {
    return Math.max(0, Math.min(1, value));
}

function isFiniteNumber(value: unknown): value is number {
    return typeof value === 'number' && Number.isFinite(value);
}

function isFiniteVec2(value: unknown): value is [number, number] {
    return Array.isArray(value)
        && value.length === 2
        && isFiniteNumber(value[0])
        && isFiniteNumber(value[1]);
}

function mapMagFilter(value?: GLTF_TEXTURE_FILTER): TEXTURE_FILTER_MODE {
    return value === GLTF_TEXTURE_FILTER.NEAREST
        ? TEXTURE_FILTER_MODE.NEAREST
        : TEXTURE_FILTER_MODE.LINEAR;
}

function mapMinFilter(value?: GLTF_TEXTURE_FILTER): MinFilterInfo {
    switch (value ?? GLTF_TEXTURE_FILTER.LINEAR_MIPMAP_LINEAR) {
        case GLTF_TEXTURE_FILTER.NEAREST:
            return {
                minFilter: TEXTURE_FILTER_MODE.NEAREST,
                mipFilter: TEXTURE_FILTER_MODE.NEAREST,
                generateMipmap: false,
            };
        case GLTF_TEXTURE_FILTER.LINEAR:
            return {
                minFilter: TEXTURE_FILTER_MODE.LINEAR,
                mipFilter: TEXTURE_FILTER_MODE.NEAREST,
                generateMipmap: false,
            };
        case GLTF_TEXTURE_FILTER.NEAREST_MIPMAP_NEAREST:
            return {
                minFilter: TEXTURE_FILTER_MODE.NEAREST,
                mipFilter: TEXTURE_FILTER_MODE.NEAREST,
                generateMipmap: true,
            };
        case GLTF_TEXTURE_FILTER.LINEAR_MIPMAP_NEAREST:
            return {
                minFilter: TEXTURE_FILTER_MODE.LINEAR,
                mipFilter: TEXTURE_FILTER_MODE.NEAREST,
                generateMipmap: true,
            };
        case GLTF_TEXTURE_FILTER.NEAREST_MIPMAP_LINEAR:
            return {
                minFilter: TEXTURE_FILTER_MODE.NEAREST,
                mipFilter: TEXTURE_FILTER_MODE.LINEAR,
                generateMipmap: true,
            };
        case GLTF_TEXTURE_FILTER.LINEAR_MIPMAP_LINEAR:
        default:
            return {
                minFilter: TEXTURE_FILTER_MODE.LINEAR,
                mipFilter: TEXTURE_FILTER_MODE.LINEAR,
                generateMipmap: true,
            };
    }
}

function mapWrapMode(value?: GLTF_TEXTURE_WRAP): TEXTURE_WRAP_MODE {
    switch (value ?? GLTF_TEXTURE_WRAP.REPEAT) {
        case GLTF_TEXTURE_WRAP.CLAMP_TO_EDGE:
            return TEXTURE_WRAP_MODE.CLAMP_TO_EDGE;
        case GLTF_TEXTURE_WRAP.MIRRORED_REPEAT:
            return TEXTURE_WRAP_MODE.MIRROR_REPEAT;
        case GLTF_TEXTURE_WRAP.REPEAT:
        default:
            return TEXTURE_WRAP_MODE.REPEAT;
    }
}

/** glTF sampler -> 现有 TextureCreateOptions */
export function buildTextureCreateOptions(
    sampler?: GltfSampler
): Partial<TextureCreateOptions> {
    const minFilter = mapMinFilter(sampler?.minFilter);
    return {
        minFilter: minFilter.minFilter,
        magFilter: mapMagFilter(sampler?.magFilter),
        mipFilter: minFilter.mipFilter,
        wrapU: mapWrapMode(sampler?.wrapS),
        wrapV: mapWrapMode(sampler?.wrapT),
        generateMipmap: minFilter.generateMipmap,
        uvOffset: [0, 0],
        uvScale: [1, 1],
        uvRotation: 0,
    };
}

/**
 * 默认 glTF 纹理解析器：按图片数据创建/复用纹理，图片缺失时返回白色占位纹理。
 * @param image 图片源（data URI / bufferView / 外部 URL）
 * @param options 纹理创建选项
 * @param cacheKey 缓存键
 * @param name 纹理名称
 * @returns 解析得到的纹理
 * @group 资产
 */
export async function defaultTextureResolver(
    _textureIndex: number,
    image: GltfImageSource | null,
    options: Partial<TextureCreateOptions>,
    cacheKey: string,
    name: string
): Promise<AbstractTexture> {
    if (!image) return TextureManager.instance.getWhiteTexture();

    if (image.data) {
        return TextureManager.instance.loadImageTextureFromData(
            name,
            image.data,
            image.mimeType,
            options,
            cacheKey
        );
    }

    const url = image.resolvedUri ?? image.uri;
    if (url) {
        return TextureManager.instance.loadImageTexture(name, url, options, cacheKey);
    }

    console.warn(`[GltfMaterialBuilder] 图片 ${image.index} 没有可用数据，使用白色兜底纹理`);
    return TextureManager.instance.getWhiteTexture();
}

/**
 * glTF material/texture -> 现有 MeshStandardMaterial / MeshBasicMaterial。
 *
 * @remarks
 * 纹理解析默认接入 TextureManager；测试或自定义资源系统可注入 resolver。
 * 支持 glTF sampler 与 `KHR_texture_transform`（baseColor / normal / metallicRoughness / occlusion / emissive）；
 * 支持 `normalTexture.scale`、`occlusionTexture.strength`、`emissiveFactor` / `emissiveTexture`、
 * `alphaMode=OPAQUE/BLEND/MASK`（MASK 映射为材质 `alphaTest`），以及 `KHR_materials_unlit`。
 */
export class GltfMaterialBuilder {
    private readonly _container: GltfContainer;
    private readonly _json: GltfRoot;
    private readonly _options: GltfMaterialBuildOptions;
    private readonly _resolveTexture: GltfTextureResolver;
    private readonly _textureCache = new Map<string, Promise<AbstractTexture | null>>();
    private readonly _materialCache = new Map<number, Promise<AbstractMaterial>>();

    constructor(
        container: GltfContainer,
        options: GltfMaterialBuildOptions = {},
        textureResolver: GltfTextureResolver = defaultTextureResolver
    ) {
        this._container = container;
        this._json = container.json;
        this._options = options;
        this._resolveTexture = textureResolver;
    }

    public get json(): GltfRoot {
        return this._json;
    }

    /** 构建指定 material；不传索引时构建 glTF 默认材质 */
    public build(materialIndex?: number): Promise<AbstractMaterial> {
        let index = materialIndex;
        const materials = this._json.materials ?? [];
        if (index !== undefined && !materials[index]) {
            this._warn(`materials[${index}] 不存在，使用默认材质`);
            index = undefined;
        }

        const key = index ?? -1;
        const cached = this._materialCache.get(key);
        if (cached) return cached;

        const promise = this._buildMaterial(index);
        this._materialCache.set(key, promise);
        promise.catch(() => this._materialCache.delete(key));
        return promise;
    }

    /** 构建 primitive 引用的材质；未指定时使用默认材质 */
    public buildForPrimitive(primitive: GltfPrimitive): Promise<AbstractMaterial> {
        return this.build(primitive.material);
    }

    /** 构建全部 glTF material */
    public async buildAll(): Promise<AbstractMaterial[]> {
        const materials = this._json.materials ?? [];
        const results: AbstractMaterial[] = [];

        for (let i = 0; i < materials.length; i++) {
            try {
                results.push(await this.build(i));
            } catch (error) {
                this._warn(`构建 materials[${i}] 失败，使用默认材质: ${(error as Error).message}`);
                results.push(await this.build(undefined));
            }
        }
        return results;
    }


    private async _buildMaterial(materialIndex?: number): Promise<AbstractMaterial> {
        const definition = materialIndex !== undefined
            ? this._json.materials?.[materialIndex]
            : undefined;
        const label = materialIndex !== undefined
            ? `materials[${materialIndex}]`
            : 'default material';
        const pbr = definition?.pbrMetallicRoughness;

        const baseColorFactor = pbr?.baseColorFactor ?? [1, 1, 1, 1];
        const baseColor = new Color3(
            clamp01(baseColorFactor[0] ?? 1),
            clamp01(baseColorFactor[1] ?? 1),
            clamp01(baseColorFactor[2] ?? 1)
        );
        const baseAlpha = clamp01(baseColorFactor[3] ?? 1);
        const alphaMode = definition?.alphaMode ?? 'OPAQUE';
        const unlit = !!definition?.extensions?.['KHR_materials_unlit'];
        const useUnlitBasicMaterial = unlit && this._options.useUnlitBasicMaterial !== false;
        let opacity = baseAlpha;
        let transparent = alphaMode === 'BLEND';
        let alphaTest = 0;

        if (alphaMode === 'OPAQUE') {
            opacity = 1;
            transparent = false;
        } else if (alphaMode === 'MASK') {
            const fallback = this._options.alphaMaskFallback;
            if (fallback === 'opaque') {
                opacity = 1;
                transparent = false;
            } else if (fallback === 'blend') {
                opacity = baseAlpha;
                transparent = true;
            } else {
                transparent = false;
                const cutoff = this._parseAlphaCutoff(definition?.alphaCutoff, label);
                if (cutoff > 0) {
                    opacity = baseAlpha;
                    alphaTest = cutoff;
                } else {
                    // cutoff=0 时 `alpha < 0` 永不触发 discard，MASK 等价不透明
                    opacity = 1;
                    alphaTest = 0;
                }
            }
        }

        const emptyTextureInfo: LoadedGltfTextureInfo = {
            texture: null,
            uvTransform: null,
            uvSet: TEXTURE_UV_SET.UV0,
        };
        const albedoInfo = await this._loadTextureInfo(
            pbr?.baseColorTexture,
            `${label}.baseColorTexture`,
            'baseColor'
        );
        const normalInfo = useUnlitBasicMaterial
            ? emptyTextureInfo
            : await this._loadTextureInfo(
                definition?.normalTexture,
                `${label}.normalTexture`,
                'normal'
            );
        const metallicRoughnessInfo = useUnlitBasicMaterial
            ? emptyTextureInfo
            : await this._loadTextureInfo(
                pbr?.metallicRoughnessTexture,
                `${label}.metallicRoughnessTexture`,
                'metallicRoughness'
            );
        const aoInfo = useUnlitBasicMaterial
            ? emptyTextureInfo
            : await this._loadTextureInfo(
                definition?.occlusionTexture,
                `${label}.occlusionTexture`,
                'occlusion'
            );
        const emissiveInfo = useUnlitBasicMaterial
            ? emptyTextureInfo
            : await this._loadTextureInfo(
                definition?.emissiveTexture,
                `${label}.emissiveTexture`,
                'emissive'
            );

        const extensionNames = Object.keys(definition?.extensions ?? {});
        for (const extensionName of extensionNames) {
            if (extensionName !== 'KHR_materials_unlit') {
                this._warn(`${label} 使用暂不支持的材质扩展 ${extensionName}，将忽略`);
            }
        }

        const side = definition?.doubleSided
            ? MESH_MATERIAL_SIDE.DOUBLE
            : MESH_MATERIAL_SIDE.FRONT;
        const name = definition?.name
            ?? (materialIndex !== undefined ? `material_${materialIndex}` : 'gltf_default');

        if (unlit) {
            this._warn(`${label} 使用 KHR_materials_unlit，映射为 MeshBasicMaterial`);
            if (useUnlitBasicMaterial) {
                const config: Partial<MeshBasicMaterialConfig> = {
                    name,
                    albedoColor: baseColor,
                    // glTF baseColorFactor 按规范是线性值
                    albedoColorSpace: COLOR_SPACE.LINEAR_SRGB,
                    opacity,
                    transparent,
                    side,
                };
                if (alphaTest > 0) config.alphaTest = alphaTest;
                if (albedoInfo.texture) config.albedoTexture = albedoInfo.texture;
                if (albedoInfo.uvTransform) config.albedoUvTransform = albedoInfo.uvTransform;
                config.albedoUvSet = albedoInfo.uvSet;
                return new MeshBasicMaterial(config);
            }
        }

        const normalScale = this._parseNormalScale(definition?.normalTexture?.scale, label);
        const occlusionStrength = this._parseOcclusionStrength(definition?.occlusionTexture?.strength, label);
        const emissiveColor = this._parseEmissiveFactor(definition?.emissiveFactor, label);

        const config: Partial<MeshStandardMaterialConfig> = {
            name,
            albedoColor: baseColor,
            // glTF baseColorFactor 按规范是线性值
            albedoColorSpace: COLOR_SPACE.LINEAR_SRGB,
            opacity,
            transparent,
            side,
            alphaTest,
            albedoTexture: albedoInfo.texture,
            normalTexture: normalInfo.texture,
            metallicRoughnessTexture: metallicRoughnessInfo.texture,
            aoTexture: aoInfo.texture,
            albedoUvTransform: albedoInfo.uvTransform,
            normalUvTransform: normalInfo.uvTransform,
            metallicRoughnessUvTransform: metallicRoughnessInfo.uvTransform,
            aoUvTransform: aoInfo.uvTransform,
            albedoUvSet: albedoInfo.uvSet,
            normalUvSet: normalInfo.uvSet,
            metallicRoughnessUvSet: metallicRoughnessInfo.uvSet,
            aoUvSet: aoInfo.uvSet,
            emissiveUvSet: emissiveInfo.uvSet,
            metallic: clamp01(pbr?.metallicFactor ?? 1),
            roughness: clamp01(pbr?.roughnessFactor ?? 1),
            normalScale,
            occlusionStrength,
            emissiveTexture: emissiveInfo.texture,
            emissiveColor,
            emissiveIntensity: 1,
            emissiveUvTransform: emissiveInfo.uvTransform,
            reflectionTexture: null,
            reflectionIntensity: 1,
        };
        return new MeshStandardMaterial(config);
    }


    private _parseAlphaCutoff(value: number | undefined, label: string): number {
        if (value === undefined) return 0.5;
        if (!isFiniteNumber(value)) {
            this._warn(`${label}.alphaCutoff 非法，使用 0.5`);
            return 0.5;
        }
        return clamp01(value);
    }

    private _parseNormalScale(value: number | undefined, label: string): number {
        if (value === undefined) return 1;
        if (!isFiniteNumber(value)) {
            this._warn(`${label}.normalTexture.scale 非法，使用 1`);
            return 1;
        }
        return value;
    }

    private _parseOcclusionStrength(value: number | undefined, label: string): number {
        if (value === undefined) return 1;
        if (!isFiniteNumber(value)) {
            this._warn(`${label}.occlusionTexture.strength 非法，使用 1`);
            return 1;
        }
        return clamp01(value);
    }

    private _parseEmissiveFactor(value: number[] | undefined, label: string): Color3 {
        if (value === undefined) return new Color3(0, 0, 0);
        if (!Array.isArray(value)
            || value.length !== 3
            || !value.every(isFiniteNumber)) {
            this._warn(`${label}.emissiveFactor 非法，将忽略`);
            return new Color3(0, 0, 0);
        }
        return new Color3(clamp01(value[0]), clamp01(value[1]), clamp01(value[2]));
    }


    private async _loadTextureInfo(
        info: GltfTextureInfo | undefined,
        label: string,
        slot: GltfColorTextureSlot
    ): Promise<LoadedGltfTextureInfo> {
        if (!info) {
            return { texture: null, uvTransform: null, uvSet: TEXTURE_UV_SET.UV0 };
        }

        const uvSet = this._resolveTextureUvSet(info, label);
        const textureIndex = info.index;
        const colorSpace = resolveGltfTextureColorSpace(slot);
        const texture = this._json.textures?.[textureIndex];
        if (!texture) {
            this._warn(`${label} 引用了不存在的 textures[${textureIndex}]`);
            return { texture: null, uvTransform: null, uvSet };
        }

        const uvTransform = this._parseTextureTransform(info, label);

        // 同一 image 在不同语义槽位（baseColor vs normal）需要不同 colorSpace 的纹理实例
        const cacheSlotKey = `${textureIndex}|${colorSpace}`;
        const cached = this._textureCache.get(cacheSlotKey);
        if (cached) return { texture: await cached, uvTransform, uvSet };

        if (texture.source === undefined) {
            this._warn(`textures[${textureIndex}] 缺少 source，跳过纹理`);
            return { texture: null, uvTransform, uvSet };
        }

        const image = this._container.images[texture.source] ?? null;
        if (!image) {
            this._warn(
                `textures[${textureIndex}] 引用了不存在的 images[${texture.source}]`
            );
            return { texture: null, uvTransform, uvSet };
        }

        const sampler = texture.sampler !== undefined
            ? this._json.samplers?.[texture.sampler]
            : undefined;
        if (texture.sampler !== undefined && !sampler) {
            this._warn(
                `textures[${textureIndex}] 引用了不存在的 samplers[${texture.sampler}]，` +
                '使用默认 sampler'
            );
        }
        const textureOptions = {
            ...buildTextureCreateOptions(sampler),
            colorSpace,
        };
        const cacheKey = this._textureCacheKey(image, textureOptions);
        const name = texture.name
            ?? image.name
            ?? `texture_${textureIndex}`;

        const promise = this._resolveTexture(
            textureIndex,
            image,
            textureOptions,
            cacheKey,
            name
        ).catch(error => {
            this._warn(`加载 textures[${textureIndex}] 失败: ${(error as Error).message}`);
            return null;
        });

        this._textureCache.set(cacheSlotKey, promise);
        return { texture: await promise, uvTransform, uvSet };
    }

    /**
     * 解析 textureInfo 使用的 UV 集。
     *
     * @remarks
     * `KHR_texture_transform.texCoord` 优先于 `textureInfo.texCoord`；
     * 当前仅支持 TEXCOORD_0 / TEXCOORD_1，其他值告警并回退 TEXCOORD_0。
     */
    private _resolveTextureUvSet(info: GltfTextureInfo, label: string): TextureUvSet {
        let texCoord: unknown = info.texCoord;
        const rawTransform = info.extensions?.['KHR_texture_transform'];
        if (rawTransform && typeof rawTransform === 'object' && !Array.isArray(rawTransform)) {
            const transform = rawTransform as GltfTextureTransform;
            if (transform.texCoord !== undefined) {
                texCoord = transform.texCoord;
            }
        }

        if (texCoord === undefined || texCoord === 0) return TEXTURE_UV_SET.UV0;
        if (texCoord === 1) return TEXTURE_UV_SET.UV1;

        this._warn(
            `${label} 使用 TEXCOORD_${String(texCoord)}，当前仅支持 TEXCOORD_0 / TEXCOORD_1，` +
            '已回退 TEXCOORD_0'
        );
        return TEXTURE_UV_SET.UV0;
    }

    /**
     * 解析 textureInfo 上的 `KHR_texture_transform`。
     *
     * @remarks
     * - 仅转换 offset / rotation / scale；UV 集由 {@link _resolveTextureUvSet} 统一解析；
     * - 非法字段会告警并忽略对应字段，不影响共享纹理缓存键。
     */
    private _parseTextureTransform(
        info: GltfTextureInfo,
        label: string
    ): TextureUvTransform | null {
        const raw = info.extensions?.['KHR_texture_transform'];
        if (raw === undefined) return null;
        if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
            this._warn(`${label} 的 KHR_texture_transform 结构非法，将忽略`);
            return null;
        }

        const transform = raw as GltfTextureTransform;

        const result: {
            offset?: [number, number];
            scale?: [number, number];
            rotation?: number;
        } = {};
        let hasTransform = false;

        if (transform.offset !== undefined) {
            if (isFiniteVec2(transform.offset)) {
                result.offset = [transform.offset[0], transform.offset[1]];
                hasTransform = true;
            } else {
                this._warn(`${label} 的 KHR_texture_transform.offset 非法，将忽略`);
            }
        }
        if (transform.scale !== undefined) {
            if (isFiniteVec2(transform.scale)) {
                result.scale = [transform.scale[0], transform.scale[1]];
                hasTransform = true;
            } else {
                this._warn(`${label} 的 KHR_texture_transform.scale 非法，将忽略`);
            }
        }
        if (transform.rotation !== undefined) {
            if (typeof transform.rotation === 'number' && Number.isFinite(transform.rotation)) {
                result.rotation = transform.rotation;
                hasTransform = true;
            } else {
                this._warn(`${label} 的 KHR_texture_transform.rotation 非法，将忽略`);
            }
        }

        return hasTransform ? result : null;
    }

    private _textureCacheKey(
        image: GltfImageSource,
        options: Partial<TextureCreateOptions>
    ): string {
        const samplerKey = [
            options.minFilter ?? '',
            options.magFilter ?? '',
            options.mipFilter ?? '',
            options.wrapU ?? '',
            options.wrapV ?? '',
            options.colorSpace ?? '',
            options.generateMipmap ? 1 : 0,
        ].join('|');
        const sourceKey = image.data
            ? `embedded:${this._container.sourceUri}#${image.index}`
            : `uri:${image.resolvedUri ?? image.uri ?? image.index}`;
        return `gltf-texture:${sourceKey}#${samplerKey}`;
    }

    private _warn(message: string): void {
        console.warn(`[GltfMaterialBuilder] ${message}`);
    }
}

