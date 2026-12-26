import { AbstractGeometryConfig } from "./abstract-geometry";
import { AbstractIndexedGeometry } from "./abstract-indexed-geometry";
import { Nullable } from '../util/nullable';
import { ComputeMeshTangents } from "./geometry-util";
import { Vector3 } from "../math/vector3";
import { VERTEX_ATTRIBUTE_LOCATION, VERTEX_FORMAT, VERTEX_STEP_MODE } from "../constant";

/**
 * 网格几何体配置（含法线 / UV / 可选切线等网格属性）。
 * @group 几何
 */
export interface AbstractMeshGeometryConfig extends AbstractGeometryConfig {
    generateTangents: boolean;
    /**
     * 每顶点颜色（可选，长度必须为 顶点数 × 4，RGBA 线性空间）。
     * 仅作为初始数据来源；glTF 构建器会在 `generateMeshData()` 中直接写入 `_colors`，
     * 此时构造函数传入的值不生效（数据优先）。
     */
    colors?: Nullable<Float32Array>;
}

/** 单个 morph target 的顶点增量 */
export interface MorphTargetData {
    /** 顶点位置增量，长度 = vertexCount * 3 */
    positions: Float32Array;
    /** 顶点法线增量，长度 = vertexCount * 3 */
    normals?: Float32Array | null;
    /** 顶点切线增量（vec3），长度 = vertexCount * 3 */
    tangents?: Float32Array | null;
}

/**
 * 网格几何体抽象基类（索引几何 + 网格顶点属性：位置 / 法线 / UV / 可选第二套 UV / 可选切线 / 顶点色）。
 * @group 几何
 */
export abstract class AbstractMeshGeometry extends AbstractIndexedGeometry {
    public static readonly UV_LOCATION = VERTEX_ATTRIBUTE_LOCATION.UV;
    public static readonly UV_LOCATION_KEY = 'uvLocation';
    public static readonly NORMAL_LOCATION = VERTEX_ATTRIBUTE_LOCATION.NORMAL;
    public static readonly NORMAL_LOCATION_KEY = 'normalLocation';
    public static readonly TANGENT_LOCATION = VERTEX_ATTRIBUTE_LOCATION.TANGENT;
    public static readonly TANGENT_LOCATION_KEY = 'tangentLocation';
    /** 每顶点颜色顶点输入标准 location（固定排在切线之后） */
    public static readonly COLOR_LOCATION = VERTEX_ATTRIBUTE_LOCATION.VERTEX_COLOR;
    public static readonly COLOR_LOCATION_KEY = 'vertexColorLocation';
    public static readonly UV2_LOCATION = VERTEX_ATTRIBUTE_LOCATION.UV2;
    public static readonly UV2_LOCATION_KEY = 'uv2Location';

    // 注意：这些字段由 generateData() 在基类构造函数中赋值，
    // 不能带字段初始值（例如 `= null`），否则会在 super() 之后的字段初始化阶段
    // 覆盖已生成的数据。初始值统一在 generateData() / computeTangents() 内显式设置。
    protected _normals!: Float32Array;
    protected _uvs!: Float32Array;
    protected _uv2s!: Nullable<Float32Array>;
    /** uv2 的顶点槽位索引（-1 = 未启用） */
    protected _uv2SlotIndex = -1;
    protected _tangents!: Nullable<Float32Array>;
    /** 每顶点颜色（RGBA，长度 = 顶点数 × 4）；无数据时为 null */
    protected _colors!: Nullable<Float32Array>;
    /**
     * 顶点色槽位下标（`initWebGPUBuffers()` 时记录；未启用为 -1）。
     * 不能带字段初始值：`initWebGPUBuffers()` 在基类构造函数中被调用，
     * super() 之后的字段初始化会把它重置掉（同 `_normals` 等字段的约定）。
     */
    private _colorSlotIndex!: number;
    /**
     * morph 状态放在 WeakMap 中，避免 super() 阶段 generateData() 写入的数据
     * 被派生类字段初始化覆盖（Babel 不开启 allowDeclareFields）。
     */
    private static readonly _morphStates = new WeakMap<AbstractMeshGeometry, {
        targets: MorphTargetData[];
        basePositions: Float32Array;
        baseNormals: Float32Array;
        baseTangents: Float32Array | null;
    }>();

    constructor(config: Partial<AbstractMeshGeometryConfig> = {}) {
        super({
            generateTangents: true,
            ...config
        } as AbstractMeshGeometryConfig);
    }

    protected computeTangents(): void {
        // 子类可能在 generateMeshData() 中直接提供了切线（例如 glTF 的 TANGENT 属性），
        // 此时保留外部数据，不再自动覆盖。
        if (this._tangents) return;
        if (!this.generateTangents) {
            this._tangents = null;
            return;
        }
        const vertexCount = this.vertexCount;
        this._tangents = new Float32Array(vertexCount * 4);
        ComputeMeshTangents(this._positions, this._uvs, this._indices, vertexCount, this._tangents);
    }

    protected generateData(): void {
        // _uv2s 在基类构造阶段生成，不能依赖字段初始值（会在 super() 之后覆盖生成结果）
        this._uv2s = null;
        this.generateMeshData();
        this.applyConfigColors();
        this.computeTangents();
    }

    /**
     * 采纳构造配置中的顶点色（`generateMeshData()` 已写入时优先保留）。
     *
     * 长度必须严格等于 `顶点数 × 4`：不匹配时告警并忽略，
     * 否则 `hasVertexColors` 会与真实布局不一致，导致“有 define 无属性”的管线校验失败。
     */
    private applyConfigColors(): void {
        if (!this._colors) {
            const configured = (this.config as AbstractMeshGeometryConfig).colors;
            this._colors = configured && configured.length > 0 ? configured : null;
        }
        if (!this._colors) return;

        const expected = this.vertexCount * 4;
        if (this._colors.length !== expected) {
            console.warn(
                `[AbstractMeshGeometry] 顶点色数量应为 ${expected}（顶点数 ${this.vertexCount} × 4），` +
                `实际为 ${this._colors.length}，已忽略`
            );
            this._colors = null;
        }
    }

    protected abstract generateMeshData(): void;

    public get generateTangents(): boolean {
        return (this.config as AbstractMeshGeometryConfig).generateTangents;
    }

    public get normals(): Float32Array {
        return this._normals;
    }

    public get uvs(): Float32Array {
        return this._uvs;
    }

    public get tangents(): Nullable<Float32Array> {
        return this._tangents ?? null;
    }

    /** 是否携带可用的切线数据（外部提供或自动生成） */
    public get hasTangents(): boolean {
        return this._tangents != null;
    }

    /** 每顶点颜色（RGBA，长度 = 顶点数 × 4，线性空间）；无数据时为 null */
    public get colors(): Nullable<Float32Array> {
        return this._colors ?? null;
    }

    /** 是否携带可用的顶点色数据（决定 `USE_VERTEX_COLOR` 编译开关） */
    public get hasVertexColors(): boolean {
        return this._colors != null;
    }

    public get morphTargetCount(): number {
        return AbstractMeshGeometry._morphStates.get(this)?.targets.length ?? 0;
    }

    public get morphTargets(): ReadonlyArray<MorphTargetData> {
        return AbstractMeshGeometry._morphStates.get(this)?.targets ?? [];
    }

    /**
     * 设置 morph target 数据。必须在 base positions/normals 就绪后调用。
     * 当前使用 CPU morph（写回现有顶点缓冲）；GPU morph 留待后续优化。
     */
    public setMorphTargets(targets: MorphTargetData[]): void {
        AbstractMeshGeometry._morphStates.set(this, {
            targets,
            basePositions: this._positions.slice(),
            baseNormals: this._normals.slice(),
            baseTangents: this._tangents ? this._tangents.slice() : null,
        });
    }

    /**
     * 应用 morph 权重：positions/normals/tangents 写回 CPU 数组，
     * 已初始化 GPU 缓冲时同步更新对应 vertex buffer。
     */
    public applyMorphWeights(weights: ArrayLike<number>): void {
        const state = AbstractMeshGeometry._morphStates.get(this);
        if (!state || state.targets.length === 0) return;

        // 兼容 transpile 目标下字段初始化后未赋值的场景
        if (!this._positions) this._positions = state.basePositions.slice();
        if (!this._normals) this._normals = state.baseNormals.slice();
        if (!this._tangents && state.baseTangents) {
            this._tangents = state.baseTangents.slice();
        }

        this._positions.set(state.basePositions);
        this._normals.set(state.baseNormals);
        if (this._tangents && state.baseTangents) {
            this._tangents.set(state.baseTangents);
        }

        let normalChanged = false;
        for (let t = 0; t < state.targets.length; t++) {
            const w = weights[t] ?? 0;
            if (w === 0) continue;
            const target = state.targets[t];

            if (target.positions.length === this._positions.length) {
                for (let i = 0; i < this._positions.length; i++) {
                    this._positions[i] += target.positions[i] * w;
                }
            }
            if (target.normals && target.normals.length === this._normals.length) {
                for (let i = 0; i < this._normals.length; i++) {
                    this._normals[i] += target.normals[i] * w;
                }
                normalChanged = true;
            }
            if (
                target.tangents &&
                this._tangents &&
                target.tangents.length === this.vertexCount * 3
            ) {
                for (let v = 0; v < this.vertexCount; v++) {
                    const dst = v * 4;
                    const src = v * 3;
                    this._tangents[dst] += target.tangents[src] * w;
                    this._tangents[dst + 1] += target.tangents[src + 1] * w;
                    this._tangents[dst + 2] += target.tangents[src + 2] * w;
                }
            }
        }

        if (normalChanged) {
            for (let i = 0; i < this._normals.length; i += 3) {
                const x = this._normals[i];
                const y = this._normals[i + 1];
                const z = this._normals[i + 2];
                const length = Math.hypot(x, y, z);
                if (length > 1e-9) {
                    this._normals[i] = x / length;
                    this._normals[i + 1] = y / length;
                    this._normals[i + 2] = z / length;
                }
            }
        }

        if (this._initialized) {
            const entries = this._vertexInputBundle.entries;
            // 位置槽位 0，法线槽位 2，切线槽位 3（与 initWebGPUBuffers 顺序一致）
            if (entries.length > 0) this._vertexInputBundle.update(0, this._positions);
            if (entries.length > 2) this._vertexInputBundle.update(2, this._normals);
            if (this._tangents && entries.length > 3) {
                this._vertexInputBundle.update(3, this._tangents);
            }
        }

        this.updateSize();
    }

    public get hasUv2(): boolean {
        return this._uv2s !== null;
    }

    /** 每顶点第二套 UV（glTF `TEXCOORD_1`，长度 = 顶点数 × 2）；未提供时为 null。 */
    public get uv2s(): Nullable<Float32Array> {
        return this._uv2s ?? null;
    }

    /**
     * 槽位在 `initWebGPUBuffers()` 里追加，位于顶点色之后（不影响 0/2/3 的既有槽位顺序）。
     *
     * 长度必须等于 `顶点数 × 2`。
     */
    protected commitUv2Attribute(data: Float32Array): void {
        const expected = (this._positions?.length ?? 0) / 3 * 2;
        if (expected > 0 && data.length !== expected) {
            throw new RangeError(
                `AbstractMeshGeometry: uv2 长度应为 ${expected}（顶点数 × 2），实际为 ${data.length}`
            );
        }
        this._uv2s = data;
    }

    public initWebGPUBuffers(): void {
        if (this.initialized) return;
        super.initWebGPUBuffers();

        this._vertexInputBundle.addEntry(
            {
                stepMode: VERTEX_STEP_MODE.VERTEX,
                arrayStride: 8,
                attributes: [
                    { shaderLocation: AbstractMeshGeometry.UV_LOCATION, offset: 0, format: VERTEX_FORMAT.FLOAT32X2 }
                ]
            },
            this._uvs,
            GPUBufferUsage.VERTEX
        );

        this._vertexInputBundle.addEntry(
            {
                stepMode: VERTEX_STEP_MODE.VERTEX,
                arrayStride: 12,
                attributes: [
                    { shaderLocation: AbstractMeshGeometry.NORMAL_LOCATION, offset: 0, format: VERTEX_FORMAT.FLOAT32X3 }
                ]
            },
            this._normals,
            GPUBufferUsage.VERTEX
        );

        if (this._tangents) {
            this._vertexInputBundle.addEntry(
                {
                    stepMode: VERTEX_STEP_MODE.VERTEX,
                    arrayStride: 16,
                    attributes: [
                        { shaderLocation: AbstractMeshGeometry.TANGENT_LOCATION, offset: 0, format: VERTEX_FORMAT.FLOAT32X4 }
                    ]
                },
                this._tangents,
                GPUBufferUsage.VERTEX
            );
        }

        // 顶点色槽位必须排在切线之后：`applyMorphWeights()` 依赖 0/2/3 的固定槽位顺序。
        this._colorSlotIndex = -1;
        if (this._colors) {
            this._colorSlotIndex = this._vertexInputBundle.slotCount;
            this._vertexInputBundle.addEntry(
                {
                    stepMode: VERTEX_STEP_MODE.VERTEX,
                    arrayStride: 16,
                    attributes: [
                        { shaderLocation: AbstractMeshGeometry.COLOR_LOCATION, offset: 0, format: VERTEX_FORMAT.FLOAT32X4 }
                    ]
                },
                this._colors,
                GPUBufferUsage.VERTEX
            );
        }

        // uv2 必须排在最后：既有槽位顺序（0/2/3/顶点色）依赖它保持不变
        this._uv2SlotIndex = -1;
        if (this._uv2s) {
            this._uv2SlotIndex = this._vertexInputBundle.slotCount;
            this._vertexInputBundle.addEntry(
                {
                    stepMode: VERTEX_STEP_MODE.VERTEX,
                    arrayStride: 8,
                    attributes: [
                        { shaderLocation: AbstractMeshGeometry.UV2_LOCATION, offset: 0, format: VERTEX_FORMAT.FLOAT32X2 }
                    ]
                },
                this._uv2s,
                GPUBufferUsage.VERTEX
            );
        }
    }

    /**
     * 更新每顶点颜色（长度必须等于当前顶点数 × 4）。
     * 只写顶点缓冲，不改变布局与管线签名；未启用顶点色时抛错。
     */
    public updateColors(data: Float32Array): void {
        if (!this._colors) {
            throw new Error('AbstractMeshGeometry: 该几何体未启用顶点色，无法更新');
        }
        const expected = this.vertexCount * 4;
        if (data.length !== expected) {
            throw new RangeError(
                `AbstractMeshGeometry: 顶点色长度应为 ${expected}（顶点数 ${this.vertexCount} × 4），` +
                `实际为 ${data.length}`
            );
        }
        this._colors = data;
        if (this.initialized && this._colorSlotIndex >= 0) {
            this._vertexInputBundle.update(this._colorSlotIndex, data);
        }
    }

    public destroy(): void {
        super.destroy();
        (this._normals as any) = null;
        (this._uvs as any) = null;
        this._tangents = null;
        this._colors = null;
        this._colorSlotIndex = -1;
        (this._uv2s as any) = null;
        this._uv2SlotIndex = -1;
    }
}