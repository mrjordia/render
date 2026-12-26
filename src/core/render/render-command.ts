import { ATTACHMENT_LOAD_OP, ATTACHMENT_STORE_OP, DEPTH_COMPARE_MODE, PASS_PRIORITY, RENDER_COMMAND_TYPE } from "../../constant";
import { RenderableGeometry } from "../../geometry/renderable-geometry";
import { AbstractMaterial } from "../../material/abstract-material";
import type { CameraBinding } from "../system/camera-system";
import { LightSystem } from "../system/light-system";
import { ObjectData } from "../system/object-data";
import { Viewport } from "../viewport";
import type { ViewportDepthOptions } from "../viewport";
import { RenderTarget } from "../render-target";
import { Matrix44 } from "../../math/matrix44";
import { Nullable } from "../../util/nullable";
import type { MaterialShaderContext } from "../../material/material-shader-context";

/**
 * RenderPass 描述：颜色 / 深度模板附件、加载存储操作、视口矩形与深度状态。
 * @group 渲染管
 */
export interface RenderPassDesc {
    renderTarget: Nullable<RenderTarget>;
    colorLoadOp: ATTACHMENT_LOAD_OP;
    colorStoreOp: ATTACHMENT_STORE_OP;
    depthLoadOp: ATTACHMENT_LOAD_OP;
    depthStoreOp: ATTACHMENT_STORE_OP;
    stencilLoadOp: ATTACHMENT_LOAD_OP;
    stencilStoreOp: ATTACHMENT_STORE_OP;
    clearColor: GPUColor;
    depthClearValue: number;
    stencilClearValue: number;
    depthWrite: boolean;
    depthCompare: DEPTH_COMPARE_MODE;
    viewportX: number;
    viewportY: number;
    viewportW: number;
    viewportH: number;
    attachmentWidth?: number;
    attachmentHeight?: number;
    depthOnly: boolean;
    depthStencilView: Nullable<GPUTextureView>

    /**
     * 离线捕获颜色附件视图（优先于 `renderTarget`）。
     * 与 `renderTarget` 互斥；用于反射探针 cube 面等自定义目标。
     */
    colorView?: Nullable<GPUTextureView>;
    /** 离线捕获颜色附件格式；用于推导材质管线目标格式。 */
    colorFormat?: GPUTextureFormat;
    /** 离线捕获颜色附件采样数；使用 `colorView` 时默认 1。 */
    sampleCount?: number;
    /** 离线捕获深度附件视图（非 depthOnly 路径，配合 `colorView` 使用）。 */
    depthView?: Nullable<GPUTextureView>;
    /** 离线捕获深度附件格式；用于管线深度状态，默认 `depth24plus-stencil8`。 */
    depthFormat?: GPUTextureFormat;
    /** 当前 pass 的材质 shader 上下文覆盖（离线捕获可指定线性输出上下文）。 */
    shaderContext?: MaterialShaderContext;
    /** 当前离线 pass 的深度状态覆盖；省略时沿用主视口 `depthOptions`。 */
    depthOptions?: ViewportDepthOptions;
    /**
     * 是否翻转正反面剔除方向；用于镜像视图（如反射探针 cube 面）离线捕获。
     * 省略或 false 时沿用材质默认 `side` 语义。
     */
    flipWinding?: boolean;
}

/**
 * 绘制命令：几何 + 材质 + 变换 + 相机 / 灯光系统，供队列排序后编码为 draw。
 *
 * @remarks
 * **多材质子网格契约**
 * 可选 `subMeshIndex?` 用于排序 tie-breaker，`drawRange?: { firstIndex; indexCount; baseVertex }`
 * 用于索引范围绘制。
 * 存在 `drawRange` 时编码为
 * `drawIndexed(drawRange.indexCount, instanceCount, drawRange.firstIndex, drawRange.baseVertex, 0)`，
 * 且 `RenderFrameStats.totalTriangles` / draw call 统计按范围计算；缺省时保持整几何体绘制。
 * @group 渲染管
 */
export interface DrawCommand {
    type: RENDER_COMMAND_TYPE.DRAW | RENDER_COMMAND_TYPE.DRAW_INDEXED;
    passPriority: PASS_PRIORITY;
    renderingGroupId: number;
    /**
     * 绘制顺序（= 组件 renderOrder + 材质 renderOrder）。
     * 作为排序的首关键字，用于多趟绘制（模板 mask → 封口 → 正常物体）；
     * 缺省/0 时与旧排序完全一致。
     */
    sortOrder?: number;
    viewZ: number;
    geometry: RenderableGeometry;
    material: AbstractMaterial;
    objectData: ObjectData;
    /** 相机绑定提供者：主相机或捕获槽位（共享布局、独立 UBO）。 */
    cameraSystem: CameraBinding;
    lightSystem: LightSystem;
    viewport: Viewport;
    worldMatrix: Matrix44;
    /** 子网格下标（`geometry.subMeshes` 下标；整几何体绘制时省略），用作排序稳定 tie-breaker。 */
    subMeshIndex?: number;
    /** 子网格索引绘制范围；省略时绘制整几何体。 */
    drawRange?: {
        readonly firstIndex: number;
        readonly indexCount: number;
        readonly baseVertex: number;
    };
}

/**
 * RenderPass 控制命令（开始 / 结束 / 深度清屏）。
 * @group 渲染管
 */
export interface RenderPassControlCommand {
    type: RENDER_COMMAND_TYPE.BEGIN_RENDER_PASS | RENDER_COMMAND_TYPE.END_RENDER_PASS | RENDER_COMMAND_TYPE.CLEAR_DEPTH;
    passPriority: PASS_PRIORITY;
    desc: RenderPassDesc;
    viewport: Viewport;
    isOfflinePass?: boolean;
}

/**
 * Blit 命令（后处理 / 屏幕拷贝）：把源纹理绘制到目标视图。
 * @group 渲染管
 */
export interface BlitCommand {
    type: RENDER_COMMAND_TYPE.POST_BLIT | RENDER_COMMAND_TYPE.COPY_SCREEN;
    passPriority: PASS_PRIORITY;
    srcView: GPUTextureView;
    dstView: GPUTextureView;
    pipeline: GPURenderPipeline;
    bindGroup: GPUBindGroup;
    viewport: Viewport;
    /** 目标矩形；省略时覆盖整个附件（后处理内部 RT 使用） */
    viewportX?: number;
    viewportY?: number;
    viewportW?: number;
    viewportH?: number;
    /** 默认 clear；多视口 Present 时后续视口使用 load */
    loadOp?: GPULoadOp;
    clearValue?: GPUColor;
    /** Pass 级 GPU 计时（`timestamp-query`）；省略则不写时间戳 */
    timestampWrites?: GPURenderPassTimestampWrites;
    /**
     * 动态偏移（`hasDynamicOffset` 的绑定）。
     *
     * 用于 `UniformArena` 的每 Pass 槽位：同一 bind group layout + 同一 buffer
     */
    dynamicOffsets?: number[];
}

/**
 * 绑定管线命令（原始命令）。
 * @group 渲染管
 */
export interface BindPipelineCommand {
    type: RENDER_COMMAND_TYPE.BIND_PIPELINE;
    pipeline: GPURenderPipeline;
}

/**
 *
 * 与 `BlitCommand`（POST_BLIT）的关键差异：**不接管 pass 生命周期**。
 * `POST_BLIT` 会 `currentPass.end()` 后自开一个无深度的 pass，若插在
 * ClearPass 与 GeometryPass 之间，会让后续几何的 DRAW 落在 pass 之外；
 * 本命令只在既有 pass 里 setPipeline / setBindGroup / draw(3)。
 */
export interface FullscreenDrawCommand {
    type: RENDER_COMMAND_TYPE.FULLSCREEN_DRAW;
    passPriority: PASS_PRIORITY;
    pipeline: GPURenderPipeline;
    bindGroup: GPUBindGroup;
    /** 默认 0 */
    bindGroupIndex?: number;
    dynamicOffsets?: number[];
    /** 目标矩形；省略 = 整个附件（由当前 pass 的 viewport 决定） */
    viewportX?: number;
    viewportY?: number;
    viewportW?: number;
    viewportH?: number;
}

/**
 * 绑定 BindGroup 命令（原始命令，支持动态偏移）。
 * @group 渲染管
 */
export interface BindGroupCommand {
    type: RENDER_COMMAND_TYPE.BIND_GROUP;
    bindGroup: GPUBindGroup;
    index: number;
    dynamicOffsets: number[];
}

/**
 * 设置顶点缓冲命令（原始命令）。
 * @group 渲染管
 */
export interface SetVertexBufferCommand {
    type: RENDER_COMMAND_TYPE.SET_VERTEX_BUFFER;
    buffer: GPUBuffer;
    offset: number;
    size?: number;
    slot: number;
}

/**
 * 设置索引缓冲命令（原始命令）。
 * @group 渲染管
 */
export interface SetIndexBufferCommand {
    type: RENDER_COMMAND_TYPE.SET_INDEX_BUFFER;
    buffer: GPUBuffer;
    format: GPUIndexFormat;
    offset: number;
    size?: number;
}

/**
 * 底层非索引 draw 命令。
 * @group 渲染管
 */
export interface DrawRawCommand {
    type: RENDER_COMMAND_TYPE.DRAW_RAW;
    vertexCount: number;
    instanceCount: number;
    firstVertex: number;
    firstInstance: number;
}

/**
 * 底层索引 draw 命令。
 * @group 渲染管
 */
export interface DrawIndexedRawCommand {
    type: RENDER_COMMAND_TYPE.DRAW_INDEXED_RAW;
    indexCount: number;
    instanceCount: number;
    firstIndex: number;
    baseVertex: number;
    firstInstance: number;
}

/**
 * 阴影绘制命令（阴影 Pass 使用，绑定阴影管线与骨骼调色板）。
 *
 * @remarks
 * **多材质子网格**：可选 `firstIndex?`、`baseVertex?` 传给阴影 `drawIndexed`（缺省 0 保持旧行为）；
 * `indexCount` 表示实际绘制范围索引数量。全部子网格使用标准阴影时仍只提交一次完整范围绘制；
 * 存在自定义阴影材质时按子网格拆分。
 * @group 渲染管
 */
export interface ShadowDrawCommand {
    type: RENDER_COMMAND_TYPE.SHADOW_DRAW;
    pipeline: GPURenderPipeline;
    bindGroup: GPUBindGroup;
    dynamicOffset: number;
    vertexBuffer: GPUBuffer;
    indexBuffer: GPUBuffer;
    indexFormat: GPUIndexFormat;
    indexCount: number;
    /** 子网格索引起始下标（元素下标，缺省 0） */
    firstIndex?: number;
    /** 子网格 `drawIndexed` 的 `baseVertex`（缺省 0） */
    baseVertex?: number;
    skeletonBindGroup?: GPUBindGroup;
    vertexBuffers?: GPUBuffer[];
    /** 实例数量；未设置时按 1 处理 */
    instanceCount?: number;
}

/**
 * GPU 计算分发命令。
 * 该命令不进入 RenderPass，而是在 `submit()` 中先于所有渲染命令编码到 ComputePass。
 */
export interface ComputeDispatchCommand {
    type: RENDER_COMMAND_TYPE.COMPUTE_DISPATCH;
    passPriority: PASS_PRIORITY;
    pipeline: GPUComputePipeline;
    /** 单绑定组快捷方式（`@group(0)`），与 `bindGroups` 可并存 */
    bindGroup?: GPUBindGroup;
    bindGroupIndex?: number;
    /** 动态偏移（与 `bindGroup` 配合） */
    dynamicOffsets?: readonly number[];
    /** 多绑定组（按 `group` 升序编码） */
    bindGroups?: ReadonlyArray<{ group: number; bindGroup: GPUBindGroup; dynamicOffsets?: readonly number[] }>;
    /** 固定 dispatch 规模（与 `indirect` 二选一） */
    workgroupCountX?: number;
    workgroupCountY?: number;
    workgroupCountZ?: number;
    /** 间接 dispatch 参数（`dispatchWorkgroupsIndirect`） */
    indirect?: { buffer: GPUBuffer; offset?: number };
    /** 调试标签（`pushDebugGroup` 预留） */
    label?: string;
    viewport: Viewport;
}

/**
 * 缓冲拷贝命令（回读暂存）。
 * 与 compute 一同先于渲染编码，保证读到本帧计算结果。
 */
export interface BufferCopyCommand {
    type: RENDER_COMMAND_TYPE.BUFFER_COPY;
    passPriority: PASS_PRIORITY;
    source: GPUBuffer;
    destination: GPUBuffer;
    sourceOffset: number;
    destinationOffset: number;
    size: number;
    label?: string;
    viewport: Viewport;
}

/** 渲染命令的联合类型（命令队列可混合装填的各类命令）。 */
export type RenderCommand = DrawCommand | RenderPassControlCommand | BlitCommand | FullscreenDrawCommand | BindPipelineCommand |
    BindGroupCommand | SetVertexBufferCommand | SetIndexBufferCommand | DrawRawCommand | DrawIndexedRawCommand |
    ShadowDrawCommand | ComputeDispatchCommand | BufferCopyCommand;

/**
 * 单帧渲染统计（draw call / 三角形数 / Pass 数 / 管线与 RT 切换 / 计算与拷贝次数）。
 * @group 渲染管
 */
export class RenderFrameStats {
    public drawCall = 0;
    public indexedDrawCall = 0;
    public totalTriangles = 0;
    public passCount = 0;
    public pipelineSwitch = 0;
    public rtSwitch = 0;
    /** 每帧 ComputePass 中的 dispatch 次数 */
    public computeDispatch = 0;
    /** 每帧缓冲拷贝次数（回读暂存等） */
    public bufferCopy = 0;

    public reset(): void {
        this.drawCall = 0;
        this.indexedDrawCall = 0;
        this.totalTriangles = 0;
        this.passCount = 0;
        this.pipelineSwitch = 0;
        this.rtSwitch = 0;
        this.computeDispatch = 0;
        this.bufferCopy = 0;
    }
}