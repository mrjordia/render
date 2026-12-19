import { AbstractResource } from '../../../core/resource/abstract-resource';
import { ResourceManager } from '../../../core/resource/resource-manager';
import { COMPONENT_TYPE, RESOURCE_TYPE } from '../../../constant';
import { Entity } from '../../../core/entity';
import { MeshComponent } from '../../../graphic/mesh-component';
import { SkeletonComponent } from '../../../animation/skeleton-component';
import { AnimationComponent } from '../../../animation/animation-component';
import { MorphComponent } from '../../../animation/morph-component';
import { ANIMATION_TARGET_KIND } from '../../../animation/animation-target';
import { Matrix44 } from '../../../math/matrix44';
import { Quaternion } from '../../../math/quaternion';
import { Vector3 } from '../../../math/vector3';
import { AbstractGeometry } from '../../../geometry/abstract-geometry';
import { AbstractMaterial } from '../../../material/abstract-material';
import { GltfContainer } from './gltf-container';
import { GltfNode, GltfRoot } from './gltf-types';
import { GltfSkeletonBuildResult } from './gltf-skeleton-builder';
import { GltfAnimationBuildResult } from './gltf-animation-builder';
import {
    GltfMaterialBuilder,
    GltfMaterialBuildOptions,
    GltfTextureResolver,
} from './gltf-material-builder';
import { AnimationClipResource, SkeletonResource } from './gltf-resources';
import { ASSET_TYPE } from '../../asset-types';
import type { AbstractTexture } from '../../../texture/abstract-texture';

/** primitive 与几何体/材质绑定 */
export interface GltfPrimitiveBinding {
    meshIndex: number;
    primitiveIndex: number;
    geometry: AbstractGeometry;
    material: AbstractMaterial;
    /** -1 表示 glTF 默认材质 */
    materialIndex: number;
}

/** glTF 资产构建数据（解析后的资源集合）。 */
export interface GltfAssetBuildData {
    name?: string;
    container: GltfContainer;
    primitiveBindings: Map<number, GltfPrimitiveBinding[]>;
    geometries: AbstractGeometry[];
    materials: Map<number, AbstractMaterial>;
    defaultMaterial: AbstractMaterial;
    skeletonResults: GltfSkeletonBuildResult[];
    animationResults: GltfAnimationBuildResult[];
    skeletonResources: SkeletonResource[];
    clipResources: AnimationClipResource[];
    materialOptions: GltfMaterialBuildOptions;
    textureResolver: GltfTextureResolver;
    /** 默认 ImageLoader 解析出的贴图依赖；key 为纹理，value 为引用次数 */
    textureAssets?: Map<AbstractTexture, number>;
}

/** glTF 实例化选项。 */
export interface GltfInstantiateOptions {
    /** 要实例化的 scene 索引，默认 glTF scene 字段或 0 */
    sceneIndex?: number;
    castShadow?: boolean;
    receiveShadow?: boolean;
    rootName?: string;
    /** 是否为骨骼节点自动挂载 AnimationComponent，默认 true */
    attachAnimationComponent?: boolean;
    /**
     * 所有 primitive 实体的渲染层掩码（32 位）。
     *
     * @remarks
     * 写入每个 primitive 实体（其 `MeshComponent` 未显式覆盖 `layerMask`，因此自动继承）；
     * 省略时保持默认第 0 层。适合把整个模型一次性放到 UI / 预览 / 编辑器专用层。
     */
    layerMask?: number;
}

interface GltfInstanceMaterialBinding {
    entity: Entity;
    binding: GltfPrimitiveBinding;
}

interface GltfInstanceRecord {
    root: Entity;
    materialBindings: GltfInstanceMaterialBinding[];
    /** glTF node 索引 -> 实体，用于节点动画绑定 */
    nodeEntities: Map<number, Entity>;
    /** 实例上的 AnimationComponent，用于统一绑定节点 */
    animationComponents: AnimationComponent[];
    /** glTF node 索引 -> morph 组件（一个节点可能有多个 primitive） */
    morphComponents: Map<number, MorphComponent[]>;
    /** morph 实例克隆出来的几何体，需要随资源销毁 */
    ownedGeometries: AbstractGeometry[];
}

function fail(message: string): never {
    throw new Error(`[GltfAssetResource] ${message}`);
}

/**
 * glTF/GLB 解析后的可复用模型资源。
 * 几何体、材质、Skeleton、AnimationClip 在多个实例之间共享；
 * 每次 instantiate() 生成独立的 Entity 层级和组件状态。
 *
 * @remarks
 * **多材质边界**：保持“一个 glTF primitive → 独立子实体 + 单材质 `MeshComponent`”的拆分方式，
 * 不自动合并不同顶点布局的 primitive；`recreate()` 通过 `meshComponent.material` 主材质 setter
 * 更新单材质组件。如需合并布局兼容的 primitive，可在构建阶段生成单几何 + `subMeshes`。
 */
export class GltfAssetResource extends AbstractResource {
    public readonly type = RESOURCE_TYPE.MODEL;
    public assetKey = '';
    public readonly assetType = ASSET_TYPE.MODEL;
    public readonly name: string;
    public readonly container: GltfContainer;
    public readonly geometries: AbstractGeometry[];
    public readonly skeletonResults: GltfSkeletonBuildResult[];
    public readonly animationResults: GltfAnimationBuildResult[];
    public readonly skeletonResources: SkeletonResource[];
    public readonly clipResources: AnimationClipResource[];
    public readonly primitiveBindings: Map<number, GltfPrimitiveBinding[]>;

    private _materials: Map<number, AbstractMaterial>;
    private _defaultMaterial: AbstractMaterial;
    private readonly _materialOptions: GltfMaterialBuildOptions;
    private readonly _textureResolver: GltfTextureResolver;
    private readonly _skeletonBySkin = new Map<number, GltfSkeletonBuildResult>();
    private readonly _instances: GltfInstanceRecord[] = [];
    private _parentByNode: Map<number, number> | null = null;
    private _refCount = 0;
    private readonly _textureAssets: Map<AbstractTexture, number>;

    constructor(data: GltfAssetBuildData) {
        super();
        this.name = data.name ?? data.container.sourceUri;
        this.container = data.container;
        this.primitiveBindings = data.primitiveBindings;
        this.geometries = data.geometries;
        this._materials = data.materials;
        this._defaultMaterial = data.defaultMaterial;
        this.skeletonResults = data.skeletonResults;
        this.animationResults = data.animationResults;
        this.skeletonResources = data.skeletonResources;
        this.clipResources = data.clipResources;
        this._materialOptions = data.materialOptions;
        this._textureResolver = data.textureResolver;
        this._textureAssets = data.textureAssets ?? new Map();

        for (const result of this.skeletonResults) {
            this._skeletonBySkin.set(result.skinIndex, result);
        }

        ResourceManager.instance.register(this);
    }

    public get json(): GltfRoot {
        return this.container.json;
    }

    public get materials(): ReadonlyMap<number, AbstractMaterial> {
        return this._materials;
    }

    public get defaultMaterial(): AbstractMaterial {
        return this._defaultMaterial;
    }

    public get refCount(): number {
        return this._refCount;
    }

    public retain(): this {
        if (this.destroyed) fail('资源已销毁，无法 retain');
        this._refCount++;
        return this;
    }

    public release(): void {
        if (this._refCount > 0) this._refCount--;
        if (this._refCount <= 0 && !this.destroyed) {
            ResourceManager.instance.release(this);
        }
    }

    /**
     * 创建模型实例。
     * 返回的根 Entity 需要由调用方加入 Scene：scene.add(root)。
     */
    public instantiate(options: GltfInstantiateOptions = {}): Entity {
        if (this.destroyed) fail('资源已销毁，无法实例化');

        const root = new Entity(options.rootName ?? this.name);
        const record: GltfInstanceRecord = {
            root,
            materialBindings: [],
            nodeEntities: new Map(),
            animationComponents: [],
            morphComponents: new Map(),
            ownedGeometries: [],
        };

        const visited = new Set<number>();
        const sceneRoots = this._collectSceneRoots(options.sceneIndex);

        for (const nodeIndex of sceneRoots) {
            const child = this._buildNodeEntity(nodeIndex, options, record, visited);
            if (child) root.add(child);
        }

        // 节点动画（非骨骼）绑定到对应实体
        for (const animationComponent of record.animationComponents) {
            for (const [nodeIndex, entity] of record.nodeEntities) {
                animationComponent.bindNode(nodeIndex, entity);
            }
            for (const [nodeIndex, morphs] of record.morphComponents) {
                animationComponent.bindMorph(
                    nodeIndex,
                    morphs,
                    this._resolveMorphWeightCount(nodeIndex, morphs)
                );
            }
        }

        // 没有 skin 的纯节点 / morph 剪辑挂在根实体上
        const nodeOnlyResults = this.animationResults.filter(result => result.skinIndex === -1);
        if (nodeOnlyResults.length > 0 && options.attachAnimationComponent !== false) {
            const animationComponent = new AnimationComponent({
                name: `${root.name}_animation`,
            });
            for (const result of nodeOnlyResults) {
                animationComponent.addClip(result.clip);
            }
            for (const [nodeIndex, entity] of record.nodeEntities) {
                animationComponent.bindNode(nodeIndex, entity);
            }
            for (const [nodeIndex, morphs] of record.morphComponents) {
                animationComponent.bindMorph(
                    nodeIndex,
                    morphs,
                    this._resolveMorphWeightCount(nodeIndex, morphs)
                );
            }
            root.addComponent(animationComponent);
        }

        this._instances.push(record);
        return root;
    }

    private _resolveMorphWeightCount(
        nodeIndex: number,
        morphComponents: MorphComponent[]
    ): number {
        let count = 0;
        for (const morph of morphComponents) {
            count = Math.max(count, morph.morphTargetCount);
        }
        for (const result of this.animationResults) {
            for (const channel of result.clip.channels) {
                if (
                    channel.target.kind === ANIMATION_TARGET_KIND.MORPH &&
                    channel.target.key === nodeIndex
                ) {
                    count = Math.max(count, channel.components);
                }
            }
        }
        return count;
    }

    private _buildNodeEntity(
        nodeIndex: number,
        options: GltfInstantiateOptions,
        record: GltfInstanceRecord,
        visited: Set<number>
    ): Entity | null {
        const nodes = this.json.nodes ?? [];
        const node = nodes[nodeIndex];
        if (!node) {
            this._warn(`node[${nodeIndex}] 不存在，跳过实例化`);
            return null;
        }
        if (visited.has(nodeIndex)) {
            this._warn(`node[${nodeIndex}] 在场景中重复引用，跳过`);
            return null;
        }
        visited.add(nodeIndex);

        const entity = new Entity(node.name ?? `node_${nodeIndex}`);
        this._applyNodeTransform(entity, node, nodeIndex);
        record.nodeEntities.set(nodeIndex, entity);

        const bindings = this.primitiveBindings.get(nodeIndex) ?? [];
        for (const binding of bindings) {
            const primitiveEntity = new Entity(
                `${entity.name}_primitive_${binding.primitiveIndex}`
            );
            if (options.layerMask !== undefined) {
                primitiveEntity.layerMask = options.layerMask;
            }

            // morph 会修改顶点数据，几何体必须在实例级独立
            let geometry = binding.geometry;
            let ownsGeometry = false;
            if (geometry.morphTargetCount > 0) {
                const clone = geometry.clone();
                if (clone) {
                    geometry = clone;
                    geometry.initWebGPUBuffers();
                    record.ownedGeometries.push(geometry);
                    ownsGeometry = true;
                } else {
                    this._warn(
                        `${primitiveEntity.name} 的几何体不支持 clone，morph 可能影响共享实例`
                    );
                }
            }

            const meshComponent = new MeshComponent(
                geometry,
                binding.material,
                {
                    name: primitiveEntity.name,
                    castShadow: options.castShadow ?? false,
                    receiveShadow: options.receiveShadow ?? false,
                }
            );
            primitiveEntity.addComponent(meshComponent);

            if (geometry.morphTargetCount > 0) {
                const morph = new MorphComponent(geometry, {
                    name: `${primitiveEntity.name}_morph`,
                    ownsGeometry,
                });
                primitiveEntity.addComponent(morph);
                const list = record.morphComponents.get(nodeIndex);
                if (list) list.push(morph);
                else record.morphComponents.set(nodeIndex, [morph]);
            }

            entity.add(primitiveEntity);
            record.materialBindings.push({ entity: primitiveEntity, binding });
        }

        const skinIndex = node.skin;
        if (skinIndex !== undefined) {
            const skeletonResult = this._skeletonBySkin.get(skinIndex);
            const hasSkinnedGeometry = bindings.some(
                binding => binding.geometry.isSkinned
            );

            if (!skeletonResult) {
                this._warn(`node[${nodeIndex}] 引用了不存在的 skeleton ${skinIndex}`);
            } else if (skeletonResult.keptBoneCount > 0 && hasSkinnedGeometry) {
                entity.addComponent(new SkeletonComponent(skeletonResult.skeleton, {
                    name: `${entity.name}_skeleton`,
                }));

                if (options.attachAnimationComponent !== false) {
                    const animationComponent = new AnimationComponent({
                        name: `${entity.name}_animation`,
                    });
                    for (const result of this.animationResults) {
                        if (result.skinIndex === skinIndex) {
                            animationComponent.addClip(result.clip);
                        }
                    }
                    entity.addComponent(animationComponent);
                    record.animationComponents.push(animationComponent);
                }
            }
        }

        for (const childIndex of node.children ?? []) {
            const child = this._buildNodeEntity(childIndex, options, record, visited);
            if (child) entity.add(child);
        }

        return entity;
    }

    private _applyNodeTransform(entity: Entity, node: GltfNode, nodeIndex: number): void {
        const transform = entity.transformComponent;

        if (node.matrix) {
            if (node.matrix.length === 16) {
                const matrix = new Matrix44();
                matrix.elements.set(node.matrix);
                transform.localMatrix = matrix;
                return;
            }
            this._warn(`node[${nodeIndex}] 的 matrix 长度不是 16，将使用 TRS`);
        }

        const translation = node.translation;
        transform.position = new Vector3(
            translation?.[0] ?? 0,
            translation?.[1] ?? 0,
            translation?.[2] ?? 0
        );

        const rotation = node.rotation;
        transform.rotation = rotation && rotation.length >= 4
            ? new Quaternion(rotation[0], rotation[1], rotation[2], rotation[3])
            : new Quaternion(0, 0, 0, 1);

        const scale = node.scale;
        transform.scale = new Vector3(
            scale?.[0] ?? 1,
            scale?.[1] ?? 1,
            scale?.[2] ?? 1
        );
    }


    private _collectSceneRoots(sceneIndex?: number): number[] {
        const nodes = this.json.nodes ?? [];
        const index = sceneIndex ?? this.json.scene ?? 0;
        const scene = this.json.scenes?.[index];

        if (scene && scene.nodes) {
            return scene.nodes.filter(nodeIndex =>
                Number.isInteger(nodeIndex) && nodeIndex >= 0 && nodeIndex < nodes.length
            );
        }

        const parentByNode = this._getParentMap();
        return nodes
            .map((_, nodeIndex) => nodeIndex)
            .filter(nodeIndex => !parentByNode.has(nodeIndex));
    }

    private _getParentMap(): Map<number, number> {
        if (this._parentByNode) return this._parentByNode;

        const parentByNode = new Map<number, number>();
        const nodes = this.json.nodes ?? [];

        for (let parentIndex = 0; parentIndex < nodes.length; parentIndex++) {
            for (const childIndex of nodes[parentIndex].children ?? []) {
                if (!Number.isInteger(childIndex) || childIndex < 0 || childIndex >= nodes.length) {
                    this._warn(`node[${parentIndex}] 的 child ${childIndex} 无效，已忽略`);
                    continue;
                }
                if (!parentByNode.has(childIndex)) {
                    parentByNode.set(childIndex, parentIndex);
                }
            }
        }

        this._parentByNode = parentByNode;
        return parentByNode;
    }

    /**
     * 设备丢失后重建资源。
     * 几何体 Buffer 由 ResourceManager 统一 recreate；
     * 材质在这里重新构建并替换实例上的引用。
     */
    public async recreate(): Promise<void> {
        if (this.destroyed) return;

        const materialBuilder = new GltfMaterialBuilder(
            this.container,
            this._materialOptions,
            this._textureResolver
        );
        const materials = new Map<number, AbstractMaterial>();
        const definitions = this.json.materials ?? [];

        for (let i = 0; i < definitions.length; i++) {
            try {
                materials.set(i, await materialBuilder.build(i));
            } catch (error) {
                this._warn(`重建 materials[${i}] 失败: ${(error as Error).message}`);
                materials.set(i, await materialBuilder.build(undefined));
            }
        }
        const defaultMaterial = await materialBuilder.build(undefined);

        const oldMaterials = new Set<AbstractMaterial>([
            ...this._materials.values(),
            this._defaultMaterial,
        ]);

        this._materials = materials;
        this._defaultMaterial = defaultMaterial;

        // 先更新模板绑定，保证 recreate 之后新实例也使用新材质
        for (const bindings of this.primitiveBindings.values()) {
            for (const binding of bindings) {
                binding.material = binding.materialIndex >= 0
                    ? materials.get(binding.materialIndex) ?? defaultMaterial
                    : defaultMaterial;
            }
        }

        for (const instance of this._instances) {
            for (const item of instance.materialBindings) {
                const meshComponent = item.entity.getComponent<MeshComponent>(
                    COMPONENT_TYPE.MESH
                );
                if (meshComponent) {
                    meshComponent.material = item.binding.material;
                }
            }
        }

        for (const material of oldMaterials) {
            material.destroy();
        }

        for (const geometry of this.geometries) {
            if (!geometry.initialized) {
                try {
                    geometry.initWebGPUBuffers();
                } catch (error) {
                    this._warn(
                        `重建几何体 ${geometry.name} 失败: ${(error as Error).message}`
                    );
                }
            }
        }

        this.markRecreated();
    }

    public destroy(): void {
        if (this.destroyed) return;

        for (const geometry of this.geometries) {
            geometry.destroy();
        }

        const materials = new Set<AbstractMaterial>([
            ...this._materials.values(),
            this._defaultMaterial,
        ]);
        for (const material of materials) {
            material.destroy();
        }

        for (const resource of this.skeletonResources) {
            ResourceManager.instance.release(resource);
        }
        for (const resource of this.clipResources) {
            ResourceManager.instance.release(resource);
        }

        for (const [texture, count] of this._textureAssets) {
            for (let i = 0; i < count; i++) {
                try {
                    texture.release();
                } catch (error) {
                    this._warn(`释放贴图依赖失败: ${(error as Error).message}`);
                }
            }
        }
        this._textureAssets.clear();

        for (const instance of this._instances) {
            for (const geometry of instance.ownedGeometries) {
                geometry.destroy();
            }
            instance.ownedGeometries.length = 0;
        }

        this._materials.clear();
        this._instances.length = 0;
        this.skeletonResources.length = 0;
        this.clipResources.length = 0;
        this.destroyed = true;
    }

    private _warn(message: string): void {
        console.warn(`[GltfAssetResource] ${message}`);
    }
}

