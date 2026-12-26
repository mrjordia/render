import * as Algebra from '../math/algebra';
import { Aabb } from '../math/aabb';
import { Matrix44 } from '../math/matrix44';
import { Color4 } from '../math/color4';
import { Sphere } from '../math/sphere';
import { Vector3 } from '../math/vector3';
import {
    PARTICLE_FLOAT_OFFSET,
    PARTICLE_INSTANCE_FLOATS,
    ParticleBuffer,
} from './particle-buffer';
import {
    computeParticleFixedBounds,
    evaluateParticleCurve,
    PARTICLE_BILLBOARD_MODE,
    PARTICLE_BOUNDS_MODE,
    PARTICLE_SIMULATION_SPACE,
    PARTICLE_SORT_MODE,
    ParticleEmitterConfig,
    resolveParticleEmitterConfig,
} from './particle-config';
import {
    computeParticleForcesAcceleration,
    createParticleRandom,
    evaluateParticleColorStops,
    prepareParticleDirectionBasis,
    randomParticleRange,
    resolveParticleCollision,
    sampleParticleConeDirection,
    sampleParticleShapePosition,
} from './particle-math';
import type { ParticleLiveData } from './particle-live-data';

/** 分配更大的 Float32Array 并拷贝旧数据。 */
function growFloatArray(source: Float32Array, length: number): Float32Array {
    const next = new Float32Array(length);
    next.set(source);
    return next;
}

/**
 * CPU 粒子发射器：发射 / 积分 / 紧凑化 / 打包渲染数据。
 *
 * 该对象不直接访问 GPU：`update()` 只写 CPU 后备数组，上传由组件调用
 * `buffer.flush()` 完成，因此可以完全脱离 WebGPU 做单元测试。
 * 支持 `timeScale`、`manualStep()`（逐帧调试 / 确定性测试）与 `sampleLiveParticles()`
 * 活跃状态快照；支持 `CONE / RING / HEMISPHERE / LINE` 发射形状与 `colorStops` 多段颜色渐变
 * （`colorCurve` 先作用于寿命进度再按关键帧插值）；支持写入实例速度通道（供 billboard 速度拉伸）
 * 与 `sortMode: CAMERA` 的实例打包排序；统计累计由组件层统一负责，emitter
 * 只维护 `lastSpawned / lastRemoved / lastOverflow` 字段。
 * @group 粒子
 */
export class ParticleEmitter {
    public readonly buffer: ParticleBuffer;

    /** 最近一次 update/burst 新生成的粒子数（供统计） */
    public lastSpawned = 0;
    /** 最近一次 update 因寿命结束移除的粒子数 */
    public lastRemoved = 0;
    /** 最近一次 update/burst 因上限被拒绝的粒子数 */
    public lastOverflow = 0;
    /** 最近一次打包中透明排序耗时（毫秒）；未启用 `sortMode: CAMERA` 或无相机位置时为 0 */
    public lastSortMs = 0;

    private readonly _config: ParticleEmitterConfig;
    private readonly _random: () => number;
    private readonly _gravity = new Vector3();
    private readonly _direction = new Vector3();
    private readonly _directionRight = new Vector3();
    private readonly _directionUp = new Vector3();
    private readonly _tmpPosition = new Vector3();
    private readonly _tmpDirection = new Vector3();
    private readonly _tmpForceAcceleration = new Vector3();
    private readonly _tmpColor = new Color4();
    private readonly _boundsSphere = new Sphere(0, 0, 0, 0);
    private readonly _boundsAabb = new Aabb(0, 0, 0, 0, 0, 0);
    /** FIXED 模式的基准包围体（发射器本地空间，构造时计算一次） */
    private readonly _fixedSphere = new Sphere(0, 0, 0, 0);
    private readonly _fixedAabb = new Aabb(0, 0, 0, 0, 0, 0);
    /** WORLD 空间发射使用的世界矩阵（由组件每帧同步） */
    private readonly _spawnMatrix = new Matrix44();
    private _hasSpawnMatrix = false;

    private _capacity: number;
    private _count = 0;
    private _age!: Float32Array;
    private _life!: Float32Array;
    private _positions!: Float32Array;
    private _velocities!: Float32Array;
    private _startSizes!: Float32Array;
    private _endSizes!: Float32Array;
    private _startColors!: Float32Array;
    private _endColors!: Float32Array;
    private _uvOffsets!: Float32Array;
    private _rotation!: Float32Array;
    private _angularSpeeds!: Float32Array;
    private _sortDepths!: Float32Array;
    private readonly _sortOrder: number[] = [];
    private readonly _sortCamera = new Vector3();
    private _hasSortCamera = false;

    private _time = 0;
    private _emitTime = 0;
    private _accumulator = 0;
    private _emitAccumulator = 0;
    private _uvScaleX = 1;
    private _uvScaleY = 1;
    private _timeScale = 1;
    private _paused = false;
    private _emitting = true;
    private _destroyed = false;

    /**
     * @param buffer 目标粒子缓冲（CPU 后备数组）
     * @param config 发射器配置（缺省项由 `resolveParticleEmitterConfig` 补全）
     */
    constructor(buffer: ParticleBuffer, config: Partial<ParticleEmitterConfig> = {}) {
        this.buffer = buffer;
        this._config = resolveParticleEmitterConfig(config);
        this._random = createParticleRandom(this._config.seed);
        this._capacity = buffer.capacity;
        this._allocate(this._capacity);

        Algebra.Copy(this._config.direction, this._direction);
        Algebra.Copy(this._config.gravity, this._gravity);
        this._prepareDirectionBasis();
        this._prepareAtlas();
        this._resetBounds();

        this._emitting = this._config.autoPlay;
        if (this._config.prewarm > 0) this.prewarm(this._config.prewarm);
        this.lastSpawned = 0;
        this.lastRemoved = 0;
        this.lastOverflow = 0;
    }

    /** 已解析的配置（只读）。 */
    public get config(): Readonly<ParticleEmitterConfig> {
        return this._config;
    }

    /** 存活粒子数 */
    public get aliveCount(): number {
        return this._count;
    }

    /** 模拟累计时间（秒） */
    public get time(): number {
        return this._time;
    }

    /** 是否正在播放（未暂停且处于发射状态）。 */
    public get isPlaying(): boolean {
        return !this._paused && this._emitting;
    }

    /** 是否已暂停。 */
    public get isPaused(): boolean {
        return this._paused;
    }

    /**
     * 模拟时间缩放系数。
     *
     * @remarks
     * 默认 `1`；`0` 表示冻结模拟（`update()` 不再推进）；非有限值保留当前值；
     * 负数会被钳制为 `0`。`manualStep()` 同样应用该缩放，`prewarm()` 不受影响。
     */
    public get timeScale(): number {
        return this._timeScale;
    }

    public set timeScale(value: number) {
        if (!Number.isFinite(value)) return;
        this._timeScale = Math.max(0, value);
    }

    /** 剔除用包围球（LOCAL：发射器本地空间；WORLD+FIXED：世界空间） */
    public get localBoundingSphere(): Sphere {
        if (this._config.boundsMode === PARTICLE_BOUNDS_MODE.FIXED
            && this._config.simulationSpace === PARTICLE_SIMULATION_SPACE.WORLD) {
            this._applyFixedBounds();
        }
        return this._boundsSphere;
    }

    /**
     * 阴影/范围计算用 AABB。
     * 粒子不参与阴影采集；WORLD + FIXED 时保持本地基准 AABB（仅作保守值）。
     */
    public get localAabb(): Aabb {
        if (this._config.boundsMode === PARTICLE_BOUNDS_MODE.FIXED
            && this._config.simulationSpace === PARTICLE_SIMULATION_SPACE.WORLD) {
            this._applyFixedBounds();
        }
        return this._boundsAabb;
    }

    /** 开始 / 恢复发射（清除暂停状态）。 */
    public play(): void {
        if (this._destroyed) return;
        this._paused = false;
        this._emitting = true;
    }

    /** 暂停推进：保留现有粒子，恢复后继续 */
    public pause(): void {
        this._paused = true;
    }

    /** 停止发射并清空现有粒子 */
    public stop(): void {
        this._paused = false;
        this._emitting = false;
        this.clear();
    }

    /** 清空粒子并从 0 时间重新开始 */
    public restart(): void {
        this.clear();
        this._time = 0;
        this._emitTime = 0;
        this._accumulator = 0;
        this._emitAccumulator = 0;
        this._paused = false;
        this._emitting = true;
    }

    /** 清空所有存活粒子并重置包围体（不改变播放状态）。 */
    public clear(): void {
        if (this._destroyed) return;
        this._count = 0;
        this._emitAccumulator = 0;
        this.buffer.setCount(0);
        this._resetBounds();
    }

    /**
     * 设置 WORLD 空间发射所用的世界矩阵（由组件每帧同步）。
     * 传 null 表示不使用（LOCAL 模式或实体尚未挂载）。
     *
     * WORLD 模式下：生成位置 = worldMatrix × 形状采样点，速度方向 = worldMatrix 的 3×3 部分旋转后归一化；
     * 之后粒子在世界空间独立积分，不再跟随发射器。
     */
    public setWorldMatrix(matrix: Matrix44 | null): void {
        if (!matrix) {
            this._hasSpawnMatrix = false;
        } else {
            Algebra.Copy(matrix, this._spawnMatrix);
            this._hasSpawnMatrix = true;
        }
        if (this._config.boundsMode === PARTICLE_BOUNDS_MODE.FIXED) {
            this._applyFixedBounds();
        }
    }

    /** 立即爆发若干粒子（暂停时也可用） */
    public burst(count: number = this._config.burstCount): void {
        if (this._destroyed) return;
        const n = Math.max(0, Math.floor(count));
        if (n <= 0) return;
        this.lastSpawned = 0;
        this.lastOverflow = 0;
        this._spawn(n);
        this._pack();
    }

    /** 预模拟 seconds 秒，让发射器在首帧就进入稳定状态 */
    public prewarm(seconds: number): void {
        if (this._destroyed || !(seconds > 0)) return;
        const step = this._config.fixedStep > 0 ? this._config.fixedStep : 1 / 60;
        const maxSteps = Math.min(Math.ceil(seconds / step), 600);
        const paused = this._paused;
        const emitting = this._emitting;
        this._paused = false;
        this._emitting = true;
        for (let i = 0; i < maxSteps; i++) this._step(step);
        this._paused = paused;
        this._emitting = emitting;
        this._pack();
    }

    /**
     * 推进模拟。
     * - 固定步长 + 单帧子步上限，掉帧时不会追帧爆炸；
     * - 发射停止后仍继续推进已有粒子，直到全部消亡。
     * @param delta 本帧时间步（秒），会乘以 `timeScale` 并受 `maxDelta` 限制
     */
    public update(delta: number): void {
        if (this._destroyed) return;

        this.lastSpawned = 0;
        this.lastRemoved = 0;
        this.lastOverflow = 0;

        if (this._paused) return;
        if (!this._emitting && this._count === 0) return;

        const dt = this._resolveStepDelta(delta);
        if (dt <= 0) return;

        this._advance(dt);
        this._pack();
    }

    /**
     * 手动推进模拟（不依赖帧循环，适合逐帧调试 / 确定性测试）。
     *
     * @remarks
     * 忽略 `paused` 状态（暂停后仍可手动推进已有粒子与发射），应用 `timeScale`，
     * 并受 `maxDelta` / `fixedStep` / `maxSubSteps` 约束；推进后同步提交缓冲数据。
     * 若同时被 `ParticleSystem` 自动更新且调用本方法，请先暂停发射器避免重复推进。
     * @param delta 推进时长（秒）
     */
    public manualStep(delta: number): void {
        if (this._destroyed) return;
        this.lastSpawned = 0;
        this.lastRemoved = 0;
        this.lastOverflow = 0;
        const dt = this._resolveStepDelta(delta);
        if (dt <= 0) return;
        this._advance(dt);
        this._pack();
    }

    /**
     * 设置透明排序使用的相机位置。
     *
     * @remarks
     * 只有 `config.sortMode === PARTICLE_SORT_MODE.CAMERA` 时在打包阶段生效；位置需与粒子
     * 模拟空间一致（LOCAL 传发射器本地空间坐标，WORLD 传世界空间坐标）。排序仅重排实例缓冲
     * 的打包顺序（按距离从远到近），不改变模拟数组与 {@link sampleLiveParticles} 的顺序。
     * 传入 `null` 清除相机位置并回退为不排序打包。
     * @param position 相机位置或 `null`
     */
    public setSortCameraPosition(position: Vector3 | null): void {
        if (!position) {
            this._hasSortCamera = false;
            return;
        }
        this._sortCamera.x = position.x;
        this._sortCamera.y = position.y;
        this._sortCamera.z = position.z;
        this._hasSortCamera = true;
    }

    /**
     * 拷贝当前存活粒子的状态快照。
     *
     * @remarks
     * 返回的数组均为独立拷贝，修改不会影响模拟；空发射器返回 `count = 0` 且各数组为空。
     * 仅 CPU billboard 后端提供，GPU 固定池后端不支持回读。
     * @returns 活跃粒子快照
     */
    public sampleLiveParticles(): ParticleLiveData {
        const count = this._count;
        return {
            count,
            positions: this._positions.slice(0, count * 3),
            velocities: this._velocities.slice(0, count * 3),
            ages: this._age.slice(0, count),
            lifetimes: this._life.slice(0, count),
            rotations: this._rotation.slice(0, count),
            quaternions: new Float32Array(0),
        };
    }

    private _resolveStepDelta(delta: number): number {
        let dt = Number.isFinite(delta) && delta > 0 ? delta : 0;
        dt *= this._timeScale;
        return Math.min(dt, this._config.maxDelta);
    }

    private _advance(dt: number): void {
        const step = this._config.fixedStep;
        if (step > 0) {
            this._accumulator += dt;
            let steps = 0;
            while (this._accumulator >= step && steps < this._config.maxSubSteps) {
                this._step(step);
                this._accumulator -= step;
                steps++;
            }
            if (steps >= this._config.maxSubSteps) {
                // 丢弃积压，避免长时间卡顿后一次性补太多步
                this._accumulator = 0;
            }
        } else {
            this._step(dt);
        }
    }

    /** 按容量分配全部 CPU 后备数组。 */
    private _allocate(capacity: number): void {
        this._age = new Float32Array(capacity);
        this._life = new Float32Array(capacity);
        this._positions = new Float32Array(capacity * 3);
        this._velocities = new Float32Array(capacity * 3);
        this._startSizes = new Float32Array(capacity);
        this._endSizes = new Float32Array(capacity);
        this._startColors = new Float32Array(capacity * 4);
        this._endColors = new Float32Array(capacity * 4);
        this._uvOffsets = new Float32Array(capacity * 2);
        this._rotation = new Float32Array(capacity);
        this._angularSpeeds = new Float32Array(capacity);
        this._sortDepths = new Float32Array(capacity);
    }

    /** 扩容到至少 `minCapacity`（按 2 倍增长），并同步底层粒子缓冲。 */
    private _reserve(minCapacity: number): void {
        if (minCapacity <= this._capacity) return;
        let next = this._capacity;
        while (next < minCapacity) next *= 2;

        this._age = growFloatArray(this._age, next);
        this._life = growFloatArray(this._life, next);
        this._positions = growFloatArray(this._positions, next * 3);
        this._velocities = growFloatArray(this._velocities, next * 3);
        this._startSizes = growFloatArray(this._startSizes, next);
        this._endSizes = growFloatArray(this._endSizes, next);
        this._startColors = growFloatArray(this._startColors, next * 4);
        this._endColors = growFloatArray(this._endColors, next * 4);
        this._uvOffsets = growFloatArray(this._uvOffsets, next * 2);
        this._rotation = growFloatArray(this._rotation, next);
        this._angularSpeeds = growFloatArray(this._angularSpeeds, next);
        this._sortDepths = growFloatArray(this._sortDepths, next);
        this._capacity = next;
        this.buffer.reserve(next);
    }

    /** 由发射主方向构建正交基（right / up），用于锥形采样。 */
    private _prepareDirectionBasis(): void {
        prepareParticleDirectionBasis(
            this._direction,
            this._directionRight,
            this._directionUp
        );
    }

    /** 计算图集 uv 缩放（无图集时归一化为 1）。 */
    private _prepareAtlas(): void {
        const atlas = this._config.atlas;
        if (!atlas) {
            this._uvScaleX = 1;
            this._uvScaleY = 1;
            return;
        }
        this._uvScaleX = 1 / atlas.columns;
        this._uvScaleY = 1 / atlas.rows;
    }

    /** 重置包围体（ADAPTIVE 归零；否则重算 FIXED 基准）。 */
    private _resetBounds(): void {
        if (this._config.boundsMode === PARTICLE_BOUNDS_MODE.ADAPTIVE) {
            Algebra.Set6(this._boundsAabb, 0, 0, 0, 0, 0, 0);
            Algebra.Set4(this._boundsSphere, 0, 0, 0, 0);
            return;
        }
        this._resetFixedBounds();
    }

    /**
     * 保守固定包围体：形状范围 + 最大速度×最大寿命 + 最大尺寸，并按重力方向扩张。
     * 只在构造时计算一次，之后不做任何更新（公式与 GPU 后端共用）。
     */
    private _resetFixedBounds(): void {
        computeParticleFixedBounds(this._config, this._fixedSphere, this._fixedAabb);
        this._applyFixedBounds();
    }

    /** 把基准固定包围体应用到当前包围体（WORLD 时按发射矩阵变换球体） */
    private _applyFixedBounds(): void {
        if (this._config.simulationSpace === PARTICLE_SIMULATION_SPACE.WORLD && this._hasSpawnMatrix) {
            Algebra.TransformSphereByMat44(this._fixedSphere, this._spawnMatrix, this._boundsSphere);
        } else {
            Algebra.Copy(this._fixedSphere, this._boundsSphere);
        }
        Algebra.Copy(this._fixedAabb, this._boundsAabb);
    }

    /** 单个固定子步：计时 / 发射 / 积分 / 紧凑化 */
    private _step(dt: number): void {
        const cfg = this._config;
        this._time += dt;

        if (this._emitting) {
            this._emitTime += dt;
            if (Number.isFinite(cfg.duration) && cfg.duration >= 0 && this._emitTime >= cfg.duration) {
                if (cfg.looping && cfg.duration > 0) {
                    this._emitTime -= cfg.duration;
                } else {
                    this._emitting = false;
                }
            }
        }

        if (this._emitting && cfg.emissionRate > 0) {
            this._emitAccumulator += cfg.emissionRate * dt;
            const spawn = Math.floor(this._emitAccumulator);
            if (spawn > 0) {
                this._emitAccumulator -= spawn;
                this._spawn(spawn);
            }
        }

        let i = 0;
        while (i < this._count) {
            const age = this._age[i] + dt;
            if (age >= this._life[i]) {
                this._removeAt(i);
                this.lastRemoved++;
                continue;
            }
            this._age[i] = age;
            this._rotation[i] += this._angularSpeeds[i] * dt;

            const v = i * 3;
            const px = this._positions[v];
            const py = this._positions[v + 1];
            const pz = this._positions[v + 2];
            let ax = this._gravity.x;
            let ay = this._gravity.y;
            let az = this._gravity.z;
            if (cfg.forces.length > 0) {
                computeParticleForcesAcceleration(
                    cfg.forces, px, py, pz, this._tmpForceAcceleration
                );
                ax += this._tmpForceAcceleration.x;
                ay += this._tmpForceAcceleration.y;
                az += this._tmpForceAcceleration.z;
            }
            const damp = 1 / (1 + cfg.drag * dt);
            const vx = (this._velocities[v] + ax * dt) * damp;
            const vy = (this._velocities[v + 1] + ay * dt) * damp;
            const vz = (this._velocities[v + 2] + az * dt) * damp;
            this._velocities[v] = vx;
            this._velocities[v + 1] = vy;
            this._velocities[v + 2] = vz;

            this._positions[v] = px + vx * dt;
            this._positions[v + 1] = py + vy * dt;
            this._positions[v + 2] = pz + vz * dt;
            if ((cfg.floorCollision || cfg.killBounds)
                && resolveParticleCollision(
                    this._positions,
                    this._velocities,
                    i,
                    cfg.floorCollision,
                    cfg.killBounds
                )) {
                this._removeAt(i);
                this.lastRemoved++;
                continue;
            }
            i++;
        }
    }

    /** 生成 count 个粒子（受 maxParticles / capacity 限制，必要时扩容）。 */
    private _spawn(count: number): void {
        const cfg = this._config;
        let spawned = 0;

        for (let n = 0; n < count; n++) {
            if (cfg.maxParticles > 0 && this._count >= cfg.maxParticles) {
                this.lastOverflow += count - n;
                break;
            }
            if (this._count >= this._capacity) this._reserve(this._count + 1);

            const i = this._count++;
            this._age[i] = 0;
            this._life[i] = this._randomRange(cfg.lifetimeMin, cfg.lifetimeMax);
            this._rotation[i] = this._randomRange(cfg.rotationMin, cfg.rotationMax);
            this._angularSpeeds[i] = this._randomRange(cfg.angularSpeedMin, cfg.angularSpeedMax);

            this._sampleShapePosition(this._tmpPosition);
            if (cfg.simulationSpace === PARTICLE_SIMULATION_SPACE.WORLD && this._hasSpawnMatrix) {
                Algebra.TransformVecByMat44(this._tmpPosition, this._spawnMatrix, this._tmpPosition);
            }
            const p = i * 3;
            this._positions[p] = this._tmpPosition.x;
            this._positions[p + 1] = this._tmpPosition.y;
            this._positions[p + 2] = this._tmpPosition.z;

            this._randomConeDirection(this._tmpDirection);
            if (cfg.simulationSpace === PARTICLE_SIMULATION_SPACE.WORLD && this._hasSpawnMatrix) {
                this._transformDirectionBySpawnMatrix(this._tmpDirection);
            }
            const speed = this._randomRange(cfg.speedMin, cfg.speedMax);
            this._velocities[p] = this._tmpDirection.x * speed;
            this._velocities[p + 1] = this._tmpDirection.y * speed;
            this._velocities[p + 2] = this._tmpDirection.z * speed;

            const variance = cfg.sizeVariance > 0
                ? 1 + this._randomRange(-cfg.sizeVariance, cfg.sizeVariance)
                : 1;
            this._startSizes[i] = Math.max(0, cfg.startSize * variance);
            this._endSizes[i] = Math.max(0, cfg.endSize * variance);

            const c = i * 4;
            this._startColors[c] = cfg.startColor.r;
            this._startColors[c + 1] = cfg.startColor.g;
            this._startColors[c + 2] = cfg.startColor.b;
            this._startColors[c + 3] = cfg.startColor.a;
            this._endColors[c] = cfg.endColor.r;
            this._endColors[c + 1] = cfg.endColor.g;
            this._endColors[c + 2] = cfg.endColor.b;
            this._endColors[c + 3] = cfg.endColor.a;

            this._sampleUvOffset(i);
            spawned++;
        }

        this.lastSpawned += spawned;
    }

    /** 在 `[min, max)` 内取随机数（`max <= min` 时返回 `min` 且不消耗随机数）。 */
    private _randomRange(min: number, max: number): number {
        return randomParticleRange(this._random, min, max);
    }

    /** 按发射形状（球 / 盒 / 点）采样一个本地位移。 */
    private _sampleShapePosition(out: Vector3): void {
        const cfg = this._config;
        sampleParticleShapePosition(
            cfg.shape,
            cfg.shapeRadius,
            cfg.shapeSize,
            this._random,
            out,
            { innerRadius: cfg.shapeInnerRadius, height: cfg.shapeHeight }
        );
    }

    /** 在主方向周围的球冠内均匀采样（spread 为半角）。 */
    private _randomConeDirection(out: Vector3): void {
        sampleParticleConeDirection(
            this._direction,
            this._directionRight,
            this._directionUp,
            this._config.spread,
            this._random,
            out
        );
    }

    /** 用发射世界矩阵的 3×3 部分旋转方向并归一化（WORLD 空间发射） */
    private _transformDirectionBySpawnMatrix(out: Vector3): void {
        const e = this._spawnMatrix.elements;
        const x = out.x, y = out.y, z = out.z;
        Algebra.Set3(
            out,
            x * e[0] + y * e[4] + z * e[8],
            x * e[1] + y * e[5] + z * e[9],
            x * e[2] + y * e[6] + z * e[10]
        );
        Algebra.Normalize(out, out);
    }

    /** 采样粒子的图集起始帧 uv 偏移（无图集则为 0）。 */
    private _sampleUvOffset(index: number): void {
        const atlas = this._config.atlas;
        const o = index * 2;
        if (!atlas) {
            this._uvOffsets[o] = 0;
            this._uvOffsets[o + 1] = 0;
            return;
        }

        let frame = atlas.frameStart;
        if (atlas.randomStartFrame && atlas.frameEnd > atlas.frameStart) {
            frame = Math.floor(this._randomRange(atlas.frameStart, atlas.frameEnd + 1));
        }
        frame = Math.min(Math.max(frame, atlas.frameStart), atlas.frameEnd);
        const col = frame % atlas.columns;
        const row = Math.floor(frame / atlas.columns);
        this._uvOffsets[o] = col / atlas.columns;
        this._uvOffsets[o + 1] = row / atlas.rows;
    }

    /** 用末尾元素覆盖被移除元素（swap-remove，保持 [0, count) 连续） */
    private _removeAt(index: number): void {
        const last = --this._count;
        if (index === last) return;

        this._age[index] = this._age[last];
        this._life[index] = this._life[last];
        this._startSizes[index] = this._startSizes[last];
        this._endSizes[index] = this._endSizes[last];
        this._rotation[index] = this._rotation[last];
        this._angularSpeeds[index] = this._angularSpeeds[last];

        const p = index * 3;
        const lp = last * 3;
        this._positions[p] = this._positions[lp];
        this._positions[p + 1] = this._positions[lp + 1];
        this._positions[p + 2] = this._positions[lp + 2];
        this._velocities[p] = this._velocities[lp];
        this._velocities[p + 1] = this._velocities[lp + 1];
        this._velocities[p + 2] = this._velocities[lp + 2];

        const c = index * 4;
        const lc = last * 4;
        for (let k = 0; k < 4; k++) {
            this._startColors[c + k] = this._startColors[lc + k];
            this._endColors[c + k] = this._endColors[lc + k];
        }

        const u = index * 2;
        const lu = last * 2;
        this._uvOffsets[u] = this._uvOffsets[lu];
        this._uvOffsets[u + 1] = this._uvOffsets[lu + 1];
    }

    /** 把存活粒子打包成交错实例数据，并同步 buffer.count（脏区 = [0, count)） */
    private _pack(): void {
        const cfg = this._config;
        const floats = this.buffer.floats;
        const adaptive = cfg.boundsMode === PARTICLE_BOUNDS_MODE.ADAPTIVE;
        const atlas = cfg.atlas;
        this.lastSortMs = 0;
        const sortByCamera = cfg.sortMode === PARTICLE_SORT_MODE.CAMERA
            && this._hasSortCamera
            && this._count > 1;
        if (sortByCamera) {
            const sortStartedAt = typeof performance !== 'undefined' ? performance.now() : 0;
            const order = this._sortOrder;
            const depths = this._sortDepths;
            const positions = this._positions;
            const cx = this._sortCamera.x;
            const cy = this._sortCamera.y;
            const cz = this._sortCamera.z;
            order.length = this._count;
            for (let i = 0; i < this._count; i++) {
                const p = i * 3;
                const dx = positions[p] - cx;
                const dy = positions[p + 1] - cy;
                const dz = positions[p + 2] - cz;
                depths[i] = dx * dx + dy * dy + dz * dz;
                order[i] = i;
            }
            order.sort((a, b) => (depths[b] - depths[a]) || (a - b));
            if (typeof performance !== 'undefined') {
                this.lastSortMs = performance.now() - sortStartedAt;
            }
        }

        let minX = Infinity, minY = Infinity, minZ = Infinity;
        let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;

        for (let slot = 0; slot < this._count; slot++) {
            const i = sortByCamera ? this._sortOrder[slot] : slot;
            const o = slot * PARTICLE_INSTANCE_FLOATS;
            const p = i * 3;
            const c = i * 4;

            const life = this._life[i];
            const t = life > 0 ? Math.min(Math.max(this._age[i] / life, 0), 1) : 1;
            const sizeT = evaluateParticleCurve(cfg.sizeCurve, t);
            const colorT = evaluateParticleCurve(cfg.colorCurve, t);
            const size = this._startSizes[i] + (this._endSizes[i] - this._startSizes[i]) * sizeT;

            const px = this._positions[p];
            const py = this._positions[p + 1];
            const pz = this._positions[p + 2];
            const vx = this._velocities[p];
            const vy = this._velocities[p + 1];
            const vz = this._velocities[p + 2];

            floats[o + PARTICLE_FLOAT_OFFSET.POSITION] = px;
            floats[o + PARTICLE_FLOAT_OFFSET.POSITION + 1] = py;
            floats[o + PARTICLE_FLOAT_OFFSET.POSITION + 2] = pz;

            const colorBase = o + PARTICLE_FLOAT_OFFSET.COLOR;
            if (cfg.colorStops) {
                evaluateParticleColorStops(cfg.colorStops, colorT, this._tmpColor);
                floats[colorBase] = this._tmpColor.r;
                floats[colorBase + 1] = this._tmpColor.g;
                floats[colorBase + 2] = this._tmpColor.b;
                floats[colorBase + 3] = this._tmpColor.a;
            } else {
                for (let k = 0; k < 4; k++) {
                    const start = this._startColors[c + k];
                    floats[colorBase + k] = start + (this._endColors[c + k] - start) * colorT;
                }
            }

            floats[o + PARTICLE_FLOAT_OFFSET.SIZE] = size;

            const uvBase = o + PARTICLE_FLOAT_OFFSET.UV;
            const u = i * 2;
            let uvOffsetX = this._uvOffsets[u];
            let uvOffsetY = this._uvOffsets[u + 1];
            if (atlas && atlas.fps > 0) {
                // 帧动画：按寿命循环播放 [frameStart, frameEnd]
                const frameCount = atlas.frameEnd - atlas.frameStart + 1;
                const frame = atlas.frameStart + (Math.floor(this._age[i] * atlas.fps) % frameCount);
                uvOffsetX = (frame % atlas.columns) / atlas.columns;
                uvOffsetY = Math.floor(frame / atlas.columns) / atlas.rows;
            }
            floats[uvBase] = this._uvScaleX;
            floats[uvBase + 1] = this._uvScaleY;
            floats[uvBase + 2] = uvOffsetX;
            floats[uvBase + 3] = uvOffsetY;

            const miscBase = o + PARTICLE_FLOAT_OFFSET.MISC;
            floats[miscBase] = this._rotation[i];
            floats[miscBase + 1] = t;
            floats[miscBase + 2] = 0;
            floats[miscBase + 3] = 0;

            const velocityBase = o + PARTICLE_FLOAT_OFFSET.VELOCITY;
            floats[velocityBase] = vx;
            floats[velocityBase + 1] = vy;
            floats[velocityBase + 2] = vz;
            floats[velocityBase + 3] = 0;

            if (adaptive) {
                const stretch = cfg.billboardMode === PARTICLE_BILLBOARD_MODE.VELOCITY_STRETCH
                    ? 1 + Math.hypot(vx, vy, vz) * cfg.velocityStretch
                    : 1;
                const r = size * 0.5 * stretch;
                if (px - r < minX) minX = px - r;
                if (py - r < minY) minY = py - r;
                if (pz - r < minZ) minZ = pz - r;
                if (px + r > maxX) maxX = px + r;
                if (py + r > maxY) maxY = py + r;
                if (pz + r > maxZ) maxZ = pz + r;
            }
        }

        if (adaptive) {
            this._updateAdaptiveBounds(minX, minY, minZ, maxX, maxY, maxZ);
        }
        this.buffer.setCount(this._count);
    }

    /** 由存活粒子的位置 / 尺寸更新自适应包围体（空则归零）。 */
    private _updateAdaptiveBounds(
        minX: number, minY: number, minZ: number,
        maxX: number, maxY: number, maxZ: number
    ): void {
        if (this._count === 0) {
            Algebra.Set6(this._boundsAabb, 0, 0, 0, 0, 0, 0);
            Algebra.Set4(this._boundsSphere, 0, 0, 0, 0);
            return;
        }
        Algebra.Set6(this._boundsAabb, minX, minY, minZ, maxX, maxY, maxZ);
        const cx = (minX + maxX) * 0.5;
        const cy = (minY + maxY) * 0.5;
        const cz = (minZ + maxZ) * 0.5;
        Algebra.Set4(
            this._boundsSphere,
            cx, cy, cz,
            Math.hypot(maxX - cx, maxY - cy, maxZ - cz)
        );
    }

    /** 销毁：清空并释放底层缓冲与 CPU 数组。 */
    public destroy(): void {
        if (this._destroyed) return;
        this._destroyed = true;
        this._count = 0;
        this._sortOrder.length = 0;
        this._hasSortCamera = false;
        this.buffer.destroy();
        this._allocate(0);
        this._capacity = 0;
        Algebra.Set4(this._boundsSphere, 0, 0, 0, 0);
        Algebra.Set6(this._boundsAabb, 0, 0, 0, 0, 0, 0);
    }
}
