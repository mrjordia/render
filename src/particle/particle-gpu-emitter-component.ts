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
    ParticleEmitterConfig,
    resolveParticleEmitterConfig,
} from './particle-config';
import { ParticleGpuSimulator } from './particle-gpu-simulator';
import { ParticleGeometry } from './particle-geometry';
import { ParticleMaterial } from './particle-material';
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
 *  - 不支持 burst / ADAPTIVE 包围体 / WORLD 空间（固定池按 `emissionRate × 平均寿命` 收敛）；
 *  - 活跃实例数由 CPU 计算，几何体 `instanceCount` 精确，无需回读。
 */
export class ParticleGpuEmitterComponent extends GraphicComponent {

    public readonly simulator: ParticleGpuSimulator;
    public readonly particleGeometry: ParticleGeometry;
    public readonly particleMaterial: ParticleMaterial;

    private readonly _boundsSphere = new Sphere(0, 0, 0, 0);
    private readonly _boundsAabb = new Aabb(0, 0, 0, 0, 0, 0);
    private _paused = false;

    constructor(
        emitterConfig: Partial<ParticleEmitterConfig> = {},
        graphicConfig: Partial<ParticleGpuGraphicConfig> = {}
    ) {
        // GPU 后端限制：LOCAL 空间 + FIXED 包围体
        const resolved = resolveParticleEmitterConfig({
            ...emitterConfig,
            simulationSpace: PARTICLE_SIMULATION_SPACE.LOCAL,
            boundsMode: PARTICLE_BOUNDS_MODE.FIXED,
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
            depthWriteEnabled: graphicConfig.depthWriteEnabled === undefined ? false : graphicConfig.depthWriteEnabled,
            blendMode: graphicConfig.blendMode ?? BLEND_MODE.ALPHA,
        });
        if (!providedMaterial) material.fogEnabled = graphicConfig.fogEnabled ?? true;
        if (providedMaterial && (
            providedMaterial.rotationEnabled !== rotationEnabled ||
            providedMaterial.worldSpace
        )) {
            console.warn(
                '[ParticleGpuEmitterComponent] 共享材质的 rotationEnabled/worldSpace 与 GPU 后端不一致，以材质为准'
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
        computeParticleFixedBounds(resolved, this._boundsSphere, this._boundsAabb);
    }

    /** 由 ParticleSystem 每帧调用（仅更新 uniform 并置 pending，dispatch 由 ComputePass 完成） */
    public update(delta: number): void {
        if (!this.enabled || this._paused) return;
        this.simulator.update(delta);
        this.particleGeometry.syncInstanceCount();

        if (Stats.enabled) {
            Stats.frameAccumulate(PARTICLE_STATS_TYPE.PARTICLE_GPU_EMITTERS);
            Stats.frameAccumulate(PARTICLE_STATS_TYPE.PARTICLE_GPU_ACTIVE, this.simulator.activeCount);
        }
    }

    /** 由 ParticleComputePass 调用 */
    public enqueueCompute(queue: RenderCommandQueue): boolean {
        if (!this.enabled || !this.simulator.pendingDispatch) return false;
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

    public get activeCount(): number {
        return this.simulator.activeCount;
    }

    public get isPaused(): boolean {
        return this._paused;
    }

    public pause(): this {
        this._paused = true;
        return this;
    }

    public play(): this {
        this._paused = false;
        return this;
    }

    public destroy(): void {
        this.simulator.destroy();
        super.destroy();
    }
}
