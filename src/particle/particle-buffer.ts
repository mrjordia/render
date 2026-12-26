import { VERTEX_FORMAT, VERTEX_STEP_MODE } from '../constant';
import { GPUBufferResource } from '../core/resource/gpu-buffer-resource';
import { ResourceManager } from '../core/resource/resource-manager';
import { DynamicVertexInputSource, VertexInputEntryDesc } from '../geometry/vertex-input-bundle';
import { Nullable } from '../util/nullable';
import { Stats } from '../util/stats';
import { PARTICLE_STATS_TYPE } from './particle-stats';

/**
 * 每颗粒子的交错浮点数：位置(3) + 颜色(4) + 尺寸(1) + 图集 UV rect(4) + 杂项(4) + 速度(4)。
 * 杂项 = (旋转弧度, 生命进度 0..1, 保留, 保留)，速度 = (vx, vy, vz, 保留)，供专用粒子着色器使用。
 * 交错存储让整批实例数据只需一次上传，且顶点布局只占 1 个槽位。
 */
export const PARTICLE_INSTANCE_FLOATS = 20;
/** 单个粒子实例的字节数。 */
export const PARTICLE_INSTANCE_BYTES = PARTICLE_INSTANCE_FLOATS * 4;

/** 交错缓冲内的 float 偏移 */
export const PARTICLE_FLOAT_OFFSET = {
    POSITION: 0,
    COLOR: 3,
    SIZE: 7,
    UV: 8,
    MISC: 12,
    VELOCITY: 16,
} as const;

/**
 * 粒子顶点 location。
 *
 * 0/1 = quad 位置/UV；2-6 = 实例属性。该布局是粒子专用的特化预算，
 * 不与 `VERTEX_ATTRIBUTE_LOCATION` 共享。
 */
export const PARTICLE_ATTRIBUTE_LOCATION = {
    QUAD_POSITION: 0,
    QUAD_UV: 1,
    INSTANCE_POSITION: 2,
    INSTANCE_COLOR: 3,
    INSTANCE_SIZE: 4,
    INSTANCE_UV: 5,
    INSTANCE_MISC: 6,
    INSTANCE_VELOCITY: 7,
} as const;

/** 着色器占位符键（必须与 particle/vertex.wgsl 中的 `#{...}` 完全一致） */
export const PARTICLE_SHADER_KEYS = {
    UV: 'uvLocation',
    INSTANCE_POSITION: 'instancePositionLocation',
    INSTANCE_COLOR: 'instanceColorLocation',
    INSTANCE_SIZE: 'instanceSizeLocation',
    INSTANCE_UV: 'instanceUvLocation',
    INSTANCE_MISC: 'instanceMiscLocation',
    INSTANCE_VELOCITY: 'instanceVelocityLocation',
} as const;

/** 生成实例槽的顶点布局（stride 固定，扩容不改变布局 => 不重建管线） */
export function createParticleInstanceLayout(): VertexInputEntryDesc {
    return {
        stepMode: VERTEX_STEP_MODE.INSTANCE,
        arrayStride: PARTICLE_INSTANCE_BYTES,
        attributes: [
            {
                shaderLocation: PARTICLE_ATTRIBUTE_LOCATION.INSTANCE_POSITION,
                offset: PARTICLE_FLOAT_OFFSET.POSITION * 4,
                format: VERTEX_FORMAT.FLOAT32X3,
            },
            {
                shaderLocation: PARTICLE_ATTRIBUTE_LOCATION.INSTANCE_COLOR,
                offset: PARTICLE_FLOAT_OFFSET.COLOR * 4,
                format: VERTEX_FORMAT.FLOAT32X4,
            },
            {
                shaderLocation: PARTICLE_ATTRIBUTE_LOCATION.INSTANCE_SIZE,
                offset: PARTICLE_FLOAT_OFFSET.SIZE * 4,
                format: VERTEX_FORMAT.FLOAT32,
            },
            {
                shaderLocation: PARTICLE_ATTRIBUTE_LOCATION.INSTANCE_UV,
                offset: PARTICLE_FLOAT_OFFSET.UV * 4,
                format: VERTEX_FORMAT.FLOAT32X4,
            },
            {
                shaderLocation: PARTICLE_ATTRIBUTE_LOCATION.INSTANCE_MISC,
                offset: PARTICLE_FLOAT_OFFSET.MISC * 4,
                format: VERTEX_FORMAT.FLOAT32X4,
            },
            {
                shaderLocation: PARTICLE_ATTRIBUTE_LOCATION.INSTANCE_VELOCITY,
                offset: PARTICLE_FLOAT_OFFSET.VELOCITY * 4,
                format: VERTEX_FORMAT.FLOAT32X4,
            },
        ],
    };
}

/** 粒子缓冲配置。 */
export interface ParticleBufferConfig {
    /** 初始容量（粒子数），按 2 倍增长；默认 512，最小 1 */
    capacity?: number;
    /** 调试标签 */
    name?: string;
}

/**
 * 粒子实例数据源（CPU 缓冲与 GPU 模拟共用）。
 * 几何体只依赖该最小契约，不感知数据是在 CPU 还是 GPU 侧生成。
 */
export interface ParticleInstanceSource {
    /** 参与绘制的实例数 */
    readonly count: number;
    /** 顶点输入源（容量增长 / 设备恢复后必须返回最新缓冲） */
    getSource(): DynamicVertexInputSource;
}

/**
 * 粒子实例缓冲：持有交错后备数组及其 GPU 缓冲。
 *
 * 关键设计（与 InstanceBuffer 保持一致）：
 *  - CPU 后备数组同时是 GPUBufferResource 的重建数据源，设备丢失恢复时整缓冲回放；
 *  - 容量按 2 倍增长，扩容重建 GPU 缓冲但保留数据；布局不变，管线无需重建；
 *  - 渲染数据由发射器每帧整段重写，因此一次性提交 `[0, count)` 区间；
 *  - GPU 缓冲惰性创建：纯 CPU 模拟（单测/预热）不触发设备访问。
 */
export class ParticleBuffer implements ParticleInstanceSource {
    public readonly name: string;

    private _backing: Float32Array;
    private _capacity: number;
    private _count = 0;
    private _dirtyStart = 0;
    private _dirtyEnd = 0;
    private _contentRevision = 0;
    private _destroyed = false;
    private _bufferRes: Nullable<GPUBufferResource> = null;

    constructor(config: Partial<ParticleBufferConfig> = {}) {
        this.name = config.name ?? 'ParticleBuffer';
        this._capacity = Math.max(1, Math.floor(config.capacity ?? 512));
        this._backing = new Float32Array(this._capacity * PARTICLE_INSTANCE_FLOATS);
    }

    /** 容量（最大粒子数） */
    public get capacity(): number {
        return this._capacity;
    }

    /** 存活粒子数（参与绘制的数量） */
    public get count(): number {
        return this._count;
    }

    /** 数据变更版本号（供组件/调试侧判断是否需要重算） */
    public get contentRevision(): number {
        return this._contentRevision;
    }

    /** 是否有脏数据待提交 */
    public get hasPendingUpload(): boolean {
        return this._dirtyStart !== this._dirtyEnd;
    }

    /** 是否已销毁 */
    public get destroyed(): boolean {
        return this._destroyed;
    }

    /** 交错后备数组（发射器在模块内直接写入） */
    public get floats(): Float32Array {
        return this._backing;
    }

    /** 当前 GPU 缓冲（惰性创建；未创建或已销毁时为 null） */
    public get gpuBuffer(): Nullable<GPUBuffer> {
        return this._bufferRes?.buffer ?? null;
    }

    /** 顶点输入源（容量增长后始终返回最新缓冲） */
    public getSource(): DynamicVertexInputSource {
        if (!this._destroyed && !this._bufferRes) {
            this._ensureResource();
        }
        const res = this._bufferRes;
        return {
            gpuBuffer: res?.buffer ?? null,
            byteLength: res?.size ?? this._capacity * PARTICLE_INSTANCE_BYTES,
        };
    }

    /**
     * 设置存活粒子数，并把 `[0, count)` 标记为脏区。
     * 超过容量时自动扩容（新纳入区域内容未定义，需调用方自行写入）。
     */
    public setCount(count: number): void {
        if (this._destroyed) return;
        if (!Number.isFinite(count)) {
            throw new TypeError(`${this.name}: 粒子数必须是有限数值，收到 ${count}`);
        }
        const next = Math.max(0, Math.floor(count));
        if (next > this._capacity) this.reserve(next);
        this._count = next;
        this._contentRevision++;
        this._markDirty(0, next * PARTICLE_INSTANCE_FLOATS);
    }

    /**
     * 确保容量不小于 minCapacity；不足时按 2 倍增长并重建 GPU 缓冲（保留已有数据）。
     * 布局（stride/attributes）不变，因此不会导致渲染管线重建。
     */
    public reserve(minCapacity: number): void {
        if (this._destroyed) return;
        if (!Number.isFinite(minCapacity) || minCapacity <= this._capacity) return;

        let capacity = this._capacity;
        while (capacity < minCapacity) capacity *= 2;

        const previous = this._backing;
        const next = new Float32Array(capacity * PARTICLE_INSTANCE_FLOATS);
        next.set(previous.subarray(0, this._count * PARTICLE_INSTANCE_FLOATS));

        const previousRes = this._bufferRes;
        this._backing = next;
        this._capacity = capacity;
        this._dirtyStart = 0;
        this._dirtyEnd = 0;
        this._contentRevision++;

        if (previousRes) {
            this._bufferRes = null;
            ResourceManager.instance.release(previousRes);
            // 已经渲染过：立即按新容量重建，保证本帧 gather 读到新缓冲
            this._ensureResource();
        }
    }

    private _ensureResource(): void {
        if (this._destroyed) {
            throw new Error(`${this.name}: 缓冲已销毁，禁止再创建 GPU 资源`);
        }
        if (this._bufferRes) return;
        this._bufferRes = new GPUBufferResource({
            label: `${this.name}-particles`,
            size: this._backing.byteLength,
            usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
        }, this._backing);
    }

    private _markDirty(startFloat: number, endFloat: number): void {
        const max = this._capacity * PARTICLE_INSTANCE_FLOATS;
        const start = Math.max(0, Math.min(startFloat, max));
        const end = Math.max(0, Math.min(endFloat, max));
        if (start >= end) return;

        if (this._dirtyStart === this._dirtyEnd) {
            this._dirtyStart = start;
            this._dirtyEnd = end;
            return;
        }
        if (start < this._dirtyStart) this._dirtyStart = start;
        if (end > this._dirtyEnd) this._dirtyEnd = end;
    }

    /**
     * 提交累积的脏区。
     * @returns 本次上传的字节数（0 表示无脏数据）
     */
    public flush(): number {
        if (this._destroyed) return 0;
        const start = this._dirtyStart;
        const end = this._dirtyEnd;
        if (start === end) return 0;

        this._dirtyStart = 0;
        this._dirtyEnd = 0;

        this._ensureResource();
        const elementCount = end - start;
        this._bufferRes!.writeRange(this._backing, start * 4, start, elementCount);
        const bytes = elementCount * 4;
        Stats.frameAccumulate(PARTICLE_STATS_TYPE.PARTICLE_UPLOAD_BYTES, bytes);
        return bytes;
    }

    /**
     * 手动重建 GPU 缓冲并整缓冲回放当前后备数据。
     * 设备丢失恢复由 `ResourceManager.recreateAll()` 走同一条路径。
     */
    public recreate(): void {
        if (!this._bufferRes) return;
        this._bufferRes.recreate();
        this._dirtyStart = 0;
        this._dirtyEnd = 0;
    }

    public destroy(): void {
        if (this._destroyed) return;
        this._destroyed = true;
        this._count = 0;
        this._dirtyStart = 0;
        this._dirtyEnd = 0;
        if (this._bufferRes) {
            ResourceManager.instance.release(this._bufferRes);
            this._bufferRes = null;
        }
    }
}
