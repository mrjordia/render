import { AbstractGeometry } from '../geometry/abstract-geometry';
import { AbstractMaterial } from '../material/abstract-material';
import { RenderableGeometry } from '../geometry/renderable-geometry';
import { COMPONENT_TYPE } from '../constant';
import { GraphicComponent, GraphicComponentConfig } from './graphic-component';
import { Sphere } from '../math/sphere';
import { Aabb } from '../math/aabb';
import { Stats } from '../util/stats';
import { RENDER_STATS_TYPE } from '../core/render/render-stats';

const ERROR_PREFIX = '[LODMeshComponent]';

/**
 * 一个 LOD 级别：当前级别下使用的几何体与材质。
 *
 * @remarks
 * 单材质兼容用法：提供 `material`；多材质用法：提供 `materials`（与 `geometry.subMeshes.materialIndex` 对应）。
 * 两者同时提供时以 `materials` 为准，并将 `material` 归一化为 `materials[0]`；
 * 至少需要提供 `material` 或非空 `materials`。
 */
export interface LODLevel {
    geometry: AbstractGeometry;
    /** 单材质兼容字段；多材质时作为主材质（`materials[0]`） */
    material?: AbstractMaterial;
    /** 多材质数组（顺序即材质槽位；省略时使用 `[material]`） */
    materials?: ReadonlyArray<AbstractMaterial>;
    /**
     * 距离上界（视图空间 Z 的**正值**，单位与世界坐标一致）。
     * 必须严格递增；**最后一档必须为 `Infinity`**（否则超远距离无处可去）。
     */
    maxDistance: number;
}

/** LOD 网格组件配置。 */
export interface LODMeshComponentConfig extends GraphicComponentConfig {
    levels: ReadonlyArray<LODLevel>;
    /**
     * 滞回系数（0 ~ 0.9，默认 0.1）。
     *
     * 切档需要跨越 `maxDistance × (1 ± hysteresis)` 的滞回带：
     * 相机在阈值附近微动时**不会**每帧切级（切级 = 换几何 + 换材质 = 换管线）。
     */
    hysteresis?: number;
    /** 级别变化回调（用于动画节流等）；同一级别不会重复触发 */
    onLevelChanged?: (level: number) => void;
}

/**
 * `RenderSystem` 识别的 LOD 协议。
 *
 * 用结构类型判定（`typeof comp.selectLOD === 'function'`），不强制组件继承，
 * 避免 `core/system` 与具体组件实现产生强耦合。
 */
export interface LODSelectable {
    selectLOD(viewZ: number): void;
}

/**
 * LOD 网格组件。
 *
 * 设计要点：
 *  - **级别是每视口派生值**：`selectLOD(viewZ)` 只影响"紧接着的那次读取"，
 *    渲染系统必须在同一次迭代内先选择再读 `material` / `renderable`；
 *  - `localBoundingSphere` / `localAabb` 返回**全部级别的并集**，
 *    使剔除与空间索引不随切级抖动；
 *  - 距离口径复用 `RenderSystem` 的视图空间 Z（与雾一致）；
 *  - 每个级别持有 `(geometry, material?)` 或 `(geometry, materials?)`；切换级别时通过 `setMaterials()`
 *    同步组件材质数组，旧级别多余材质槽不会残留；单材质行为与旧版完全兼容；
 *  - 与 `MeshComponent` 的差别：后者单几何（可多材质），本组件持有“多套 (geometry, materials)”级别。
 */
export class LODMeshComponent extends GraphicComponent implements LODSelectable {

    private readonly _levels: LODLevel[];
    private readonly _hysteresis: number;
    private _level = 0;

    /** 级别变化回调 */
    public onLevelChanged?: (level: number) => void;

    /** 全部级别的并集包围体（局部空间；只算一次） */
    private readonly _unionSphere = new Sphere(0, 0, 0, 0);
    private readonly _unionAabb = new Aabb(0, 0, 0, 0, 0, 0);
    private _unionReady = false;

    constructor(config: Partial<LODMeshComponentConfig> & { levels: ReadonlyArray<LODLevel> }) {
        // 注意：normalizeLevels 不访问 this，可安全地在 super() 之前执行。
        const levels = normalizeLevels(config.levels);
        super(COMPONENT_TYPE.LOD_MESH, levels[0].geometry, levels[0].materials ?? [levels[0].material!], config);
        this._levels = levels;
        this._hysteresis = clampHysteresis(config.hysteresis);
        this.onLevelChanged = config.onLevelChanged;
        this._level = 0;
    }

    /** 当前级别下标 */
    public get level(): number {
        return this._level;
    }

    /** 级别列表（只读） */
    public get levels(): ReadonlyArray<LODLevel> {
        return this._levels;
    }

    /** 滞回系数 */
    public get hysteresis(): number {
        return this._hysteresis;
    }

    /**
     * 按视图空间 Z 选级（`viewZ` 为**负值**，与 `RenderSystem` 口径一致）。
     *
     * 只影响随后的 getter 读取；不写回任何全局状态，因此同一帧两个视口
     * 可以各自得到自己的级别（调用方必须"选择后立即读取"）。
     */
    public selectLOD(viewZ: number): void {
        Stats.frameAccumulate(RENDER_STATS_TYPE.LOD_LEVEL_SAMPLES);

        const distance = -viewZ;
        const levels = this._levels;
        let next = levels.length - 1;
        for (let i = 0; i < levels.length; i++) {
            if (distance <= this._threshold(i)) {
                next = i;
                break;
            }
        }
        if (next === this._level) return;

        this._level = next;
        // 同步基类字段：`geometry` 反映当前级别；材质数组整体切换（避免旧级别多材质槽残留），
        // `component.material` getter 仍返回当前级别主材质 `materials[0]`。
        this.geometry = levels[next].geometry;
        this.setMaterials(levels[next].materials ?? [levels[next].material!]);

        Stats.frameAccumulate(RENDER_STATS_TYPE.LOD_LEVEL_SWITCHES);

        const callback = this.onLevelChanged;
        if (callback) {
            try {
                callback(next);
            } catch (error) {
                console.warn(`${ERROR_PREFIX} onLevelChanged 回调失败`, error);
            }
        }
    }

    /** 第 `index` 档上界（带滞回） */
    private _threshold(index: number): number {
        const base = this._levels[index].maxDistance;
        if (!Number.isFinite(base)) return Infinity;
        // 往近处切 → 更小的上界；往远处切 → 更大的上界，形成滞回带
        return index < this._level
            ? base * (1 - this._hysteresis)
            : base * (1 + this._hysteresis);
    }

    public get renderable(): RenderableGeometry {
        return this._levels[this._level].geometry;
    }

    public get localBoundingSphere(): Sphere {
        this._ensureUnionBounds();
        return this._unionSphere;
    }

    public get localAabb(): Aabb {
        this._ensureUnionBounds();
        return this._unionAabb;
    }

    /**
     * 全部级别的并集包围体（局部空间）。
     *
     * 采用与 `InstancedMeshComponent._ensureBounds` 相同的保守近似：
     * 逐级别并集 AABB → 由 AABB 生成包围球。宁可多画，不可误剔除。
     */
    private _ensureUnionBounds(): void {
        if (this._unionReady) return;
        this._unionReady = true;

        const levels = this._levels;
        let minX = Infinity, minY = Infinity, minZ = Infinity;
        let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;

        for (let i = 0; i < levels.length; i++) {
            const aabb = levels[i].geometry.aabb;
            if (aabb.minX < minX) minX = aabb.minX;
            if (aabb.minY < minY) minY = aabb.minY;
            if (aabb.minZ < minZ) minZ = aabb.minZ;
            if (aabb.maxX > maxX) maxX = aabb.maxX;
            if (aabb.maxY > maxY) maxY = aabb.maxY;
            if (aabb.maxZ > maxZ) maxZ = aabb.maxZ;
        }

        const union = this._unionAabb;
        union.minX = minX; union.minY = minY; union.minZ = minZ;
        union.maxX = maxX; union.maxY = maxY; union.maxZ = maxZ;

        const sphere = this._unionSphere.elements;
        sphere[0] = (minX + maxX) * 0.5;
        sphere[1] = (minY + maxY) * 0.5;
        sphere[2] = (minZ + maxZ) * 0.5;
        sphere[3] = Math.hypot((maxX - minX) * 0.5, (maxY - minY) * 0.5, (maxZ - minZ) * 0.5);
    }

    /** 释放状态的只是缓存标记；级别几何体 / 材质默认共享，由资产所有者管理 */
    public destroy(): void {
        this._unionReady = false;
        super.destroy();
    }
}

/** 校验并规范化级别列表：非空、maxDistance 严格递增、最后一档为 Infinity */
function normalizeLevels(levels: ReadonlyArray<LODLevel>): LODLevel[] {
    if (!levels || levels.length === 0) {
        throw new Error(`${ERROR_PREFIX} levels 不能为空`);
    }

    const out: LODLevel[] = [];
    for (let i = 0; i < levels.length; i++) {
        const level = levels[i];
        if (!level || !level.geometry) {
            throw new Error(`${ERROR_PREFIX} levels[${i}] 缺少 geometry 或材质（material / materials）`);
        }
        const materials: AbstractMaterial[] = [];
        if (level.materials !== undefined) {
            if (!Array.isArray(level.materials)) {
                throw new Error(`${ERROR_PREFIX} levels[${i}].materials 必须为材质数组`);
            }
            for (let j = 0; j < level.materials.length; j++) {
                const material = level.materials[j];
                if (!material || typeof material !== 'object') {
                    throw new Error(`${ERROR_PREFIX} levels[${i}].materials[${j}] 不是合法材质对象`);
                }
                materials.push(material);
            }
        }
        if (materials.length === 0) {
            if (!level.material || typeof level.material !== 'object') {
                throw new Error(`${ERROR_PREFIX} levels[${i}] 缺少 geometry 或材质（material / materials）`);
            }
            materials.push(level.material);
        }
        if (!(level.maxDistance > 0)) {
            throw new Error(`${ERROR_PREFIX} levels[${i}].maxDistance 必须为正数，收到 ${level.maxDistance}`);
        }
        if (i > 0 && !(level.maxDistance > levels[i - 1].maxDistance)) {
            throw new Error(
                `${ERROR_PREFIX} levels[${i}].maxDistance (${level.maxDistance}) 必须严格大于上一级 (${levels[i - 1].maxDistance})`
            );
        }
        out.push({
            geometry: level.geometry,
            material: materials[0],
            materials,
            maxDistance: level.maxDistance,
        });
    }

    const last = out[out.length - 1];
    if (Number.isFinite(last.maxDistance)) {
        console.warn(`${ERROR_PREFIX} 最后一档 maxDistance 应为 Infinity，已自动修正`);
        last.maxDistance = Infinity;
    }

    return out;
}

function clampHysteresis(value: number | undefined): number {
    if (typeof value !== 'number' || !Number.isFinite(value)) return 0.1;
    return Math.max(0, Math.min(0.9, value));
}

