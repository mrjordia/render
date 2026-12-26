import { InstanceBuffer } from '../geometry/instance-buffer';
import * as Algebra from '../math/algebra';
import { Aabb } from '../math/aabb';
import { Color4 } from '../math/color4';
import { Matrix44 } from '../math/matrix44';
import { Quaternion } from '../math/quaternion';
import { Sphere } from '../math/sphere';
import { Vector3 } from '../math/vector3';
import {
    computeParticleFixedBounds,
    evaluateParticleCurve,
    PARTICLE_BILLBOARD_MODE,
    PARTICLE_BOUNDS_MODE,
    PARTICLE_MESH_ROTATION_MODE,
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
    randomParticleUnitVector,
    resolveParticleCollision,
    sampleParticleConeDirection,
    sampleParticleShapePosition,
} from './particle-math';
import { PARTICLE_BACKEND, warnUnsupportedParticleConfig } from './particle-backend';
import type { ParticleLiveData } from './particle-live-data';

/** 分配更大的 Float32Array 并拷贝旧数据。 */
function growFloatArray(source: Float32Array, length: number): Float32Array {
    const next = new Float32Array(length);
    next.set(source);
    return next;
}

/**
 * CPU 网格粒子模拟器：粒子状态以 3D 姿态（四元数）推进，输出实例矩阵 + 颜色。
 *
 * 与 billboard `ParticleEmitter` 的关系：
 *  - 复用同一套配置与物理公式（重力/阻力/寿命/颜色/尺寸曲线/形状/锥形方向）；
 *  - `startSize/endSize` 在网格模式下表示**缩放倍数**（不是世界直径）；
 *  - 朝向支持随机 3D 翻滚与“局部 +Y 对齐速度”；
 *  - 渲染数据写入 `InstanceBuffer`（mat4 + rgba），由 `InstanceBinding` 走实例化/阴影管线。
 *
 * 限制：仅 LOCAL 空间；仅 FIXED 包围体；不支持图集（`atlas` 会被忽略并告警）；
 * 不支持的显式配置由 {@link warnUnsupportedParticleConfig} 在构造时告警，
 * 能力矩阵见 `getParticleBackendCapabilities()`。支持 `timeScale`、`manualStep()` 与
 * `sampleLiveParticles()` 快照。
 * @group 粒子
 */
export class ParticleMeshEmitter {
    /** 输出实例数据缓冲（mat4 + rgba），由 `InstanceBinding` 使用。 */
    public readonly instanceBuffer: InstanceBuffer;

    /** 最近一次 update/burst 新生成的粒子数（供统计）。 */
    public lastSpawned = 0;
    /** 最近一次 update 因寿命结束移除的粒子数。 */
    public lastRemoved = 0;
    /** 最近一次 update/burst 因上限被拒绝的粒子数。 */
    public lastOverflow = 0;

    private readonly _config: ParticleEmitterConfig;
    private readonly _random: () => number;
    private readonly _sizeRadiusFactor: number;
    private readonly _gravity = new Vector3();
    private readonly _direction = new Vector3();
    private readonly _directionRight = new Vector3();
    private readonly _directionUp = new Vector3();
    private readonly _tmpPosition = new Vector3();
    private readonly _tmpDirection = new Vector3();
    private readonly _tmpForceAcceleration = new Vector3();
    private readonly _tmpColor = new Color4();
    private readonly _tmpAxis = new Vector3();
    private readonly _upAxis = new Vector3(0, 1, 0);
    private readonly _tmpPos = new Vector3();
    private readonly _tmpScale = new Vector3();
    private readonly _tmpQuat = new Quaternion();
    private readonly _tmpDelta = new Quaternion();
    private readonly _matrix = new Matrix44();
    private readonly _boundsSphere = new Sphere(0, 0, 0, 0);
    private readonly _boundsAabb = new Aabb(0, 0, 0, 0, 0, 0);

    private _capacity: number;
    private _count = 0;
    private _age!: Float32Array;
    private _life!: Float32Array;
    private _positions!: Float32Array;
    private _velocities!: Float32Array;
    private _quats!: Float32Array;
    private _angularVelocities!: Float32Array;
    private _startScales!: Float32Array;
    private _endScales!: Float32Array;
    private _startColors!: Float32Array;
    private _endColors!: Float32Array;
    private _matrixData!: Float32Array;
    private _colorData!: Float32Array;

    private _time = 0;
    private _emitTime = 0;
    private _accumulator = 0;
    private _emitAccumulator = 0;
    private _timeScale = 1;
    private _paused = false;
    private _emitting = true;
    private _destroyed = false;

    /**
     * @param instanceBuffer 输出实例数据缓冲
     * @param config 发射器配置（缺省项由 `resolveParticleEmitterConfig` 补全；强制 LOCAL + FIXED）
     * @param sizeRadiusFactor 尺寸→包围半径的换算系数，默认 1
     */
    constructor(
        instanceBuffer: InstanceBuffer,
        config: Partial<ParticleEmitterConfig> = {},
        sizeRadiusFactor: number = 1
    ) {
        warnUnsupportedParticleConfig(PARTICLE_BACKEND.CPU_MESH, config, 'ParticleMeshEmitter');
        this.instanceBuffer = instanceBuffer;
        this._config = resolveParticleEmitterConfig({
            ...config,
            simulationSpace: PARTICLE_SIMULATION_SPACE.LOCAL,
            boundsMode: PARTICLE_BOUNDS_MODE.FIXED,
            billboardMode: PARTICLE_BILLBOARD_MODE.SCREEN,
            sortMode: PARTICLE_SORT_MODE.NONE,
        });
        this._random = createParticleRandom(this._config.seed);
        this._sizeRadiusFactor = Math.max(0.0001, sizeRadiusFactor);
        this._capacity = instanceBuffer.capacity;
        this._allocate(this._capacity);

        Algebra.Copy(this._config.direction, this._direction);
        Algebra.Copy(this._config.gravity, this._gravity);
        this._prepareDirectionBasis();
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

    /** 存活粒子数。 */
    public get aliveCount(): number {
        return this._count;
    }

    /** 模拟累计时间（秒）。 */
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
     * 默认 `1`；`0` 表示冻结模拟；非有限值保留当前值；负数钳制为 `0`。
     * `manualStep()` 同样应用该缩放，`prewarm()` 不受影响。
     */
    public get timeScale(): number {
        return this._timeScale;
    }

    public set timeScale(value: number) {
        if (!Number.isFinite(value)) return;
        this._timeScale = Math.max(0, value);
    }

    /** 剔除用包围球（本地空间 / 固定基准）。 */
    public get localBoundingSphere(): Sphere {
        return this._boundsSphere;
    }

    /** 剔除用 AABB（本地空间 / 固定基准）。 */
    public get localAabb(): Aabb {
        return this._boundsAabb;
    }

    /** 开始 / 恢复发射（清除暂停状态）。 */
    public play(): void {
        if (this._destroyed) return;
        this._paused = false;
        this._emitting = true;
    }

    /** 暂停推进：保留现有粒子，恢复后继续。 */
    public pause(): void {
        this._paused = true;
    }

    /** 停止发射并清空现有粒子。 */
    public stop(): void {
        this._paused = false;
        this._emitting = false;
        this.clear();
    }

    /** 清空粒子并从 0 时间重新开始。 */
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
        this.instanceBuffer.setCount(0);
        this._resetBounds();
    }

    /**
     * 立即爆发若干粒子（暂停时也可用）。
     * @param count 爆发数量，默认 `config.burstCount`
     */
    public burst(count: number = this._config.burstCount): void {
        if (this._destroyed) return;
        const n = Math.max(0, Math.floor(count));
        if (n <= 0) return;
        this.lastSpawned = 0;
        this.lastOverflow = 0;
        this._spawn(n);
        this._pack();
    }

    /**
     * 预模拟若干秒，让发射器在首帧就进入稳定状态。
     * @param seconds 预模拟时长（秒）
     */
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
     *
     * @remarks
     * 固定步长 + 单帧子步上限，掉帧时不会追帧爆炸；发射停止后仍继续推进已有粒子直至消亡。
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
     * 忽略 `paused` 状态，应用 `timeScale`，并受 `maxDelta` / `fixedStep` / `maxSubSteps` 约束；
     * 推进后同步重写实例缓冲数据。若同时被 `ParticleSystem` 自动更新，请先暂停发射器。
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
     * 拷贝当前存活粒子的状态快照。
     *
     * @remarks
     * 返回数组均为独立拷贝；`rotations` 为空数组，`quaternions` 为 `4 * count`。
     * 仅 CPU 网格粒子后端提供。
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
            rotations: new Float32Array(0),
            quaternions: this._quats.slice(0, count * 4),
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
            if (steps >= this._config.maxSubSteps) this._accumulator = 0;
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
        this._quats = new Float32Array(capacity * 4);
        this._angularVelocities = new Float32Array(capacity * 3);
        this._startScales = new Float32Array(capacity);
        this._endScales = new Float32Array(capacity);
        this._startColors = new Float32Array(capacity * 4);
        this._endColors = new Float32Array(capacity * 4);
        this._matrixData = new Float32Array(capacity * 16);
        this._colorData = new Float32Array(capacity * 4);
    }

    /** 扩容到至少 `minCapacity`（按 2 倍增长），并同步实例缓冲。 */
    private _reserve(minCapacity: number): void {
        if (minCapacity <= this._capacity) return;
        let next = this._capacity;
        while (next < minCapacity) next *= 2;

        this._age = growFloatArray(this._age, next);
        this._life = growFloatArray(this._life, next);
        this._positions = growFloatArray(this._positions, next * 3);
        this._velocities = growFloatArray(this._velocities, next * 3);
        this._quats = growFloatArray(this._quats, next * 4);
        this._angularVelocities = growFloatArray(this._angularVelocities, next * 3);
        this._startScales = growFloatArray(this._startScales, next);
        this._endScales = growFloatArray(this._endScales, next);
        this._startColors = growFloatArray(this._startColors, next * 4);
        this._endColors = growFloatArray(this._endColors, next * 4);
        this._matrixData = growFloatArray(this._matrixData, next * 16);
        this._colorData = growFloatArray(this._colorData, next * 4);
        this._capacity = next;
        this.instanceBuffer.reserve(next);
    }

    /** 由发射主方向构建正交基（right / up），用于锥形采样。 */
    private _prepareDirectionBasis(): void {
        prepareParticleDirectionBasis(
            this._direction,
            this._directionRight,
            this._directionUp
        );
    }

    /** 重算固定包围体（形状范围 + 速度×寿命 + 尺寸，按 sizeRadiusFactor 换算）。 */
    private _resetBounds(): void {
        computeParticleFixedBounds(
            this._config,
            this._boundsSphere,
            this._boundsAabb,
            this._sizeRadiusFactor
        );
    }

    /** 单个固定子步：计时 / 发射 / 积分（含姿态旋转）/ 紧凑化。 */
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

            const p = i * 3;
            const px = this._positions[p];
            const py = this._positions[p + 1];
            const pz = this._positions[p + 2];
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
            const vx = (this._velocities[p] + ax * dt) * damp;
            const vy = (this._velocities[p + 1] + ay * dt) * damp;
            const vz = (this._velocities[p + 2] + az * dt) * damp;
            this._velocities[p] = vx;
            this._velocities[p + 1] = vy;
            this._velocities[p + 2] = vz;
            this._positions[p] = px + vx * dt;
            this._positions[p + 1] = py + vy * dt;
            this._positions[p + 2] = pz + vz * dt;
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

            this._integrateRotation(i, dt);
            i++;
        }
    }

    /** 四元数积分：q' = normalize(delta(axis=|w|, angle=|w|dt) * q) */
    private _integrateRotation(index: number, dt: number): void {
        const av = index * 3;
        const ax = this._angularVelocities[av];
        const ay = this._angularVelocities[av + 1];
        const az = this._angularVelocities[av + 2];
        const spin = Math.hypot(ax, ay, az);
        if (spin < 1e-6) return;

        Algebra.Set3(this._tmpAxis, ax / spin, ay / spin, az / spin);
        Algebra.AxisAngleToQuat(this._tmpAxis, spin * dt, this._tmpDelta);

        const q = index * 4;
        Algebra.Set4(this._tmpQuat, this._quats[q], this._quats[q + 1], this._quats[q + 2], this._quats[q + 3]);
        Algebra.MultiplyQuat(this._tmpDelta, this._tmpQuat, this._tmpQuat);
        Algebra.Normalize(this._tmpQuat, this._tmpQuat);

        this._quats[q] = this._tmpQuat.x;
        this._quats[q + 1] = this._tmpQuat.y;
        this._quats[q + 2] = this._tmpQuat.z;
        this._quats[q + 3] = this._tmpQuat.w;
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

            this._sampleShapePosition(this._tmpPosition);
            const p = i * 3;
            this._positions[p] = this._tmpPosition.x;
            this._positions[p + 1] = this._tmpPosition.y;
            this._positions[p + 2] = this._tmpPosition.z;

            this._randomConeDirection(this._tmpDirection);
            const speed = this._randomRange(cfg.speedMin, cfg.speedMax);
            this._velocities[p] = this._tmpDirection.x * speed;
            this._velocities[p + 1] = this._tmpDirection.y * speed;
            this._velocities[p + 2] = this._tmpDirection.z * speed;

            this._spawnRotation(i, cfg);
            this._spawnScaleAndColor(i, cfg);
            spawned++;
        }

        this.lastSpawned += spawned;
    }

    /** 初始 3D 姿态：随机翻滚或局部 +Y 对齐速度（可带绕速度轴 roll） */
    private _spawnRotation(index: number, cfg: ParticleEmitterConfig): void {
        const aligned = cfg.meshRotationMode === PARTICLE_MESH_ROTATION_MODE.ALIGN_TO_VELOCITY;

        if (aligned) {
            Algebra.UnitVecToQuat(this._upAxis, this._tmpDirection, this._tmpQuat);
            const roll = this._randomRange(cfg.rotationMin, cfg.rotationMax);
            if (Math.abs(roll) > 1e-6) {
                Algebra.AxisAngleToQuat(this._tmpDirection, roll, this._tmpDelta);
                Algebra.MultiplyQuat(this._tmpDelta, this._tmpQuat, this._tmpQuat);
                Algebra.Normalize(this._tmpQuat, this._tmpQuat);
            }
        } else {
            this._randomUnitVector(this._tmpAxis);
            const angle = cfg.rotationMax > cfg.rotationMin
                ? this._randomRange(cfg.rotationMin, cfg.rotationMax)
                : this._random() * Math.PI * 2;
            Algebra.AxisAngleToQuat(this._tmpAxis, angle, this._tmpQuat);
        }

        const q = index * 4;
        this._quats[q] = this._tmpQuat.x;
        this._quats[q + 1] = this._tmpQuat.y;
        this._quats[q + 2] = this._tmpQuat.z;
        this._quats[q + 3] = this._tmpQuat.w;

        const spin = this._randomRange(cfg.angularSpeedMin, cfg.angularSpeedMax);
        const av = index * 3;
        if (spin === 0) {
            this._angularVelocities[av] = 0;
            this._angularVelocities[av + 1] = 0;
            this._angularVelocities[av + 2] = 0;
            return;
        }

        if (aligned) {
            this._angularVelocities[av] = this._tmpDirection.x * spin;
            this._angularVelocities[av + 1] = this._tmpDirection.y * spin;
            this._angularVelocities[av + 2] = this._tmpDirection.z * spin;
            return;
        }

        this._randomUnitVector(this._tmpAxis);
        this._angularVelocities[av] = this._tmpAxis.x * spin;
        this._angularVelocities[av + 1] = this._tmpAxis.y * spin;
        this._angularVelocities[av + 2] = this._tmpAxis.z * spin;
    }

    /** 按尺寸方差写入起止缩放与起止颜色。 */
    private _spawnScaleAndColor(index: number, cfg: ParticleEmitterConfig): void {
        const variance = cfg.sizeVariance > 0
            ? 1 + this._randomRange(-cfg.sizeVariance, cfg.sizeVariance)
            : 1;
        this._startScales[index] = Math.max(0, cfg.startSize * variance);
        this._endScales[index] = Math.max(0, cfg.endSize * variance);

        const c = index * 4;
        this._startColors[c] = cfg.startColor.r;
        this._startColors[c + 1] = cfg.startColor.g;
        this._startColors[c + 2] = cfg.startColor.b;
        this._startColors[c + 3] = cfg.startColor.a;
        this._endColors[c] = cfg.endColor.r;
        this._endColors[c + 1] = cfg.endColor.g;
        this._endColors[c + 2] = cfg.endColor.b;
        this._endColors[c + 3] = cfg.endColor.a;
    }

    /** 在 `[min, max)` 内取随机数（`max <= min` 时返回 `min` 且不消耗随机数）。 */
    private _randomRange(min: number, max: number): number {
        return randomParticleRange(this._random, min, max);
    }

    /** 均匀采样单位球面上的随机方向。 */
    private _randomUnitVector(out: Vector3): void {
        randomParticleUnitVector(this._random, out);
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

    /** 用末尾元素覆盖被移除元素（swap-remove，保持 `[0, count)` 连续）。 */
    private _removeAt(index: number): void {
        const last = --this._count;
        if (index === last) return;

        this._age[index] = this._age[last];
        this._life[index] = this._life[last];
        this._startScales[index] = this._startScales[last];
        this._endScales[index] = this._endScales[last];

        const p = index * 3;
        const lp = last * 3;
        this._positions[p] = this._positions[lp];
        this._positions[p + 1] = this._positions[lp + 1];
        this._positions[p + 2] = this._positions[lp + 2];
        this._velocities[p] = this._velocities[lp];
        this._velocities[p + 1] = this._velocities[lp + 1];
        this._velocities[p + 2] = this._velocities[lp + 2];
        this._angularVelocities[p] = this._angularVelocities[lp];
        this._angularVelocities[p + 1] = this._angularVelocities[lp + 1];
        this._angularVelocities[p + 2] = this._angularVelocities[lp + 2];

        const q = index * 4;
        const lq = last * 4;
        for (let k = 0; k < 4; k++) this._quats[q + k] = this._quats[lq + k];

        const c = index * 4;
        const lc = last * 4;
        for (let k = 0; k < 4; k++) {
            this._startColors[c + k] = this._startColors[lc + k];
            this._endColors[c + k] = this._endColors[lc + k];
        }
    }

    /** 打包为实例矩阵（mat4）+ 颜色（rgba）并提交到 InstanceBuffer */
    private _pack(): void {
        const cfg = this._config;
        const matrices = this._matrixData;
        const colors = this._colorData;
        const count = this._count;

        for (let i = 0; i < count; i++) {
            const life = this._life[i];
            const t = life > 0 ? Math.min(Math.max(this._age[i] / life, 0), 1) : 1;
            const sizeT = evaluateParticleCurve(cfg.sizeCurve, t);
            const colorT = evaluateParticleCurve(cfg.colorCurve, t);
            const scale = this._startScales[i] + (this._endScales[i] - this._startScales[i]) * sizeT;

            const p = i * 3;
            const q = i * 4;
            Algebra.Set3(this._tmpScale, scale, scale, scale);
            Algebra.Set3(this._tmpPos, this._positions[p], this._positions[p + 1], this._positions[p + 2]);
            Algebra.Set4(this._tmpQuat, this._quats[q], this._quats[q + 1], this._quats[q + 2], this._quats[q + 3]);
            Algebra.ComposeMat44(this._tmpScale, this._tmpQuat, this._tmpPos, this._matrix);
            matrices.set(this._matrix.elements, i * 16);

            const c = i * 4;
            if (cfg.colorStops) {
                evaluateParticleColorStops(cfg.colorStops, colorT, this._tmpColor);
                colors[c] = this._tmpColor.r;
                colors[c + 1] = this._tmpColor.g;
                colors[c + 2] = this._tmpColor.b;
                colors[c + 3] = this._tmpColor.a;
            } else {
                for (let k = 0; k < 4; k++) {
                    const start = this._startColors[c + k];
                    colors[c + k] = start + (this._endColors[c + k] - start) * colorT;
                }
            }
        }

        if (count > 0) {
            this.instanceBuffer.updateMatrices(matrices.subarray(0, count * 16), 0);
            this.instanceBuffer.updateColors(colors.subarray(0, count * 4), 0);
        }
        this.instanceBuffer.setCount(count);
    }

    /** 销毁：清空并释放实例缓冲与 CPU 数组。 */
    public destroy(): void {
        if (this._destroyed) return;
        this._destroyed = true;
        this._count = 0;
        this.instanceBuffer.setCount(0);
        this._allocate(0);
        this._capacity = 0;
        Algebra.Set4(this._boundsSphere, 0, 0, 0, 0);
        Algebra.Set6(this._boundsAabb, 0, 0, 0, 0, 0, 0);
    }
}
