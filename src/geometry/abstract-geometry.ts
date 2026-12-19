import { UUIDGenerator } from "../util/uuid";
import { Sphere } from "../math/sphere";
import { Aabb } from '../math/aabb';
import { VertexInputBundle, VertexBuffer } from "./vertex-input-bundle";
import { RenderableGeometry } from "./renderable-geometry";
import type { GeometrySubMesh } from "./geometry-sub-mesh";
import { VERTEX_ATTRIBUTE_LOCATION, VERTEX_FORMAT, VERTEX_STEP_MODE } from "../constant";

/**
 * 几何体基础配置。
 * @group 几何
 */
export interface AbstractGeometryConfig {
    name: string;
    /**
     * 是否延迟创建 GPU 顶点/索引缓冲。
     * 批量资源导入时可先完成全部 CPU 数据准备，再统一调用 initWebGPUBuffers()。
     */
    deferWebGPUInit?: boolean;
    /**
     * 可选：子网格 / 材质分段（仅索引几何体有效）。
     *
     * @remarks
     * 在构造函数完成 `generateData()` 后按当前索引数量校验并应用；非索引几何体会忽略并告警。
     * 字段与范围语义见 {@link GeometrySubMesh}。
     */
    subMeshes?: ReadonlyArray<GeometrySubMesh>;
}

/**
 * 抽象几何体：只描述顶点/索引数据与几何特征，不承载任何"每次绘制"的运行时状态。
 * 实现 {@link RenderableGeometry}，可直接作为一次 draw 的顶点输入源；
 * 实例化场景由"几何体 + 实例缓冲"的组合对象同样满足该契约，几何体因此保持可共享。
 *
 * **SubMesh 材质分段契约**
 *
 * 作为多材质支持的基础，几何体可声明 `subMeshes`（{@link GeometrySubMesh}）：
 * - 仅索引几何体支持；未设置或空数组时保持既有“整几何体一次绘制”语义；
 * - 每个子网格提供 `firstIndex / indexCount / baseVertex` 索引绘制范围与 `materialIndex` 材质槽映射；
 * - 范围按索引元素下标校验（`firstIndex >= 0`、`indexCount > 0`、区间不超出索引数量），非法配置抛错；
 * - 非索引几何体设置非空 `subMeshes` 时告警并忽略；
 * - 子网格不改变顶点布局，不进入 `getPipelineSignature()`；多个子网格可复用同一材质管线；
 * - `passMaterials` 仍按整几何体执行额外绘制趟，不随 `subMeshes` 拆分；
 * - `InstanceBinding` 等 `RenderableGeometry` 包装器必须转发 `subMeshes`。
 */
export abstract class AbstractGeometry implements RenderableGeometry {
    public readonly id: string = UUIDGenerator.generate();
    public instanceCount: number = 1;

    public readonly boundingSphere = new Sphere(0, 0, 0, 0);

    protected _positions!: Float32Array;
    protected _initialized = false;
    protected readonly _vertexInputBundle = new VertexInputBundle();
    protected _vertexBuffers: Array<VertexBuffer> = [];
    protected _config: AbstractGeometryConfig;
    /** 规范化后的子网格 / 材质分段（空数组表示整几何体单材质绘制） */
    protected _subMeshes: GeometrySubMesh[] = [];
    /** 子网格校验用的索引数量快照（在 generateData 之后立即采集，避免派生类字段初始化影响） */
    private _subMeshIndexLimit: number | null = null;
    private _subMeshIndexLimitResolved = false;
    /** 顶点布局签名缓存（管线键），initWebGPUBuffers 后固定 */
    private _pipelineSignature: string | null = null;

    public readonly aabb = new Aabb(0, 0, 0, 0, 0, 0);

    constructor(config: Partial<AbstractGeometryConfig> = {}) {
        this._config = {
            name: '',
            deferWebGPUInit: false,
            ...config
        };

        this.generateData();
        this._resolveSubMeshIndexLimit();
        if (config.subMeshes !== undefined) {
            this.setSubMeshes(config.subMeshes);
        }
        if (!this._config.deferWebGPUInit) {
            this.initWebGPUBuffers();
        }
        this.updateSize();
    }

    protected abstract updateSize(): void;
    protected abstract generateData(): void;

    protected get config(): AbstractGeometryConfig {
        return this._config;
    }

    public static readonly POSITION_LOCATION = VERTEX_ATTRIBUTE_LOCATION.POSITION;
    public static readonly POSITION_LOCATION_KEY = 'positionLocation';

    public get vertexCount(): number {
        return this._positions.length / 3;
    }

    /**
     * 当前子网格 / 材质分段（只读视图）。
     *
     * @remarks
     * 空数组表示未声明分段（按整几何体单材质绘制）。
     * 返回内部只读数组以避免渲染热路径分配；修改请使用 {@link setSubMeshes} / {@link clearSubMeshes}。
     */
    public get subMeshes(): ReadonlyArray<GeometrySubMesh> {
        return this._subMeshes;
    }

    /**
     * 设置子网格 / 材质分段；传入 `null` / `undefined` / 空数组等价于 {@link clearSubMeshes}。
     *
     * @remarks
     * 校验并复制每条子网格（外部对象后续修改不影响几何体）：
     * - 非索引几何体：告警并忽略（清空已有分段）；
     * - `materialIndex` 必须为非负整数；
     * - `firstIndex` 必须为非负整数，`indexCount` 必须为正整数，区间不得超出索引数量；
     * - `baseVertex` 必须为整数（默认 0）；
     * - 非法输入抛出带 `[AbstractGeometry]` 前缀的错误。
     * 变更 `subMeshes` 不影响顶点布局与管线签名。
     */
    public setSubMeshes(subMeshes: ReadonlyArray<GeometrySubMesh> | null | undefined): void {
        if (subMeshes === null || subMeshes === undefined) {
            this.clearSubMeshes();
            return;
        }
        if (!Array.isArray(subMeshes)) {
            throw new Error('[AbstractGeometry] subMeshes 必须为 GeometrySubMesh 数组');
        }
        if (subMeshes.length === 0) {
            this.clearSubMeshes();
            return;
        }

        const indexLimit = this._resolveSubMeshIndexLimit();
        if (indexLimit === null) {
            console.warn('[AbstractGeometry] 非索引几何体不支持 subMeshes，已忽略');
            this._subMeshes.length = 0;
            return;
        }

        const normalized: GeometrySubMesh[] = [];
        for (let i = 0; i < subMeshes.length; i++) {
            const raw = subMeshes[i] as unknown;
            if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
                throw new Error(`[AbstractGeometry] subMeshes[${i}] 必须是对象`);
            }
            const input = raw as Partial<GeometrySubMesh>;
            const materialIndex = input.materialIndex;
            if (typeof materialIndex !== 'number' || !Number.isInteger(materialIndex) || materialIndex < 0) {
                throw new Error(`[AbstractGeometry] subMeshes[${i}].materialIndex 必须是非负整数`);
            }
            const firstIndex = input.firstIndex;
            if (typeof firstIndex !== 'number' || !Number.isInteger(firstIndex) || firstIndex < 0) {
                throw new Error(`[AbstractGeometry] subMeshes[${i}].firstIndex 必须是非负整数`);
            }
            const indexCount = input.indexCount;
            if (typeof indexCount !== 'number' || !Number.isInteger(indexCount) || indexCount <= 0) {
                throw new Error(`[AbstractGeometry] subMeshes[${i}].indexCount 必须是正整数`);
            }
            const baseVertex = input.baseVertex ?? 0;
            if (typeof baseVertex !== 'number' || !Number.isInteger(baseVertex)) {
                throw new Error(`[AbstractGeometry] subMeshes[${i}].baseVertex 必须是整数`);
            }
            if (firstIndex + indexCount > indexLimit) {
                throw new Error(
                    `[AbstractGeometry] subMeshes[${i}] 范围 [${firstIndex}, ${firstIndex + indexCount}) ` +
                    `超出索引数量 ${indexLimit}`
                );
            }
            if (input.name !== undefined && typeof input.name !== 'string') {
                throw new Error(`[AbstractGeometry] subMeshes[${i}].name 必须是字符串`);
            }
            normalized.push({
                materialIndex,
                firstIndex,
                indexCount,
                baseVertex,
                ...(input.name !== undefined ? { name: input.name } : {}),
                ...(input.boundingSphere !== undefined ? { boundingSphere: input.boundingSphere } : {}),
                ...(input.aabb !== undefined ? { aabb: input.aabb } : {}),
            });
        }
        this._subMeshes = normalized;
    }

    /** 清除子网格 / 材质分段，恢复整几何体单材质绘制语义。 */
    public clearSubMeshes(): void {
        if (this._subMeshes.length === 0) return;
        this._subMeshes.length = 0;
    }

    /**
     * 子网格范围校验时可用的索引数量上限；非索引几何体返回 `null`（表示不支持 `subMeshes`）。
     *
     * @remarks
     * 索引几何体（`AbstractIndexedGeometry`）覆盖本方法并在 `generateData()` 之后返回
     * `_indices.length`，使构造配置中的 `subMeshes` 可在 GPU 缓冲初始化前完成校验。
     */
    protected getSubMeshIndexLimit(): number | null {
        return null;
    }

    /** 在构造阶段采集一次索引数量快照，供后续 `setSubMeshes` 校验复用。 */
    private _resolveSubMeshIndexLimit(): number | null {
        if (!this._subMeshIndexLimitResolved) {
            this._subMeshIndexLimit = this.getSubMeshIndexLimit();
            this._subMeshIndexLimitResolved = true;
        }
        return this._subMeshIndexLimit;
    }

    /** 是否为蒙皮网格几何体（携带骨骼索引/权重） */
    public get isSkinned(): boolean {
        return false;
    }

    /** 是否携带切线数据；非网格几何体固定为 false（网格几何体按实际数据覆盖） */
    public get hasTangents(): boolean {
        return false;
    }

    /** 是否携带每顶点颜色；非网格几何体固定为 false（网格几何体按实际数据覆盖） */
    public get hasVertexColors(): boolean {
        return false;
    }

    /** 是否携带每实例颜色；几何体本身不承载实例状态，固定为 false */
    public get hasInstanceColor(): boolean {
        return false;
    }

    /**
     * 是否通过实例缓冲扩展出多个实例。
     * 几何体本身始终代表可共享的模型资产，因此默认 false；
     * 实例化由"几何体 + 实例缓冲"的组合对象声明，而不是几何体自身。
     */
    public get isInstanced(): boolean {
        return false;
    }

    /** 是否包含 morph target；非网格几何体固定为 0 */
    public get morphTargetCount(): number {
        return 0;
    }

    /** 应用 morph 权重；非网格几何体为空操作 */
    public applyMorphWeights(_weights: ArrayLike<number>): void { }

    public get name(): string {
        return this._config.name;
    }

    public get initialized(): boolean { return this._initialized; }

    public get positions() { return this._positions; }

    public get vertexBuffers(): VertexBuffer[] {
        return this._vertexInputBundle.getVertexBuffers();
    }

    /**
     * 顶点输入布局签名，用于管线缓存键。
     * 布局在 initWebGPUBuffers 之后不再变化，缓存可避免每帧每个 draw 重建字符串。
     */
    public getPipelineSignature(): string {
        if (this._pipelineSignature === null) {
            this._pipelineSignature = this._vertexInputBundle.getLayouts().map(layout => {
                const attributes = Array.from(layout.attributes)
                    .map(attr => `${attr.shaderLocation}-${attr.offset}-${attr.format}`)
                    .join(',');
                return `${layout.stepMode ?? 'vertex'}:${layout.arrayStride}:${attributes}`;
            }).join('|');
        }
        return this._pipelineSignature;
    }

    /** 把顶点 GPUBuffer 写入复用数组，避免每个 draw 生成临时对象/数组 */
    public gatherGPUBuffers(out: Array<GPUBuffer | undefined>): number {
        return this._vertexInputBundle.gatherGPUBuffers(out);
    }

    /** 顶点布局变化后调用（initWebGPUBuffers / 重新上传） */
    protected invalidatePipelineSignature(): void {
        this._pipelineSignature = null;
    }

    public initWebGPUBufferAsync(): void {
        this.initWebGPUBuffers();
    }

    public initWebGPUBuffers(): void {
        if (this.initialized) return;

        this._vertexInputBundle.addEntry({
            stepMode: VERTEX_STEP_MODE.VERTEX,
            arrayStride: 12,
            attributes: [{ shaderLocation: AbstractGeometry.POSITION_LOCATION, offset: 0, format: VERTEX_FORMAT.FLOAT32X3 }]
        }, this._positions, GPUBufferUsage.VERTEX);

        this._initialized = true;
        this.invalidatePipelineSignature();
    }

    public getVertexBufferLayouts(): GPUVertexBufferLayout[] {
        return this._vertexInputBundle.getLayouts();
    }

    /**
     * 创建可独立变形的几何体副本（morph 等实例级数据需要）。
     * 默认不支持克隆，返回 null。
     */
    public clone(): AbstractGeometry | null {
        return null;
    }

    public destroy(): void {
        this._vertexInputBundle.destroy();
        this._initialized = false;
        this.invalidatePipelineSignature();
    }

}