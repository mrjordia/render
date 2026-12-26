import { UUIDGenerator } from '../util/uuid';
import { Nullable } from '../util/nullable';
import { Scene, FogConfig } from './scene';
import { RenderTarget } from './render-target';
import { ATTACHMENT_LOAD_OP, ATTACHMENT_STORE_OP, COMPONENT_TYPE, DEPTH_COMPARE_MODE, PASS_NAME } from '../constant';
import { AbstractCameraComponent } from '../camera/abstract-camera-component';
import { Ray } from '../math/ray';
import type { RayHit } from './raycast/ray-hit';
import type { RaycastOptions } from './raycast/raycast-options';
import { Color4 } from '../math/color4';
import { RenderPass } from './pass/render-pass';
import { Entity } from './entity';
import { RenderSystem } from './system/render-system';
import { Engine } from './engine';
import { CameraSystem } from './system/camera-system';
import { AbstractSystem } from './system/abstract-system';
import { TransformSystem } from './system/transform-system';
import { LightSystem } from './system/light-system';
import { RenderCommandQueue } from './render/render-command-queue';
import { AnimationSystem } from './system/animation-system';
import { AttachmentSystem } from './system/attachment-system';
import { ParticleSystem } from './system/particle-system';
import { GpgpuSystem } from './system/gpgpu-system';
import { ClipCapSystem } from './system/clip-cap-system';
import { AudioSourceSystem } from './system/audio-source-system';
import { resolveFog } from './system/fog-uniform';
import { HookRegistry } from './hook/hook-registry';
import { HOOK_PHASE, isEngineHookPhase } from './hook/hook-phase';
import { buildUpdateDispatch } from './hook/update-dispatch';
import type { HookDefinition, HookHandle, HookOptions } from './hook/hook-registry';
import type { HookContext } from './hook/hook-context';
import type { HookStatsSnapshot } from './hook/hook-stats';
import type { UpdateDispatchUnit } from './hook/update-dispatch';
import { COLOR_SPACE } from '../color/color-space';
import {
    COLOR_PIPELINE_MODE,
    ColorManagementConfig,
    ResolvedColorManagementConfig,
    resolveViewportColorManagement,
} from '../color/color-management';
import type { MaterialShaderContext } from '../material/material-shader-context';
import type { Renderer } from './renderer';

/**
 * 视口清屏 / 附件加载存储选项。
 * @group 引擎
 */
export interface ViewportClearOptions {
    /** 颜色附件加载操作（load / clear） */
    colorLoadOp: ATTACHMENT_LOAD_OP;
    /** 颜色附件存储操作（store / discard） */
    colorStoreOp: ATTACHMENT_STORE_OP;
    /** 深度附件加载操作 */
    depthLoadOp: ATTACHMENT_LOAD_OP;
    /** 深度附件存储操作 */
    depthStoreOp: ATTACHMENT_STORE_OP;
    /** 模板附件加载操作 */
    stencilLoadOp: ATTACHMENT_LOAD_OP;
    /** 模板附件存储操作 */
    stencilStoreOp: ATTACHMENT_STORE_OP;
    /** 清屏颜色 */
    colorClearValue: Color4;
    /** 清屏色输入空间；默认 SRGB。LDR_SRGB/HDR 按目标空间转换。 */
    colorClearColorSpace?: COLOR_SPACE;
    /** 深度清屏值 */
    depthClearValue: number;
    /** 模板清屏值 */
    stencilClearValue: number;
}

/**
 * 视口深度测试选项。
 * @group 引擎
 */
export interface ViewportDepthOptions {
    /** 是否写入深度 */
    depthWriteEnabled: boolean;
    /** 深度比较函数 */
    depthCompare: DEPTH_COMPARE_MODE;
}

/**
 * `renderingGroupId` 切换（开启新 RenderPass）时的附件加载策略。
 * 默认清深度、清模板（各渲染组互相独立）；保留模板可让模板遮罩跨组复用。
 */
export interface ViewportGroupTransitionOptions {
    /** 切换渲染组时保留深度（默认 false = 清深度） */
    preserveDepth?: boolean;
    /** 切换渲染组时保留模板（默认 false = 清模板） */
    preserveStencil?: boolean;
}

/**
 * 视口配置。
 * @group 引擎
 */
export interface ViewportConfig {
    /** 视口在画布上的 X（像素） */
    x: number;
    /** 视口在画布上的 Y（像素） */
    y: number;
    /** 视口宽度（像素） */
    width: number;
    /** 视口高度（像素） */
    height: number;
    /** 渲染的场景 */
    scene: Scene;
    /** 相机实体（其 CAMERA 组件作为该视口的相机） */
    camera: Entity;
    /** 离屏渲染目标；省略 / null 时直接渲染到 Canvas */
    renderTarget?: Nullable<RenderTarget>;
    /**
     * 最终输出 RT（可选）。
     * - 省略 / null：后处理或 HDR 输出到 Canvas
     * - 设置后：最终输出到该 RT（HDR/LDR 后处理均可）
     */
    outputTarget?: Nullable<RenderTarget>;
    /** 视口名称（调试用） */
    name?: string;
    /** 是否启用该视口的渲染，默认 true */
    enabled?: boolean;
    /** 视口排序索引（升序渲染，用于叠加顺序） */
    index?: number;
    /** 清屏 / 附件加载存储选项覆盖 */
    clearOptions?: Partial<ViewportClearOptions>;
    /** 深度测试选项覆盖 */
    depthOptions?: Partial<ViewportDepthOptions>;
    /**
     * 视口级雾覆盖：
     *  - 省略（undefined）→ 使用场景配置
     *  - null → 该视口禁用雾
     *  - FogConfig → 使用该配置
     */
    fog?: Nullable<FogConfig>;
    /** 渲染组切换时的附件加载策略（运行时可直接修改 `viewport.groupTransition`） */
    groupTransition?: ViewportGroupTransitionOptions;
    /**
     * 视口级颜色管理覆盖；省略时继承 Engine 配置。
     * `AUTO` 按设备能力解析为 HDR 或 LDR_SRGB。
     */
    colorManagement?: Partial<ColorManagementConfig>;
    /**
     * 随视口创建即注册的生命周期钩子。
     *
     * @remarks
     * 与 `viewport.addHook` 等价，只是声明式写法；设备丢失恢复时视口会按此配置重建并自动重放。
     * 引擎级相位（`FRAME_BEGIN` / `FRAME_END`）会抛错，请改用 `Engine.addHook`。
     */
    hooks?: HookDefinition[];
}

/**
 * 视口：一个「场景 + 相机 + 渲染区域」的渲染单元。
 *
 * @remarks
 * 视口拥有独立的系统集合（渲染 / 变换 / 相机 / 灯光 / 动画 / 粒子等）与 Pass 列表，
 * 由 {@link Engine} 创建与管理；支持离屏渲染目标、后处理链、视口级雾 / 颜色管理覆盖，以及射线拾取能力。
 * @group 引擎
 */
export class Viewport {
    public readonly id = UUIDGenerator.generate();
    public scene: Scene;
    public renderTarget: Nullable<RenderTarget>;
    /** 最终输出 RT；null = Canvas */
    public outputTarget: Nullable<RenderTarget>;
    public readonly name: string;
    public enabled: boolean;
    public index: number;
    public camera: Entity;
    public renderSystem: RenderSystem;
    /** 视口级雾覆盖；undefined 表示继承场景配置 */
    public fog: Nullable<FogConfig> | undefined;
    /** 视口级颜色管理覆盖；undefined 表示继承 Engine 配置 */
    private _colorManagement: Partial<ColorManagementConfig> | undefined;
    /** effectiveColorManagement 缓存（按覆盖对象引用失效） */
    private _effectiveColorManagementCache: {
        source: Partial<ColorManagementConfig> | undefined;
        value: ResolvedColorManagementConfig;
    } | null = null;
    /** 材质 shader 上下文缓存（颜色管理 + 是否直接输出到 Canvas） */
    private _materialShaderContextCache: {
        colorManagement: ResolvedColorManagementConfig;
        encodeOutput: boolean;
        value: MaterialShaderContext;
    } | null = null;
    private _sceneTarget: Nullable<RenderTarget> = null;
    /** Canvas 级共享 HDR 场景目标（多视口共享颜色/深度；Engine 拥有） */
    private _sharedSceneTarget: Nullable<RenderTarget> = null;
    /** 是否为共享场景目标的最终 OutputPass 所有者 */
    private _sharedSceneOutputOwner = false;
    /** HDR 目标创建失败后回退 LDR，避免把线性 HDR 直接写到 Canvas */
    private _sceneTargetFailed = false;
    /** 最终输出由组级 Presenter 统一执行（此时视口自身的 OutputPass 不再输出） */
    private _presentedByGroup = false;

    private _systems: AbstractSystem[] = [];
    private _lightSystem: LightSystem;
    private _transformSystem: TransformSystem;
    private _cameraSystem: CameraSystem;
    private _animationSystem: AnimationSystem;
    private _attachmentSystem: AttachmentSystem;
    private _particleSystem: ParticleSystem;
    private _audioSourceSystem: AudioSourceSystem;

    public clearOptions: ViewportClearOptions;
    public depthOptions: ViewportDepthOptions;
    /** 渲染组切换时的附件加载策略（可运行时修改，下一帧生效） */
    public groupTransition: { preserveDepth: boolean; preserveStencil: boolean };

    private _x: number;
    private _y: number;
    private _width: number;
    private _height: number;
    private _pX = 0;
    private _pY = 0;
    private _pWidth = 1;
    private _pHeight = 1;

    /** `pick` 系列复用的射线 scratch（每视口一份，跨视口查询不会互相踩） */
    private readonly _ray = new Ray();

    private _passes: RenderPass[] = [];

    /** 视口级生命周期钩子；随视口一起创建与销毁 */
    private readonly _hooks = new HookRegistry();
    /** 创建该视口的渲染器；由 `Engine` 注入，用于构建钩子上下文 */
    private readonly _renderer: Nullable<Renderer>;
    /** `UPDATE` 相位合并派发序列缓存（钩子结构或系统数量变化时重建） */
    private _updateDispatch: UpdateDispatchUnit[] | null = null;
    private _updateDispatchRevision = -1;
    private _updateDispatchSystemCount = -1;

    public readonly commandQueue: RenderCommandQueue;

    /**
     * @param config 视口配置
     * @param renderSystem 渲染系统；由 `Engine` 创建并注入
     * @param renderer 渲染器；`UPDATE` 相位合并派发与钩子上下文依赖它，省略时视口级钩子不派发
     */
    constructor(config: ViewportConfig, renderSystem: RenderSystem, renderer?: Renderer) {
        this._x = config.x;
        this._renderer = renderer ?? null;
        this._y = config.y;
        this._width = config.width;
        this._height = config.height;
        this.scene = config.scene;
        this.renderTarget = config.renderTarget ?? null;
        this.outputTarget = config.outputTarget ?? null;
        this.name = config.name ?? 'Viewport';
        this.enabled = config.enabled ?? true;
        this.index = config.index ?? 0;
        this.camera = config.camera;
        this.fog = config.fog;
        this.colorManagement = config.colorManagement;
        this.renderSystem = renderSystem;

        this._transformSystem = this.registerSystem(new TransformSystem());
        this._cameraSystem = this.registerSystem(new CameraSystem());
        this._lightSystem = this.registerSystem(new LightSystem());
        this._animationSystem = this.registerSystem(new AnimationSystem());
        this._attachmentSystem = this.registerSystem(new AttachmentSystem());
        this._particleSystem = this.registerSystem(new ParticleSystem());
        this.registerSystem(new GpgpuSystem());
        this.registerSystem(new ClipCapSystem());
        this._audioSourceSystem = this.registerSystem(new AudioSourceSystem());

        this.clearOptions = {
            colorLoadOp: ATTACHMENT_LOAD_OP.CLEAR,
            colorStoreOp: ATTACHMENT_STORE_OP.STORE,
            depthLoadOp: ATTACHMENT_LOAD_OP.CLEAR,
            depthStoreOp: ATTACHMENT_STORE_OP.STORE,
            stencilLoadOp: ATTACHMENT_LOAD_OP.CLEAR,
            stencilStoreOp: ATTACHMENT_STORE_OP.STORE,
            colorClearValue: new Color4(0.2, 0.2, 0.2, 1),
            colorClearColorSpace: COLOR_SPACE.SRGB,
            depthClearValue: 1.0,
            stencilClearValue: 0,
            ...config.clearOptions
        };

        this.depthOptions = {
            depthWriteEnabled: true,
            depthCompare: DEPTH_COMPARE_MODE.LESS,
            ...config.depthOptions
        };

        this.groupTransition = {
            preserveDepth: config.groupTransition?.preserveDepth ?? false,
            preserveStencil: config.groupTransition?.preserveStencil ?? false,
        };

        this.commandQueue = new RenderCommandQueue(this);

        if (config.hooks) {
            for (const definition of config.hooks) {
                this.addHook(definition);
            }
        }

        if (!Engine.instance) {
            throw new Error('Engine instance not found');
        }
    }

    public get x(): number { return this.renderTarget ? 0 : this._x; }
    public get y(): number { return this.renderTarget ? 0 : this._y; }
    public get width(): number { return this.renderTarget ? 1 : this._width; }
    public get height(): number { return this.renderTarget ? 1 : this._height; }

    /**
     * 场景目标内的绘制矩形。
     *
     * - 每视口独立 HDR 目标 / 用户 RenderTarget：局部坐标 `(0,0,target.size)`；
     * - Canvas 级共享 HDR 目标：使用 Canvas 绝对矩形（目标本身与 Canvas 同尺寸）；
     * - 直接写 Canvas：使用 Canvas 绝对矩形。
     */
    public get pixelX(): number {
        if (this._sharedSceneTarget) return this._pX;
        return this.colorTarget ? 0 : this._pX;
    }

    public get pixelY(): number {
        if (this._sharedSceneTarget) return this._pY;
        return this.colorTarget ? 0 : this._pY;
    }

    public get pixelWidth(): number {
        if (this._sharedSceneTarget) return this._pWidth;
        return this.colorTarget?.width ?? this._pWidth;
    }

    public get pixelHeight(): number {
        if (this._sharedSceneTarget) return this._pHeight;
        return this.colorTarget?.height ?? this._pHeight;
    }

    /**
     * Canvas 上的绝对像素矩形（最终输出使用）。
     * 与 pixelX/pixelY 分开：场景目标可能从 (0,0) 开始，但最终输出必须落在 Canvas 的视口区域。
     */
    public get canvasPixelX(): number { return this._pX; }
    public get canvasPixelY(): number { return this._pY; }
    public get canvasPixelWidth(): number { return this._pWidth; }
    public get canvasPixelHeight(): number { return this._pHeight; }

    public get lightSystem(): LightSystem { return this._lightSystem; }

    public get cameraSystem(): CameraSystem { return this._cameraSystem; }

    /** 实际生效的雾配置：视口覆盖优先，未覆盖（undefined）时回退场景配置 */
    public get effectiveFog(): Nullable<FogConfig> {
        return resolveFog(this.scene.config.fog, this.fog);
    }

    /**
     * 视口级颜色管理覆盖；undefined 表示继承 Engine 配置。
     * 运行时请整体替换对象（或调用 `invalidateColorManagement()`），
     * 原地修改字段不会自动刷新缓存。
     */
    public get colorManagement(): Partial<ColorManagementConfig> | undefined {
        return this._colorManagement;
    }

    public set colorManagement(value: Partial<ColorManagementConfig> | undefined) {
        if (this._colorManagement === value) return;
        this._colorManagement = value;
        this._effectiveColorManagementCache = null;
    }

    /** 原地修改覆盖字段后调用，使 effectiveColorManagement 重新解析。 */
    public invalidateColorManagement(): void {
        this._effectiveColorManagementCache = null;
    }

    /** 运行时曝光（EV）；等价于替换 colorManagement.exposure。 */
    public get exposure(): number {
        return this.effectiveColorManagement.exposure;
    }

    public set exposure(value: number) {
        const next = typeof value === 'number' && Number.isFinite(value) ? value : 0;
        this.colorManagement = { ...(this.colorManagement ?? {}), exposure: next };
    }

    public setExposure(value: number): this {
        this.exposure = value;
        return this;
    }

    /** 运行时最终输出 dither 开关（仅 PresentPass/最终输出使用）。 */
    public get dither(): boolean {
        return this.effectiveColorManagement.dither;
    }

    public set dither(value: boolean) {
        this.colorManagement = { ...(this.colorManagement ?? {}), dither: !!value };
    }

    public setDither(value: boolean): this {
        this.dither = value;
        return this;
    }

    /** 实际生效的颜色管理配置：Engine 默认 + 视口覆盖（按覆盖对象引用缓存）。 */
    public get effectiveColorManagement(): ResolvedColorManagementConfig {
        const cached = this._effectiveColorManagementCache;
        if (cached && cached.source === this._colorManagement) {
            return cached.value;
        }
        let value = resolveViewportColorManagement(
            Engine.instance.colorManagement,
            this._colorManagement
        );
        const renderer = Engine.instance.renderer;
        if (value.mode === COLOR_PIPELINE_MODE.AUTO) {
            value = resolveViewportColorManagement(value, {
                mode: renderer.hdrSupported ? COLOR_PIPELINE_MODE.HDR : COLOR_PIPELINE_MODE.LDR_SRGB,
            });
        }
        if (value.mode === COLOR_PIPELINE_MODE.HDR
            && (!renderer.hdrSupported || this._sceneTargetFailed)) {
            if (!value.fallbackToLdr) {
                console.warn('[Viewport] HDR 不可用且 fallbackToLdr=false，仍回退 LDR_SRGB 以避免错误输出');
            }
            value = resolveViewportColorManagement(value, {
                mode: COLOR_PIPELINE_MODE.LDR_SRGB,
            });
        }
        this._effectiveColorManagementCache = {
            source: this._colorManagement,
            value,
        };
        return value;
    }

    /** HDR 场景目标；非 HDR 模式为 null。 */
    public get sceneTarget(): Nullable<RenderTarget> {
        return this._sharedSceneTarget ?? this._sceneTarget;
    }

    /** 是否使用 Canvas 级共享 HDR 场景目标（多视口共享颜色/深度）。 */
    public get usesSharedSceneTarget(): boolean {
        return !!this._sharedSceneTarget;
    }

    /** 是否为共享场景目标最终 OutputPass 的所有者。 */
    public get sharedSceneOutputOwner(): boolean {
        return this._sharedSceneOutputOwner;
    }

    /**
     * 最终输出是否由组级 Presenter（`GroupPresenter`）统一执行。
     *
     * 为 `true` 时该视口自身的 `OutputPass` 必须跳过，
     */
    public get presentedByGroup(): boolean {
        return this._presentedByGroup;
    }

    /** 由 `Engine` 设置：该视口是否需要让出最终输出给组级 Presenter。 */
    public setGroupPresented(value: boolean): void {
        this._presentedByGroup = value;
    }

    /**
     * 当前视口是否适合进入 Canvas 级共享 HDR 场景目标。
     *
     * 共享目标需要所有 Canvas 输出视口共用同一套场景颜色/深度；
     * 有独立 RenderTarget、后处理或最终输出 RT 的视口必须保留私有路径。
     */
    public get canUseSharedHdrSceneTarget(): boolean {
        return this.effectiveColorManagement.mode === COLOR_PIPELINE_MODE.HDR
            && !this.renderTarget
            && !this.outputTarget
            && !this.hasPostProcess;
    }

    /**
     * 由 Engine 分配共享场景目标；`target = null` 表示恢复私有目标。
     * 共享目标由 Engine 拥有，Viewport 不负责销毁。
     */
    public assignSharedSceneTarget(target: Nullable<RenderTarget>, outputOwner = false): void {
        const nextOwner = !!target && outputOwner;
        if (this._sharedSceneTarget === target && this._sharedSceneOutputOwner === nextOwner) return;
        this._sharedSceneTarget = target;
        this._sharedSceneOutputOwner = nextOwner;
        if (target) {
            // 切到共享目标后不再需要私有目标，避免浪费一整块视口尺寸的显存。
            this._sceneTarget?.destroy();
            this._sceneTarget = null;
        }
        this._materialShaderContextCache = null;
    }

    /** 本次渲染实际使用的颜色目标：共享 HDR 目标 > 私有 HDR 目标 > 用户 RenderTarget。 */
    public get colorTarget(): Nullable<RenderTarget> {
        return this._sharedSceneTarget ?? this._sceneTarget ?? this.renderTarget;
    }

    /**
     * 创建/调整 HDR 场景目标（由 Engine 每帧在像素矩形同步后调用）。
     * 非 HDR 或设备不支持时释放内部目标。
     */
    public syncSceneTarget(renderer: Renderer): void {
        // 共享目标由 Engine 统一创建/调整，Viewport 不再创建私有 HDR 目标。
        if (this._sharedSceneTarget) {
            this._sceneTarget?.destroy();
            this._sceneTarget = null;
            return;
        }
        const colorManagement = this.effectiveColorManagement;
        const useHdr = colorManagement.mode === COLOR_PIPELINE_MODE.HDR
            && renderer.hdrSupported
            && !this._sceneTargetFailed;

        if (!useHdr) {
            this._sceneTarget?.destroy();
            this._sceneTarget = null;
            if (colorManagement.mode !== COLOR_PIPELINE_MODE.HDR) {
                this._sceneTargetFailed = false;
            }
            return;
        }

        // 内部 HDR 目标按视口的 Canvas 像素矩形尺寸创建/调整；
        // 不能读 this.pixelWidth，因为它此时会优先返回旧场景目标的尺寸。
        const width = this.renderTarget ? this.renderTarget.width : this._pWidth;
        const height = this.renderTarget ? this.renderTarget.height : this._pHeight;
        if (width <= 0 || height <= 0) return;

        try {
            if (!this._sceneTarget) {
                this._sceneTarget = renderer.createRenderTarget({
                    width,
                    height,
                    format: colorManagement.hdrFormat,
                    colorSpace: COLOR_SPACE.LINEAR_SRGB,
                    depthEnabled: renderer.depthEnabled,
                    sampleCount: renderer.hdrSampleCount,
                });
            } else {
                this._sceneTarget.resize(width, height);
            }
        } catch (error) {
            console.warn('[Viewport] HDR 场景目标创建失败，回退 LDR_SRGB', error);
            this._sceneTarget?.destroy();
            this._sceneTarget = null;
            this._sceneTargetFailed = true;
            this._effectiveColorManagementCache = null;
            this._materialShaderContextCache = null;
        }
    }

    /** 是否由材质直接编码最终输出（LDR 且无后处理；RT 按其 colorSpace）。 */
    public get materialEncodesOutput(): boolean {
        if (this.effectiveColorManagement.mode === COLOR_PIPELINE_MODE.HDR) return false;
        if (this.hasPostProcess) return false;
        if (this.renderTarget) {
            return this.renderTarget.colorSpace === COLOR_SPACE.SRGB;
        }
        return true;
    }

    /** 兼容旧命名。 */
    public get colorOutputToCanvas(): boolean {
        return this.materialEncodesOutput;
    }

    /** 当前场景颜色目标的数据颜色空间。 */
    public get sceneColorSpace(): COLOR_SPACE {
        if (this._sharedSceneTarget) return this._sharedSceneTarget.colorSpace;
        if (this._sceneTarget) return this._sceneTarget.colorSpace;
        if (this.hasPostProcess) return COLOR_SPACE.LINEAR_SRGB;
        return this.renderTarget?.colorSpace ?? COLOR_SPACE.SRGB;
    }

    /** 是否包含后处理 Pass（清屏/最终输出策略使用）。 */
    public get hasPostProcess(): boolean {
        return this._passes.some(pass => pass.name === PASS_NAME.POST_PROCESS);
    }

    /** 该视口是否输出到 Canvas；返回 null 表示输出到 RT。 */
    public get canvasOutputMode(): COLOR_PIPELINE_MODE | null {
        if (this.outputTarget) return null;
        if (this.renderTarget && !this.hasPostProcess) return null;
        return this.effectiveColorManagement.mode;
    }

    /** 材质生成 shader 时使用的上下文（按颜色配置与输出目标缓存）。 */
    public get materialShaderContext(): MaterialShaderContext {
        const colorManagement = this.effectiveColorManagement;
        const encodeOutput = this.materialEncodesOutput;
        const cached = this._materialShaderContextCache;
        if (cached
            && cached.colorManagement === colorManagement
            && cached.encodeOutput === encodeOutput) {
            return cached.value;
        }
        const value: MaterialShaderContext = Object.freeze({
            colorManagement,
            encodeOutput,
        });
        this._materialShaderContextCache = {
            colorManagement,
            encodeOutput,
            value,
        };
        return value;
    }

    public get transformSystem(): TransformSystem { return this._transformSystem; }

    public get animationSystem(): AnimationSystem { return this._animationSystem; }

    public get attachmentSystem(): AttachmentSystem { return this._attachmentSystem; }

    public get particleSystem(): ParticleSystem { return this._particleSystem; }

    public get audioSourceSystem(): AudioSourceSystem { return this._audioSourceSystem; }

    public get systems(): AbstractSystem[] {
        return this._systems;
    }

    private registerSystem<S extends AbstractSystem>(system: S): S {
        if (this._systems.some(s => s.type === system.type)) {
            console.warn(`系统 ${system.type} 已注册`);
            return system;
        }

        this._systems.push(system);
        this._systems.sort((a, b) => a.priority - b.priority);
        return system;
    }

    public updatePixelRect(targetWidth: number, targetHeight: number): Viewport {
        let px = Math.round(this._x * targetWidth);
        let py = Math.round(this._y * targetHeight);
        let pw = Math.round(this._width * targetWidth);
        let ph = Math.round(this._height * targetHeight);

        px = Math.max(0, px);
        py = Math.max(0, py);
        pw = Math.max(0, pw);
        ph = Math.max(0, ph);

        const maxRight = targetWidth;
        const maxBottom = targetHeight;
        const actualRight = Math.min(px + pw, maxRight);
        const actualBottom = Math.min(py + ph, maxBottom);

        pw = actualRight - px;
        ph = actualBottom - py;

        this._pX = px;
        this._pY = py;
        this._pWidth = pw;
        this._pHeight = ph;
        return this;
    }

    /**
     * 按渲染目标的设备像素尺寸刷新画布视口的像素矩形。
     * 由 Engine 在每帧收集命令前统一调用，避免 ClearPass(priority 0)
     * 读到 RenderSystem(GeometryPass 内) 上一帧写下的旧值。
     * RenderTarget 视口使用自身尺寸，不参与该计算。
     */
    public syncPixelRect(targetWidth: number, targetHeight: number): void {
        if (this.renderTarget) return;
        this.updatePixelRect(targetWidth, targetHeight);
    }

    public setAllClearMode(mode: ATTACHMENT_LOAD_OP): void {
        this.clearOptions.colorLoadOp = mode;
        this.clearOptions.depthLoadOp = mode;
        this.clearOptions.stencilLoadOp = mode;
    }

    public addPass(pass: RenderPass): this {
        for (let i = 0; i < this._passes.length; i++) {
            const existing = this._passes[i];
            if (existing.priority === pass.priority) {
                if (existing.id === pass.id) return this;
                existing.destroy();
                this._passes[i] = pass;
                return this;
            }
        }
        this._passes.push(pass);
        this._passes.sort((a, b) => a.priority - b.priority);
        return this;
    }

    /**
     * 移除指定名称的 Pass。
     * @param destroy 是否同时销毁 Pass 持有的 GPU 资源（默认 true，避免泄漏；
     *                如需移除后复用同一实例，请显式传 false）
     */
    public removePass(name: string, destroy = true): this {
        const idx = this._passes.findIndex(p => p.name === name);
        if (idx === -1) return this;
        const [removed] = this._passes.splice(idx, 1);
        if (destroy) removed.destroy();
        return this;
    }

    public get passes(): ReadonlyArray<RenderPass> { return [...this._passes]; }

    /**
     * 注册视口级生命周期钩子。
     *
     * @remarks
     * 钩子由 `Engine` 在每帧固定相位派发：`BEFORE_UPDATE` / `AFTER_UPDATE` / `BEFORE_RENDER` /
     * `AFTER_RECORD` / `AFTER_SUBMIT` 由 {@link Viewport.dispatchHooks} 直接派发；
     * `UPDATE` 相位与系统合并，由 {@link Viewport.update} 派发。
     *
     * 钩子只提供插入点，不提供替换系统或 Pass 的能力；随视口一起销毁。
     * 设备丢失恢复时视口会重建，钩子定义由 `Engine` 自动重放；回调应通过 `HookContext`
     * 访问引擎与视口，不要捕获注册时的实例引用。
     * @param options 相位、相位内顺序、名称、启用状态与回调
     * @returns 钩子句柄；可运行时切换 `enabled`，或调用 `dispose()` 注销
     * @throws 传入引擎级相位（`FRAME_BEGIN` / `FRAME_END`）时抛出
     */
    public addHook(options: HookOptions): HookHandle {
        if (isEngineHookPhase(options.phase)) {
            throw new Error(
                `[Viewport] 钩子相位 ${options.phase} 属于引擎级，请使用 Engine.addHook 注册`
            );
        }
        return this._hooks.add(options);
    }

    /**
     * 导出当前视口仍有效的钩子定义。
     *
     * @remarks
     * 设备丢失恢复时由 `Engine` 自动导出并重放到新视口；也可用于把整套钩子复制到另一个视口。
     * @returns 钩子定义列表；已注销的钩子不在其中
     */
    public exportHooks(): HookDefinition[] {
        return this._hooks.definitions();
    }

    /**
     * 派发指定相位的钩子。
     *
     * @remarks
     * 由 `Engine` 在每帧的固定阶段调用，应用层无需手动调用；
     * `UPDATE` 相位由 {@link Viewport.update} 合并派发，不经过本方法。
     * 上下文中的引用只在本次派发内有效。
     * @param phase 相位
     * @param delta 帧间隔（秒）
     * @param frameId 引擎帧号
     */
    public dispatchHooks(phase: HOOK_PHASE, delta: number, frameId: number): void {
        if (!this._renderer) return;
        this._hooks.dispatch(phase, () => this._createHookContext(delta, frameId));
    }

    /**
     * 视口级钩子运行统计快照。
     *
     * @remarks
     * 计数始终维护；耗时字段仅在 `Stats` 开启或对应钩子设置了慢钩子阈值时更新。
     * @returns 注册项总数、启用数、累计执行 / 抛错 / 跳过次数与逐项明细
     */
    public get hookStats(): HookStatsSnapshot {
        return this._hooks.snapshot();
    }

    /** 构建视口级钩子上下文；调用方需保证渲染器已注入。 */
    private _createHookContext(delta: number, frameId: number): HookContext {
        return {
            frameId,
            delta,
            engine: Engine.instance,
            viewport: this,
            scene: this.scene,
            renderer: this._renderer!,
            camera: this.camera.getComponent<AbstractCameraComponent>(COMPONENT_TYPE.CAMERA),
            queue: this.commandQueue,
        };
    }

    /**
     * 每帧更新：按优先级派发系统。
     *
     * @remarks
     * 注册了 `UPDATE` 相位钩子时，钩子与系统合并为同一有序序列派发
     * （优先级升序、同优先级系统先于钩子），可使用 `HOOK_ORDER` 锚点落在指定系统之间。
     * @param delta 帧间隔（秒）
     * @param frameId 引擎帧号；省略时按 `0` 传入钩子上下文
     */
    public update(delta: number, frameId?: number): void {
        const updateHooks = this._hooks.entries(HOOK_PHASE.UPDATE);
        if (updateHooks.length === 0) {
            this._systems.forEach(system => {
                if (system.update) {
                    system.update(delta, this.scene.rootEntities, frameId, this);
                }
            });
            return;
        }

        if (!this._updateDispatch
            || this._updateDispatchRevision !== this._hooks.revision
            || this._updateDispatchSystemCount !== this._systems.length) {
            this._updateDispatch = buildUpdateDispatch(this._systems, updateHooks);
            this._updateDispatchRevision = this._hooks.revision;
            this._updateDispatchSystemCount = this._systems.length;
        }

        const entities = this.scene.rootEntities;
        let context: HookContext | null = null;
        for (let i = 0; i < this._updateDispatch.length; i++) {
            const unit = this._updateDispatch[i];
            if (unit.system) {
                unit.system.update!(delta, entities, frameId, this);
                continue;
            }
            if (!unit.hook || !this._renderer) continue;
            if (!context) context = this._createHookContext(delta, frameId ?? 0);
            this._hooks.invoke(unit.hook, context);
        }
    }

    // ---------- 拾取（门面） ----------

    /**
     * 射线拾取（NDC 输入）：返回最近命中。
     *
     * @remarks
     * 门面方法：相机负责把 NDC 变成世界射线，`scene.raycaster` 负责查询，
     * 视口只补上点 / 线需要的屏幕上下文（画布像素高度）。
     * 判定逻辑（拓扑分发、实例枚举、精确 / 近似标记）全部位于 `core/raycast`。
     *
     * 默认按当前相机的 `layerMask` 过滤对象；可通过 `options.layerMask` 显式覆盖。
     *
     * NDC 约定见 `AbstractCameraComponent.createRay`（`x/y ∈ [-1, 1]`，**+y 向上**）。
     * @param ndcX NDC 横坐标（-1 = 视口左边缘）
     * @param ndcY NDC 纵坐标（-1 = 视口下边缘）
     * @param options 查询选项
     * @returns 最近命中；缺少相机组件或未命中时返回 `null`
     */
    public pick(ndcX: number, ndcY: number, options?: RaycastOptions): RayHit | null {
        const camera = this._cameraComponent();
        if (!camera) {
            console.warn('[Viewport] pick 需要相机组件');
            return null;
        }

        camera.createRay(ndcX, ndcY, this._ray);
        return this.scene.raycaster.pick(this._ray, this._resolvePickOptions(options, camera));
    }

    /**
     * 射线拾取（NDC 输入）：返回全部命中（默认按距离升序）。
     * @param ndcX NDC 横坐标
     * @param ndcY NDC 纵坐标
     * @param options 查询选项（`maxResults` / `sortByDistance` / `layerMask` 在此生效）
     * @param out 结果数组；省略时新建
     * @returns 命中数组（即 `out`）
     */
    public pickAll(ndcX: number, ndcY: number, options?: RaycastOptions, out: RayHit[] = []): RayHit[] {
        const camera = this._cameraComponent();
        if (!camera) {
            console.warn('[Viewport] pickAll 需要相机组件');
            return out;
        }

        camera.createRay(ndcX, ndcY, this._ray);
        return this.scene.raycaster.pickAll(this._ray, this._resolvePickOptions(options, camera), out);
    }

    /**
     * 射线拾取（画布像素输入）。
     *
     * @remarks
     * 画布像素原点在左上、`+y` 向下；NDC 的 `+y` 向上，这里做一次轴向翻转。
     * 矩形取 `canvasPixelX/Y/Width/Height`（最终输出坐标，而非场景目标的局部坐标）。
     * @param canvasX 画布像素 X
     * @param canvasY 画布像素 Y
     * @param options 查询选项
     * @returns 最近命中；视口尺寸无效 / 缺少相机 / 未命中时返回 `null`
     */
    public pickAtPixel(canvasX: number, canvasY: number, options?: RaycastOptions): RayHit | null {
        const width = this.canvasPixelWidth;
        const height = this.canvasPixelHeight;
        if (!(width > 0) || !(height > 0)) return null;

        const ndcX = ((canvasX - this.canvasPixelX) / width) * 2 - 1;
        const ndcY = 1 - ((canvasY - this.canvasPixelY) / height) * 2;
        return this.pick(ndcX, ndcY, options);
    }

    /** 取相机组件（每个视口绑定一个相机实体） */
    private _cameraComponent(): AbstractCameraComponent | null {
        return this.camera.getComponent<AbstractCameraComponent>(COMPONENT_TYPE.CAMERA);
    }

    /**
     * 合并调用方选项：补相机 `layerMask` 默认值与屏幕上下文。
     *
     * @remarks
     * 即使画布像素高度无效，也必须保留 `layerMask` 默认值，避免退化为全量查询。
     */
    private _resolvePickOptions(
        options: RaycastOptions | undefined,
        camera: AbstractCameraComponent
    ): RaycastOptions {
        const resolved: RaycastOptions = { ...(options ?? {}) };
        if (resolved.layerMask === undefined) {
            resolved.layerMask = camera.layerMask;
        }

        const pixelHeight = this.canvasPixelHeight;
        if (pixelHeight > 0 && resolved.screen === undefined) {
            resolved.screen = { camera, pixelHeight };
        }
        return resolved;
    }

    public destroy(): void {
        this._hooks.destroy();
        this._systems.forEach(sys => sys.destroy());
        this._passes.forEach(p => p.destroy?.());
        this._passes = [];
        this._sceneTarget?.destroy();
        this._sceneTarget = null;
        // 共享目标由 Engine 拥有，Viewport 只释放引用。
        this._sharedSceneTarget = null;
        this._sharedSceneOutputOwner = false;
        this._effectiveColorManagementCache = null;
        this._materialShaderContextCache = null;
    }
}