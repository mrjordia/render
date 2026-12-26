import { BLEND_MODE, COMPONENT_TYPE, POINT_SIZE_MODE } from '../constant';
import { GraphicComponent, GraphicComponentConfig } from '../graphic/graphic-component';
import { Aabb } from '../math/aabb';
import { Sphere } from '../math/sphere';
import { AbstractTexture } from '../texture/abstract-texture';
import { Nullable } from '../util/nullable';
import { Stats } from '../util/stats';
import type { RenderCommandQueue } from '../core/render/render-command-queue';
import {
    computeParticleFixedBounds,
    PARTICLE_BOUNDS_MODE,
    PARTICLE_SIMULATION_SPACE,
    PARTICLE_SIZE_MODE,
    PARTICLE_SORT_MODE,
    ParticleEmitterConfig,
    resolveParticleEmitterConfig,
} from './particle-config';
import { ParticleGpuSimulator } from './particle-gpu-simulator';
import { ParticleGeometry } from './particle-geometry';
import { ParticleMaterial } from './particle-material';
import { PARTICLE_BACKEND, warnUnsupportedParticleConfig } from './particle-backend';
import { PARTICLE_STATS_TYPE } from './particle-stats';

/** GPU 粒子发射器组件的图形配置。 */
export interface ParticleGpuGraphicConfig extends GraphicComponentConfig {
    albedoTexture: Nullable<AbstractTexture>;
    /** 可选：共享材质；提供时组件不再自建 */
    material: Nullable<ParticleMaterial>;
    sizeMode: PARTICLE_SIZE_MODE;
    fogEnabled: boolean;
    depthWriteEnabled: Nullable<boolean>;
    blendMode: BLEND_MODE;
    /** 是否启用旋转；省略时由发射器旋转参数推导 */
    rotationEnabled: boolean;
}

/**
 * GPU 粒子发射器组件（固定池连续发射）。
 *
 * 与 CPU 版 `ParticleEmitterComponent` 的区别：
 *  - 粒子状态与实例数据常驻 GPU，由 `ParticleComputePass` 每帧 dispatch 一次；
 *  - 不支持 burst / prewarm / duration / looping / fixedStep、ADAPTIVE 包围体与 WORLD 空间
 *    （固定池按 `emissionRate × 平均寿命` 收敛）；构造时通过
 *    {@link warnUnsupportedParticleConfig} 对不支持的显式配置告警，能力矩阵见
 *    `getParticleBackendCapabilities()`；
 *  - 活跃实例数由 CPU 计算，几何体 `instanceCount` 精确，无需回读；支持
 *    `play / pause / stop / restart / clear`、`setActiveCount()` 与 `timeScale`；
 *  - 图集支持帧区间 `frameStart / frameEnd`（与 CPU 后端语义一致）；支持
 *    `CONE / RING / HEMISPHERE / LINE` 发射形状与 `colorStops` 多段颜色渐变；
 *  - 支持 billboard 朝向模式（`SCREEN / VELOCITY_STRETCH / AXIS`，计算着色器写入实例速度）；
 *    不支持 `sortMode: CAMERA`（构造时告警并忽略，固定池不排序）；
 *  - 设备丢失后状态归零，首帧由计算着色器重新初始化。
 */
export class ParticleGpuEmitterComponent extends GraphicComponent {

    public readonly simulator: ParticleGpuSimulator;
    public readonly particleGeometry: ParticleGeometry;
    public readonly particleMaterial: ParticleMaterial;

    private readonly _boundsSphere = new Sphere(0, 0, 0, 0);
    private readonly _boundsAabb = new Aabb(0, 0, 0, 0, 0, 0);
    private _paused = false;
    private _stopped = false;
    private _configuredActiveCount: number;

    constructor(
        emitterConfig: Partial<ParticleEmitterConfig> = {},
        graphicConfig: Partial<ParticleGpuGraphicConfig> = {}
    ) {
        // GPU 后端限制：LOCAL 空间 + FIXED 包围体
        warnUnsupportedParticleConfig(PARTICLE_BACKEND.GPU_BILLBOARD, emitterConfig, 'ParticleGpuEmitterComponent');
        const resolved = resolveParticleEmitterConfig({
            ...emitterConfig,
            simulationSpace: PARTICLE_SIMULATION_SPACE.LOCAL,
            boundsMode: PARTICLE_BOUNDS_MODE.FIXED,
            sortMode: PARTICLE_SORT_MODE.NONE,
        });

        const capacity = Math.max(1, resolved.capacity);
        const averageLife = Math.max(0.0001, (resolved.lifetimeMin + resolved.lifetimeMax) * 0.5);
        const maxActive = resolved.maxParticles > 0
            ? Math.min(capacity, resolved.maxParticles)
            : capacity;
        const activeCount = resolved.emissionRate > 0
            ? Math.max(0, Math.min(maxActive, Math.ceil(resolved.emissionRate * averageLife)))
            : 0;

        const simulator = new ParticleGpuSimulator(resolved, activeCount);
        const geometry = new ParticleGeometry(simulator, { name: `${resolved.name}-geometry` });

        const providedMaterial = graphicConfig.material ?? null;
        const rotationEnabled = graphicConfig.rotationEnabled ?? (
            resolved.rotationMin !== 0 || resolved.rotationMax !== 0 ||
            resolved.angularSpeedMin !== 0 || resolved.angularSpeedMax !== 0
        );
        const material = providedMaterial ?? new ParticleMaterial({
            name: `${resolved.name}-material`,
            albedoTexture: graphicConfig.albedoTexture ?? null,
            pointSize: 1,
            sizeMode: graphicConfig.sizeMode === PARTICLE_SIZE_MODE.WORLD
                ? POINT_SIZE_MODE.PIXEL
                : POINT_SIZE_MODE.PERSPECTIVE,
            transparent: true,
            rotationEnabled,
            worldSpace: false,
            billboardMode: resolved.billboardMode,
            billboardAxis: resolved.billboardAxis,
            velocityStretch: resolved.velocityStretch,
            depthWriteEnabled: graphicConfig.depthWriteEnabled === undefined ? false : graphicConfig.depthWriteEnabled,
            blendMode: graphicConfig.blendMode ?? BLEND_MODE.ALPHA,
        });
        if (!providedMaterial) material.fogEnabled = graphicConfig.fogEnabled ?? true;
        if (providedMaterial && (
            providedMaterial.rotationEnabled !== rotationEnabled ||
            providedMaterial.worldSpace ||
            providedMaterial.billboardMode !== resolved.billboardMode
        )) {
            console.warn(
                '[ParticleGpuEmitterComponent] 共享材质的 rotationEnabled/worldSpace/billboardMode 与 GPU 后端不一致，以材质为准'
            );
        }

        super(COMPONENT_TYPE.PARTICLE_GPU, geometry, material, {
            name: graphicConfig.name,
            renderOrder: graphicConfig.renderOrder,
            renderingGroupId: graphicConfig.renderingGroupId,
            layerMask: graphicConfig.layerMask,
            receiveShadow: false,
            castShadow: false,
            ownsGeometry: graphicConfig.ownsGeometry ?? true,
            ownsMaterial: graphicConfig.ownsMaterial ?? providedMaterial === null,
            // 实例矩阵在 GPU 上，CPU 侧无法精确拾取；默认关闭（开启后只能命中聚合包围球）
            pickable: graphicConfig.pickable ?? false,
        });

        this.simulator = simulator;
        this.particleGeometry = geometry;
        this.particleMaterial = material;
        this._paused = !resolved.autoPlay;
        this._configuredActiveCount = activeCount;
        computeParticleFixedBounds(resolved, this._boundsSphere, this._boundsAabb);
    }

    /**
     * 模拟时间缩放（转发到 GPU 模拟器）。
     * @remarks 默认 `1`；`0` 冻结模拟；非有限值保留当前值；负数钳制为 `0`。
     */
    public get timeScale(): number {
        return this.simulator.timeScale;
    }

    public set timeScale(value: number) {
        this.simulator.timeScale = value;
    }

    /** 是否处于暂停状态。 */
    public get isPaused(): boolean {
        return this._paused;
    }

    /** 是否处于停止状态（`stop()` 后为 `true`；`play()` / `restart()` 恢复为 `false`）。 */
    public get isStopped(): boolean {
        return this._stopped;
    }

    /** 当前活跃槽位数（`stop()` 后为 0）。 */
    public get activeCount(): number {
        return this.simulator.activeCount;
    }

    /**
     * 设置期望的活跃槽位数（钳制到 `[0, capacity]`）。
     *
     * @remarks
     * 立即应用到模拟器（`stop()` 期间仅记录，`play()` 时恢复）；不会自动按发射率重新计算。
     * @param count 目标活跃槽位数
     * @returns 组件自身，便于链式调用
     */
    public setActiveCount(count: number): this {
        const clamped = Math.min(Math.max(0, Math.floor(count)), this.simulator.capacity);
        this._configuredActiveCount = clamped;
        if (!this._stopped) {
            this.simulator.setActiveCount(clamped);
        }
        this.particleGeometry.syncInstanceCount();
        return this;
    }

    /** 由 ParticleSystem 每帧调用（仅更新 uniform 并置 pending，dispatch 由 ComputePass 完成） */
    public update(delta: number): void {
        if (!this.enabled || this._paused || this._stopped) return;
        this.simulator.update(delta);
        this.particleGeometry.syncInstanceCount();

        if (Stats.enabled) {
            Stats.frameAccumulate(PARTICLE_STATS_TYPE.PARTICLE_GPU_EMITTERS);
            Stats.frameAccumulate(PARTICLE_STATS_TYPE.PARTICLE_GPU_ACTIVE, this.simulator.activeCount);
        }
    }

    /** 由 ParticleComputePass 调用 */
    public enqueueCompute(queue: RenderCommandQueue): boolean {
        if (!this.enabled || this._paused || this._stopped || !this.simulator.pendingDispatch) {
            return false;
        }
        return this.simulator.enqueueCompute(queue);
    }

    public get renderable(): ParticleGeometry {
        // 确保实例缓冲已创建（暂停/autoPlay=false 的首帧也能在提交前完成绑定）
        this.simulator.getSource();
        this.particleGeometry.syncInstanceCount();
        return this.particleGeometry;
    }

    public get localBoundingSphere(): Sphere {
        return this._boundsSphere;
    }

    public get localAabb(): Aabb {
        return this._boundsAabb;
    }

    /** 暂停模拟（保留当前粒子状态，`play()` 后继续）。 */
    public pause(): this {
        this._paused = true;
        return this;
    }

    /**
     * 开始 / 恢复模拟。
     * @remarks 若此前调用过 `stop()`，会恢复 `setActiveCount()` / 初始计算的活跃槽位数并重置 GPU 状态。
     */
    public play(): this {
        if (this._stopped) {
            this._stopped = false;
            this.simulator.setActiveCount(this._configuredActiveCount);
            this.simulator.restart();
        }
        this._paused = false;
        this.particleGeometry.syncInstanceCount();
        return this;
    }

    /**
     * 停止模拟并隐藏粒子：暂停更新并把活跃槽位清为 0。
     * @remarks 之后调用 `play()` 会恢复活跃槽位并重新初始化粒子。
     */
    public stop(): this {
        this._paused = true;
        this._stopped = true;
        this.simulator.setActiveCount(0);
        this.particleGeometry.syncInstanceCount();
        return this;
    }

    /**
     * 清空当前 GPU 粒子状态（保持累计时间不变）。
     * @remarks 下一次 compute dispatch 会把活跃槽位作为新粒子重新初始化；不改变播放 / 暂停状态。
     */
    public clear(): this {
        this.simulator.clear();
        this.particleGeometry.syncInstanceCount();
        return this;
    }

    /**
     * 重新开始模拟：清空 GPU 状态、重置累计时间并恢复活跃槽位与播放状态。
     */
    public restart(): this {
        this._paused = false;
        this._stopped = false;
        this.simulator.setActiveCount(this._configuredActiveCount);
        this.simulator.restart();
        this.particleGeometry.syncInstanceCount();
        return this;
    }

    public destroy(): void {
        this.simulator.destroy();
        super.destroy();
    }
}
