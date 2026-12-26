import { COMPONENT_TYPE } from '../constant';
import { AbstractGeometry } from '../geometry/abstract-geometry';
import { InstancedMeshComponent, InstancedMeshComponentConfig } from '../graphic/instanced-mesh-component';
import { AbstractMaterial } from '../material/abstract-material';
import { AbstractMeshMaterial } from '../material/abstract-mesh-material';
import { Aabb } from '../math/aabb';
import { Sphere } from '../math/sphere';
import { Stats } from '../util/stats';
import { DEFAULT_PARTICLE_CAPACITY, ParticleEmitterConfig } from './particle-config';
import { ParticleMeshEmitter } from './particle-mesh-emitter';
import { PARTICLE_STATS_TYPE } from './particle-stats';

/** 网格粒子发射器组件的图形配置。 */
export interface ParticleMeshGraphicConfig extends InstancedMeshComponentConfig {
    /**
     * 是否把每实例颜色 alpha 乘进最终 alpha（默认 true）。
     * 仅对 `AbstractMeshMaterial` 生效；共享材质时会影响所有使用方。
     */
    instanceColorAlpha: boolean;
}

/**
 * CPU 网格粒子组件：实例化网格 + 粒子模拟。
 *
 * - 用户提供几何体与网格材质（Lambert / Standard / Basic），组件负责每帧写入实例矩阵/颜色；
 * - 自动获得实例化的光照、阴影、包围体与设备恢复能力；
 * - `startSize/endSize` 表示缩放倍数（相对几何体本地尺寸）；
 * - 颜色 alpha 淡出需要材质开启 `instanceColorAlpha`（组件默认开启）；
 * - 仅 LOCAL 空间、仅 FIXED 包围体（避免每帧 O(n) 聚合）；不支持图集（构造时告警并忽略）；
 * - 统计累计 `PARTICLE_MESH_EMITTERS / PARTICLE_MESH_ACTIVE` 以及 `PARTICLE_SPAWNED / PARTICLE_OVERFLOW`；
 * - 支持 `timeScale` 与 `sampleLiveParticles()`（通过 `meshEmitter`）。
 */
export class ParticleMeshEmitterComponent extends InstancedMeshComponent {

    public readonly meshEmitter: ParticleMeshEmitter;

    constructor(
        geometry: AbstractGeometry,
        material: AbstractMaterial,
        emitterConfig: Partial<ParticleEmitterConfig> = {},
        config: Partial<ParticleMeshGraphicConfig> = {}
    ) {
        const capacity = Math.max(
            1,
            Math.floor(emitterConfig.capacity ?? config.capacity ?? DEFAULT_PARTICLE_CAPACITY)
        );

        super(geometry, material, {
            capacity,
            withColor: true,
            autoFlush: config.autoFlush ?? true,
            name: config.name ?? emitterConfig.name ?? 'mesh-particles',
            renderOrder: config.renderOrder,
            renderingGroupId: config.renderingGroupId,
            layerMask: config.layerMask,
            receiveShadow: config.receiveShadow,
            castShadow: config.castShadow,
            ownsGeometry: config.ownsGeometry,
            ownsMaterial: config.ownsMaterial,
            // 逐实例拾取代价高且语义模糊；默认关闭，需要时显式开启
            pickable: config.pickable ?? false,
        }, COMPONENT_TYPE.PARTICLE_MESH);

        // 网格模式下 size 表示缩放倍数；包围体按几何体包围球半径换算
        this.meshEmitter = new ParticleMeshEmitter(
            this.instanceBuffer,
            { ...emitterConfig, capacity },
            Math.max(0.0001, geometry.boundingSphere.radius)
        );

        if (material instanceof AbstractMeshMaterial) {
            if (config.instanceColorAlpha ?? true) {
                material.instanceColorAlpha = true;
            }
        }
    }

    /**
     * 模拟时间缩放（转发到内部网格发射器）。
     * @remarks 默认 `1`；`0` 冻结模拟；非有限值保留当前值；负数钳制为 `0`。
     */
    public get timeScale(): number {
        return this.meshEmitter.timeScale;
    }

    public set timeScale(value: number) {
        this.meshEmitter.timeScale = value;
    }

    /** 由 ParticleSystem 每帧调用 */
    public update(delta: number): void {
        if (!this.enabled) return;
        this.meshEmitter.update(delta);

        if (Stats.enabled) {
            Stats.frameAccumulate(PARTICLE_STATS_TYPE.PARTICLE_MESH_EMITTERS);
            Stats.frameAccumulate(PARTICLE_STATS_TYPE.PARTICLE_MESH_ACTIVE, this.meshEmitter.aliveCount);
            Stats.frameAccumulate(PARTICLE_STATS_TYPE.PARTICLE_SPAWNED, this.meshEmitter.lastSpawned);
            Stats.frameAccumulate(PARTICLE_STATS_TYPE.PARTICLE_OVERFLOW, this.meshEmitter.lastOverflow);
        }
    }

    public get aliveCount(): number {
        return this.meshEmitter.aliveCount;
    }

    public get localBoundingSphere(): Sphere {
        return this.meshEmitter.localBoundingSphere;
    }

    public get localAabb(): Aabb {
        return this.meshEmitter.localAabb;
    }

    public play(): this {
        this.meshEmitter.play();
        return this;
    }

    public pause(): this {
        this.meshEmitter.pause();
        return this;
    }

    public stop(): this {
        this.meshEmitter.stop();
        this.instanceBuffer.setCount(0);
        return this;
    }

    public restart(): this {
        this.meshEmitter.restart();
        return this;
    }

    public clear(): this {
        this.meshEmitter.clear();
        return this;
    }

    public burst(count?: number): this {
        this.meshEmitter.burst(count);
        return this;
    }

    public prewarm(seconds: number): this {
        this.meshEmitter.prewarm(seconds);
        return this;
    }

    public destroy(): void {
        this.meshEmitter.destroy();
        super.destroy();
    }
}
