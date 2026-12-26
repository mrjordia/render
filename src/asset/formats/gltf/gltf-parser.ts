import type { ANIMATION_WRAP } from '../../../constant';
import { normalizeAssetUrl } from '../../core/asset-key';
import { AbstractGeometry } from '../../../geometry/abstract-geometry';
import { AbstractMaterial } from '../../../material/abstract-material';
import type { AbstractTexture } from '../../../texture/abstract-texture';
import { loadGltfContainer } from './gltf-container';
import type { GltfFetch } from './gltf-container';
import type { GltfMeshoptDecoder } from './gltf-meshopt';
import { GltfGeometryBuilder } from './gltf-geometry-builder';
import { GltfSkeletonBuilder } from './gltf-skeleton-builder';
import { GltfAnimationBuilder } from './gltf-animation-builder';
import {
    GltfMaterialBuilder,
    GltfMaterialBuildOptions,
    GltfTextureResolver,
    defaultTextureResolver,
} from './gltf-material-builder';
import {
    GltfAssetResource,
    GltfAssetBuildData,
    GltfPrimitiveBinding,
} from './gltf-asset';
import { AnimationClipResource, SkeletonResource } from './gltf-resources';

/** glTF 解析器选项。 */
export interface GltfParserOptions {
    /** 自定义 fetch，便于测试或接入资源系统 */
    fetch?: GltfFetch;
    /** 相对资源基准目录 */
    baseUrl?: string;
    /** 最大骨骼数 */
    maxBones?: number;
    /** 动画默认循环模式 */
    defaultWrapMode?: ANIMATION_WRAP;
    /** 是否自动生成切线，默认 true */
    generateTangents?: boolean;
    /** 材质构建选项 */
    material?: GltfMaterialBuildOptions;
    /** 自定义纹理解析器；默认使用 defaultTextureResolver（递归到 TextureManager） */
    textureResolver?: GltfTextureResolver;
    /** 延迟 GPU 初始化，仅供测试或自行控制上传时机 */
    deferWebGPUInit?: boolean;
    /** 可选的 `EXT_meshopt_compression` 外部解码器；不提供时核心不会自动加载 WASM */
    meshoptDecoder?: GltfMeshoptDecoder;
    /** 贴图依赖计数；默认解析器写入，模型销毁时释放 */
    textureAssets?: Map<AbstractTexture, number>;
}

/**
 * glTF/GLB 纯解析器。
 *
 * 不包含缓存、引用计数、AssetStore 逻辑；GltfLoader / GltfModelLoader 负责编排。
 */
export class GltfParser {
    public async parse(
        url: string,
        options: GltfParserOptions = {}
    ): Promise<GltfAssetResource> {
        const sourceUrl = normalizeAssetUrl(url, options.baseUrl);
        const container = await loadGltfContainer(sourceUrl, {
            fetch: options.fetch,
            baseUrl: options.baseUrl,
            meshoptDecoder: options.meshoptDecoder,
        });

        const skeletonBuilder = new GltfSkeletonBuilder(
            container.json,
            container.buffers,
            { maxBones: options.maxBones }
        );
        const skeletonResults = skeletonBuilder.buildAll();
        const skeletonBySkin = new Map(
            skeletonResults.map(result => [result.skinIndex, result])
        );

        const animationBuilder = new GltfAnimationBuilder(
            container.json,
            container.buffers
        );
        const animationResults = animationBuilder.buildAll(skeletonResults, {
            defaultWrapMode: options.defaultWrapMode,
        });

        const materialBuilder = new GltfMaterialBuilder(
            container,
            options.material,
            options.textureResolver
        );
        const materials = new Map<number, AbstractMaterial>();
        const definitions = container.json.materials ?? [];

        for (let i = 0; i < definitions.length; i++) {
            try {
                materials.set(i, await materialBuilder.build(i));
            } catch (error) {
                console.warn(
                    `[GltfParser] 构建 materials[${i}] 失败，使用默认材质: ` +
                    `${(error as Error).message}`
                );
                materials.set(i, await materialBuilder.build(undefined));
            }
        }
        const defaultMaterial = await materialBuilder.build(undefined);

        const geometryBuilder = new GltfGeometryBuilder(
            container.json,
            container.buffers,
            {
                generateTangents: options.generateTangents !== false,
                deferWebGPUInit: true,
            }
        );

        const geometryByKey = new Map<string, AbstractGeometry>();
        const primitiveBindings = new Map<number, GltfPrimitiveBinding[]>();
        const nodes = container.json.nodes ?? [];
        const meshes = container.json.meshes ?? [];

        for (let nodeIndex = 0; nodeIndex < nodes.length; nodeIndex++) {
            const node = nodes[nodeIndex];
            if (node.mesh === undefined) continue;

            const mesh = meshes[node.mesh];
            if (!mesh) {
                console.warn(
                    `[GltfParser] node[${nodeIndex}] 引用了不存在的 meshes[${node.mesh}]`
                );
                continue;
            }

            const skeletonResult = node.skin !== undefined
                ? skeletonBySkin.get(node.skin)
                : undefined;
            const canSkin = !!skeletonResult && skeletonResult.keptBoneCount > 0;
            const bindings: GltfPrimitiveBinding[] = [];

            for (let primitiveIndex = 0; primitiveIndex < mesh.primitives.length; primitiveIndex++) {
                const variantKey = `${node.mesh}:${primitiveIndex}:` +
                    (canSkin ? `skin${node.skin}` : 'static');

                let geometry = geometryByKey.get(variantKey);
                if (!geometry) {
                    const result = geometryBuilder.buildPrimitive(
                        node.mesh,
                        primitiveIndex,
                        {
                            skinned: canSkin,
                            jointRemap: skeletonResult?.jointRemap ?? null,
                            deferWebGPUInit: true,
                        }
                    );
                    if (!result) continue;
                    geometry = result.geometry;
                    geometryByKey.set(variantKey, geometry);
                }

                const materialIndex = mesh.primitives[primitiveIndex].material ?? -1;
                const material = materialIndex >= 0
                    ? materials.get(materialIndex) ?? defaultMaterial
                    : defaultMaterial;

                bindings.push({
                    meshIndex: node.mesh,
                    primitiveIndex,
                    geometry,
                    material,
                    materialIndex,
                });
            }

            if (bindings.length > 0) {
                primitiveBindings.set(nodeIndex, bindings);
            }
        }

        const geometries = Array.from(new Set(geometryByKey.values()));
        if (!options.deferWebGPUInit) {
            for (const geometry of geometries) {
                geometry.initWebGPUBuffers();
            }
        }

        const skeletonResources = skeletonResults.map(result => new SkeletonResource(
            container.json.skins?.[result.skinIndex]?.name
                ?? `skin_${result.skinIndex}`,
            result
        ));
        const clipResources = animationResults.map(result => new AnimationClipResource(
            result.clip.name,
            result
        ));

        const data: GltfAssetBuildData = {
            name: container.sourceUri,
            container,
            primitiveBindings,
            geometries,
            materials,
            defaultMaterial,
            skeletonResults,
            animationResults,
            skeletonResources,
            clipResources,
            materialOptions: options.material ?? {},
            textureResolver: options.textureResolver ?? defaultTextureResolver,
            textureAssets: options.textureAssets,
        };

        return new GltfAssetResource(data);
    }
}
