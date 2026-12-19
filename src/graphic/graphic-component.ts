import { AbstractGeometry } from '../geometry/abstract-geometry';
import type { GeometrySubMesh } from '../geometry/geometry-sub-mesh';
import { RenderableGeometry } from '../geometry/renderable-geometry';
import { AbstractMaterial } from '../material/abstract-material';
import { Sphere } from '../math/sphere';
import { Aabb } from '../math/aabb';
import { Component, ComponentConfig } from '../core/component';
import { COMPONENT_TYPE } from '../constant';
import { LAYER_DEFAULT, normalizeLayerMask } from '../layer';
import type { Entity } from '../core/entity';
import type { AbstractCameraComponent } from '../camera/abstract-camera-component';

/** 图形组件基础配置（几何 / 材质 / 可见性 / 渲染顺序等）。 */
export interface GraphicComponentConfig extends ComponentConfig {
    renderOrder: number,
    renderingGroupId: number,
    receiveShadow: boolean,
    castShadow: boolean,
    /** 是否由组件负责销毁 geometry（默认 false，共享资源由资产/调用方管理） */
    ownsGeometry?: boolean,
    /** 是否由组件负责销毁 material（默认 false） */
    ownsMaterial?: boolean,
    /**
     * 是否参与射线 / 交互查询（默认 `true`）。
     *
     * 与 `visible` / `enabled` 正交：关掉它不影响渲染与剔除，
     * 只让该组件"看得见但点不到"（gizmo、辅助线、背景板等）。
     */
    pickable?: boolean,
    /**
     * 渲染层掩码（32 位）。
     *
     * @remarks
     * 省略时**继承** `Entity.layerMask`（实体默认第 0 层）；
     * 显式提供时覆盖实体层，适用于同一实体上的不同图形组件需要不同可见性的场景。
     * 相机通过 `AbstractCameraComponent.layerMask` 选择可见层，
     * 判定条件为 `(component.layerMask & camera.layerMask) !== 0`。
     */
    layerMask?: number,
    /**
     * 额外的绘制趟材质：同一几何体 / 同一世界变换再画 N 次。
     *
     * 典型用途：stencil 遮罩写入、X-ray 高亮、描边外壳、CSG 多趟。
     * 每趟的绘制顺序由 `material.renderOrder` + 组件 `renderOrder` 决定
     * （排序首关键字 `sortOrder`，位于混合桶内）。
     * 额外趟不参与阴影投射（阴影按组件采集一次）。
     */
    passMaterials?: AbstractMaterial[],
}

/**
 * 图形组件抽象基类：几何 + 材质 + 可见性的可渲染组件。
 *
 * @remarks
 * 是所有可渲染组件（网格 / 点 / 线 / 实例 / LOD 等）的共同父类，
 * 由 `RenderSystem` 每帧收集并生成绘制命令；视锥剔除与射线拾取也基于此组件。
 * 每个实体最多挂载一个 GraphicComponent（各子类共享该槽位），多图形请通过父子实体组合。
 *
 * **多材质（材质数组）契约**
 *
 * - 组件持有非空材质数组 `materials`（`ReadonlyArray<AbstractMaterial>`）；`material` 仍是
 *   主材质访问器：getter 返回 `materials[0]`，setter 仅替换主材质槽位，兼容既有单材质代码；
 * - `MeshComponent` / `InstancedMeshComponent` 的第二参数支持单材质或材质数组；
 * - 多材质与几何体的 `subMeshes` 配合：每个 `GeometrySubMesh.materialIndex` 映射到 `materials` 下标；
 *   `resolveMaterialForSubMesh()` / `getMaterialAt()` 在越界时回退主材质 `materials[0]` 并告警一次；
 *   `resolveMaterialIndex()` 返回解析后的实际槽位（供拾取等场景使用）；
 * - 材质数组只允许通过 `setMaterials()` / `setMaterialAt()` 整体或槽位更新；数组顺序即材质槽顺序；
 * - 多材质但几何体没有 `subMeshes` 时由渲染层告警一次并仅使用主材质（不猜测分配方式）；
 * - `passMaterials` 仍是对整个几何体的额外绘制趟，不随 `subMeshes` 拆分；
 * - `ownsMaterial = true` 时组件销毁会销毁 `materials` 中所有去重后的自有材质；共享资源默认不销毁；
 * - 多材质仅支持索引网格路径；`ClipCapComponent` 对多材质目标告警并跳过。
 * @group 图形
 */
export class GraphicComponent extends Component {
    public geometry: AbstractGeometry;

    private readonly _materials: AbstractMaterial[] = [];
    /** 已告警过的越界 materialIndex，避免每帧刷屏 */
    private readonly _warnedMaterialFallbackIndices = new Set<number>();

    public renderOrder: number = 0;
    public renderingGroupId: number = 0;

    /**
     * 资源所有权标记。
     * 默认 false：glTF 实例会共享同一份 geometry/material，组件销毁时绝不能触碰；
     * 只有"自己 new 出来、确定独占"的资源才应置为 true。
     */
    public ownsGeometry: boolean = false;
    public ownsMaterial: boolean = false;

    protected _receiveShadow: boolean = false;
    protected _castShadow: boolean = false;
    /** 是否参与射线 / 交互查询（与可见性正交） */
    protected _pickable: boolean = true;
    /** 显式渲染层掩码；仅在 `_layerMaskExplicit` 为 true 时生效 */
    private _layerMask: number = LAYER_DEFAULT;
    /** 是否由组件显式指定 layerMask（构造配置或 setter） */
    private _layerMaskExplicit: boolean = false;
    /** 额外绘制趟材质（同一几何体 / 同一世界变换重复绘制） */
    private _passMaterials: AbstractMaterial[] = [];

    constructor(
        type: COMPONENT_TYPE,
        geometry: AbstractGeometry,
        material: AbstractMaterial | ReadonlyArray<AbstractMaterial>,
        config: Partial<GraphicComponentConfig> = {}
    ) {
        super(type, config);
        this.geometry = geometry;
        this.setMaterials(Array.isArray(material) ? material : [material]);
        this.renderOrder = config.renderOrder ?? 0;
        this.renderingGroupId = config.renderingGroupId ?? 0;
        this._receiveShadow = config.receiveShadow ?? false;
        this._castShadow = config.castShadow ?? false;
        this._pickable = config.pickable ?? true;
        if (config.layerMask !== undefined) {
            this._layerMask = normalizeLayerMask(config.layerMask);
            this._layerMaskExplicit = true;
        }
        this.ownsGeometry = config.ownsGeometry ?? false;
        this.ownsMaterial = config.ownsMaterial ?? false;
        this._passMaterials = config.passMaterials ? Array.from(config.passMaterials) : [];
    }

    /**
     * 主材质访问器（`materials[0]`）。
     *
     * @remarks
     * getter 始终返回材质数组首项；setter 仅替换主材质槽位（不改变其余材质），
     * 兼容既有 `component.material = material` 单材质用法。需要替换全部材质请使用 {@link setMaterials}。
     */
    public get material(): AbstractMaterial {
        return this._materials[0];
    }

    public set material(value: AbstractMaterial) {
        this._validateMaterial(value, 0);
        this._materials[0] = value;
        this._warnedMaterialFallbackIndices.delete(0);
    }

    /** 当前材质数组（只读视图；至少包含一个材质；顺序即子网格 `materialIndex` 槽位顺序）。 */
    public get materials(): ReadonlyArray<AbstractMaterial> {
        return this._materials;
    }

    /**
     * 替换组件材质数组。
     *
     * @remarks
     * 必须为非空数组且每项为合法材质对象；会复制数组（外部数组后续修改不影响组件），
     * 并清空越界回退告警缓存。材质数组变化在下一帧渲染生效。
     */
    public setMaterials(materials: ReadonlyArray<AbstractMaterial>): void {
        if (!Array.isArray(materials)) {
            throw new Error('[GraphicComponent] materials 必须为材质数组');
        }
        if (materials.length === 0) {
            throw new Error('[GraphicComponent] materials 至少需要包含一个材质');
        }
        for (let i = 0; i < materials.length; i++) {
            this._validateMaterial(materials[i], i);
        }
        this._materials.length = 0;
        for (let i = 0; i < materials.length; i++) {
            this._materials.push(materials[i]);
        }
        this._warnedMaterialFallbackIndices.clear();
    }

    /**
     * 替换指定材质槽位（下标必须已存在）。
     *
     * @throws 下标不是整数、越界或材质对象非法时抛错
     */
    public setMaterialAt(index: number, material: AbstractMaterial): void {
        if (!Number.isInteger(index) || index < 0 || index >= this._materials.length) {
            throw new Error(
                `[GraphicComponent] setMaterialAt 下标 ${String(index)} 超出材质槽位范围（长度 ${this._materials.length}）`
            );
        }
        this._validateMaterial(material, index);
        this._materials[index] = material;
        this._warnedMaterialFallbackIndices.delete(index);
    }

    /**
     * 按材质槽位取材质；越界（负数 / 非整数 / >= 数组长度）回退主材质 `materials[0]` 并告警一次。
     */
    public getMaterialAt(index: number): AbstractMaterial {
        const resolved = this.resolveMaterialIndex(index);
        return this._materials[resolved];
    }

    /**
     * 按子网格描述解析材质；等价于 `getMaterialAt(subMesh.materialIndex)`。
     * 越界时回退主材质并告警一次。
     */
    public resolveMaterialForSubMesh(subMesh: Pick<GeometrySubMesh, 'materialIndex'>): AbstractMaterial {
        return this.getMaterialAt(subMesh.materialIndex);
    }

    /**
     * 解析材质槽位下标：合法时原样返回；越界时告警一次并回退 `0`（主材质）。
     *
     * @remarks
     * 返回值为 `materials` 数组中的实际下标，供拾取命中（`RayHit.materialIndex`）等场景复用。
     */
    public resolveMaterialIndex(index: number): number {
        if (Number.isInteger(index) && index >= 0 && index < this._materials.length) {
            return index;
        }
        if (!this._warnedMaterialFallbackIndices.has(index)) {
            this._warnedMaterialFallbackIndices.add(index);
            console.warn(
                `[GraphicComponent] 材质槽位下标 ${String(index)} 超出材质数组范围（长度 ${this._materials.length}，` +
                `组件 "${this.name}"），已回退主材质 materials[0]`
            );
        }
        return 0;
    }

    private _validateMaterial(material: AbstractMaterial, index: number): void {
        if (!material || typeof material !== 'object') {
            throw new Error(`[GraphicComponent] materials[${index}] 不是合法材质对象`);
        }
    }

    /** 额外绘制趟材质（只读视图） */
    public get passMaterials(): ReadonlyArray<AbstractMaterial> {
        return this._passMaterials;
    }

    /** 追加一个绘制趟（重复材质忽略）；变更在下一帧生效 */
    public addPassMaterial(material: AbstractMaterial): void {
        if (this._passMaterials.indexOf(material) !== -1) return;
        this._passMaterials.push(material);
    }

    public removePassMaterial(material: AbstractMaterial): void {
        const index = this._passMaterials.indexOf(material);
        if (index === -1) return;
        this._passMaterials.splice(index, 1);
    }

    public clearPassMaterials(): void {
        this._passMaterials.length = 0;
    }

    public get receiveShadow(): boolean {
        return this._receiveShadow;
    }

    public set receiveShadow(value: boolean) {
        this._receiveShadow = value;
    }

    public get castShadow(): boolean {
        return this._castShadow;
    }

    public set castShadow(value: boolean) {
        this._castShadow = value;
    }

    /**
     * 是否参与射线 / 交互查询（默认 `true`）。
     *
     * @remarks
     * 与 {@link visible} 正交，是本库四个独立开关中的一个：
     *  - `entity.enabled`：整棵子树不渲染、不更新、不可拾取；
     *  - `component.visible`（= `enabled`）：该组件不渲染、不可拾取；
     *  - `layerMask`：按相机过滤可见性，**不影响**全局启用状态与拾取开关；
     *  - `pickable`：**照常渲染 / 投影 / 剔除，但射线打不到**。
     *
     * 由 `core/raycast` 的候选过滤读取（`RaycastOptions.pickableOnly`，默认 `true`）；
     * 该字段是纯状态读写，**不会**触发场景版本号或空间索引重建。
     */
    public get pickable(): boolean {
        return this._pickable;
    }

    public set pickable(value: boolean) {
        this._pickable = value;
    }

    /**
     * 渲染层掩码（32 位）。
     *
     * @remarks
     * 未显式指定时继承 {@link Entity.layerMask}；实体默认第 0 层。
     * 显式指定（构造配置或 setter）后覆盖实体层，可用 {@link clearLayerMaskOverride} 恢复继承。
     *
     * 可见性判定为 `(component.layerMask & camera.layerMask) !== 0`，
     * 由渲染系统、阴影 Pass 与射线拾取共同读取。
     * 该字段是纯状态读写，**不会**触发场景版本号、空间索引重建或管线重建。
     */
    public get layerMask(): number {
        if (this._layerMaskExplicit) return this._layerMask;
        return this.entity ? this.entity.layerMask : LAYER_DEFAULT;
    }

    public set layerMask(value: number) {
        this._layerMask = normalizeLayerMask(value);
        this._layerMaskExplicit = true;
    }

    /**
     * 清除组件级 layerMask 覆盖，恢复为跟随 {@link Entity.layerMask}。
     *
     * @remarks
     * 清除后不会自动改写组件当前缓存值，下一次读取 `layerMask` 时返回实体层。
     */
    public clearLayerMaskOverride(): void {
        this._layerMaskExplicit = false;
    }

    /**
     * 可见性开关（与 three.js `Object3D.visible` / Babylon `isVisible` 同名）。
     *
     * **它是 `Component.enabled` 的访问器别名，不是独立状态**：
     *  - `visible = false` ⇒ 不产生渲染项、不投射也不接收阴影（与对标引擎一致）；
     *  - 不进入管线特征签名（`abstract-material.ts` 的 `featureKey`），不触发管线重建；
     *  - 动画 / 变换等其它组件继续工作 —— 需要"只停某一个组件"时直接用组件级 `enabled`。
     */
    public get visible(): boolean {
        return this.enabled;
    }

    public set visible(value: boolean) {
        this.enabled = value;
    }

    /**
     * 本次绘制的顶点输入源。
     * 默认直接使用几何体；实例化组件覆盖为"几何体 + 实例缓冲"的组合对象，
     * 渲染层因此无需感知实例化细节。
     */
    public get renderable(): RenderableGeometry {
        return this.geometry;
    }

    /**
     * 剔除用包围球（本地空间）。
     * 默认取几何体的模型包围球；实例化组件覆盖为"全部实例聚合"的包围球，
     * 从而保持几何体的包围体语义不被污染。
     */
    public get localBoundingSphere(): Sphere {
        return this.geometry.boundingSphere;
    }

    /**
     * 阴影范围计算用 AABB（本地空间）。
     * 语义同 {@link localBoundingSphere}：默认取几何体，实例化组件覆盖为聚合包围盒。
     */
    public get localAabb(): Aabb {
        return this.geometry.aabb;
    }

    /** 按所有权标记释放独占的 geometry/material；共享资源不受影响 */
    public destroy(): void {
        if (this.ownsGeometry) {
            try {
                this.geometry.destroy();
            } catch (error) {
                console.warn('[GraphicComponent] 释放 geometry 失败', error);
            }
        }
        if (this.ownsMaterial) {
            const destroyed = new Set<AbstractMaterial>();
            for (const material of this._materials) {
                if (!material || destroyed.has(material)) continue;
                destroyed.add(material);
                try {
                    material.destroy();
                } catch (error) {
                    console.warn('[GraphicComponent] 释放 material 失败', error);
                }
            }
        }
        super.destroy();
    }
}