import { AbstractLightComponent } from "../../light/abstract-light-component";
import { Matrix44 } from "../../math/matrix44";
import { RenderCommandQueue } from "./render-command-queue";
import { RenderPassDesc } from "./render-command";
import {
    ATTACHMENT_LOAD_OP, ATTACHMENT_STORE_OP, DEPTH_COMPARE_MODE, 
} from "../../constant";

/**
 * 阴影投射项（一个投射体及其几何 / 变换）。
 *
 * @remarks
 * **多材质子网格**：可选 `firstIndex?`、`baseVertex?` 与子网格 `indexCount` 描述索引绘制范围
 * （缺省为 0 / 完整几何体）。同一组件的多个子网格共享同一 `dynamicOffset`（矩阵相同）。
 * 无 `subMeshes` 或全部子网格为标准阴影时保留完整单次绘制；存在自定义阴影材质时按子网格拆分。
 * @group 渲染管
 */
export interface ShadowCasterItem {
    vertexBuffer: GPUBuffer;
    indexBuffer: GPUBuffer;
    indexFormat: GPUIndexFormat;
    indexCount: number;
    dynamicOffset: number;
    /** 子网格索引起始下标（元素下标，缺省 0） */
    firstIndex?: number;
    /** 子网格 `drawIndexed` 的 `baseVertex`（缺省 0） */
    baseVertex?: number;
    /** 蒙皮网格专用管线；为空时使用 ShadowTask.pipeline */
    pipeline?: GPURenderPipeline;
    /** 蒙皮网格骨骼 BindGroup（group 1） */
    skeletonBindGroup?: GPUBindGroup;
    /** 蒙皮网格完整顶点缓冲（position/uv/normal/tangent/joints/weights） */
    vertexBuffers?: GPUBuffer[];
    /** 实例数量；普通网格与蒙皮网格为 1 */
    instanceCount?: number;
}

/**
 * 阴影任务（单个投射灯光的一次阴影渲染任务）。
 * @group 渲染管
 */
export interface ShadowTask {
    light: AbstractLightComponent;
    arraySliceIndex: number;
    shadowViewProj: Matrix44;
    shadowMapSize: number;
    shadowBias: number;
    depthView: GPUTextureView;
    pipeline: GPURenderPipeline;
    bindGroup: GPUBindGroup;
    casters: ShadowCasterItem[];
    /**
     * 归属的 Viewport id。
     * 多视口场景下阴影任务必须按视口隔离：每个视口有独立的 LightSystem
     * （独立阴影图与 bindGroup），互相复用会写错纹理并重复提交。
     */
    viewportId?: string;
}

/**
 * 阴影任务收集器：跨视口收集、编译与去重阴影任务（按视口隔离，避免重复渲染）。
 * @group 渲染管
 */
export class ShadowTaskCollector {
    private static _tasks: ShadowTask[] = [];

    public static beginFrame(): void {
        this._tasks.length = 0;
    }

    public static add(task: ShadowTask): void {
        const viewportId = task.viewportId ?? '';
        if (this._tasks.some(t =>
            t.light === task.light &&
            t.arraySliceIndex === task.arraySliceIndex &&
            (t.viewportId ?? '') === viewportId
        )) return;
        this._tasks.push(task);
    }

    /** 是否收集到任务；传入 viewportId 时只统计该视口的任务 */
    public static hasTasks(viewportId?: string): boolean {
        if (viewportId === undefined) return this._tasks.length > 0;
        return this._tasks.some(t => t.viewportId === viewportId);
    }

    /**
     * 把阴影任务编译进命令队列。
     * @param viewportId 传入时只编译该视口的任务（多视口正确性依赖此过滤）
     */
    public static compileAll(queue: RenderCommandQueue, viewportId?: string): void {
        for (const task of this._tasks) {
            if (viewportId !== undefined && task.viewportId !== viewportId) continue;
            const desc: RenderPassDesc = {
                renderTarget: null,
                colorLoadOp: ATTACHMENT_LOAD_OP.CLEAR,
                colorStoreOp: ATTACHMENT_STORE_OP.DISCARD,
                depthLoadOp: ATTACHMENT_LOAD_OP.CLEAR,
                depthStoreOp: ATTACHMENT_STORE_OP.STORE,
                stencilLoadOp: ATTACHMENT_LOAD_OP.CLEAR,
                stencilStoreOp: ATTACHMENT_STORE_OP.DISCARD,
                clearColor: [0, 0, 0, 0],
                depthClearValue: 1.0,
                stencilClearValue: 0,
                depthWrite: true,
                depthCompare: DEPTH_COMPARE_MODE.LESS,
                viewportX: 0,
                viewportY: 0,
                viewportW: task.shadowMapSize,
                viewportH: task.shadowMapSize,
                attachmentWidth: task.shadowMapSize,
                attachmentHeight: task.shadowMapSize,
                depthOnly: true,
                depthStencilView: task.depthView,
            };
            queue.enqueueBeginPass(desc, { isOfflinePass: true });
            for (const c of task.casters) {
                queue.enqueueDrawShadow({
                    pipeline: c.pipeline ?? task.pipeline,
                    bindGroup: task.bindGroup,
                    dynamicOffset: c.dynamicOffset,
                    vertexBuffer: c.vertexBuffer,
                    indexBuffer: c.indexBuffer,
                    indexFormat: c.indexFormat,
                    indexCount: c.indexCount,
                    firstIndex: c.firstIndex,
                    baseVertex: c.baseVertex,
                    skeletonBindGroup: c.skeletonBindGroup,
                    vertexBuffers: c.vertexBuffers,
                    instanceCount: c.instanceCount,
                });
            }
            queue.enqueueEndPass();
        }
    }

    public static endFrame(): void {
        this._tasks.length = 0;
    }
}