import { getGPUDevice } from '../gpu-device-provider';
import { Renderer } from "../renderer";
import { RenderCommand, RenderFrameStats, RenderPassDesc, DrawCommand, BlitCommand, FullscreenDrawCommand, RenderPassControlCommand, ShadowDrawCommand, ComputeDispatchCommand, BufferCopyCommand } from "./render-command";
import { ATTACHMENT_LOAD_OP, ATTACHMENT_STORE_OP, DEPTH_COMPARE_MODE, MATERIAL_BIND_GROUP_INDEX, PASS_PRIORITY, RENDER_COMMAND_TYPE, SHADOW_BIND_GROUP_INDEX, TEXTURE_FORMAT } from "../../constant";
import { Viewport } from "../viewport";
import { DefaultValue } from "../../default-value";

type RenderCommandBlock = {
    head: RenderCommand;
    body: RenderCommand[];
    tail?: RenderCommand;
    isOfflinePass?: boolean;
};

/**
 * RenderPass 元信息（名称 / 优先级 / 附件加载存储策略等）。
 * @group 渲染管
 */
export interface PassMeta {
    isOfflinePass?: boolean
}

/**
 * 渲染组切换（开启新 RenderPass）时的附件加载 / 存储操作。
 * @group 渲染管
 */
export interface GroupTransitionLoadOps {
    depthLoadOp: ATTACHMENT_LOAD_OP;
    stencilLoadOp: ATTACHMENT_LOAD_OP;
    stencilStoreOp: ATTACHMENT_STORE_OP;
}

/**
 * ComputePass 时间戳配置（GPU 计时）。
 * 由 `GpgpuTimer.attach()` 注入；`submit()` 负责写入时间戳、resolve 与拷贝到暂存。
 */
export interface ComputeTimingConfig {
    /** `beginComputePass` 的 timestampWrites */
    timestampWrites: GPUComputePassTimestampWrites;
    querySet: GPUQuerySet;
    /** QUERY_RESOLVE | COPY_SRC */
    resolveBuffer: GPUBuffer;
    /** MAP_READ | COPY_DST */
    stagingBuffer: GPUBuffer;
    /** `queue.submit()` 完成后回调（发起映射） */
    onSubmitted?: () => void;
}

/**
 * 渲染组切换（开启新 RenderPass）时的附件加载策略（pass 屏障）。
 *
 * - 默认：清深度 + 清模板（各渲染组互相独立）；
 * - `preserveDepth`：保留深度（叠加覆盖层时维持遮挡关系）；
 * - `preserveStencil`：保留模板（模板遮罩跨组复用）。
 *
 * 颜色附件始终 `LOAD`/`STORE`（不清屏）；模板始终 `STORE`，保证后续 pass 可以 `LOAD`。
 * 纯函数暴露给单测，避免构造模拟 GPU 设备。
 */
export function resolveGroupTransitionLoadOps(
    preserveDepth: boolean,
    preserveStencil: boolean
): GroupTransitionLoadOps {
    return {
        depthLoadOp: preserveDepth ? ATTACHMENT_LOAD_OP.LOAD : ATTACHMENT_LOAD_OP.CLEAR,
        stencilLoadOp: preserveStencil ? ATTACHMENT_LOAD_OP.LOAD : ATTACHMENT_LOAD_OP.CLEAR,
        stencilStoreOp: ATTACHMENT_STORE_OP.STORE,
    };
}

/**
 * 渲染命令队列：收集、排序、优化并一次性提交一帧的渲染命令。
 * @group 渲染管
 */
export class RenderCommandQueue {
    private _commands: RenderCommand[] = [];
    public readonly stats = new RenderFrameStats();
    /**
     * `submit()` 完成后执行的回调（回读 mapAsync 等）。
     * 每帧由 `frameReset()` 清空；回调异常会被捕获并记录，不影响后续回调。
     */
    public readonly postSubmitHooks: Array<() => void> = [];
    /** ComputePass GPU 计时配置（由 `GpgpuTimer.attach()` 设置；跨帧保持） */
    public computeTiming: ComputeTimingConfig | null = null;
    private _viewport: Viewport;

    // ===== 排序/提交期复用缓冲，避免每帧分配大数组 =====
    private _sortSrc: RenderCommand[] = [];
    private _sortFlow: RenderCommand[] = [];
    private _sortOutput: RenderCommand[] = [];
    private _sortOfflineBlocks: RenderCommandBlock[] = [];
    private _sortNormalBlocks: RenderCommandBlock[] = [];
    private _sortLoose: RenderCommand[] = [];
    private _sortDraws: DrawCommand[] = [];
    /** executeDraw 复用的顶点缓冲数组 */
    private _vertexBufferScratch: Array<GPUBuffer | undefined> = [];
    /** 上一次绑定的管线，用于 pipelineSwitch 统计 */
    private _lastPipeline: GPURenderPipeline | null = null;
    /** 绑定状态缓存：同一 RenderPass 内跳过重复 setBindGroup（"状态块"轻量实现） */
    private _boundCamera: GPUBindGroup | null = null;
    private _boundLight: GPUBindGroup | null = null;
    private _boundMaterial: GPUBindGroup | null = null;
    private _boundTransform: GPUBindGroup | null = null;
    /** 上一次设置的模板参考值（RenderPass 级动态状态） */
    private _boundStencilRef: number | null = null;
    /** 当前激活 RenderPass 的描述（供 executeDraw 解析目标格式 / shader 上下文 / 深度状态覆盖） */
    private _activePassDesc: RenderPassDesc | null = null;

    constructor(viewport: Viewport) {
        this._viewport = viewport;
    }

    public frameReset(): void {
        this._commands.length = 0;
        this.stats.reset();
        this.postSubmitHooks.length = 0;
    }

    public enqueueBeginPass(desc: RenderPassDesc, meta?: PassMeta): void {
        this._commands.push({
            type: RENDER_COMMAND_TYPE.BEGIN_RENDER_PASS,
            passPriority: PASS_PRIORITY.CLEAR,
            desc,
            viewport: this._viewport,
            isOfflinePass: meta?.isOfflinePass ?? desc.depthOnly === true,
        });
        this.stats.passCount++;
    }

    public enqueueEndPass(): void {
        this._commands.push({
            type: RENDER_COMMAND_TYPE.END_RENDER_PASS,
            passPriority: PASS_PRIORITY.CLEAR,
            desc: {} as RenderPassDesc,
            viewport: this._viewport
        });
    }

    public enqueueClearDepth(desc: RenderPassDesc): void {
        this._commands.push({
            type: RENDER_COMMAND_TYPE.CLEAR_DEPTH,
            passPriority: PASS_PRIORITY.GEOMETRY,
            desc,
            viewport: this._viewport
        });
    }

    public enqueueDraw(data: Omit<DrawCommand, "type"> & { isIndexed: boolean }): void {
        const cmd: DrawCommand = {
            ...data,
            type: data.isIndexed ? RENDER_COMMAND_TYPE.DRAW_INDEXED : RENDER_COMMAND_TYPE.DRAW
        };
        this._commands.push(cmd);
        if (cmd.type === RENDER_COMMAND_TYPE.DRAW_INDEXED) {
            this.stats.indexedDrawCall++;
            const indexCount = cmd.drawRange?.indexCount ?? cmd.geometry.indexCount ?? 0;
            this.stats.totalTriangles += Math.floor(indexCount / 3) * Math.max(1, cmd.geometry.instanceCount);
        } else {
            this.stats.drawCall++;
        }
    }

    public enqueueBlit(data: Omit<BlitCommand, "type"> & { type: RENDER_COMMAND_TYPE }): void {
        this._commands.push(data as RenderCommand);
    }

    /**
     *
     * 用于天空盒这类**必须插在 Clear 与 Geometry 之间**的全屏绘制：
     * 不复用 `POST_BLIT`，因为它会结束当前 pass。
     */
    public enqueueFullscreenDraw(
        data: Omit<FullscreenDrawCommand, "type"> & { type: RENDER_COMMAND_TYPE }
    ): void {
        this._commands.push(data as RenderCommand);
    }

    public enqueueBindPipeline(pipeline: GPURenderPipeline): void {
        this._commands.push({
            type: RENDER_COMMAND_TYPE.BIND_PIPELINE,
            pipeline
        });
    }

    public enqueueBindGroup(index: number, bindGroup: GPUBindGroup, dynamicOffsets: number[] = []): void {
        this._commands.push({
            type: RENDER_COMMAND_TYPE.BIND_GROUP,
            index,
            bindGroup,
            dynamicOffsets
        });
    }

    public enqueueSetVertexBuffer(slot: number, buffer: GPUBuffer, offset: number = 0, size?: number): void {
        this._commands.push({
            type: RENDER_COMMAND_TYPE.SET_VERTEX_BUFFER,
            slot,
            buffer,
            offset,
            size
        });
    }

    public enqueueSetIndexBuffer(buffer: GPUBuffer, format: GPUIndexFormat = "uint32", offset: number = 0, size?: number): void {
        this._commands.push({
            type: RENDER_COMMAND_TYPE.SET_INDEX_BUFFER,
            buffer,
            format,
            offset,
            size
        });
    }

    public enqueueDrawRaw(vertexCount: number, instanceCount: number = 1, firstVertex: number = 0, firstInstance: number = 0): void {
        this._commands.push({
            type: RENDER_COMMAND_TYPE.DRAW_RAW,
            vertexCount,
            instanceCount,
            firstVertex,
            firstInstance
        });
        this.stats.drawCall++;
    }

    public enqueueDrawIndexed(indexCount: number, instanceCount: number = 1, firstIndex: number = 0, baseVertex: number = 0, firstInstance: number = 0): void {
        this._commands.push({
            type: RENDER_COMMAND_TYPE.DRAW_INDEXED_RAW,
            indexCount,
            instanceCount,
            firstIndex,
            baseVertex,
            firstInstance
        });
        this.stats.indexedDrawCall++;
        this.stats.totalTriangles += Math.floor(indexCount / 3);
    }

    public enqueueDrawShadow(data: Omit<ShadowDrawCommand, "type">): void {
        this._commands.push({ type: RENDER_COMMAND_TYPE.SHADOW_DRAW, ...data });
        this.stats.indexedDrawCall++;
        this.stats.totalTriangles += Math.floor(data.indexCount / 3) * Math.max(1, data.instanceCount ?? 1);
    }

    /**
     * 入队一次 GPU 计算分发。
     * 命令会在 `submit()` 中先于所有 RenderPass 编码（不受 Draw 排序影响）。
     */
    public enqueueCompute(data: Omit<ComputeDispatchCommand, 'type' | 'viewport'>): void {
        this._commands.push({
            type: RENDER_COMMAND_TYPE.COMPUTE_DISPATCH,
            ...data,
            viewport: this._viewport,
        });
    }

    /**
     * 入队一次缓冲拷贝。
     * 与 compute 一同先于所有 RenderPass 编码（回读暂存依赖本帧计算结果）。
     */
    public enqueueBufferCopy(data: Omit<BufferCopyCommand, 'type' | 'viewport'>): void {
        this._commands.push({
            type: RENDER_COMMAND_TYPE.BUFFER_COPY,
            ...data,
            viewport: this._viewport,
        });
    }

    public sortAndOptimize(): void {
        const src = this._sortSrc;
        const commands = this._commands;
        src.length = 0;
        for (let i = 0; i < commands.length; i++) src.push(commands[i]);

        const offlineBlocks = this._sortOfflineBlocks;
        const normalBlocks = this._sortNormalBlocks;
        const loose = this._sortLoose;
        const normalFlow = this._sortFlow;
        offlineBlocks.length = 0;
        normalBlocks.length = 0;
        loose.length = 0;
        normalFlow.length = 0;

        // 判定一个 BEGIN 是否为离线块（显式标记 或 depthOnly 兜底）
        const isOfflineBegin = (c: RenderCommand): boolean => {
            if (c.type !== RENDER_COMMAND_TYPE.BEGIN_RENDER_PASS) return false;
            const cc = c as RenderPassControlCommand;
            return cc.isOfflinePass === true || cc.desc.depthOnly === true;
        };

        // ========== 第一遍：摘出显式闭合的离线块 ==========
        let i = 0;
        while (i < src.length) {
            const cmd = src[i];
            if (isOfflineBegin(cmd)) {
                const body: RenderCommand[] = [];
                i++;
                let foundEnd = false;
                for (; i < src.length; i++) {
                    if (src[i].type === RENDER_COMMAND_TYPE.END_RENDER_PASS) {
                        offlineBlocks.push({ head: cmd, body, tail: src[i], isOfflinePass: true });
                        foundEnd = true;
                        i++;
                        break;
                    }
                    body.push(src[i]);
                }
                if (!foundEnd) {
                    // 未闭合离线块：退回普通流，绝不丢弃指令
                    normalFlow.push(cmd);
                    for (let k = 0; k < body.length; k++) normalFlow.push(body[k]);
                }
            } else {
                normalFlow.push(cmd);
                i++;
            }
        }

        // ========== 第二遍：普通流切顶层块（遇到下一个 BEGIN 即停，不贪婪） ==========
        i = 0;
        while (i < normalFlow.length) {
            const cmd = normalFlow[i];
            if (cmd.type === RENDER_COMMAND_TYPE.BEGIN_RENDER_PASS) {
                const body: RenderCommand[] = [];
                i++;
                for (; i < normalFlow.length; i++) {
                    if (normalFlow[i].type === RENDER_COMMAND_TYPE.BEGIN_RENDER_PASS) break;
                    body.push(normalFlow[i]);
                }
                normalBlocks.push({ head: cmd, body, tail: undefined, isOfflinePass: false });
            } else {
                // compute / copy 等"自由命令"进入 loose：保持彼此的入队顺序，
                // submit() 会先统一编码 compute 再编码 copy，因此不会被 Draw 排序打乱。
                loose.push(cmd);
                i++;
            }
        }

        // ========== 块内排序：只在"连续 DRAW 段"内部排序 ==========
        for (let b = 0; b < offlineBlocks.length; b++) this._sortDrawRuns(offlineBlocks[b].body);
        for (let b = 0; b < normalBlocks.length; b++) this._sortDrawRuns(normalBlocks[b].body);

        // ========== 拼装：离线块优先（阴影先渲染）→ 普通块 → loose ==========
        const output = this._sortOutput;
        output.length = 0;
        for (let b = 0; b < offlineBlocks.length; b++) {
            const blk = offlineBlocks[b];
            output.push(blk.head);
            for (let k = 0; k < blk.body.length; k++) output.push(blk.body[k]);
            if (blk.tail) output.push(blk.tail);
        }
        for (let b = 0; b < normalBlocks.length; b++) {
            const blk = normalBlocks[b];
            output.push(blk.head);
            for (let k = 0; k < blk.body.length; k++) output.push(blk.body[k]);
        }
        for (let k = 0; k < loose.length; k++) output.push(loose[k]);

        // 交换缓冲：_commands 指向排好序的结果，旧数组留作下次输出缓冲
        this._commands = output;
        this._sortOutput = commands;
        this._sortOutput.length = 0;
    }

    private _isDrawCommand(cmd: RenderCommand): boolean {
        return cmd.type === RENDER_COMMAND_TYPE.DRAW || cmd.type === RENDER_COMMAND_TYPE.DRAW_INDEXED;
    }

    /**
     * 只在连续的 DRAW 段内部排序。
     * 保留原冒泡实现的边界语义：DRAW 永远不会跨越 BIND / CLEAR_DEPTH / Pass 控制指令，
     * 否则 submit() 按命令顺序插入的 depth-clear pass 会被打乱。
     */
    private _sortDrawRuns(body: RenderCommand[]): void {
        const len = body.length;
        let i = 0;
        while (i < len) {
            if (!this._isDrawCommand(body[i])) { i++; continue; }
            let end = i;
            while (end < len && this._isDrawCommand(body[end])) end++;
            if (end - i > 1) {
                const scratch = this._sortDraws;
                scratch.length = 0;
                for (let k = i; k < end; k++) scratch.push(body[k] as DrawCommand);
                scratch.sort(RenderCommandQueue._compareDrawCommands);
                for (let k = 0; k < scratch.length; k++) body[i + k] = scratch[k];
            }
            i = end;
        }
    }

    /**
     * 偏序：renderingGroupId 升序 → 不透明优先 → **同桶内 sortOrder 升序** →
     * 不透明按 viewZ 降序、透明按 viewZ 升序（视图空间 z 为负，即前者由近到远、后者由远到近）→
     * `subMeshIndex` 升序（稳定 tie-breaker，缺省按 0 处理）。
     *
     * `sortOrder` 必须位于混合桶之后：封口多趟（mask→cap）都属于不透明桶，
     * 这样顺序就是"不透明物体 → mask → cap → 透明物体"。默认 0 时与旧排序完全一致。
     */
    private static _compareDrawCommands(a: DrawCommand, b: DrawCommand): number {
        if (a.renderingGroupId !== b.renderingGroupId) return a.renderingGroupId - b.renderingGroupId;
        const aBlend = a.material.blend;
        const bBlend = b.material.blend;
        if (aBlend !== bBlend) return aBlend ? 1 : -1;
        const aOrder = a.sortOrder ?? 0;
        const bOrder = b.sortOrder ?? 0;
        if (aOrder !== bOrder) return aOrder - bOrder;
        const z = aBlend ? a.viewZ - b.viewZ : b.viewZ - a.viewZ;
        if (z !== 0) return z;
        return (a.subMeshIndex ?? 0) - (b.subMeshIndex ?? 0);
    }

    /**
     * 重置绑定缓存。
     * WebGPU 的绑定状态是"每个 RenderPass"独立的，任何新 pass 都必须重置，
     * 否则会漏掉 setBindGroup 导致画面错误。
     */
    private _resetBoundState(): void {
        this._lastPipeline = null;
        this._boundCamera = null;
        this._boundLight = null;
        this._boundMaterial = null;
        this._boundTransform = null;
        // 新 RenderPass 的模板参考值默认为 0，必须重新下发
        this._boundStencilRef = null;
    }

    private safeSetScissorRect(pass: GPURenderPassEncoder, sx: number, sy: number, sw: number, sh: number, rtWidth: number, rtHeight: number): void {
        let x = Math.max(0, sx);
        let y = Math.max(0, sy);
        let w = Math.max(0, sw);
        let h = Math.max(0, sh);
        w = Math.min(w, rtWidth - x);
        h = Math.min(h, rtHeight - y);
        w = Math.max(0, w);
        h = Math.max(0, h);
        pass.setScissorRect(x, y, w, h);
    }

    private resolveAttachmentSize(renderer: Renderer, desc: RenderPassDesc): { width: number; height: number } {
        if (desc.renderTarget) {
            return { width: desc.renderTarget.width, height: desc.renderTarget.height };
        }
        if (desc.attachmentWidth !== undefined && desc.attachmentHeight !== undefined) {
            return { width: desc.attachmentWidth, height: desc.attachmentHeight };
        }
        if (desc.depthOnly) {
            return { width: desc.viewportW, height: desc.viewportH };
        }
        return { width: renderer.pixelWidth, height: renderer.pixelHeight };
    }

    public submit(renderer: Renderer): void {
        const device = getGPUDevice();
        const encoder = device.createCommandEncoder();
        let currentPass: GPURenderPassEncoder | null = null;
        let lastGroupId: number | null = null;
        let offlineActive = false;
        let lastRenderTarget: RenderPassControlCommand['desc']['renderTarget'] = undefined;
        let lastColorView: GPUTextureView | null | undefined = undefined;
        this._activePassDesc = null;
        this._resetBoundState();

        // ===== 第一段：Compute + 缓冲拷贝（必须先于所有渲染命令执行）=====
        let computePass: GPUComputePassEncoder | null = null;
        for (const cmd of this._commands) {
            if (cmd.type !== RENDER_COMMAND_TYPE.COMPUTE_DISPATCH) continue;
            const c = cmd as ComputeDispatchCommand;
            if (!computePass) {
                computePass = encoder.beginComputePass(
                    this.computeTiming ? { timestampWrites: this.computeTiming.timestampWrites } : undefined
                );
            }
            computePass.setPipeline(c.pipeline);

            if (c.bindGroup) {
                if (c.dynamicOffsets && c.dynamicOffsets.length > 0) {
                    computePass.setBindGroup(c.bindGroupIndex ?? 0, c.bindGroup, c.dynamicOffsets);
                } else {
                    computePass.setBindGroup(c.bindGroupIndex ?? 0, c.bindGroup);
                }
            }
            if (c.bindGroups) {
                for (const group of c.bindGroups) {
                    if (group.dynamicOffsets && group.dynamicOffsets.length > 0) {
                        computePass.setBindGroup(group.group, group.bindGroup, group.dynamicOffsets);
                    } else {
                        computePass.setBindGroup(group.group, group.bindGroup);
                    }
                }
            }

            if (c.indirect) {
                computePass.dispatchWorkgroupsIndirect(c.indirect.buffer, c.indirect.offset ?? 0);
            } else {
                computePass.dispatchWorkgroups(
                    Math.max(1, c.workgroupCountX ?? 1),
                    Math.max(1, c.workgroupCountY ?? 1),
                    Math.max(1, c.workgroupCountZ ?? 1)
                );
            }
            this.stats.computeDispatch++;
        }
        if (computePass) computePass.end();

        // GPU 计时：resolve 时间戳并拷贝到暂存（必须在本帧 compute 之后、render 之前）
        if (computePass && this.computeTiming) {
            encoder.resolveQuerySet(this.computeTiming.querySet, 0, 2, this.computeTiming.resolveBuffer, 0);
            encoder.copyBufferToBuffer(this.computeTiming.resolveBuffer, 0, this.computeTiming.stagingBuffer, 0, 16);
        }

        // 回读拷贝：紧跟 compute，读取本帧计算结果
        for (const cmd of this._commands) {
            if (cmd.type !== RENDER_COMMAND_TYPE.BUFFER_COPY) continue;
            const copy = cmd as BufferCopyCommand;
            encoder.copyBufferToBuffer(
                copy.source, copy.sourceOffset,
                copy.destination, copy.destinationOffset,
                copy.size
            );
            this.stats.bufferCopy++;
        }

        // ===== 第二段：Render（跳过 compute 命令）=====
        for (const cmd of this._commands) {
            switch (cmd.type) {
                case RENDER_COMMAND_TYPE.BEGIN_RENDER_PASS:
                    {
                        const c = cmd as RenderPassControlCommand;
                        if (currentPass) {
                            currentPass.end();
                            currentPass = null;
                        }
                        if (c.desc.renderTarget !== lastRenderTarget
                            || c.desc.colorView !== lastColorView) {
                            this.stats.rtSwitch++;
                            lastRenderTarget = c.desc.renderTarget;
                            lastColorView = c.desc.colorView;
                        }
                        const desc = this.buildPassDescriptor(renderer, c.desc);
                        currentPass = encoder.beginRenderPass(desc);
                        currentPass.setViewport(c.desc.viewportX, c.desc.viewportY, c.desc.viewportW, c.desc.viewportH, 0, 1);
                        const attachmentSize = this.resolveAttachmentSize(renderer, c.desc);
                        this.safeSetScissorRect(currentPass, c.desc.viewportX, c.desc.viewportY, c.desc.viewportW, c.desc.viewportH, attachmentSize.width, attachmentSize.height);
                        this._activePassDesc = c.desc;
                        this._resetBoundState();
                        lastGroupId = null;
                        offlineActive = c.isOfflinePass === true || c.desc.depthOnly === true;
                        break;
                    }
                case RENDER_COMMAND_TYPE.END_RENDER_PASS:
                    if (currentPass) {
                        currentPass.end();
                        currentPass = null;
                        lastGroupId = null;
                        offlineActive = false;
                    }
                    this._activePassDesc = null;
                    break;
                case RENDER_COMMAND_TYPE.CLEAR_DEPTH:
                    {
                        const c = cmd as RenderPassControlCommand;
                        if (currentPass) {
                            currentPass.end();
                            currentPass = null;
                        }
                        const desc = this.buildPassDescriptor(renderer, c.desc);
                        const pass = encoder.beginRenderPass(desc);
                        pass.end();
                        currentPass = null;
                        this._activePassDesc = null;
                        this._resetBoundState();
                        break;
                    }
                case RENDER_COMMAND_TYPE.DRAW:
                case RENDER_COMMAND_TYPE.DRAW_INDEXED:
                    {
                        if (!currentPass) {
                            console.error("[RenderCommandQueue] ERROR: DRAW指令不在RenderPass内部！跳过这条draw");
                            break;
                        }
                        const c = cmd as DrawCommand;
                        if (!offlineActive && lastGroupId !== c.renderingGroupId) {
                            currentPass.end();
                            const transition = resolveGroupTransitionLoadOps(
                                this._viewport.groupTransition?.preserveDepth ?? false,
                                this._viewport.groupTransition?.preserveStencil ?? false,
                            );
                            const clearDepthDesc: RenderPassDesc = {
                                ...this._viewport.clearOptions,
                                renderTarget: this._viewport.colorTarget,
                                viewportX: this._viewport.pixelX,
                                viewportY: this._viewport.pixelY,
                                viewportW: this._viewport.pixelWidth,
                                viewportH: this._viewport.pixelHeight,
                                colorLoadOp: ATTACHMENT_LOAD_OP.LOAD,
                                colorStoreOp: ATTACHMENT_STORE_OP.STORE,
                                depthLoadOp: transition.depthLoadOp,
                                depthStoreOp: ATTACHMENT_STORE_OP.STORE,
                                stencilLoadOp: transition.stencilLoadOp,
                                stencilStoreOp: transition.stencilStoreOp,
                                clearColor: [0, 0, 0, 0],
                                depthWrite: false,
                                depthCompare: DEPTH_COMPARE_MODE.NEVER,
                                depthOnly: false,
                                depthStencilView: undefined,
                            };
                            const passDesc = this.buildPassDescriptor(renderer, clearDepthDesc);
                            currentPass = encoder.beginRenderPass(passDesc);
                            currentPass.setViewport(
                                this._viewport.pixelX, this._viewport.pixelY,
                                this._viewport.pixelWidth, this._viewport.pixelHeight,
                                0, 1
                            );
                            const attachmentSize = this.resolveAttachmentSize(renderer, clearDepthDesc);
                            this.safeSetScissorRect(
                                currentPass,
                                this._viewport.pixelX, this._viewport.pixelY,
                                this._viewport.pixelWidth, this._viewport.pixelHeight,
                                attachmentSize.width, attachmentSize.height
                            );
                            lastGroupId = c.renderingGroupId;
                            this._activePassDesc = clearDepthDesc;
                            // 换组会开启新的 RenderPass，绑定状态需要重置
                            this._resetBoundState();
                        }
                        this.executeDraw(renderer, currentPass, c);
                        break;
                    }
                case RENDER_COMMAND_TYPE.FULLSCREEN_DRAW:
                    {
                        const c = cmd as FullscreenDrawCommand;
                        if (!currentPass) {
                            console.error(
                                "[RenderCommandQueue] ERROR: FULLSCREEN_DRAW 不在 RenderPass 内部！跳过"
                            );
                            break;
                        }
                        if (c.viewportW !== undefined && c.viewportH !== undefined) {
                            const vx = c.viewportX ?? 0;
                            const vy = c.viewportY ?? 0;
                            currentPass.setViewport(vx, vy, c.viewportW, c.viewportH, 0, 1);
                            currentPass.setScissorRect(vx, vy, c.viewportW, c.viewportH);
                        }
                        currentPass.setPipeline(c.pipeline);
                        const groupIndex = c.bindGroupIndex ?? 0;
                        if (c.dynamicOffsets && c.dynamicOffsets.length > 0) {
                            currentPass.setBindGroup(groupIndex, c.bindGroup, c.dynamicOffsets);
                        } else {
                            currentPass.setBindGroup(groupIndex, c.bindGroup);
                        }
                        currentPass.draw(3);
                        // 管线/绑定组被绕过缓存直接设置，后续 DRAW 必须重新绑定
                        this._resetBoundState();
                        lastGroupId = null;
                        break;
                    }
                case RENDER_COMMAND_TYPE.POST_BLIT:
                case RENDER_COMMAND_TYPE.COPY_SCREEN:
                    {
                        const c = cmd as BlitCommand;
                        if (currentPass) currentPass.end();
                        const pass = encoder.beginRenderPass({
                            colorAttachments: [{
                                view: c.dstView,
                                loadOp: c.loadOp ?? "clear",
                                storeOp: "store",
                                clearValue: c.clearValue ?? { r: 0, g: 0, b: 0, a: 1 }
                            }],
                            // Pass 级 GPU 计时：仅有 timestamp-query 时存在
                            timestampWrites: c.timestampWrites,
                        });
                        if (c.viewportW !== undefined && c.viewportH !== undefined) {
                            const vx = c.viewportX ?? 0;
                            const vy = c.viewportY ?? 0;
                            pass.setViewport(vx, vy, c.viewportW, c.viewportH, 0, 1);
                            pass.setScissorRect(vx, vy, c.viewportW, c.viewportH);
                        }
                        pass.setPipeline(c.pipeline);
                        // 动态偏移：同一 bind group + 不同 offset 区分每 Pass 参数
                        if (c.dynamicOffsets && c.dynamicOffsets.length > 0) {
                            pass.setBindGroup(0, c.bindGroup, c.dynamicOffsets);
                        } else {
                            pass.setBindGroup(0, c.bindGroup);
                        }
                        pass.draw(3);
                        pass.end();
                        currentPass = null;
                        this._activePassDesc = null;
                        this._resetBoundState();
                        break;
                    }
                case RENDER_COMMAND_TYPE.BIND_PIPELINE:
                    // =====【校验】管线绑定必须在RenderPass内 =====
                    if (!currentPass) {
                        console.error("[RenderCommandQueue] ERROR: bindPipeline 没有激活RenderPass,跳过");
                        break;
                    }
                    currentPass.setPipeline(cmd.pipeline);
                    // 外部直接绑定管线时缓存不再可信，后续统一重置
                    this._resetBoundState();
                    break;
                case RENDER_COMMAND_TYPE.BIND_GROUP:
                    if (!currentPass) {
                        console.error("[RenderCommandQueue] ERROR: bindGroup 没有激活RenderPass,跳过");
                        break;
                    }
                    currentPass.setBindGroup(cmd.index, cmd.bindGroup, cmd.dynamicOffsets);
                    break;
                case RENDER_COMMAND_TYPE.SET_VERTEX_BUFFER:
                    if (!currentPass) {
                        console.error("[RenderCommandQueue] ERROR: setVertexBuffer 没有激活RenderPass,跳过");
                        break;
                    }
                    currentPass.setVertexBuffer(cmd.slot, cmd.buffer, cmd.offset, cmd.size);
                    break;
                case RENDER_COMMAND_TYPE.SET_INDEX_BUFFER:
                    if (!currentPass) {
                        console.error("[RenderCommandQueue] ERROR: setIndexBuffer 没有激活RenderPass,跳过");
                        break;
                    }
                    const cIdx = cmd as any;
                    currentPass.setIndexBuffer(cIdx.buffer, cIdx.format, cIdx.offset, cIdx.size);
                    break;
                case RENDER_COMMAND_TYPE.DRAW_RAW:
                    if (!currentPass) {
                        console.error("[RenderCommandQueue] ERROR: drawRaw 不在RenderPass内,跳过");
                        break;
                    }
                    const cRaw = cmd as any;
                    currentPass.draw(cRaw.vertexCount, cRaw.instanceCount, cRaw.firstVertex, cRaw.firstInstance);
                    break;
                case RENDER_COMMAND_TYPE.DRAW_INDEXED_RAW:
                    if (!currentPass) {
                        console.error("[RenderCommandQueue] ERROR: drawIndexedRaw 不在RenderPass内,跳过");
                        break;
                    }
                    const cIdxRaw = cmd as any;
                    currentPass.drawIndexed(cIdxRaw.indexCount, cIdxRaw.instanceCount, cIdxRaw.firstIndex, cIdxRaw.baseVertex, cIdxRaw.firstInstance);
                    break;
                case RENDER_COMMAND_TYPE.SHADOW_DRAW:
                    {
                        if (!currentPass) {
                            console.error('[RenderCommandQueue] ERROR: SHADOW_DRAW 不在激活的离线 RenderPass 内，跳过');
                            break;
                        }

                        const sd = cmd as ShadowDrawCommand;
                        currentPass.setPipeline(sd.pipeline);
                        currentPass.setBindGroup(0, sd.bindGroup, [sd.dynamicOffset]);
                        if (sd.skeletonBindGroup) {
                            currentPass.setBindGroup(SHADOW_BIND_GROUP_INDEX.SKELETON, sd.skeletonBindGroup);
                        }
                        if (sd.vertexBuffers && sd.vertexBuffers.length > 0) {
                            for (let slot = 0; slot < sd.vertexBuffers.length; slot++) {
                                currentPass.setVertexBuffer(slot, sd.vertexBuffers[slot]);
                            }
                        } else {
                            currentPass.setVertexBuffer(0, sd.vertexBuffer);
                        }
                        currentPass.setIndexBuffer(sd.indexBuffer, sd.indexFormat);
                        currentPass.drawIndexed(
                            sd.indexCount,
                            sd.instanceCount ?? 1,
                            sd.firstIndex ?? 0,
                            sd.baseVertex ?? 0,
                            0
                        );
                        break;
                    }
                case RENDER_COMMAND_TYPE.COMPUTE_DISPATCH:
                    // 已在 submit() 的第一段统一编码到 ComputePass
                    break;
            }
        }
        if (currentPass) currentPass.end();
        device.queue.submit([encoder.finish()]);

        // 提交后回调：回读 mapAsync 等（异常隔离，避免影响后续回调）
        if (this.postSubmitHooks.length > 0) {
            const hooks = this.postSubmitHooks.slice();
            this.postSubmitHooks.length = 0;
            for (const hook of hooks) {
                try {
                    hook();
                } catch (error) {
                    console.error('[RenderCommandQueue] postSubmit 回调失败', error);
                }
            }
        }

        // GPU 计时：提交后发起映射（跨帧保持，不随 frameReset 清除）
        try {
            this.computeTiming?.onSubmitted?.();
        } catch (error) {
            console.error('[RenderCommandQueue] computeTiming 回调失败', error);
        }
    }

    private buildPassDescriptor(renderer: Renderer, desc: RenderPassDesc): GPURenderPassDescriptor {
        if (desc.depthOnly) {
            return {
                colorAttachments: [],
                depthStencilAttachment: {
                    view: desc.depthStencilView!,
                    depthClearValue: desc.depthClearValue,
                    depthLoadOp: desc.depthLoadOp,
                    depthStoreOp: desc.depthStoreOp,
                    stencilLoadOp: undefined,
                    stencilStoreOp: undefined,
                }
            };
        }

        if (desc.colorView) {
            const colorAtt: GPURenderPassColorAttachment = {
                view: desc.colorView,
                clearValue: desc.clearColor,
                loadOp: desc.colorLoadOp,
                storeOp: desc.colorStoreOp,
            };
            let depthStencil: GPURenderPassDepthStencilAttachment | undefined;
            if (desc.depthView) {
                const depthFormat = desc.depthFormat ?? TEXTURE_FORMAT.DEPTH_24_PLUS_STENCIL_18;
                const hasStencil = depthFormat.includes('stencil');
                depthStencil = {
                    view: desc.depthView,
                    depthClearValue: desc.depthClearValue,
                    depthLoadOp: desc.depthLoadOp,
                    depthStoreOp: desc.depthStoreOp,
                    ...(hasStencil
                        ? {
                            stencilClearValue: desc.stencilClearValue,
                            stencilLoadOp: desc.stencilLoadOp,
                            stencilStoreOp: desc.stencilStoreOp,
                        }
                        : {}),
                };
            }
            return {
                colorAttachments: [colorAtt],
                depthStencilAttachment: depthStencil,
            };
        }

        const rt = desc.renderTarget;
        const raMgr = renderer.renderAttachmentManager;
        const sampleCount = raMgr.sampleCount;
        const canvasView = renderer.currentTextureView;
        let colorAtt: GPURenderPassColorAttachment;
        let depthStencil: GPURenderPassDepthStencilAttachment | undefined;
        if (rt) {
            colorAtt = rt.getColorAttachment(desc.clearColor!, desc.colorLoadOp, desc.colorStoreOp);
            depthStencil = rt.getDepthStencilAttachment(
                desc.depthClearValue,
                desc.stencilClearValue,
                desc.depthLoadOp,
                desc.depthStoreOp,
                desc.stencilLoadOp,
                desc.stencilStoreOp
            );
        } else {
            if (sampleCount > 1) {
                const msColorTex = raMgr.msaaTextureResource;
                const depthTex = raMgr.depthStencilTextureResource;
                colorAtt = {
                    view: msColorTex.getView(),
                    resolveTarget: canvasView,
                    clearValue: desc.clearColor,
                    loadOp: desc.colorLoadOp,
                    storeOp: desc.colorStoreOp
                };
                if (depthTex) {
                    depthStencil = {
                        view: depthTex.getView(),
                        depthClearValue: desc.depthClearValue,
                        depthLoadOp: desc.depthLoadOp,
                        depthStoreOp: desc.depthStoreOp,
                        stencilClearValue: desc.stencilClearValue,
                        stencilLoadOp: desc.stencilLoadOp,
                        stencilStoreOp: desc.stencilStoreOp
                    };
                }
            }
            else {
                const depthTex = raMgr.depthStencilTextureResource;
                colorAtt = {
                    view: canvasView,
                    clearValue: desc.clearColor,
                    loadOp: desc.colorLoadOp,
                    storeOp: desc.colorStoreOp
                };
                if (depthTex) {
                    depthStencil = {
                        view: depthTex.getView(),
                        depthClearValue: desc.depthClearValue,
                        depthLoadOp: desc.depthLoadOp,
                        depthStoreOp: desc.depthStoreOp,
                        stencilClearValue: desc.stencilClearValue,
                        stencilLoadOp: desc.stencilLoadOp,
                        stencilStoreOp: desc.stencilStoreOp
                    };
                }
            }
        }
        return {
            colorAttachments: [colorAtt],
            depthStencilAttachment: depthStencil
        };
    }

    private executeDraw(renderer: Renderer, pass: GPURenderPassEncoder, cmd: DrawCommand): void {
        const { geometry, material, objectData, cameraSystem, lightSystem, worldMatrix } = cmd;
        const cameraBindGroup = cameraSystem.bindGroup;
        if (cameraBindGroup !== this._boundCamera) {
            pass.setBindGroup(MATERIAL_BIND_GROUP_INDEX.CAMERA, cameraBindGroup);
            this._boundCamera = cameraBindGroup;
        }
        const lightBindGroup = lightSystem.bindGroup;
        if (lightBindGroup !== this._boundLight) {
            pass.setBindGroup(MATERIAL_BIND_GROUP_INDEX.LIGHT, lightBindGroup);
            this._boundLight = lightBindGroup;
        }
        const activePass = this._activePassDesc;
        const pipelineFormat = activePass?.colorFormat
            ?? activePass?.renderTarget?.format
            ?? this._viewport.colorTarget?.format
            ?? renderer.format!;
        const pipelineSampleCount = activePass?.sampleCount
            ?? activePass?.renderTarget?.sampleCount
            ?? (activePass?.colorView ? 1 : this._viewport.colorTarget?.sampleCount)
            ?? renderer.renderAttachmentManager.sampleCount;
        const depthOptions = activePass?.depthOptions ?? this._viewport.depthOptions;
        const shaderContext = activePass?.shaderContext ?? this._viewport.materialShaderContext;
        const depthFormat = activePass?.depthFormat
            ?? activePass?.renderTarget?.depthStencilFormat
            ?? TEXTURE_FORMAT.DEPTH_24_PLUS_STENCIL_18;
        const flipWinding = activePass?.flipWinding === true;
        const pipeline = renderer.pipelineManager.getOrCreate(
            geometry,
            material,
            pipelineFormat,
            pipelineSampleCount,
            depthOptions,
            cameraSystem.bindGroupLayout,
            lightSystem.bindGroupLayout,
            this._viewport.transformSystem.bindGroupLayout,
            shaderContext,
            depthFormat,
            flipWinding
        );
        if (!pipeline) return;
        if (pipeline !== this._lastPipeline) {
            this.stats.pipelineSwitch++;
            this._lastPipeline = pipeline;
            pass.setPipeline(pipeline);
        }
        const materialBindGroup = material.bindGroup;
        if (materialBindGroup !== this._boundMaterial) {
            pass.setBindGroup(MATERIAL_BIND_GROUP_INDEX.MATERIAL, materialBindGroup);
            this._boundMaterial = materialBindGroup;
        }
        objectData.update(worldMatrix);
        const transformBindGroup = objectData.bindGroup;
        if (transformBindGroup !== this._boundTransform) {
            pass.setBindGroup(MATERIAL_BIND_GROUP_INDEX.TRANSFORM, transformBindGroup);
            this._boundTransform = transformBindGroup;
        }
        // 模板参考值是 RenderPass 级动态状态：只在启用模板且值变化时下发
        if (material.stencilEnabled) {
            const reference = material.stencilReference;
            if (reference !== this._boundStencilRef) {
                pass.setStencilReference(reference);
                this._boundStencilRef = reference;
            }
        }
        const emptyBuf = DefaultValue.emptyUniformBuffer;
        const buffers = this._vertexBufferScratch;
        const slotCount = geometry.gatherGPUBuffers(buffers);
        for (let slot = 0; slot < slotCount; slot++) {
            pass.setVertexBuffer(slot, buffers[slot] ?? emptyBuf);
        }
        const indexInfo = geometry.indexBuffer;
        if (cmd.type === RENDER_COMMAND_TYPE.DRAW_INDEXED && indexInfo) {
            pass.setIndexBuffer(indexInfo.gpuBuffer!, indexInfo.format, 0, indexInfo.byteLength);
            const range = cmd.drawRange;
            if (range) {
                pass.drawIndexed(range.indexCount, geometry.instanceCount, range.firstIndex, range.baseVertex, 0);
            } else {
                pass.drawIndexed(indexInfo.count, geometry.instanceCount, 0, 0, 0);
            }
        } else {
            pass.draw(geometry.vertexCount, geometry.instanceCount, 0, 0);
        }
    }
}