import { PASS_PRIORITY } from '../constant';
import { getGPUDevice } from '../core/gpu-device-provider';
import type { RenderCommandQueue } from '../core/render/render-command-queue';
import { GPUBindGroupLayoutResource } from '../core/resource/gpu-bind-group-layout-resource';
import { GPUBufferResource } from '../core/resource/gpu-buffer-resource';
import { GPUComputePipelineResource } from '../core/resource/gpu-compute-pipeline-resource';
import { GPUPipelineLayoutResource } from '../core/resource/gpu-pipeline-layout-resource';
import { ResourceManager } from '../core/resource/resource-manager';
import { DynamicVertexInputSource } from '../geometry/vertex-input-bundle';
import { ShaderManager } from '../shader/shader-manager';
import { Nullable } from '../util/nullable';
import { ParticleInstanceSource } from './particle-buffer';
import { PARTICLE_EMITTER_SHAPE, ParticleEmitterConfig } from './particle-config';
import type { ParticleForceConfig } from './particle-config';

/**
 * 每粒子状态字节数（pos(3) + vel(3) + age + life + rotation + angularSpeed + rand = 12 floats）。
 * @group 粒子
 */
export const PARTICLE_GPU_STATE_BYTES = 48;
/**
 * 每粒子渲染实例字节数（与 ParticleGeometry 布局一致：位置/颜色/尺寸/UV/杂项/速度，5 × vec4）。
 * @group 粒子
 */
export const PARTICLE_GPU_INSTANCE_BYTES = 80;
/**
 * 计算着色器 workgroup 大小（与 `compute.wgsl` 的 `@workgroup_size` 一致）。
 * @group 粒子
 */
export const PARTICLE_GPU_WORKGROUP_SIZE = 64;
/**
 * 计算 uniform 的 float 数量（34 × vec4）。
 * @remarks 布局须与 `shader/particle/compute.wgsl` 的 `Params` 结构逐字段对齐。
 * @group 粒子
 */
export const PARTICLE_GPU_UNIFORM_FLOATS = 136;

/**
 * `writeParticleGpuParams` 的逐帧状态参数。
 * @group 粒子
 */
export interface ParticleGpuUniformState {
    /** 本帧推进的模拟时间步（秒，已含 `timeScale` 与 `maxDelta` 限制） */
    readonly delta: number;
    /** 模拟累计时间（秒） */
    readonly time: number;
    /** 当前活跃槽位数 */
    readonly activeCount: number;
    /** 固定池容量 */
    readonly capacity: number;
}

const GPU_KILL_BOUND_LIMIT = 3.4e38;

function toForceCode(type: ParticleForceConfig['type']): number {
    switch (type) {
        case 'wind':
            return 1;
        case 'vortex':
            return 2;
        case 'attractor':
            return 3;
        case 'repeller':
            return 4;
        case 'turbulence':
            return 5;
        default:
            return 0;
    }
}

function boundCoordinate(value: number | undefined, fallback: number): number {
    return value !== undefined && Number.isFinite(value) ? value : fallback;
}

/** 形状枚举 → 计算着色器使用的数值编码 */
function toShapeCode(shape: PARTICLE_EMITTER_SHAPE): number {
    switch (shape) {
        case PARTICLE_EMITTER_SHAPE.SPHERE:
            return 1;
        case PARTICLE_EMITTER_SHAPE.BOX:
            return 2;
        case PARTICLE_EMITTER_SHAPE.CONE:
            return 3;
        case PARTICLE_EMITTER_SHAPE.RING:
            return 4;
        case PARTICLE_EMITTER_SHAPE.HEMISPHERE:
            return 5;
        case PARTICLE_EMITTER_SHAPE.LINE:
            return 6;
        default:
            return 0;
    }
}

/**
 * 把发射器配置与逐帧状态打包为 GPU 粒子计算 uniform 数组。
 *
 * @remarks
 * 布局（34 × vec4，共 136 floats），与 `compute.wgsl` 的 `Params` 结构一致：
 *  - `[0]` gravity.xyz + drag
 *  - `[1]` direction.xyz + spread
 *  - `[2]` startColor
 *  - `[3]` endColor
 *  - `[4]` shapeSize.xyz + shapeRadius
 *  - `[5]` dt, time, activeCount, capacity
 *  - `[6]` speedMin, speedMax, lifetimeMin, lifetimeMax
 *  - `[7]` startSize, endSize, sizeVariance, rotationMin
 *  - `[8]` rotationMax, angularSpeedMin, angularSpeedMax, sizeCurve
 *  - `[9]` colorCurve, seed, shapeCode, atlasColumns
 *  - `[10]` atlasRows, atlasFps, randomStartFrame, unused
 *  - `[11]` atlasFrameStart, atlasFrameEnd, atlasFrameCount, unused
 *  - `[12]` shapeInnerRadius, shapeHeight, colorStopCount, forceCount
 *  - `[13]` colorStopTimes[0..3]
 *  - `[14..17]` colorStopColors[0..3]（RGBA）
 *  - `[18..29]` 4 个力场槽位，每槽 3 × vec4（12 floats）：
 *    `typeCode, strength, frequency, amplitude` / `vecA.xyz + seed` / `vecB.xyz + unused`
 *    （`wind` 使用 `vecA.xyz` 存加速度；`vortex` 使用 `vecA.xyz` 存轴心、`vecB.xyz` 存轴；
 *    `attractor` / `repeller` 使用 `vecA.xyz` 存目标位置；`turbulence` 使用 `vecA.w` 存种子）
 *  - `[30]` floorEnabled, floorHeight, floorBounce, floorFriction
 *  - `[31]` floorKill, killBoundsEnabled, unused, unused
 *  - `[32]` killBoundsMin.xyz + unused
 *  - `[33]` killBoundsMax.xyz + unused
 *
 * 纯函数，不访问 GPU；供模拟器写入 uniform 与单测校验布局。
 * @param config 已解析的发射器配置
 * @param state 逐帧状态
 * @param out 可选输出数组（长度至少 {@link PARTICLE_GPU_UNIFORM_FLOATS}）；省略时新建
 * @returns 写入后的 uniform 数组
 * @group 粒子
 */
export function writeParticleGpuParams(
    config: ParticleEmitterConfig,
    state: ParticleGpuUniformState,
    out?: Float32Array
): Float32Array {
    const target = out ?? new Float32Array(PARTICLE_GPU_UNIFORM_FLOATS);
    if (target.length < PARTICLE_GPU_UNIFORM_FLOATS) {
        throw new RangeError(
            `[ParticleGpu] uniform 数组长度不足：至少需要 ${PARTICLE_GPU_UNIFORM_FLOATS}，实际 ${target.length}`
        );
    }
    const c = config;
    const atlas = c.atlas;
    target[0] = c.gravity.x;
    target[1] = c.gravity.y;
    target[2] = c.gravity.z;
    target[3] = c.drag;
    target[4] = c.direction.x;
    target[5] = c.direction.y;
    target[6] = c.direction.z;
    target[7] = c.spread;
    target[8] = c.startColor.r;
    target[9] = c.startColor.g;
    target[10] = c.startColor.b;
    target[11] = c.startColor.a;
    target[12] = c.endColor.r;
    target[13] = c.endColor.g;
    target[14] = c.endColor.b;
    target[15] = c.endColor.a;
    target[16] = c.shapeSize.x;
    target[17] = c.shapeSize.y;
    target[18] = c.shapeSize.z;
    target[19] = c.shapeRadius;
    target[20] = state.delta;
    target[21] = state.time;
    target[22] = state.activeCount;
    target[23] = state.capacity;
    target[24] = c.speedMin;
    target[25] = c.speedMax;
    target[26] = c.lifetimeMin;
    target[27] = c.lifetimeMax;
    target[28] = c.startSize;
    target[29] = c.endSize;
    target[30] = c.sizeVariance;
    target[31] = c.rotationMin;
    target[32] = c.rotationMax;
    target[33] = c.angularSpeedMin;
    target[34] = c.angularSpeedMax;
    target[35] = c.sizeCurve;
    target[36] = c.colorCurve;
    target[37] = c.seed;
    target[38] = toShapeCode(c.shape);
    target[39] = atlas ? atlas.columns : 0;
    target[40] = atlas ? atlas.rows : 0;
    target[41] = atlas ? atlas.fps : 0;
    target[42] = atlas && atlas.randomStartFrame ? 1 : 0;
    target[43] = 0;
    target[44] = atlas ? atlas.frameStart : 0;
    target[45] = atlas ? atlas.frameEnd : 0;
    target[46] = atlas ? atlas.frameEnd - atlas.frameStart + 1 : 0;
    target[47] = 0;
    const stops = c.colorStops;
    const stopCount = stops ? stops.length : 0;
    const forces = c.forces ?? [];
    const forceCount = Math.min(forces.length, 4);
    target[48] = c.shapeInnerRadius;
    target[49] = c.shapeHeight;
    target[50] = stopCount;
    target[51] = forceCount;
    for (let i = 0; i < 4; i++) {
        const stop = stops && i < stopCount ? stops[i] : null;
        target[52 + i] = stop ? stop.time : 0;
        const base = 56 + i * 4;
        target[base] = stop ? stop.color.r : 0;
        target[base + 1] = stop ? stop.color.g : 0;
        target[base + 2] = stop ? stop.color.b : 0;
        target[base + 3] = stop ? stop.color.a : 0;
    }
    for (let i = 0; i < 4; i++) {
        const base = 72 + i * 12;
        target.fill(0, base, base + 12);
        if (i >= forceCount) continue;
        const force = forces[i];
        target[base] = toForceCode(force.type);
        if (force.type === 'wind') {
            const acceleration = force.acceleration;
            if (acceleration) {
                target[base + 4] = acceleration.x;
                target[base + 5] = acceleration.y;
                target[base + 6] = acceleration.z;
            }
        } else if (force.type === 'vortex') {
            target[base + 1] = force.strength ?? 1;
            const center = force.center;
            if (center) {
                target[base + 4] = center.x;
                target[base + 5] = center.y;
                target[base + 6] = center.z;
            }
            const axis = force.axis;
            if (axis) {
                target[base + 8] = axis.x;
                target[base + 9] = axis.y;
                target[base + 10] = axis.z;
            }
        } else if (force.type === 'attractor' || force.type === 'repeller') {
            target[base + 1] = force.strength ?? 1;
            const position = force.position;
            if (position) {
                target[base + 4] = position.x;
                target[base + 5] = position.y;
                target[base + 6] = position.z;
            }
        } else if (force.type === 'turbulence') {
            target[base + 2] = force.frequency ?? 1;
            target[base + 3] = force.amplitude ?? 1;
            target[base + 7] = force.seed ?? 1;
        }
    }
    const floor = c.floorCollision;
    target[120] = floor ? 1 : 0;
    target[121] = floor ? (floor.height ?? 0) : 0;
    target[122] = floor ? (floor.bounce ?? 0.5) : 0;
    target[123] = floor ? (floor.friction ?? 0) : 0;
    target[124] = floor && floor.kill === true ? 1 : 0;
    const bounds = c.killBounds;
    target[125] = bounds ? 1 : 0;
    target[126] = 0;
    target[127] = 0;
    const minB = bounds?.min;
    const maxB = bounds?.max;
    target[128] = boundCoordinate(minB?.x, -GPU_KILL_BOUND_LIMIT);
    target[129] = boundCoordinate(minB?.y, -GPU_KILL_BOUND_LIMIT);
    target[130] = boundCoordinate(minB?.z, -GPU_KILL_BOUND_LIMIT);
    target[131] = 0;
    target[132] = boundCoordinate(maxB?.x, GPU_KILL_BOUND_LIMIT);
    target[133] = boundCoordinate(maxB?.y, GPU_KILL_BOUND_LIMIT);
    target[134] = boundCoordinate(maxB?.z, GPU_KILL_BOUND_LIMIT);
    target[135] = 0;
    return target;
}

/**
 * GPU 粒子模拟器（固定池连续发射）。
 *
 * 设计：
 *  - 状态缓冲（storage）保存每粒子 pos/vel/age/life/rotation；实例缓冲（storage + vertex）
 *    由计算着色器直接写入，供渲染路径作为实例顶点槽读取；
 *  - 固定池：活跃槽位 `[0, activeCount)` 持续“寿命到期即重生”，等价于按
 *    `emissionRate × 平均寿命` 收敛的连续发射器；不支持 burst；
 *  - 无 atomics / 无 compaction / 无回读：`activeCount` 由 CPU 计算，几何体 instanceCount 精确；
 *  - 每帧一次 compute dispatch，`ParticleComputePass` 在几何 Pass 之前入队。
 *
 * 限制：仅 LOCAL 空间；仅 FIXED 包围体；设备丢失后状态归零（首帧自动重生）。
 * @group 粒子
 */
export class ParticleGpuSimulator implements ParticleInstanceSource {
    /** 名称（`<config.name>-gpu`）。 */
    public readonly name: string;
    /** 是否等待 ComputePass 提交（由 ParticleSystem 每帧置位） */
    public pendingDispatch = false;

    private readonly _config: ParticleEmitterConfig;
    private readonly _capacity: number;
    private readonly _uniformData = new Float32Array(PARTICLE_GPU_UNIFORM_FLOATS);
    private _activeCount: number;
    private _time = 0;
    private _timeScale = 1;
    private _destroyed = false;

    private _stateRes: Nullable<GPUBufferResource> = null;
    private _instanceRes: Nullable<GPUBufferResource> = null;
    private _uniformRes: Nullable<GPUBufferResource> = null;
    private _bindGroupLayoutRes: Nullable<GPUBindGroupLayoutResource> = null;
    private _pipelineLayoutRes: Nullable<GPUPipelineLayoutResource> = null;
    private _pipelineRes: Nullable<GPUComputePipelineResource> = null;
    private _bindGroup: Nullable<GPUBindGroup> = null;
    private _bindRevisions: [number, number, number] = [-1, -1, -1];

    /**
     * @param config 发射器配置（须已解析）
     * @param activeCount 初始活跃槽位数（会被钳制到 `[0, capacity]`）
     */
    constructor(config: ParticleEmitterConfig, activeCount: number) {
        this.name = `${config.name}-gpu`;
        this._config = config;
        this._capacity = Math.max(1, config.capacity);
        this._activeCount = Math.min(Math.max(0, Math.floor(activeCount)), this._capacity);
    }

    /** 参与绘制的实例数（固定池活跃槽位） */
    public get count(): number {
        return this._activeCount;
    }

    /** 活跃槽位数。 */
    public get activeCount(): number {
        return this._activeCount;
    }

    /** 固定池容量。 */
    public get capacity(): number {
        return this._capacity;
    }

    /** 模拟累计时间（秒）。 */
    public get time(): number {
        return this._time;
    }

    /** 是否已销毁。 */
    public get destroyed(): boolean {
        return this._destroyed;
    }

    /**
     * 模拟时间缩放系数。
     *
     * @remarks
     * 默认 `1`；`0` 冻结模拟；非有限值保留当前值；负数钳制为 `0`。
     */
    public get timeScale(): number {
        return this._timeScale;
    }

    public set timeScale(value: number) {
        if (!Number.isFinite(value)) return;
        this._timeScale = Math.max(0, value);
    }

    /**
     * 设置活跃槽位数（钳制到 `[0, capacity]`）。
     * @param count 目标活跃数
     */
    public setActiveCount(count: number): void {
        this._activeCount = Math.min(Math.max(0, Math.floor(count)), this._capacity);
    }

    /**
     * 清空 GPU 粒子状态（不重置累计时间）。
     *
     * @remarks
     * 通过把状态缓冲写零实现；下一次 compute dispatch 会把活跃槽位按新粒子重新初始化。
     * 不改变 `activeCount`；若尚未创建 GPU 资源则不产生设备访问。
     */
    public clear(): void {
        if (this._destroyed) return;
        this._resetStateBuffer();
        this.pendingDispatch = this._activeCount > 0;
    }

    /**
     * 重置 GPU 粒子：清空状态并把累计时间归零。
     * @remarks 不改变 `activeCount`；下一次 dispatch 会重新初始化活跃槽位。
     */
    public restart(): void {
        if (this._destroyed) return;
        this._time = 0;
        this._resetStateBuffer();
        this.pendingDispatch = this._activeCount > 0;
    }

    /** 顶点输入源：计算着色器写入的实例缓冲 */
    public getSource(): DynamicVertexInputSource {
        this._ensureResources();
        return {
            gpuBuffer: this._instanceRes!.buffer,
            byteLength: this._instanceRes!.size,
        };
    }

    /** 每帧由组件调用：推进时间并上传 uniform；真正的 dispatch 由 ComputePass 入队 */
    public update(delta: number): void {
        if (this._destroyed) return;
        let dt = Number.isFinite(delta) && delta > 0 ? delta : 0;
        dt *= this._timeScale;
        dt = Math.min(dt, this._config.maxDelta);
        this._time += dt;
        this._ensureResources();
        this._ensureUpToDate();
        this._writeUniform(dt);
        this.pendingDispatch = true;
    }

    /** 由 ParticleComputePass 调用；返回是否成功入队 */
    public enqueueCompute(queue: RenderCommandQueue): boolean {
        if (this._destroyed || this._activeCount <= 0) {
            this.pendingDispatch = false;
            return false;
        }
        this._ensureResources();
        this._ensureUpToDate();
        queue.enqueueCompute({
            passPriority: PASS_PRIORITY.COMPUTE,
            pipeline: this._pipelineRes!.pipeline,
            bindGroup: this._bindGroup!,
            workgroupCountX: Math.ceil(this._activeCount / PARTICLE_GPU_WORKGROUP_SIZE),
            workgroupCountY: 1,
            workgroupCountZ: 1,
        });
        this.pendingDispatch = false;
        return true;
    }

    /** 把当前配置与逐帧状态写入 uniform 缓冲（布局见 {@link writeParticleGpuParams}）。 */
    private _writeUniform(dt: number): void {
        writeParticleGpuParams(this._config, {
            delta: dt,
            time: this._time,
            activeCount: this._activeCount,
            capacity: this._capacity,
        }, this._uniformData);
        this._uniformRes!.write(this._uniformData, 0);
    }

    private _resetStateBuffer(): void {
        if (!this._stateRes) return;
        const zeros = new Float32Array(this._capacity * 12);
        this._stateRes.write(zeros, 0);
    }

    private _ensureResources(): void {
        if (this._destroyed) {
            throw new Error(`${this.name}: 已销毁，禁止创建 GPU 资源`);
        }
        if (this._pipelineRes) return;

        const device = getGPUDevice();
        this._stateRes = new GPUBufferResource({
            label: `${this.name}-state`,
            size: this._capacity * PARTICLE_GPU_STATE_BYTES,
            usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST,
        });
        this._instanceRes = new GPUBufferResource({
            label: `${this.name}-instances`,
            size: this._capacity * PARTICLE_GPU_INSTANCE_BYTES,
            usage: GPUBufferUsage.STORAGE | GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
        });
        this._uniformRes = new GPUBufferResource({
            label: `${this.name}-uniform`,
            size: Math.ceil((PARTICLE_GPU_UNIFORM_FLOATS * 4) / 16) * 16,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
        });
        this._bindGroupLayoutRes = new GPUBindGroupLayoutResource({
            entries: [
                { binding: 0, visibility: GPUShaderStage.COMPUTE, buffer: { type: 'storage' } },
                { binding: 1, visibility: GPUShaderStage.COMPUTE, buffer: { type: 'storage' } },
                { binding: 2, visibility: GPUShaderStage.COMPUTE, buffer: { type: 'uniform' } },
            ],
        });
        this._pipelineLayoutRes = new GPUPipelineLayoutResource({
            bindGroupLayouts: [this._bindGroupLayoutRes.layout],
        });

        ShaderManager.initialize();
        const code = ShaderManager.get(['particle/compute']);
        const module = device.createShaderModule({ code });
        this._pipelineRes = new GPUComputePipelineResource({
            layout: this._pipelineLayoutRes.layout,
            compute: { module, entryPoint: 'computeMain' },
        }, { code, label: `${this.name}-compute` });
        this._createBindGroup();
    }

    /**
     * 设备丢失恢复后，ResourceManager 会重建 buffer/pipeline 并递增 revision；
     * 这里在首次使用前检测 revision 变化并重建 BindGroup（管线与布局自身已是新对象）。
     */
    private _ensureUpToDate(): void {
        if (!this._bindGroup) {
            this._createBindGroup();
            return;
        }
        if (this._bindRevisions[0] === this._stateRes!.revision &&
            this._bindRevisions[1] === this._instanceRes!.revision &&
            this._bindRevisions[2] === this._uniformRes!.revision) {
            return;
        }
        this._createBindGroup();
    }

    private _createBindGroup(): void {
        const device = getGPUDevice();
        this._bindGroup = device.createBindGroup({
            layout: this._bindGroupLayoutRes!.layout,
            entries: [
                { binding: 0, resource: { buffer: this._stateRes!.buffer } },
                { binding: 1, resource: { buffer: this._instanceRes!.buffer } },
                { binding: 2, resource: { buffer: this._uniformRes!.buffer } },
            ],
        });
        this._bindRevisions = [
            this._stateRes!.revision,
            this._instanceRes!.revision,
            this._uniformRes!.revision,
        ];
    }

    /** 销毁：释放全部 GPU 资源并把活跃数清零。 */
    public destroy(): void {
        if (this._destroyed) return;
        this._destroyed = true;
        this.pendingDispatch = false;
        this._activeCount = 0;

        const rm = ResourceManager.instance;
        if (this._bindGroupLayoutRes) { rm.release(this._bindGroupLayoutRes); this._bindGroupLayoutRes = null; }
        if (this._pipelineLayoutRes) { rm.release(this._pipelineLayoutRes); this._pipelineLayoutRes = null; }
        if (this._pipelineRes) { rm.release(this._pipelineRes); this._pipelineRes = null; }
        if (this._stateRes) { rm.release(this._stateRes); this._stateRes = null; }
        if (this._instanceRes) { rm.release(this._instanceRes); this._instanceRes = null; }
        if (this._uniformRes) { rm.release(this._uniformRes); this._uniformRes = null; }
        this._bindGroup = null;
    }
}
