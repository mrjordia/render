import { UUIDGenerator } from '../util/uuid';
import { Nullable } from '../util/nullable';
import { Renderer, RendererConfig } from './renderer';
import { RenderTarget } from './render-target';
import { RenderSystem } from './system/render-system';
import { Viewport, ViewportConfig } from './viewport';
import { EnvironmentRegistry } from '../environment/environment-registry';
import { FrameDriver, RafFrameDriver } from './frame-driver';
import { UUID_MODE } from '../constant';
import { COMPONENT_TYPE } from '../constant';
import type { AbstractCameraComponent } from '../camera/abstract-camera-component';
import { ClearPass } from './pass/clear-pass';
import { GeometryPass } from './pass/geometry-pass';
import { GpgpuPass } from './pass/gpgpu-pass';
import { ParticleComputePass } from './pass/particle-compute-pass';
import { ResourceManager } from './resource/resource-manager';
import { GPUTexturePool } from './render/gpu-texture-pool';
import { Stats } from '../util/stats';
import { DefaultValue } from '../default-value';
import { TextureManager } from '../texture/texture-manager';
import { TextureSamplerCache } from '../texture/sampler-cache';
import { ShadowPass } from './pass/shadow-pass';
import { SkyboxPass } from './pass/skybox-pass';
import { ReflectionProbePass } from './pass/reflection-probe-pass';
import { OutputPass } from './pass/output-pass';
import { ShadowTaskCollector } from './render/shadow-task-collector';
import { AbstractMaterial } from '../material/abstract-material';
import { setGPUDeviceProvider } from './gpu-device-provider';
import {
    COLOR_SCOPE,
    MultiviewPlan,
    RenderViewPlan,
    SHARE_FALLBACK_REASON,
    buildMultiviewPlanKey,
    computeMultiviewPlan,
} from './render/multiview-plan';
import { GroupPresenter } from './render/group-presenter';
import { CanvasGroup, CanvasGroupStatus } from './render/canvas-group';
import {
    FrameGraphStatsSnapshot,
    emptyFrameGraphStats,
    mergeFrameGraphStats,
} from './frame-graph/frame-graph-stats';
import { PostChainPass } from './pass/post-chain-pass';
import { AudioSystem } from '../audio/audio-system';
import { AudioLifecycleBinding } from '../audio/audio-lifecycle-binding';
import type { EngineAudioConfig } from '../audio/audio-types';
import { HOOK_PHASE, isViewportHookPhase } from './hook/hook-phase';
import { HookRegistry } from './hook/hook-registry';
import type { HookHandle, HookOptions } from './hook/hook-registry';
import type { HookContext } from './hook/hook-context';
import type { HookStatsSnapshot } from './hook/hook-stats';
import {
    MultiviewConfig,
    ResolvedMultiviewConfig,
    isPartialShareRequested,
    resolveMultiviewConfig,
} from './render/multiview-config';
import {
    COLOR_PIPELINE_MODE,
    ColorManagementConfig,
    DEFAULT_COLOR_MANAGEMENT,
    ResolvedColorManagementConfig,
    resolveCanvasAlphaMode,
    resolveColorManagement,
} from '../color/color-management';

/**
 * 运行时限额（可选）。
 * 说明：`MAX_LIGHTS` / `MAX_BONES` 已编入 WGSL 常量与 UBO 布局，
 * 属于编译期上限，不在此处开放；这里只开放"不影响 shader 拓扑"的项。
 */
export interface EngineLimits {
    /** 阴影图分辨率（像素），默认 1024，会被钳制到 [64, 4096] */
    shadowMapSize?: number;
    /** GPU 纹理池预算（MB），默认 128 */
    texturePoolSizeInMB?: number;
}

/**
 * 引擎配置。
 * @group 引擎
 */
export interface EngineConfig {
    /** 唯一 ID 生成模式，默认 `PERFORMANCE` */
    UUIDMode?: UUID_MODE;
    /** 渲染器配置（canvas 等）。 */
    renderer: RendererConfig;
    /** 纹理池预算（MB）；等价于 limits.texturePoolSizeInMB，保留以兼容旧调用 */
    texturePoolSizeInMB?: number;
    limits?: EngineLimits;
    /**
     * 颜色管理 / HDR / 色调映射配置。
     * 默认 `AUTO`：支持 HDR 时使用内部 rgba16float 场景目标 + OutputPass，否则回退 LDR_SRGB。
     */
    colorManagement?: Partial<ColorManagementConfig>;
    /**
     * 多视口资源策略（组级）。
     *
     * - `resourceMode: 'auto'`（默认）：按条件自动推导共享 / 私有；
     * - `'shared'`：请求共享，条件不满足时回退私有并记录原因；
     * - `'private'`：强制每视口独立目标；
     * - `sharedColor` / `sharedDepth`：首期仅支持同时为 `true`，
     *   否则回退全私有并记录 `partial-share-unsupported`。
     */
    multiview?: Partial<MultiviewConfig>;
    /**
     * 需要申请的 WebGPU 特性（如 `'timestamp-query'`）。
     * 省略时不申请任何特性；适配器不支持时 `requestDevice` 会拒绝，
     * 由 `Engine.Create` 的调用方处理。
     */
    requiredFeatures?: GPUFeatureName[];
    /**
     * 需要申请的设备限额（键名见 `GPUDevice.limits`）。
     * 省略时使用规范默认值；首期迭代求解的规模在默认限额内，
     */
    requiredLimits?: Record<string, number>;
    /**
     * 默认帧驱动（自动循环的调度载体）。
     *
     * @remarks
     * 省略时使用内置 {@link RafFrameDriver}（`requestAnimationFrame`）。
     * 传入后由 `start()` 在未显式指定驱动时使用；手动 {@link Engine.tick} 不依赖它。
     *
     * 设备丢失恢复时会沿用同一配置并重新 `start()`，因此传入的驱动必须可被重复
     * `start()` / `stop()`；若驱动绑定一次性资源（如 WebXR session），请不要放在这里，
     * 而是在 `EngineLifecycleListener.onDeviceRestored` 中重新 `start(newDriver)`。
     */
    frameDriver?: FrameDriver;
    /**
     * 自动循环单帧间隔上限（秒）。
     *
     * @remarks
     * 仅约束 `start()` / 帧驱动计算出的帧间隔，用于避免切后台恢复、断点或卡顿时出现
     * 巨大 delta；超过上限时按该值推进，时间戳回退（负间隔）按 0 处理。
     * 手动 {@link Engine.tick} 的 `deltaSeconds` 由调用方自行控制，不受此限制。
     * 省略或非法值表示不限制（默认，保持原始间隔）。
     */
    maxDeltaSeconds?: number;
    /**
     * 音频系统与生命周期联动配置。
     *
     * @remarks
     * 创建时注入 `AudioSystem.configure()`（不会主动创建 AudioContext）；
     * 支持随 `Engine.start()` / `stop()` / `destroy()` 暂停 / 恢复 / 关闭音频上下文，
     * 以及可选的页面隐藏自动 suspend。音频实际解锁仍需在用户手势中调用
     * `AudioSystem.instance.unlock()`（浏览器自动播放策略）。
     */
    audio?: EngineAudioConfig;
}

/**
 * 引擎时钟快照（只读副本）。
 * @group 引擎
 */
export interface EngineClock {
    /** 当前帧间隔（秒）。 */
    delta: number;
    /** 累计运行时间（秒）。 */
    elapsed: number;
    /** 最近一次时间戳（毫秒）。 */
    lastTime: number;
}

/**
 * 引擎生命周期监听器（设备丢失 / 恢复 / 销毁）。
 * @group 引擎
 */
export interface EngineLifecycleListener {
    /**
     * GPU 设备丢失时回调。
     *
     * @remarks
     * 回调时自动渲染循环已停止（活动帧驱动已调用 `stop()`）；旧引擎实例随后被重建。
     */
    onDeviceLost?(): void;
    /**
     * GPU 设备恢复后回调。
     *
     * @remarks
     * 新引擎实例已重建视口、帧钩子与视口钩子；若旧引擎在设备丢失前处于自动运行状态，
     * 已按 `EngineConfig.frameDriver`（或默认 RAF）重新 `start()`，否则保持停止
     * （例如手动 `tick()` 驱动时可直接对新实例继续手动推进）。
     *
     * 通过 `start(driver)` 运行时传入的驱动不会跨设备恢复保留；若驱动绑定一次性资源
     * （如 WebXR session），请在此回调中按需调用 `engine.stop()` 后重新
     * `engine.start(newDriver)`。
     */
    onDeviceRestored?(): void;
    /** 引擎销毁时回调。 */
    onDestroy?(): void;
}

/**
 * 多视口诊断统计。
 *
 * 汇总「组状态 + 计划结果 + 计划器缓存 + 显存估算」，
 * 用于调试面板、日志与性能基线。
 */
export interface MultiviewStats {
    /** Canvas 组 id（`sharedGroupId`）。 */
    groupId: string;
    /** 当前是否持有共享场景目标。 */
    shared: boolean;
    /** 未共享的原因；已共享为 `none`。 */
    fallbackReason: SHARE_FALLBACK_REASON;
    /** 实际生效的颜色作用域。 */
    colorScope: COLOR_SCOPE;
    /** 请求的颜色作用域。 */
    requestedColorScope: COLOR_SCOPE;
    /** 共享参与者数量。 */
    participantCount: number;
    /** 提供输出参数的视口。 */
    presentOwnerId: string | null;
    /** 组级输出的执行时机。 */
    presentAfterViewportId: string | null;
    /** 共享目标创建/重建次数。 */
    revision: number;
    /** 颜色附件显存估算（字节，含 MSAA）。 */
    colorBytes: number;
    /** 深度附件显存估算（字节，含 MSAA）。 */
    depthBytes: number;
    /** 合计显存估算（字节）。 */
    totalBytes: number;
    /** 计划器累计执行次数。 */
    plannerRuns: number;
    /** 计划器累计命中缓存（跳过重算）的帧数。 */
    plannerCacheHits: number;
    /** 本帧是否执行了组级输出。 */
    presentedThisFrame: boolean;
}

/**
 * WebGPU 渲染引擎入口（单例）。
 *
 * @remarks
 * 通过 {@link Engine.Create} 异步创建；负责 GPU 设备 / 适配器生命周期、视口管理、
 * 多视口共享 HDR 场景目标调度、颜色管理解析与每帧驱动（`start` / `stop` / `tick`）。
 * 同一时刻仅存在一个实例；设备丢失会自动重建并恢复视口。
 *
 * 帧调度可替换：默认 `start()` 使用 `requestAnimationFrame`，可通过
 * `EngineConfig.frameDriver` 或 `start(driver)` 注入自定义驱动；需要完全手动控制时
 * 停止自动循环后调用 {@link Engine.tick} 单帧推进。
 *
 * @example
 * ```ts
 * const engine = await Engine.Create({ renderer: { canvas } });
 * engine.addViewport({ x: 0, y: 0, width: canvas.clientWidth, height: canvas.clientHeight, scene, camera });
 * engine.start();
 * ```
 * @group 引擎
 */
export class Engine {
    private static _instance: Nullable<Engine> = null;
    private static _adapter: Nullable<GPUAdapter> = null;
    private static _device: Nullable<GPUDevice> = null;
    private static readonly _lifecycleListeners = new Set<EngineLifecycleListener>();
    public readonly renderer: Renderer;
    private _viewports: Viewport[] = [];
    private _isRunning = false;
    private _clock: EngineClock = { delta: 0, elapsed: 0, lastTime: 0 };
    /** 默认帧驱动（构造时确定，未注入则使用 RAF） */
    private readonly _defaultFrameDriver: FrameDriver;
    /** 当前自动循环使用的驱动；未运行时为 null */
    private _activeDriver: Nullable<FrameDriver> = null;
    /** 是否正在执行单帧管线（防 tick 重入 / 驱动回调重入） */
    private _isTicking = false;
    /** 自动循环单帧最大 delta（秒）；null 表示不限制 */
    private readonly _maxDeltaSeconds: number | null;
    /** 自动循环运行中调用 tick 被忽略的告警只输出一次 */
    private _warnedTickWhileRunning = false;
    /** tick 重入被忽略的告警只输出一次 */
    private _warnedTickReentry = false;
    /** 单调递增的渲染帧号，供系统做跨 Viewport 去重 */
    private _frameId = 0;
    /** Canvas 级资源组（共享目标所有权 + 组级输出） */
    private readonly _canvasGroup = new CanvasGroup();
    /** 引擎级生命周期钩子（`FRAME_BEGIN` / `FRAME_END`） */
    private readonly _frameHooks = new HookRegistry();
    /** 最近一次多视口计划（诊断用；决策逻辑本身由 `computeMultiviewPlan` 纯函数产出） */
    private _multiviewPlan: MultiviewPlan | null = null;
    /** 组级最终输出（由 CanvasGroup 持有） */
    private get _groupPresenter(): GroupPresenter {
        return this._canvasGroup.presenter;
    }
    /** 同一 Canvas 混合颜色模式只告警一次 */
    private _warnedMixedCanvasModes = false;
    /** 显式请求共享但条件不满足，只告警一次 */
    private _warnedSharedUnavailable = false;
    /** 请求了颜色/深度分离的部分共享，只告警一次 */
    private _warnedPartialShare = false;
    /** 颜色作用域为视图级导致无法共享，只告警一次 */
    private _warnedColorScopeView = false;
    /** 多视口资源策略（组级，已解析） */
    private readonly _multiviewConfig: ResolvedMultiviewConfig;
    /** 上一次计划输入摘要（null 表示需要重算） */
    private _multiviewPlanKey: string | null = null;
    /** 计划器累计执行次数 */
    private _plannerRuns = 0;
    /** 计划器累计命中缓存（跳过重算）的帧数 */
    private _plannerCacheHits = 0;
    private static _restoreConfig: EngineConfig | null = null;
    /** 新视口默认阴影图分辨率；null 表示使用 LightSystem 自身默认值 */
    private readonly _shadowMapSize: number | null;
    /** 已解析的颜色管理配置（实际生效模式） */
    private readonly _colorManagement: ResolvedColorManagementConfig;
    /** 调用方请求的颜色管理配置（可能为 AUTO/HDR） */
    private readonly _requestedColorManagement: ResolvedColorManagementConfig;
    /** 音频系统生命周期绑定（start / stop / destroy / visibility） */
    private readonly _audioBinding: AudioLifecycleBinding;

    public static onDeviceLost: (() => void) | null = null;
    public static onDeviceRestored: (() => void) | null = null;
    public readonly id = UUIDGenerator.generate();

    /** 注册生命周期监听；返回注销函数。 */
    public static addLifecycleListener(listener: EngineLifecycleListener): () => void {
        Engine._lifecycleListeners.add(listener);
        return () => Engine._lifecycleListeners.delete(listener);
    }

    private static _emitLifecycle(
        phase: 'onDeviceLost' | 'onDeviceRestored' | 'onDestroy'
    ): void {
        for (const listener of Array.from(Engine._lifecycleListeners)) {
            try {
                listener[phase]?.();
            } catch (error) {
                console.error(`[Engine] lifecycle ${phase} 失败`, error);
            }
        }
    }

    public static forceDeviceLost(): void {
        if (Engine._device) Engine._device.destroy();
    }

    private static _listenDeviceLost(): void {
        Engine._device?.lost.then(async (info) => {
            console.warn("GPU设备丢失:", info);
            await Engine._handleDeviceLost();
        });
    }

    private static async _handleDeviceLost(): Promise<void> {
        const inst = Engine._instance;
        if (!inst) return;

        // 记录是否处于自动循环：手动 tick 模式下恢复后不应擅自启动 RAF 循环
        const wasRunning = inst.isRunning;
        inst.stop();
        inst._audioBinding.dispose();
        Engine._emitLifecycle('onDeviceLost');
        Engine.onDeviceLost?.();

        // 保存 viewport 配置，并先销毁旧 viewport 的系统/资源，
        // 避免重建时把旧设备资源再次加入 ResourceManager。
        const viewportConfigs = inst._viewports.map(vp => ({
            x: vp.x,
            y: vp.y,
            width: vp.width,
            height: vp.height,
            scene: vp.scene,
            camera: vp.camera,
            fog: vp.fog,
            renderTarget: vp.renderTarget,
            outputTarget: vp.outputTarget,
            colorManagement: vp.colorManagement,
            enabled: vp.enabled,
            index: vp.index,
            name: vp.name,
            clearOptions: vp.clearOptions,
            depthOptions: vp.depthOptions,
            hooks: vp.exportHooks(),
        }));
        const frameHookDefinitions = inst._frameHooks.definitions();
        inst._viewports.forEach(vp => vp.destroy());
        inst._releaseSharedCanvasSceneTarget();

        DefaultValue.destroy();
        TextureManager.instance.onDeviceLost();
        inst.releaseGPUResources();
        Engine._instance = null;
        await new Promise(resolve => setTimeout(resolve, 500));

        try {
            const newEngine = await Engine.Create(Engine._restoreConfig!);

            // 新设备创建完成后统一重建 GPU 资源，再重建材质 BindGroup/UBO
            await ResourceManager.instance.recreateAll();
            AbstractMaterial.recreateAll();

            viewportConfigs.forEach(config => newEngine.addViewport(config));
            for (const definition of frameHookDefinitions) {
                newEngine.addHook(definition);
            }
            // 恢复后的新引擎使用 EngineConfig.frameDriver（或默认 RAF）；
            // 运行时 start(driver) 的覆盖不跨设备恢复保留，需要时由 onDeviceRestored 重新接管。
            if (wasRunning) {
                newEngine.start();
            }
            Engine._emitLifecycle('onDeviceRestored');
            Engine.onDeviceRestored?.();
            console.info("GPU设备已恢复");
        } catch (e) {
            console.error("GPU设备恢复失败:", e);
        }
    }

    public static async Create(config: EngineConfig): Promise<Engine> {
        Engine._restoreConfig = config;
        if (config.audio) {
            AudioSystem.instance.configure(config.audio);
        }
        const adapter = await navigator.gpu?.requestAdapter({
            powerPreference: config.renderer.powerPreference
        });
        if (!adapter) throw new Error("不支持WebGPU");
        // lib.dom 与 @webgpu/types 同时声明了 GPUAdapter（brand 不一致），此处按 webgpu 类型对齐
        Engine._adapter = adapter as unknown as GPUAdapter;

        const deviceDescriptor: GPUDeviceDescriptor = {};
        if (config.requiredFeatures) deviceDescriptor.requiredFeatures = config.requiredFeatures;
        if (config.requiredLimits) deviceDescriptor.requiredLimits = config.requiredLimits;
        const device = (await adapter.requestDevice(deviceDescriptor)) as unknown as GPUDevice;
        if (!device) throw new Error("无法获取GPU设备");
        device.label = UUIDGenerator.generate();
        Engine._device = device;
        Engine._listenDeviceLost();
        // 注入设备访问边界：下层模块通过 getGPUDevice() 取设备，不再 import Engine
        setGPUDeviceProvider(() => Engine.device);
        const hdrSampleCount = await Engine._probeHdrSampleCount(device);

        UUIDGenerator.mode = config.UUIDMode || UUID_MODE.PERFORMANCE;
        const requestedColorManagement = resolveColorManagement(config.colorManagement);
        let colorManagement = requestedColorManagement;
        if (requestedColorManagement.mode === COLOR_PIPELINE_MODE.AUTO) {
            colorManagement = resolveColorManagement(requestedColorManagement, {
                mode: hdrSampleCount > 0 ? COLOR_PIPELINE_MODE.HDR : COLOR_PIPELINE_MODE.LDR_SRGB,
            });
        } else if (requestedColorManagement.mode === COLOR_PIPELINE_MODE.HDR
            && hdrSampleCount === 0) {
            if (!requestedColorManagement.fallbackToLdr) {
                throw new Error('HDR 模式不可用，且 fallbackToLdr = false');
            }
            colorManagement = resolveColorManagement(requestedColorManagement, {
                mode: COLOR_PIPELINE_MODE.LDR_SRGB,
            });
        }

        const rendererConfig = {
            ...config.renderer,
            colorManagement,
            hdrSampleCount,
        };
        if (rendererConfig.alphaMode === undefined) {
            rendererConfig.alphaMode = resolveCanvasAlphaMode(colorManagement.mode);
        }
        const renderer = new Renderer(rendererConfig);
        const poolSizeInMB = config.limits?.texturePoolSizeInMB ?? config.texturePoolSizeInMB ?? 128;
        GPUTexturePool.instance.initialize(poolSizeInMB);
        return new Engine(
            renderer,
            config.limits,
            colorManagement,
            requestedColorManagement,
            resolveMultiviewConfig(config.multiview),
            config.frameDriver,
            config.maxDeltaSeconds,
            config.audio
        );
    }

    /**
     * 探测 rgba16float 是否可作为 RenderAttachment。
     * 返回可用采样数（优先 4，其次 1），0 表示不支持。
     */
    private static async _probeHdrSampleCount(device: GPUDevice): Promise<number> {
        if (typeof device.pushErrorScope !== 'function'
            || typeof device.popErrorScope !== 'function') {
            return 0;
        }
        for (const sampleCount of [4, 1]) {
            let texture: GPUTexture | null = null;
            try {
                device.pushErrorScope('validation');
                texture = device.createTexture({
                    size: [1, 1],
                    format: 'rgba16float',
                    usage: GPUTextureUsage.RENDER_ATTACHMENT,
                    sampleCount,
                });
                const error = await device.popErrorScope();
                if (!error) return sampleCount;
            } catch {
                // popErrorScope 在 createTexture 抛异常时仍需调用以平衡栈
                try { await device.popErrorScope(); } catch { /* ignore */ }
            } finally {
                texture?.destroy();
            }
        }
        console.warn('[Engine] rgba16float RenderAttachment 不可用，HDR 模式将回退 LDR');
        return 0;
    }

    /** 阴影图分辨率的合法性钳制；未配置时返回 null（沿用 LightSystem 默认值） */
    private static _resolveShadowMapSize(value: number | undefined): number | null {
        if (value === undefined) return null;
        if (!Number.isFinite(value)) {
            console.warn(`[Engine] 非法 shadowMapSize: ${value}，已忽略`);
            return null;
        }
        return Math.round(Math.max(64, Math.min(4096, value)));
    }

    /** 帧间隔上限的合法性校验；未配置时返回 null（不限制） */
    private static _resolveMaxDeltaSeconds(value: number | undefined): number | null {
        if (value === undefined) return null;
        if (!Number.isFinite(value) || value <= 0) {
            console.warn(`[Engine] 非法 maxDeltaSeconds: ${value}，已忽略`);
            return null;
        }
        return value;
    }

    public static get instance(): Engine {
        if (!Engine._instance) throw new Error("Engine实例未创建. 请先调用 Engine.Create() 创建实例.");
        return Engine._instance;
    }

    public static get adapter(): GPUAdapter {
        if (!Engine._adapter) throw new Error("GPU适配器未初始化");
        return Engine._adapter;
    }

    public static get device(): GPUDevice {
        if (!Engine._device) throw new Error("GPU设备未初始化");
        return Engine._device;
    }

    private constructor(
        renderer: Renderer,
        limits?: EngineLimits,
        colorManagement: ResolvedColorManagementConfig = DEFAULT_COLOR_MANAGEMENT,
        requestedColorManagement: ResolvedColorManagementConfig = colorManagement,
        multiviewConfig: ResolvedMultiviewConfig = resolveMultiviewConfig(),
        frameDriver?: FrameDriver,
        maxDeltaSeconds?: number,
        audioConfig?: EngineAudioConfig
    ) {
        this.renderer = renderer;
        this._shadowMapSize = Engine._resolveShadowMapSize(limits?.shadowMapSize);
        this._colorManagement = colorManagement;
        this._requestedColorManagement = requestedColorManagement;
        this._multiviewConfig = multiviewConfig;
        this._defaultFrameDriver = frameDriver ?? new RafFrameDriver();
        this._maxDeltaSeconds = Engine._resolveMaxDeltaSeconds(maxDeltaSeconds);
        if (Engine._instance) throw new Error('Engine实例已存在');
        this._audioBinding = new AudioLifecycleBinding(audioConfig);
        Engine._instance = this;
    }

    public getViewports(out: Viewport[]): ReadonlyArray<Viewport> {
        out.length = 0;
        out.push(...this._viewports);
        return out;
    }

    public setSize(width: number, height: number): void {
        this.renderer.setSize(width, height);
        this._syncViewportPixelRects();
    }

    public setPixelRatio(ratio: number): void {
        this.renderer.setPixelRatio(ratio);
        this._syncViewportPixelRects();
    }

    /** 用设备像素尺寸刷新所有画布视口的像素矩形（RenderTarget 视口使用自身尺寸） */
    private _syncViewportPixelRects(): void {
        const w = this.renderer.pixelWidth;
        const h = this.renderer.pixelHeight;
        this._viewports.forEach(v => v.syncPixelRect(w, h));
    }

    /**
     * 同一 Canvas 的多个 HDR 视口共享一张 Canvas 尺寸的 rgba16float 场景目标
     * （包含共享深度），从而恢复多视口叠加/深度测试语义。
     *
     * 判定逻辑已提取到 `computeMultiviewPlan()`（纯函数、可单测）；
     * 本方法只负责把计划落地为 GPU 资源与视口引用。
     *
     */
    private _syncSharedCanvasSceneTarget(): void {
        const input = {
            views: this._viewports.map(vp => {
                const colorManagement = vp.effectiveColorManagement;
                return {
                    id: vp.id,
                    name: vp.name,
                    index: vp.index,
                    enabled: vp.enabled,
                    colorManagement,
                    hasRenderTarget: !!vp.renderTarget,
                    hasOutputTarget: !!vp.outputTarget,
                    hasPostProcess: vp.hasPostProcess,
                    renderTargetColorSpace: vp.renderTarget?.colorSpace,
                };
            }),
            hdrSupported: this.renderer.hdrSupported,
            pixelWidth: this.renderer.pixelWidth,
            pixelHeight: this.renderer.pixelHeight,
            resourceMode: this._multiviewConfig.resourceMode,
            sharedColor: this._multiviewConfig.sharedColor,
            sharedDepth: this._multiviewConfig.sharedDepth,
            colorScope: this._multiviewConfig.colorScope,
        };

        const key = buildMultiviewPlanKey(input);
        if (this._multiviewPlanKey === key && this._multiviewPlan) {
            this._plannerCacheHits++;
            return;
        }
        this._multiviewPlanKey = key;
        this._plannerRuns++;

        const plan = computeMultiviewPlan(input);
        this._multiviewPlan = plan;
        this._warnMultiviewPolicy(plan);

        const shared = this._canvasGroup.sync(this.renderer, plan, this._viewports);
        if (plan.shared && !shared) {
            // 组内创建失败已由 CanvasGroup 释放并回退，这里只更新诊断计划
            this._multiviewPlan = {
                ...plan,
                shared: false,
                fallbackReason: SHARE_FALLBACK_REASON.TARGET_CREATE_FAILED,
                participantIds: [],
                presentOwnerId: null,
                presentAfterViewportId: null,
                targetWidth: 0,
                targetHeight: 0,
            };
        }
    }

    private _releaseSharedCanvasSceneTarget(): void {
        this._canvasGroup.release(this._viewports);
    }

    /**
     * 显式策略的告警（每个 Engine 生命周期各一次，避免刷屏）。
     *
     * - 请求了 `SHARED` 但条件不满足：回退私有，并说明原因；
     * - 请求了颜色/深度分离的部分共享：首期不支持，回退全私有。
     */
    private _warnMultiviewPolicy(plan: MultiviewPlan): void {
        if (!this._multiviewConfig.warnOnFallback) return;
        if (plan.checks.partialShareRequested && !this._warnedPartialShare) {
            this._warnedPartialShare = true;
            console.warn(
                '[Engine] 首期不支持颜色/深度分离的共享（sharedColor / sharedDepth 需同时为 true），'
                + '已回退为每视口独立目标。'
            );
            return;
        }
        if (this._multiviewConfig.colorScope === COLOR_SCOPE.VIEW
            && plan.fallbackReason === SHARE_FALLBACK_REASON.COLOR_SCOPE_VIEW
            && !this._warnedColorScopeView) {
            this._warnedColorScopeView = true;
            console.warn(
                '[Engine] colorScope = view：颜色按视图独立，已禁用共享 HDR 场景目标'
                + '（每个 Canvas 输出视口使用独立目标）。'
            );
            return;
        }
        if (plan.checks.policyRequestedShared && !plan.shared && !this._warnedSharedUnavailable) {
            this._warnedSharedUnavailable = true;
            console.warn(
                `[Engine] resourceMode = shared 但共享条件不满足（${plan.fallbackReason}），`
                + '已回退为每视口独立目标。'
            );
        }
    }

    public addViewport(viewportConfig: ViewportConfig): Viewport {
        const viewport = new Viewport(viewportConfig, new RenderSystem(this.renderer), this.renderer);
        this._invalidateMultiviewPlan();
        viewport.addPass(new ClearPass());
        viewport.addPass(new GpgpuPass());
        viewport.addPass(new ParticleComputePass());
        viewport.addPass(new ShadowPass());
        viewport.addPass(new SkyboxPass());
        viewport.addPass(new ReflectionProbePass());
        viewport.addPass(new GeometryPass(viewport.renderSystem));
        // 统一最终输出（LDR 直出时自动 no-op）
        viewport.addPass(new OutputPass());
        // 应用 Engine 级限额：新视口的阴影图分辨率（惰性分配，无投影灯时不占显存）
        if (this._shadowMapSize !== null) {
            viewport.lightSystem.shadowMapSize = this._shadowMapSize;
        }
        this._viewports.push(viewport);
        this.sortViewportsByZIndex();
        return viewport;
    }

    public removeViewport(viewport: Viewport): void {
        const idx = this._viewports.findIndex(v => v.id === viewport.id);
        if (idx !== -1) {
            this._canvasGroup.detach(this._viewports[idx]);
            this._viewports[idx].destroy();
            this._viewports.splice(idx, 1);
            this._invalidateMultiviewPlan();
        }
    }

    /**
     * 注册引擎级生命周期钩子。
     *
     * @remarks
     * 仅接受 `FRAME_BEGIN` / `FRAME_END` 相位，每帧各派发一次；
     * 需要访问具体视口时请改用 `Viewport.addHook`。
     *
     * 设备丢失恢复时钩子定义会自动重放到新引擎实例；回调应通过 `HookContext`
     * 访问引擎与视口，不要捕获注册时的实例引用。
     * @param options 相位、相位内顺序、名称、启用状态与回调
     * @returns 钩子句柄；可运行时切换 `enabled`，或调用 `dispose()` 注销
     * @throws 传入视口级相位时抛出
     */
    public addHook(options: HookOptions): HookHandle {
        if (isViewportHookPhase(options.phase)) {
            throw new Error(
                `[Engine] 钩子相位 ${options.phase} 属于视口级，请使用 Viewport.addHook 注册`
            );
        }
        return this._frameHooks.add(options);
    }

    /** 构建引擎级钩子上下文（视口相关信息为 `null`）。 */
    private _createFrameContext(): HookContext {
        return {
            frameId: this._frameId,
            delta: this._clock.delta,
            engine: this,
            viewport: null,
            scene: null,
            renderer: this.renderer,
            camera: null,
            queue: null,
        };
    }

    /**
     * 引擎级钩子运行统计快照。
     *
     * @remarks
     * 计数始终维护；耗时字段仅在 `Stats` 开启或对应钩子设置了慢钩子阈值时更新。
     * @returns 注册项总数、启用数、累计执行 / 抛错 / 跳过次数与逐项明细
     */
    public get frameHookStats(): HookStatsSnapshot {
        return this._frameHooks.snapshot();
    }

    private sortViewportsByZIndex(): void {
        this._viewports.sort((a, b) => a.index - b.index);
    }

    /**
     * 同一 Canvas 混合 HDR/LDR 时，MSAA/清屏/最终输出语义会变复杂。
     * 目前只告警，不强制阻止；建议同一 Canvas 使用统一颜色模式。
     */
    private _checkCanvasModeConsistency(): void {
        if (this._warnedMixedCanvasModes) return;
        const modes = new Set<COLOR_PIPELINE_MODE>();
        for (const viewport of this._viewports) {
            if (!viewport.enabled) continue;
            const mode = viewport.canvasOutputMode;
            if (mode) modes.add(mode);
        }
        if (modes.size > 1) {
            this._warnedMixedCanvasModes = true;
            console.warn(
                `[Engine] 同一 Canvas 混合颜色模式（${Array.from(modes).join(', ')}）。` +
                '建议统一为 HDR 或统一为 LDR_SRGB；混合模式可能出现清屏/MSAA 解析问题。'
            );
        }
    }

    /**
     * 手动推进一帧。
     *
     * @remarks
     * 只推进当前引擎一帧，不会调度下一帧；可在 `stop()` 之后用于编辑器单步、
     * 确定性测试或自定义调度载体。
     *
     * - `deltaSeconds` 单位为秒，必须为非负有限数，非法值告警并忽略；
     * - `timeMs` 为可选的毫秒时间戳，传入时同步写入 `clock.lastTime`，省略时保持不变；
     * - `maxDeltaSeconds` 只约束自动循环，手动 `tick` 的 delta 由调用方自行控制；
     * - 自动循环（`start()`）运行期间调用会被忽略并告警一次（避免同一帧被推进两次）；
     * - 帧管线执行期间重入调用同样会被忽略并告警一次。
     * @param deltaSeconds 帧间隔（秒）
     * @param timeMs 时间戳（毫秒，可选）
     * @group 引擎
     */
    public tick(deltaSeconds: number, timeMs?: number): void {
        if (!Engine._instance) return;
        if (this._isRunning) {
            if (!this._warnedTickWhileRunning) {
                this._warnedTickWhileRunning = true;
                console.warn('[Engine] 自动循环运行中调用 tick() 已被忽略；请先 stop() 或改用 start()');
            }
            return;
        }
        if (this._isTicking) {
            if (!this._warnedTickReentry) {
                this._warnedTickReentry = true;
                console.warn('[Engine] tick() 重入已被忽略');
            }
            return;
        }
        if (!Number.isFinite(deltaSeconds) || deltaSeconds < 0) {
            console.warn(`[Engine] tick 需要非负有限 deltaSeconds，收到 ${deltaSeconds}`);
            return;
        }
        this._tickFrame(deltaSeconds, timeMs);
    }

    /** 单帧入口：防重入保护，随后执行 {@link _runFramePipeline}。 */
    private _tickFrame(deltaSeconds: number, timeMs?: number): void {
        if (this._isTicking) {
            if (!this._warnedTickReentry) {
                this._warnedTickReentry = true;
                console.warn('[Engine] tick() 重入已被忽略');
            }
            return;
        }
        this._isTicking = true;
        try {
            this._runFramePipeline(deltaSeconds, timeMs);
        } finally {
            this._isTicking = false;
        }
    }

    /** 单帧帧管线：更新时钟/统计并驱动全部视口完成更新与渲染（不负责下一帧调度）。 */
    private _runFramePipeline(deltaSeconds: number, timeMs?: number): void {
        Stats.flushFrame();
        this._frameId++;
        this._clock.delta = deltaSeconds;
        this._clock.elapsed += deltaSeconds;
        if (timeMs !== undefined) this._clock.lastTime = timeMs;

        this.renderer.beginFrame();
        this._frameHooks.dispatch(HOOK_PHASE.FRAME_BEGIN, () => this._createFrameContext());
        this._viewports.forEach(vp => {
            if (!vp.enabled) return;
            // 帧首统一刷新像素矩形，保证所有 Pass（含 ClearPass）使用同一套像素尺寸
            vp.syncPixelRect(this.renderer.pixelWidth, this.renderer.pixelHeight);
        });
        // 同一 Canvas 的多 HDR 视口优先共享场景颜色/深度目标。
        this._syncSharedCanvasSceneTarget();
        this._viewports.forEach(vp => {
            if (!vp.enabled) return;
            // HDR 模式：私有目标按视口像素矩形创建/调整；共享目标由 Engine 管理
            vp.syncSceneTarget(this.renderer);
            vp.dispatchHooks(HOOK_PHASE.BEFORE_UPDATE, this._clock.delta, this._frameId);
            vp.update(this._clock.delta, this._frameId);
            // 灯光预算选择：必须早于各 Pass 的 prepare()，
            // 使"投影灯 ⊆ 选中灯"（否则会出现"没有光照却有阴影"）。
            const cameraComp = vp.camera.getComponent<AbstractCameraComponent>(COMPONENT_TYPE.CAMERA);
            vp.lightSystem.updateSelection(cameraComp ?? null);
            // 空间索引（opt-in）：每帧刷新一次（同一帧多视口幂等）
            vp.scene.spatialIndex?.refresh(this._frameId);
            vp.dispatchHooks(HOOK_PHASE.AFTER_UPDATE, this._clock.delta, this._frameId);
        });
        this._checkCanvasModeConsistency();

        ShadowTaskCollector.beginFrame();
        this._viewports.forEach(vp => {
            if (!vp.enabled) return;
            vp.commandQueue.frameReset();
            vp.passes.forEach(pass => {
                if (pass.enabled) pass.prepare(this.renderer, vp);
            });
            // setEnvironment 内部做引用比较，未变化时不会重建 bind group。
            const sceneEnvironment = vp.scene.config.environment ?? null;
            vp.lightSystem.setEnvironment(
                sceneEnvironment,
                sceneEnvironment ? EnvironmentRegistry.instance.getBrdfLut() : null,
                vp.scene.config.environmentRotation
            );
            vp.lightSystem.updateData(vp.effectiveColorManagement);
        });
        // 组级 Presenter：等组内最后一个参与者提交后统一输出一次。
        const plan = this._multiviewPlan;
        const presentAfterId = plan?.shared ? plan.presentAfterViewportId : null;
        this._groupPresenter.beginFrame();
        this._viewports.forEach(vp=>{
            if(!vp.enabled)return;
            const queue=vp.commandQueue;
            // 阴影任务按视口隔离：否则多视口会互相重复编译/覆盖彼此的阴影图
            ShadowTaskCollector.compileAll(queue, vp.id);
            vp.dispatchHooks(HOOK_PHASE.BEFORE_RENDER, this._clock.delta, this._frameId);
            vp.passes.forEach(pass=>{
                if(pass.enabled)pass.render(this.renderer,vp);
            });
            vp.dispatchHooks(HOOK_PHASE.AFTER_RECORD, this._clock.delta, this._frameId);
            queue.sortAndOptimize();
            // 后处理参数 arena：提交前一次性上传（多视口安全，重复写同一区间幂等）
            this.renderer.flushUniforms();
            queue.submit(this.renderer);
            vp.dispatchHooks(HOOK_PHASE.AFTER_SUBMIT, this._clock.delta, this._frameId);
            if (presentAfterId !== null && vp.id === presentAfterId) {
                this._groupPresenter.present(this.renderer, plan!, this._viewports);
            }
        });
        // 安全网：Presenter 视口被禁用/移除时不会触发上面的时机，
        // 这里补一次，避免共享组整帧没有最终输出（黑屏）。
        if (plan?.shared && !this._groupPresenter.presentedThisFrame) {
            this._groupPresenter.present(this.renderer, plan, this._viewports);
        }
        ShadowTaskCollector.endFrame();

        GPUTexturePool.instance.flush();
        this._frameHooks.dispatch(HOOK_PHASE.FRAME_END, () => this._createFrameContext());
    }

    /**
     * 启动自动渲染循环。
     *
     * @remarks
     * 幂等：已在运行时忽略。使用 `driver`（省略时使用 `EngineConfig.frameDriver`，
     * 再省略时使用内置 {@link RafFrameDriver}）调度帧回调，每帧执行内部帧管线；
     * 使用 `stop()` 停止，手动驱动请改用 {@link tick}。
     *
     * 首帧回调只建立时间基准（`delta = 0`），之后按驱动传入的毫秒时间戳差计算帧间隔；
     * 因此自定义驱动的时间源只要单调递增即可，无需与 `performance.now()` 同源。
     * 时间戳回退（负间隔）按 `delta = 0` 处理；配置了 `EngineConfig.maxDeltaSeconds` 时，
     * 超过上限的间隔会被钳制到该值。
     *
     * `driver` 仅对本次运行生效：设备丢失恢复后会改用 `EngineConfig.frameDriver`（或默认 RAF）。
     * @param driver 自定义帧驱动（本次运行覆盖默认驱动）
     */
    public start(driver?: FrameDriver): void {
        if (this._isRunning) return;
        const activeDriver = driver ?? this._defaultFrameDriver;
        this._isRunning = true;
        this._activeDriver = activeDriver;

        let lastFrameTime: number | null = null;
        try {
            activeDriver.start((timeMs: number) => {
                if (!Engine._instance || !this._isRunning) return;
                const rawDelta = lastFrameTime === null ? 0 : (timeMs - lastFrameTime) / 1000;
                lastFrameTime = timeMs;
                let delta = rawDelta > 0 ? rawDelta : 0;
                if (this._maxDeltaSeconds !== null && delta > this._maxDeltaSeconds) {
                    delta = this._maxDeltaSeconds;
                }
                this._tickFrame(delta, timeMs);
            });
        } catch (error) {
            this._isRunning = false;
            this._activeDriver = null;
            throw error;
        }
        this._audioBinding.onEngineStart();
    }

    public stop(): void {
        if (!this._isRunning) return;
        this._isRunning = false;
        const driver = this._activeDriver;
        this._activeDriver = null;
        this._audioBinding.onEngineStop();
        if (!driver) return;
        try {
            driver.stop();
        } catch (error) {
            console.error('[Engine] 停止帧驱动失败', error);
        }
    }

    public destroy(): void {
        // 先停止自动循环并释放驱动引用，避免销毁过程中继续触发帧回调
        this.stop();
        this._activeDriver = null;
        this._frameHooks.destroy();
        Engine._emitLifecycle('onDestroy');

        this._releaseSharedCanvasSceneTarget();
        this._multiviewPlan = null;
        this._canvasGroup.destroy();
        const scenes = new Set(this._viewports.map(viewport => viewport.scene));
        this._viewports.forEach(v => v.destroy());
        this._viewports.length = 0;
        scenes.forEach(scene => scene.destroy());
        this._audioBinding.onEngineDestroy();
        this.releaseGPUResources();

        DefaultValue.destroy();
        TextureManager.instance.destroy();
        TextureSamplerCache.instance.clear();
        this.renderer.pipelineManager.destroy();
        this.renderer.destroy();
        AbstractMaterial.clearSharedLayoutCache();
        ResourceManager.instance.releaseAll();
        Engine._instance = null;
        Engine._lifecycleListeners.clear();
    }

    public releaseGPUResources(): void {
        this._releaseSharedCanvasSceneTarget();
        this._canvasGroup.destroy();
        this._invalidateMultiviewPlan();
        GPUTexturePool.instance.clearAll();
        TextureManager.instance.release();
        this.renderer.releaseGPUResources();
        if (Engine._device) {
            try { Engine._device.destroy(); } catch { }
            Engine._device = null;
        }
        Engine._adapter = null;
        setGPUDeviceProvider(null);
    }

    public get isRunning(): boolean { return this._isRunning; }
    public get clock(): Readonly<EngineClock> { return { ...this._clock }; }
    /** 当前生效的运行时限额（只读快照） */
    public get limits(): Readonly<EngineLimits> {
        return this._shadowMapSize === null ? {} : { shadowMapSize: this._shadowMapSize };
    }
    /** 已解析的颜色管理配置（实际生效模式） */
    public get colorManagement(): ResolvedColorManagementConfig { return this._colorManagement; }
    /** 调用方请求的颜色管理配置（可能为 AUTO/HDR） */
    public get requestedColorManagement(): ResolvedColorManagementConfig { return this._requestedColorManagement; }
    /** 当前渲染帧号，用于跨 Viewport 去重 */
    public get frameId(): number { return this._frameId; }

    /**
     * 最近一次多视口计划（只读诊断）。
     *
     * - 计划由 `computeMultiviewPlan()` 纯函数产出，`AUTO` 决策与既有行为一致；
     * - 可用于排查「为什么没有共享」「谁负责最终输出」「每个视口走哪条路径」；
     * - `null` 表示尚未渲染过任何一帧。
     */
    public get multiviewPlan(): MultiviewPlan | null { return this._multiviewPlan; }

    /** 某个视口在当前计划中的条目（不存在时返回 null）。 */
    public getViewportPlan(viewportId: string): RenderViewPlan | null {
        return this._multiviewPlan?.views.find(view => view.viewId === viewportId) ?? null;
    }

    /**
     * 多视口资源策略（组级，已解析/只读）。
     *
     * 决定是否尝试共享 Canvas 级 HDR 场景目标；实际结果见 `multiviewPlan`。
     */
    public get multiviewConfig(): ResolvedMultiviewConfig { return this._multiviewConfig; }

    /**
     * Canvas 组状态快照（只读诊断）。
     *
     * 这里暴露 `shared` / 尺寸 / `revision` / 参与者数量等生命周期信息。
     */
    public get canvasGroup(): CanvasGroupStatus { return this._canvasGroup.status(); }

    /**
     * 多视口诊断统计（只读快照）。
     *
     * 包含：`sharedGroupId`、回退原因、颜色作用域、参与者、Presenter、
     * 共享目标 `revision` 与显存估算、计划器运行/缓存命中次数。
     */
    public get multiviewStats(): MultiviewStats {
        const plan = this._multiviewPlan;
        const group = this._canvasGroup.status();
        return {
            groupId: group.id,
            shared: group.shared,
            fallbackReason: plan?.fallbackReason ?? SHARE_FALLBACK_REASON.NONE,
            colorScope: plan?.colorScope ?? COLOR_SCOPE.VIEW,
            requestedColorScope: plan?.requestedColorScope ?? COLOR_SCOPE.AUTO,
            participantCount: group.participantCount,
            presentOwnerId: plan?.presentOwnerId ?? null,
            presentAfterViewportId: plan?.presentAfterViewportId ?? null,
            revision: group.revision,
            colorBytes: group.memory.colorBytes,
            depthBytes: group.memory.depthBytes,
            totalBytes: group.memory.totalBytes,
            plannerRuns: this._plannerRuns,
            plannerCacheHits: this._plannerCacheHits,
            presentedThisFrame: this._canvasGroup.presenter.presentedThisFrame,
        };
    }

    /** 使计划缓存失效（视口增删、资源释放、设备恢复后调用）。 */
    private _invalidateMultiviewPlan(): void {
        this._multiviewPlanKey = null;
    }

    /**
     * Frame Graph 统计快照（只读，多视口合并）。
     *
     * 来自各视口的 `PostChainPass`：每 Pass 的 GPU/CPU 毫秒、带宽估算、
     * 执行/跳过数量、瞬态逻辑/物理字节与别名节省。
     *
     * 无后处理链时返回空快照（`passes` 为空、`gpuTiming` 为 false）。
     */
    public get frameGraphStats(): FrameGraphStatsSnapshot {
        const snapshots: FrameGraphStatsSnapshot[] = [];
        for (const viewport of this._viewports) {
            if (!viewport.enabled) continue;
            for (const pass of viewport.passes) {
                if (pass instanceof PostChainPass) snapshots.push(pass.stats);
            }
        }
        return snapshots.length === 0 ? emptyFrameGraphStats() : mergeFrameGraphStats(snapshots);
    }
}