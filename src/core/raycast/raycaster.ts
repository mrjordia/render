import type { AbstractGeometry } from '../../geometry/abstract-geometry';
import type { InstanceBuffer } from '../../geometry/instance-buffer';
import type { AbstractMaterial } from '../../material/abstract-material';
import type { GraphicComponent } from '../../graphic/graphic-component';
import * as Algebra from '../../math/algebra';
import { EPSILON } from '../../math/algebra';
import { Matrix44 } from '../../math/matrix44';
import { Ray } from '../../math/ray';
import { raySphereAt } from '../../math/ray-intersect';
import { Sphere } from '../../math/sphere';
import { Stats } from '../../util/stats';
import { isLayerVisible } from '../../layer';
import type { Entity } from '../entity';
import { RENDER_STATS_TYPE } from '../render/render-stats';
import type { Scene } from '../scene';
import { writeComponentWorldSphere } from '../spatial/world-bounds';
import type { BroadPhase, BroadPhaseCandidate } from './broad-phase';
import { SceneWalkBroadPhase, SpatialIndexBroadPhase } from './broad-phase';
import { BoundsIntersector } from './intersectors/bounds-intersector';
import { IntersectorRegistry } from './intersector-registry';
import { copyRayHit, createRayHit } from './ray-hit';
import type { RayHit } from './ray-hit';
import type {
    ComponentIntersectorProvider,
    GeometryIntersectorProvider,
    RayIntersectContext,
    RayIntersector,
} from './ray-intersector';
import type { RaycastOptions } from './raycast-options';

/** 实例化组件的能力探测目标（避免 `instanceof` 依赖具体组件类） */
interface InstancedSource {
    readonly instanceBuffer?: InstanceBuffer;
}

/** 相交器解析缓存：几何体变化（如 LOD 切级）时失效 */
interface ResolverCacheEntry {
    readonly geometry: AbstractGeometry;
    readonly intersector: RayIntersector;
}

/**
 * 射线查询器：把"世界射线"变成"最近命中 / 全部命中"。
 *
 * @remarks
 * 职责严格限定为**编排**，不含任何具体图元的判定知识：
 *
 * 1. 粗相位（`BroadPhase`）：空间索引或场景树遍历产出候选；
 * 2. 候选过滤：`entity.enabled` / `component.enabled` / `layerMask` / `pickable` / 类型白名单 / 谓词；
 * 3. 粗筛：组件级聚合包围球（实例批用批级聚合球）；
 * 4. 实例枚举：`instanceBuffer` 逐实例构造世界矩阵（非实例只跑一次）；
 * 5. 窄相位：按 `组件钩子 → 几何钩子 → 注册表（组件类型 → 几何类型 → 图元拓扑）`
 *    解析出 `RayIntersector`，全部未命中时落到包围体兜底（`approximate = true`）。
 *
 * 空间约定见 {@link RayIntersectContext}：窄相位在**模型空间**判定，
 * 且模型射线的方向**不归一化**，因此 `t` 与世界空间数值一致、可直接比较距离。
 *
 * 本实例持有复用的 scratch 与解析缓存，**不可重入**：`RayIntersector.intersect` 内
 * 不得回调同一 `Raycaster`。返回的 `RayHit` 是新建对象，可安全长期持有。
 *
 * **多材质子网格**：三角相交器按 `geometry.subMeshes` 的范围
 * （含 `firstIndex / indexCount / baseVertex`）遍历，命中后写入 `RayHit.subMeshIndex`；
 * `Raycaster` 通过 `component.resolveMaterialIndex()` 解析 `RayHit.materialIndex`；
 * 自定义相交器或包围体近似命中未提供子网格时回退主材质（`materialIndex = 0`），
 * `primitiveIndex` 保持几何体内全局图元序号语义。
 * @group 空间
 */
export class Raycaster {

    private readonly _scene: Scene;
    private readonly _options: RaycastOptions;
    /** 相交器注册表（实例级扩展点） */
    public readonly intersectors: IntersectorRegistry;

    private readonly _indexBroadPhase: SpatialIndexBroadPhase;
    private readonly _walkBroadPhase: SceneWalkBroadPhase;
    private readonly _boundsIntersector = new BoundsIntersector();

    private readonly _worldRay = new Ray();
    private readonly _modelRay = new Ray();
    private readonly _sphere = new Sphere(0, 0, 0, 1);
    private readonly _instanceMatrix = new Matrix44();
    private readonly _instanceWorld = new Matrix44();
    private readonly _inverseMatrix = new Matrix44();

    private readonly _candidates: BroadPhaseCandidate[] = [];
    private readonly _context: RayIntersectContext;
    private readonly _hit = createRayHit();
    private readonly _best = createRayHit();

    private _resolverCache = new WeakMap<GraphicComponent, ResolverCacheEntry>();
    private _resolverRevision = -1;

    private _nearest = Infinity;
    private _ordered = false;
    private _destroyed = false;

    /**
     * @param scene 查询所属场景（粗相位与实体树来源）
     * @param options 默认查询选项（可被单次调用覆盖）
     * @param registry 相交器注册表；省略时使用 `IntersectorRegistry.createDefault()`
     */
    constructor(scene: Scene, options: RaycastOptions = {}, registry?: IntersectorRegistry) {
        this._scene = scene;
        this._options = { ...options };
        this.intersectors = registry ?? IntersectorRegistry.createDefault();
        this._indexBroadPhase = new SpatialIndexBroadPhase(scene);
        this._walkBroadPhase = new SceneWalkBroadPhase(scene);

        this._context = {
            ray: this._modelRay,
            worldRay: this._worldRay,
            entity: null as unknown as Entity,
            component: null as unknown as GraphicComponent,
            geometry: null as unknown as AbstractGeometry,
            material: null as unknown as AbstractMaterial,
            worldMatrix: this._instanceWorld,
            inverseMatrix: this._inverseMatrix,
            instanceIndex: -1,
            nearest: Infinity,
            options: this._options,
        };
    }

    /**
     * 查询最近的一次命中。
     * @param ray 世界空间射线（`direction` 应为单位向量，`tMin / tMax` 生效）
     * @param options 本次调用的选项覆盖
     * @returns 最近命中；未命中返回 `null`
     */
    public pick(ray: Ray, options?: RaycastOptions): RayHit | null {
        if (this._destroyed) return null;

        const merged = this._mergeOptions(options);
        const candidates = this._collect(ray, merged);
        if (!candidates) return null;

        let bestHit: RayHit | null = null;

        for (let i = 0; i < candidates.length; i++) {
            const candidate = candidates[i];
            if (candidate.distance > this._nearest) {
                if (this._ordered) break;      // 有序粗相位：后续候选的下界只会更大
                continue;
            }
            if (!this._accept(candidate.component, merged)) continue;

            const t = this._intersectCandidate(candidate.component, merged);
            if (t < 0 || t >= this._nearest) continue;

            this._nearest = t;
            if (!bestHit) bestHit = createRayHit();
            copyRayHit(this._hit, bestHit);
        }

        return bestHit;
    }

    /**
     * 查询全部命中（默认按距离升序，可截断）。
     * @param ray 世界空间射线
     * @param options 本次调用的选项覆盖（`maxResults` / `sortByDistance` 生效于此）
     * @param out 结果数组；省略时新建
     * @returns 命中数组（即 `out`）
     */
    public pickAll(ray: Ray, options?: RaycastOptions, out: RayHit[] = []): RayHit[] {
        out.length = 0;
        if (this._destroyed) return out;

        const merged = this._mergeOptions(options);
        const candidates = this._collect(ray, merged);
        if (!candidates) return out;

        for (let i = 0; i < candidates.length; i++) {
            const candidate = candidates[i];
            if (!this._accept(candidate.component, merged)) continue;

            const t = this._intersectCandidate(candidate.component, merged);
            if (t < 0) continue;

            out.push(copyRayHit(this._hit, createRayHit()));
        }

        if (merged.sortByDistance !== false && out.length > 1) {
            out.sort((a, b) => a.distance - b.distance);
        }

        const max = merged.maxResults;
        if (max !== undefined && Number.isFinite(max)) {
            const limit = Math.max(0, Math.floor(max));
            if (out.length > limit) out.length = limit;
        }

        return out;
    }

    /**
     * 对单个组件做窄相位判定（**不做** `pickable` / 可见性过滤）。
     * @param component 目标图形组件
     * @param ray 世界空间射线
     * @param options 选项覆盖
     * @returns 命中；未命中返回 `null`
     */
    public intersectComponent(component: GraphicComponent, ray: Ray, options?: RaycastOptions): RayHit | null {
        if (this._destroyed) return null;
        if (!component.entity) return null;

        const direction = ray.direction;
        if (!(direction.x * direction.x + direction.y * direction.y + direction.z * direction.z > 0)) {
            return null;
        }

        const merged = this._mergeOptions(options);
        this._nearest = Infinity;
        this._ordered = false;
        this._worldRay.copy(ray);

        const t = this._intersectCandidate(component, merged);
        if (t < 0) return null;
        return copyRayHit(this._hit, createRayHit());
    }

    /**
     * 修改默认选项（影响后续所有调用）。
     * @param options 选项增量
     * @returns 自身，支持链式调用
     */
    public setOptions(options: Partial<RaycastOptions>): this {
        Object.assign(this._options, options);
        return this;
    }

    /** 释放内部缓存（不会销毁场景或组件） */
    public destroy(): void {
        this._destroyed = true;
        this._candidates.length = 0;
        this._resolverRevision = -1;
    }

    // ---------- 内部 ----------

    private _mergeOptions(options?: RaycastOptions): RaycastOptions {
        if (!options) return this._options;
        return { ...this._options, ...options };
    }

    /** 执行粗相位；射线非法（零方向）时返回 `null` */
    private _collect(ray: Ray, options: RaycastOptions): BroadPhaseCandidate[] | null {
        const direction = ray.direction;
        if (!(direction.x * direction.x + direction.y * direction.y + direction.z * direction.z > 0)) {
            return null;
        }

        this._nearest = Infinity;
        this._worldRay.copy(ray);

        const useIndex = options.useSpatialIndex !== false && !!this._scene.spatialIndex;
        const broadPhase: BroadPhase = useIndex ? this._indexBroadPhase : this._walkBroadPhase;
        this._ordered = broadPhase.ordered;

        const candidates = this._candidates;
        candidates.length = 0;
        broadPhase.query(this._worldRay, candidates);

        Stats.frameAccumulate(RENDER_STATS_TYPE.RAYCAST_RAYS);
        Stats.frameAccumulate(RENDER_STATS_TYPE.RAYCAST_CANDIDATES, candidates.length);
        return candidates;
    }

    /** 候选过滤：实体 / 组件启用状态、`layerMask`、`pickable`、类型白名单、谓词 */
    private _accept(component: GraphicComponent, options: RaycastOptions): boolean {
        const entity = component.entity;
        if (!entity || !entity.enabled || !component.enabled) return false;

        if (options.layerMask !== undefined && !isLayerVisible(component.layerMask, options.layerMask)) {
            return false;
        }

        if (options.pickableOnly !== false) {
            if (!component.pickable) return false;
            if (!this._isEntityPickable(entity)) return false;
        }

        const types = options.componentTypes;
        if (types && types.indexOf(component.type) === -1) return false;

        const filter = options.filter;
        if (filter && !filter(component)) return false;

        return true;
    }

    /** 沿父链检查 `pickable`（深度通常 < 10，不做缓存） */
    private _isEntityPickable(entity: Entity): boolean {
        let current: Entity | null = entity;
        let guard = 0;
        while (current && guard++ < 64) {
            if (!current.pickable) return false;
            current = current.parent;
        }
        return true;
    }

    /**
     * 单个组件的完整判定：粗筛 → （可选）实例枚举 → 窄相位。
     * @returns 最近命中距离；未命中 -1
     */
    private _intersectCandidate(component: GraphicComponent, options: RaycastOptions): number {
        const entity = component.entity;
        if (!entity) return -1;

        const worldMatrix = entity.transformComponent.worldMatrix;

        // 粗筛：组件级聚合包围球（与剔除 / 空间索引共用 `writeComponentWorldSphere` 口径）
        writeComponentWorldSphere(component, this._sphere);
        const elements = this._sphere.elements;
        const boundsT = raySphereAt(this._worldRay, elements[0], elements[1], elements[2], elements[3]);
        if (boundsT < 0 || boundsT > this._nearest) return -1;

        if (options.precise === false) {
            this._writeBoundsHit(entity, component, boundsT, -1);
            Stats.frameAccumulate(RENDER_STATS_TYPE.RAYCAST_HITS);
            return boundsT;
        }

        const buffer = options.includeInstances !== false ? this._readInstanceBuffer(component) : null;
        if (buffer && buffer.count > 0) {
            let bestT = -1;
            let found = false;
            for (let i = 0; i < buffer.count; i++) {
                buffer.getMatrixAt(i, this._instanceMatrix);
                Algebra.MultiplyMat44(worldMatrix, this._instanceMatrix, this._instanceWorld);
                const t = this._intersectWith(component, this._instanceWorld, options, i);
                if (t >= 0 && (bestT < 0 || t < bestT)) {
                    bestT = t;
                    copyRayHit(this._hit, this._best);
                    found = true;
                }
            }
            if (!found) return -1;
            copyRayHit(this._best, this._hit);
            return bestT;
        }

        return this._intersectWith(component, worldMatrix, options, -1);
    }

    /** 写出包围体近似命中 */
    private _writeBoundsHit(
        entity: Entity,
        component: GraphicComponent,
        t: number,
        instanceIndex: number
    ): void {
        const hit = this._hit;
        hit.entity = entity;
        hit.component = component;
        hit.distance = t;
        hit.instanceIndex = instanceIndex >= 0 ? instanceIndex : undefined;
        hit.primitiveIndex = undefined;
        hit.subMeshIndex = undefined;
        hit.materialIndex = 0;
        hit.approximate = true;
        hit.normal = undefined;
        hit.data = undefined;
        this._worldRay.getPointAt(t, hit.point);
    }

    /** 以给定世界矩阵执行一次窄相位（模型射线在内部构造） */
    private _intersectWith(
        component: GraphicComponent,
        worldMatrix: Matrix44,
        options: RaycastOptions,
        instanceIndex: number
    ): number {
        if (!this._isInvertible(worldMatrix)) return -1;

        const entity = component.entity!;
        const geometry = component.geometry;
        const material = component.material;
        const intersector = this._resolveIntersector(component, geometry, material);

        const hit = this._hit;
        hit.entity = entity;
        hit.component = component;
        hit.distance = -1;
        hit.instanceIndex = instanceIndex >= 0 ? instanceIndex : undefined;
        hit.primitiveIndex = undefined;
        hit.subMeshIndex = undefined;
        hit.materialIndex = 0;
        hit.approximate = false;
        hit.normal = undefined;
        hit.data = undefined;

        if (intersector === this._boundsIntersector) {
            // 兜底：没有明确相交器时只做包围球，并标记近似
            Algebra.TransformSphereByMat44(component.localBoundingSphere, worldMatrix, this._sphere);
            const elements = this._sphere.elements;
            const boundsT = raySphereAt(this._worldRay, elements[0], elements[1], elements[2], elements[3]);
            if (boundsT < 0) return -1;
            this._writeBoundsHit(entity, component, boundsT, instanceIndex);
            Stats.frameAccumulate(RENDER_STATS_TYPE.RAYCAST_HITS);
            return boundsT;
        }

        // 模型空间射线：起点按**点**变换（含平移），方向按**向量**变换（只用上 3×3，不含平移）。
        // 方向保持原有长度 → t 与世界空间数值一致，可直接比较距离。
        Algebra.InvertMat44(worldMatrix, this._inverseMatrix);
        const modelRay = this._modelRay;
        Algebra.TransformVecByMat44(this._worldRay.origin, this._inverseMatrix, modelRay.origin);

        const inverse = this._inverseMatrix.elements;
        const worldDirection = this._worldRay.direction;
        const modelDirection = modelRay.direction;
        modelDirection.x = worldDirection.x * inverse[0] + worldDirection.y * inverse[4] + worldDirection.z * inverse[8];
        modelDirection.y = worldDirection.x * inverse[1] + worldDirection.y * inverse[5] + worldDirection.z * inverse[9];
        modelDirection.z = worldDirection.x * inverse[2] + worldDirection.y * inverse[6] + worldDirection.z * inverse[10];

        modelRay.tMin = this._worldRay.tMin;
        modelRay.tMax = this._worldRay.tMax;

        const context = this._context;
        context.entity = entity;
        context.component = component;
        context.geometry = geometry;
        context.material = material;
        context.worldMatrix = worldMatrix;
        context.instanceIndex = instanceIndex;
        context.nearest = this._nearest;
        context.options = options;

        const t = intersector.intersect(context, hit);
        if (t < 0) return -1;

        const subMeshes = geometry.subMeshes;
        const subMeshIndex = hit.subMeshIndex;
        if (subMeshes && subMeshIndex !== undefined &&
            Number.isInteger(subMeshIndex) && subMeshIndex >= 0 && subMeshIndex < subMeshes.length) {
            hit.materialIndex = component.resolveMaterialIndex(subMeshes[subMeshIndex].materialIndex);
        } else {
            hit.subMeshIndex = undefined;
            hit.materialIndex = 0;
        }

        hit.distance = t;
        this._worldRay.getPointAt(t, hit.point);
        Stats.frameAccumulate(RENDER_STATS_TYPE.RAYCAST_HITS);
        return t;
    }

    /** 解析相交器：组件钩子 → 几何钩子 → 注册表 → 包围体兜底（按组件缓存） */
    private _resolveIntersector(
        component: GraphicComponent,
        geometry: AbstractGeometry,
        material: AbstractMaterial
    ): RayIntersector {
        if (this._resolverRevision !== this.intersectors.revision) {
            this._resolverRevision = this.intersectors.revision;
            this._resolverCache = new WeakMap<GraphicComponent, ResolverCacheEntry>();
        }

        const cached = this._resolverCache.get(component);
        if (cached && cached.geometry === geometry) return cached.intersector;

        let resolved: RayIntersector | null = null;

        const componentProvider = component as unknown as Partial<ComponentIntersectorProvider>;
        if (typeof componentProvider.getIntersector === 'function') {
            resolved = componentProvider.getIntersector(this);
        }

        if (!resolved) {
            const geometryProvider = geometry as unknown as Partial<GeometryIntersectorProvider>;
            if (typeof geometryProvider.getIntersector === 'function') {
                resolved = geometryProvider.getIntersector(this);
            }
        }

        if (!resolved) {
            resolved = this.intersectors.resolve({ component, geometry, material });
        }

        if (!resolved) resolved = this._boundsIntersector;

        this._resolverCache.set(component, { geometry, intersector: resolved });
        return resolved;
    }

    /** 结构类型读取实例缓冲（`InstancedMeshComponent` 等） */
    private _readInstanceBuffer(component: GraphicComponent): InstanceBuffer | null {
        const source = component as unknown as InstancedSource;
        const buffer = source.instanceBuffer;
        if (!buffer || typeof buffer.getMatrixAt !== 'function') return null;
        return buffer;
    }

    /** 上 3×3 行列式判据：不可逆时跳过该候选（避免 `InvertMat44` 回退单位阵造成假命中） */
    private _isInvertible(matrix: Matrix44): boolean {
        const e = matrix.elements;
        const c1x = e[4], c1y = e[5], c1z = e[6];
        const c2x = e[8], c2y = e[9], c2z = e[10];
        const nx = c1y * c2z - c1z * c2y;
        const ny = c1z * c2x - c1x * c2z;
        const nz = c1x * c2y - c1y * c2x;
        const det = e[0] * nx + e[1] * ny + e[2] * nz;
        return Number.isFinite(det) && Math.abs(det) > EPSILON;
    }
}
