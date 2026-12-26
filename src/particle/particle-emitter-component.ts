import { BLEND_MODE, COMPONENT_TYPE, POINT_SIZE_MODE } from '../constant';
import { GraphicComponent, GraphicComponentConfig } from '../graphic/graphic-component';
import { Aabb } from '../math/aabb';
import * as Algebra from '../math/algebra';
import { Matrix44 } from '../math/matrix44';
import { Sphere } from '../math/sphere';
import { Vector3 } from '../math/vector3';
import { AbstractTexture } from '../texture/abstract-texture';
import { Nullable } from '../util/nullable';
import { Stats } from '../util/stats';
import {
    PARTICLE_SIMULATION_SPACE,
    PARTICLE_SIZE_MODE,
    PARTICLE_SORT_MODE,
    ParticleEmitterConfig,
    resolveParticleEmitterConfig,
} from './particle-config';
import { ParticleBuffer } from './particle-buffer';
import { ParticleEmitter } from './particle-emitter';
import { ParticleGeometry } from './particle-geometry';
import { ParticleMaterial } from './particle-material';
import { PARTICLE_STATS_TYPE } from './particle-stats';

/** 粒子发射器组件的图形配置。 */
export interface ParticleGraphicConfig extends GraphicComponentConfig {
    /** 粒子贴图（默认白色贴图，即纯色方块） */
    albedoTexture: Nullable<AbstractTexture>;
    /** 可选：共享材质；提供时组件不再自建，也不会修改其参数 */
    material: Nullable<ParticleMaterial>;
    sizeMode: PARTICLE_SIZE_MODE;
    fogEnabled: boolean;
    /** 深度写覆盖；默认 false（半透明粒子不写深度，避免互相裁剪） */
    depthWriteEnabled: Nullable<boolean>;
    /** 混合模式；默认 ALPHA */
    blendMode: BLEND_MODE;
    /** 是否启用旋转；省略时由发射器旋转参数推导 */
    rotationEnabled: boolean;
    /** 是否世界空间；省略时由 simulationSpace 推导 */
    worldSpace: boolean;
    /** update / 读取 renderable 时自动提交缓冲脏区，默认 true */
    autoFlush: boolean;
}

/**
 * 粒子发射器组件：一个实体 = 一个发射器 = 一次 draw。
 *
 * - 自建 `ParticleBuffer` / `ParticleGeometry` / `ParticleMaterial`，默认由组件负责销毁；
 * - 模拟由 `ParticleSystem` 每帧调用 `update(delta, cameraWorldPosition)` 驱动；
 * - 支持 `sortMode: CAMERA` 透明排序（`ParticleSystem` 注入当前视口相机位置，LOCAL 空间自动
 *   换算到发射器本地空间后按距离从远到近打包）；
 * - 发射器配置的 `billboardMode` / `billboardAxis` / `velocityStretch` 会同步到自建材质；
 *   共享材质的外观由调用方负责（不一致时告警）；
 * - 剔除/阴影使用发射器本地空间的聚合包围体（粒子不参与阴影采集）；
 * - 材质默认共享语义与 Points 一致：同一贴图/参数建议共享 `ParticleMaterial`，
 *   否则每个发射器会各自生成一条管线。
 */
export class ParticleEmitterComponent extends GraphicComponent {

    public readonly emitter: ParticleEmitter;
    public readonly particleGeometry: ParticleGeometry;
    public readonly particleMaterial: ParticleMaterial;

    private readonly _autoFlush: boolean;
    /** WORLD 空间剔除：把世界包围球换算回组件本地空间（RenderSystem 会再乘世界矩阵） */
    private readonly _inverseWorld = new Matrix44();
    private readonly _localSphere = new Sphere(0, 0, 0, 0);
    private readonly _sortCameraLocal = new Vector3();

    constructor(
        emitterConfig: Partial<ParticleEmitterConfig> = {},
        graphicConfig: Partial<ParticleGraphicConfig> = {}
    ) {
        const resolved = resolveParticleEmitterConfig(emitterConfig);
        const buffer = new ParticleBuffer({
            capacity: resolved.capacity,
            name: `${resolved.name}-buffer`,
        });
        const geometry = new ParticleGeometry(buffer, { name: `${resolved.name}-geometry` });
        const providedMaterial = graphicConfig.material ?? null;
        const rotationEnabled = graphicConfig.rotationEnabled ?? (
            resolved.rotationMin !== 0 || resolved.rotationMax !== 0 ||
            resolved.angularSpeedMin !== 0 || resolved.angularSpeedMax !== 0
        );
        const worldSpace = graphicConfig.worldSpace
            ?? (resolved.simulationSpace === PARTICLE_SIMULATION_SPACE.WORLD);
        const depthWriteEnabled = graphicConfig.depthWriteEnabled === undefined
            ? false
            : graphicConfig.depthWriteEnabled;
        const blendMode = graphicConfig.blendMode ?? BLEND_MODE.ALPHA;

        const material = providedMaterial ?? new ParticleMaterial({
            name: `${resolved.name}-material`,
            albedoTexture: graphicConfig.albedoTexture ?? null,
            pointSize: 1,
            // 注意：POINT_SIZE_MODE.PIXEL 的历史含义是"不按距离衰减（世界尺寸）"
            sizeMode: graphicConfig.sizeMode === PARTICLE_SIZE_MODE.WORLD
                ? POINT_SIZE_MODE.PIXEL
                : POINT_SIZE_MODE.PERSPECTIVE,
            transparent: true,
            rotationEnabled,
            worldSpace,
            billboardMode: resolved.billboardMode,
            billboardAxis: resolved.billboardAxis,
            velocityStretch: resolved.velocityStretch,
            depthWriteEnabled,
            blendMode,
        });
        // 只修改自建材质；共享材质的外观由调用方负责
        if (!providedMaterial) material.fogEnabled = graphicConfig.fogEnabled ?? true;
        if (providedMaterial && (
            providedMaterial.rotationEnabled !== rotationEnabled ||
            providedMaterial.worldSpace !== worldSpace ||
            providedMaterial.billboardMode !== resolved.billboardMode
        )) {
            console.warn(
                '[ParticleEmitterComponent] 共享材质的 rotationEnabled/worldSpace/billboardMode 与发射器配置不一致，以材质为准'
            );
        }

        super(COMPONENT_TYPE.PARTICLE, geometry, material, {
            name: graphicConfig.name,
            renderOrder: graphicConfig.renderOrder,
            renderingGroupId: graphicConfig.renderingGroupId,
            layerMask: graphicConfig.layerMask,
            receiveShadow: false,
            castShadow: false,
            ownsGeometry: graphicConfig.ownsGeometry ?? true,
            ownsMaterial: graphicConfig.ownsMaterial ?? providedMaterial === null,
            // 粒子默认不参与射线检测（透明 billboard 的拾取语义模糊）；需要时显式开启
            pickable: graphicConfig.pickable ?? false,
        });

        this.particleGeometry = geometry;
        this.particleMaterial = material;
        this.emitter = new ParticleEmitter(buffer, resolved);
        this._autoFlush = graphicConfig.autoFlush ?? true;
    }

    /**
     * 模拟时间缩放（转发到内部 emitter）。
     * @remarks 默认 `1`；`0` 冻结模拟；非有限值保留当前值；负数钳制为 `0`。
     */
    public get timeScale(): number {
        return this.emitter.timeScale;
    }

    public set timeScale(value: number) {
        this.emitter.timeScale = value;
    }

    /**
     * 由 ParticleSystem 每帧调用。
     *
     * @remarks
     * 当 `sortMode === CAMERA` 且提供相机世界位置时，会把相机位置换算到粒子模拟空间后写入
     * emitter 用于透明排序；LOCAL 空间下使用实体世界矩阵的逆矩阵转换，WORLD 空间直接使用。
     * @param delta 帧间隔（秒）
     * @param cameraWorldPosition 相机世界位置（多视口场景使用当前更新的首个视口相机）
     */
    public update(delta: number, cameraWorldPosition?: Vector3): void {
        if (!this.enabled) return;

        this._syncSpawnMatrix();
        if (this.emitter.config.sortMode === PARTICLE_SORT_MODE.CAMERA && cameraWorldPosition) {
            if (this.emitter.config.simulationSpace === PARTICLE_SIMULATION_SPACE.WORLD || !this.entity) {
                this.emitter.setSortCameraPosition(cameraWorldPosition);
            } else {
                Algebra.InvertAffine(this.entity.worldMatrix, this._inverseWorld);
                Algebra.TransformVecByMat44(cameraWorldPosition, this._inverseWorld, this._sortCameraLocal);
                this.emitter.setSortCameraPosition(this._sortCameraLocal);
            }
        } else {
            this.emitter.setSortCameraPosition(null);
        }
        this.emitter.update(delta);
        if (this._autoFlush) this.emitter.buffer.flush();
        this.particleGeometry.syncInstanceCount();

        if (Stats.enabled) {
            Stats.frameAccumulate(PARTICLE_STATS_TYPE.PARTICLE_EMITTERS);
            Stats.frameAccumulate(PARTICLE_STATS_TYPE.PARTICLE_ALIVE, this.emitter.aliveCount);
            Stats.frameAccumulate(PARTICLE_STATS_TYPE.PARTICLE_SPAWNED, this.emitter.lastSpawned);
            Stats.frameAccumulate(PARTICLE_STATS_TYPE.PARTICLE_OVERFLOW, this.emitter.lastOverflow);
            Stats.frameAccumulate(PARTICLE_STATS_TYPE.PARTICLE_SORT_MS, this.emitter.lastSortMs);
        }
    }

    /** 手动提交缓冲脏区（autoFlush = false 时使用） */
    public flush(): this {
        this.emitter.buffer.flush();
        return this;
    }

    public get renderable(): ParticleGeometry {
        if (this._autoFlush) this.emitter.buffer.flush();
        this.particleGeometry.syncInstanceCount();
        return this.particleGeometry;
    }

    public get localBoundingSphere(): Sphere {
        const bounds = this.emitter.localBoundingSphere;
        if (this.emitter.config.simulationSpace !== PARTICLE_SIMULATION_SPACE.WORLD || !this.entity) {
            return bounds;
        }
        // WORLD：emitter 返回的是世界空间包围球；RenderSystem 会再乘一次实体世界矩阵，
        // 因此先乘逆矩阵还原到组件本地空间，避免包围体被平移/缩放两次。
        Algebra.InvertAffine(this.entity.worldMatrix, this._inverseWorld);
        Algebra.TransformSphereByMat44(bounds, this._inverseWorld, this._localSphere);
        return this._localSphere;
    }

    public get localAabb(): Aabb {
        return this.emitter.localAabb;
    }

    public get aliveCount(): number {
        return this.emitter.aliveCount;
    }

    public play(): this {
        this.emitter.play();
        return this;
    }

    public pause(): this {
        this.emitter.pause();
        return this;
    }

    public stop(): this {
        this.emitter.stop();
        this.particleGeometry.syncInstanceCount();
        return this;
    }

    public restart(): this {
        this.emitter.restart();
        this.particleGeometry.syncInstanceCount();
        return this;
    }

    public clear(): this {
        this.emitter.clear();
        this.particleGeometry.syncInstanceCount();
        return this;
    }

    /** 预模拟（WORLD 空间请在挂载实体后调用，才能使用正确的发射变换） */
    public prewarm(seconds: number): this {
        this._syncSpawnMatrix();
        this.emitter.prewarm(seconds);
        this.particleGeometry.syncInstanceCount();
        return this;
    }

    /** 立即爆发；显式传入时会先同步 instanceCount，便于暂停态下渲染 */
    public burst(count?: number): this {
        this._syncSpawnMatrix();
        this.emitter.burst(count);
        this.particleGeometry.syncInstanceCount();
        return this;
    }

    /** WORLD 空间：同步实体世界矩阵，使新生成粒子锚定在发射器当前位置 */
    private _syncSpawnMatrix(): void {
        if (this.emitter.config.simulationSpace === PARTICLE_SIMULATION_SPACE.WORLD && this.entity) {
            this.emitter.setWorldMatrix(this.entity.worldMatrix);
        } else {
            this.emitter.setWorldMatrix(null);
        }
    }

    public destroy(): void {
        this.emitter.destroy();
        super.destroy();
    }
}
