import { ALPHA_MODE, GPU_POWER_PREFERENCE } from '../constant';
import { Viewport } from "./viewport";
import { RenderTarget, RenderTargetConfig } from './render-target';
import { RenderAttachmentManager } from "./render/render-attachment-manager";
import { PipelineManager } from "./render/pipeline-manager";
import { PassController } from "./render/pass-controller";
import { ShaderManager } from "../shader/shader-manager";
import { getGPUDevice } from './gpu-device-provider';
import { UniformArena } from './render/uniform-arena';
import { GPUBufferResource } from './resource/gpu-buffer-resource';
import { ResourceManager } from './resource/resource-manager';
import {
    ColorManagementConfig,
    DEFAULT_COLOR_MANAGEMENT,
    ResolvedColorManagementConfig,
    resolveColorManagement,
} from '../color/color-management';

/**
 * WebGPU 画布上下文快照（context + 交换链格式 + 尺寸）。
 * @group 引擎
 */
export interface WebGPUDeviceContext {
    /** Canvas 的 WebGPU 上下文。 */
    context: GPUCanvasContext;
    /** 交换链纹理格式。 */
    format: GPUTextureFormat;
    /** 逻辑尺寸（宽 / 高）。 */
    size: { width: number; height: number };
}

/**
 * 渲染器配置。
 * @group 引擎
 */
export interface RendererConfig {
    /** 目标 Canvas。 */
    canvas: HTMLCanvasElement;
    /** 是否开启 MSAA 抗锯齿，默认 true。 */
    antialias?: boolean;
    /**
     * Canvas alpha mode。
     * `Engine.Create` 未显式配置时按实际颜色模式解析：
     * LDR_SRGB / HDR / AUTO → OPAQUE。
     * 直接 `new Renderer` 时仍使用 `PREMULTIPLIED` 默认值。
     */
    alphaMode?: ALPHA_MODE;
    /** 是否启用深度缓冲，默认 true。 */
    depth?: boolean;
    /** 是否启用模板缓冲，默认 false。 */
    stencil?: boolean;
    /** GPU 功耗偏好，默认 HIGH_PERFORMANCE。 */
    powerPreference?: GPU_POWER_PREFERENCE;
    /** 设备像素比，默认 1。 */
    pixelRatio?: number;
    /** 逻辑宽度，默认 800。 */
    width?: number;
    /** 逻辑高度，默认 600。 */
    height?: number;
    /**
     * 颜色管理配置。
     * `Engine.Create` 会传入已解析值；直接 `new Renderer` 时使用默认 `AUTO`。
     */
    colorManagement?: Partial<ColorManagementConfig>;
    /** HDR（rgba16float）可用采样数；0 表示不支持。由 Engine 探测后注入。 */
    hdrSampleCount?: number;
}

/**
 * 渲染器：封装 Canvas / WebGPU 上下文、交换链、渲染附件、管线与 Pass 控制器。
 *
 * @remarks
 * 通常由 `Engine` 创建与管理，承载每帧的附件重建、后处理 uniform arena、
 * 颜色清屏令牌等基础设施；一般无需直接实例化。
 * @group 引擎
 */
export class Renderer {
    private _config: Required<RendererConfig>;
    private _colorManagement: ResolvedColorManagementConfig;
    private _hdrSampleCount: number;
    /** 渲染帧号：每次 beginFrame() 递增，供跨视口去重的 Pass 使用 */
    private _frameId = 0;
    /** 当前帧 Canvas 颜色是否已经被清屏（多视口直出 / 组级 Present） */
    private _canvasCleared = false;
    /**
     * 当前帧共享 HDR 场景目标是否已经被清屏。
     *
     * 之前两者共用同一个令牌，导致「共享场景清屏」会顺带消耗 Canvas 令牌，
     * 组级 Present 只能依赖「整屏覆盖」才正确。
     */
    private _sharedSceneCleared = false;
    /** 共享 HDR 场景目标新建/重建 → 首帧需要强制清深度 */
    private _sharedSceneNeedsInit = false;
    /** 后处理每 Pass 参数 arena */
    private _uniformArena: UniformArena | null = null;
    /** arena 的底层 uniform buffer */
    private _uniformBufferRes: GPUBufferResource | null = null;
    /** 设备是否满足动态偏移对齐要求（HDR/后处理链使用） */
    private _uniformAlignment = 256;
    private _raMgr!: RenderAttachmentManager;
    private _pipeMgr!: PipelineManager;
    private _passCtrl!: PassController;
    private _context: GPUCanvasContext | null = null;
    private _format: GPUTextureFormat | null = null;
    private _currentTextureView: GPUTextureView | null = null;
    private _currentTexture: GPUTexture | null = null;

    private _pixelRatio: number;
    private _renderWidth: number;
    private _renderHeight: number;

    constructor(config: RendererConfig) {
        this._config = {
            antialias: true,
            alphaMode: ALPHA_MODE.PREMULTIPLIED,
            depth: true,
            stencil: false,
            powerPreference: GPU_POWER_PREFERENCE.HIGH_PERFORMANCE,
            pixelRatio: 1,
            width: 800,
            height: 600,
            colorManagement: DEFAULT_COLOR_MANAGEMENT,
            hdrSampleCount: 0,
            ...config
        };

        this._colorManagement = resolveColorManagement(this._config.colorManagement);
        this._hdrSampleCount = Math.max(0, Math.floor(this._config.hdrSampleCount ?? 0));

        this._pixelRatio = this._config.pixelRatio;
        this._renderWidth = Math.floor(this._config.width * this._pixelRatio);
        this._renderHeight = Math.floor(this._config.height * this._pixelRatio);

        this._init();
    }

    private _init(): void {
        this._context = this._config.canvas.getContext("webgpu")!;
        this._format = navigator.gpu!.getPreferredCanvasFormat();
        this._context.configure({
            device: getGPUDevice(),
            format: this._format,
            alphaMode: this._config.alphaMode
        });

        ShaderManager.initialize();
        this._raMgr = new RenderAttachmentManager(this);
        this._pipeMgr = new PipelineManager();
        this._passCtrl = new PassController(this);
        this._updateCanvasSize();
        this._raMgr.rebuild(this._renderWidth, this._renderHeight);
    }

    private _updateCanvasSize(): void {
        this._config.canvas.width = this._renderWidth;
        this._config.canvas.height = this._renderHeight;
    }

    public setSize(width: number, height: number): void {
        if (width <= 0 || height <= 0) return;
        this._config.width = width;
        this._config.height = height;
        this._renderWidth = Math.round(width * this._pixelRatio);
        this._renderHeight = Math.round(height * this._pixelRatio);
        this._updateCanvasSize();
        this._raMgr.rebuild(this._renderWidth, this._renderHeight);
    }

    public setPixelRatio(ratio: number): void {
        if (ratio <= 0) return;
        this._pixelRatio = ratio;
        this.setSize(this._config.width, this._config.height);
    }

    public beginViewportRenderPass(viewport: Viewport): void {
        this._passCtrl.beginViewportRenderPass(viewport);
    }

    public endViewportRenderPass(): void {
        this._passCtrl.endViewportRenderPass();
    }

    public clearDepthAttachment(): void {
        this._passCtrl.clearDepthAttachment();
    }

    public createRenderTarget(config: RenderTargetConfig): RenderTarget {
        config.format ??= this._format!;
        config.sampleCount ??= this._raMgr.sampleCount;
        return new RenderTarget(config);
    }

    /** 每帧开始时重置颜色清屏令牌（Canvas 与共享场景目标相互独立）。 */
    public beginFrame(): void {
        this._frameId++;
        this._canvasCleared = false;
        this._sharedSceneCleared = false;
        // 后处理参数 arena：推进帧环形
        this._uniformArena?.beginFrame();
    }

    /**
     * 后处理每 Pass 参数 arena（懒创建）。
     *
     * 对齐取设备 `minUniformBufferOffsetAlignment`（默认 256）。
     */
    public get uniformArena(): UniformArena {
        if (!this._uniformArena) {
            const device = getGPUDevice();
            const alignment = Math.max(
                1,
                Math.floor(device.limits?.minUniformBufferOffsetAlignment ?? 256)
            );
            this._uniformAlignment = alignment;

            // 先建 buffer 占位，再创建 arena（arena 需要在 write 回调里用到它）
            this._uniformBufferRes = new GPUBufferResource({
                size: 48 * 1024,
                usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
            });

            const arena = new UniformArena({
                alignment,
                write: (data, byteOffset) => this._uniformBufferRes?.write(data, byteOffset),
            });
            // 按实际 capacity 调整 buffer（stride 可能因 alignment 变大）
            if (arena.capacityBytes > 48 * 1024) {
                ResourceManager.instance.release(this._uniformBufferRes);
                this._uniformBufferRes = new GPUBufferResource({
                    size: arena.capacityBytes,
                    usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
                });
            }
            this._uniformArena = arena;
        }
        return this._uniformArena;
    }

    /** arena 的底层 buffer（供 `PostPassUniforms.bind` 使用）。 */
    public get uniformBuffer(): GPUBuffer {
        this.uniformArena; // 确保已创建
        return this._uniformBufferRes!.buffer!;
    }

    /**
     * 把本帧的 uniform 暂存一次性上传（在 `queue.submit` 之前调用）。
     *
     * 多个视口会在同一帧反复调用：每次都写「已用区间」的超集，语义安全。
     */
    public flushUniforms(): void {
        this._uniformArena?.flush();
    }

    /** 申请本帧第一次 Canvas 颜色清屏；返回 true 表示本次应使用 loadOp=clear。 */
    public claimCanvasClear(): boolean {
        if (this._canvasCleared) return false;
        this._canvasCleared = true;
        return true;
    }

    /**
     * 申请本帧第一次共享 HDR 场景目标的颜色清屏。
     *
     * 与 `claimCanvasClear()` 使用**独立令牌**：
     */
    public claimSharedSceneClear(): boolean {
        if (this._sharedSceneCleared) return false;
        this._sharedSceneCleared = true;
        return true;
    }

    /** 共享 HDR 场景目标已新建/重建：首帧需要强制清深度。 */
    public markSharedSceneTargetRebuilt(): void {
        this._sharedSceneNeedsInit = true;
    }

    /** 共享场景目标是否需要强制初始化深度（只命中一次）。 */
    public consumeSharedSceneInit(): boolean {
        const needsInit = this._sharedSceneNeedsInit;
        this._sharedSceneNeedsInit = false;
        return needsInit;
    }

    /** 共享场景目标当前是否仍待初始化（诊断用）。 */
    public get sharedSceneNeedsInit(): boolean {
        return this._sharedSceneNeedsInit;
    }

    public destroy(): void {
        this.releaseGPUResources();
        this._context = null;
    }

    public releaseGPUResources(): void {
        this._pipeMgr.destroy();
        this._raMgr.destroy();
        this._passCtrl.destroy();
        // 后处理参数 arena / uniform buffer
        this._uniformArena?.destroy();
        this._uniformArena = null;
        if (this._uniformBufferRes) {
            ResourceManager.instance.release(this._uniformBufferRes);
            this._uniformBufferRes = null;
        }
        if (this._context) this._context.unconfigure();
        this._currentTextureView = null;
        this._currentTexture = null;
    }

    public get currentTextureView(): GPUTextureView {
        const tex = this._context!.getCurrentTexture();
        if (!this._currentTextureView || this._currentTexture !== tex) {
            this._currentTextureView = tex.createView();
            this._currentTexture = tex;
        }
        return this._currentTextureView;
    }

    public get format(): GPUTextureFormat | null { return this._format; }
    /**
     * 当前渲染帧号（每次 {@link beginFrame} 自增）。
     *
     * @remarks
     * 同一帧内所有视口的 Pass 读取到相同帧号，可用于跨视口去重
     * （如动态反射探针每帧只捕获一次）。
     */
    public get frameId(): number { return this._frameId; }
    /** 已解析的颜色管理配置 */
    public get colorManagement(): ResolvedColorManagementConfig { return this._colorManagement; }
    /** 是否支持 rgba16float 场景目标（0 = 不支持） */
    public get hdrSupported(): boolean { return this._hdrSampleCount > 0; }
    /** HDR 可用采样数（4 或 1；0 = 不支持） */
    public get hdrSampleCount(): number { return this._hdrSampleCount; }
    public get context(): GPUCanvasContext | null { return this._context; }
    public get renderWidth(): number { return this._config.width; }
    public get renderHeight(): number { return this._config.height; }
    public get pixelWidth(): number { return this._renderWidth; }
    public get pixelHeight(): number { return this._renderHeight; }
    public get pixelRatio(): number { return this._pixelRatio; }
    public get currentPass(): GPURenderPassEncoder | null { return this._passCtrl.currentPass; }
    public get passController(): PassController { return this._passCtrl; }
    public get renderAttachmentManager(): RenderAttachmentManager { return this._raMgr; }
    public get pipelineManager(): PipelineManager { return this._pipeMgr; }
    public get antialias(): boolean { return this._config.antialias; }
    public get depthEnabled(): boolean { return this._config.depth; }
}