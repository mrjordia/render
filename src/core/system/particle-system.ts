import { AbstractSystem } from './abstract-system';
import { Entity } from '../entity';
import { COMPONENT_TYPE, SYSTEM_PRIORITY, SYSTEM_TYPE } from '../../constant';
import { PARTICLE_STATS_TYPE } from '../../particle/particle-stats';
import { ParticleEmitterComponent } from '../../particle/particle-emitter-component';
import { ParticleGpuEmitterComponent } from '../../particle/particle-gpu-emitter-component';
import { ParticleMeshEmitterComponent } from '../../particle/particle-mesh-emitter-component';
import { Stats } from '../../util/stats';
import { AbstractCameraComponent } from '../../camera/abstract-camera-component';
import { Vector3 } from '../../math/vector3';
import type { Viewport } from '../viewport';

/**
 * 场景根实体数组 → 已执行粒子模拟的帧号。
 * 同一 Scene 被多个 Viewport 渲染时，每帧只模拟一次，避免粒子速度被叠加 N 次。
 */
const sceneParticleFrame = new WeakMap<object, number>();

/**
 * 粒子模拟系统。
 *
 * 优先级位于 LIGHT(4000) 之后、RENDER(5000) 之前：此时场景世界矩阵、骨骼挂点与灯光
 * 均已更新，发射器读取到的实体姿态是当前帧的；模拟结果在 GeometryPass 收集命令前
 * 通过 `writeBuffer` 提交，与命令缓冲提交顺序一致。
 */
export class ParticleSystem extends AbstractSystem {
    public readonly type = SYSTEM_TYPE.PARTICLE;
    public readonly priority = SYSTEM_PRIORITY.PARTICLE;

    private readonly _cameraPosition = new Vector3();

    public update(delta: number, entities: Entity[], frameId?: number, viewport?: Viewport): void {
        if (frameId !== undefined) {
            if (sceneParticleFrame.get(entities) === frameId) return;
            sceneParticleFrame.set(entities, frameId);
        }

        const statsEnabled = Stats.enabled;
        const startedAt = statsEnabled ? performance.now() : 0;

        let cameraPosition: Vector3 | undefined;
        if (viewport?.camera) {
            const camera = viewport.camera.getComponent<AbstractCameraComponent>(COMPONENT_TYPE.CAMERA);
            if (camera) {
                camera.updateMatrices();
                const e = camera.inverseViewMatrix.elements;
                this._cameraPosition.x = e[12];
                this._cameraPosition.y = e[13];
                this._cameraPosition.z = e[14];
                cameraPosition = this._cameraPosition;
            }
        }

        const traverse = (entity: Entity): void => {
            if (!entity.enabled) return;
            const cpuComponent = entity.getComponent<ParticleEmitterComponent>(COMPONENT_TYPE.PARTICLE);
            if (cpuComponent?.enabled) {
                cpuComponent.update(delta, cameraPosition);
            }
            const gpuComponent = entity.getComponent<ParticleGpuEmitterComponent>(COMPONENT_TYPE.PARTICLE_GPU);
            if (gpuComponent?.enabled) {
                gpuComponent.update(delta);
            }
            const meshComponent = entity.getComponent<ParticleMeshEmitterComponent>(COMPONENT_TYPE.PARTICLE_MESH);
            if (meshComponent?.enabled) {
                meshComponent.update(delta);
            }
            entity.children.forEach(traverse);
        };

        entities.forEach(traverse);

        if (statsEnabled) {
            Stats.frameAccumulate(
                PARTICLE_STATS_TYPE.PARTICLE_UPDATE_MS,
                performance.now() - startedAt
            );
        }
    }
}
