import { Renderer } from "../renderer";
import { Viewport } from "../viewport";
import { COMPONENT_TYPE, PASS_NAME, PASS_PRIORITY } from "../../constant";
import { RenderPass } from "./render-pass";
import { Entity } from "../entity";
import { ParticleGpuEmitterComponent } from "../../particle/particle-gpu-emitter-component";
import { PARTICLE_STATS_TYPE } from "../../particle/particle-stats";
import { Stats } from "../../util/stats";

/**
 * GPU 粒子计算 Pass。
 *
 * 优先级位于 Clear(0) 之后、Shadow(50) 之前；只负责把“本帧待提交”的 GPU 发射器
 * 转成 ComputeDispatch 命令。命令在 `RenderCommandQueue.submit()` 中统一先于所有
 * RenderPass 编码，因此几何 Pass 读取到的是本帧最新实例数据。
 *
 * 多视口共享场景时，`ParticleSystem` 按 frameId 只更新一次，`pendingDispatch`
 * 只会被第一个视口消费，后续视口直接复用同一份实例缓冲。
 */
export class ParticleComputePass extends RenderPass {
    public readonly name = PASS_NAME.COMPUTE;
    public readonly priority = PASS_PRIORITY.COMPUTE;

    public render(_renderer: Renderer, viewport: Viewport): void {
        const queue = viewport.commandQueue;

        const traverse = (entity: Entity): void => {
            if (!entity.enabled) return;
            const component = entity.getComponent<ParticleGpuEmitterComponent>(COMPONENT_TYPE.PARTICLE_GPU);
            if (component?.enabled && component.simulator.pendingDispatch) {
                if (component.enqueueCompute(queue) && Stats.enabled) {
                    Stats.frameAccumulate(PARTICLE_STATS_TYPE.PARTICLE_GPU_DISPATCH);
                }
            }
            entity.children.forEach(traverse);
        };

        viewport.scene.rootEntities.forEach(traverse);
    }
}
