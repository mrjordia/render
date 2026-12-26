import type { ComponentConfig } from '../core/component';
import type { AudioAsset } from '../asset/assets/audio-asset';

/**
 * 音频系统的总线名称。
 *
 * @remarks
 * `master` 为主总线（{@link AUDIO_MASTER_BUS_NAME}），其余名称由调用方自定义；
 * 总线名称会经 `normalizeAudioBusName()` 归一化，空名称回退到主总线。
 * @group 音频
 */
export type AudioBusName = string;

/**
 * 音频播放句柄的状态。
 *
 * @remarks
 * - `idle`：尚未开始播放；
 * - `playing`：正在播放；
 * - `paused`：已暂停，可恢复；
 * - `stopped`：已停止（不可恢复，可用同一资产重新播放）。
 * @group 音频
 */
export type AudioPlaybackState = 'idle' | 'playing' | 'paused' | 'stopped';

/**
 * 音频空间化模式。
 *
 * @remarks
 * - `2d`：不创建空间 Panner，按普通立体声播放（默认）；
 * - `3d`：使用 `PannerNode`，按实体世界坐标与监听器位姿计算声像 / 距离 / 锥角。
 * @group 音频
 */
export type AudioSpatialMode = '2d' | '3d';

/**
 * Web Audio 距离衰减模型（对应 `PannerNode.distanceModel`）。
 * @group 音频
 */
export type AudioDistanceModel = 'linear' | 'inverse' | 'exponential';

/**
 * Web Audio 声像模型（对应 `PannerNode.panningModel`）。
 *
 * @remarks
 * `equalpower` 开销低，适合大多数场景；`HRTF` 使用头部相关传输函数，开销更高。
 * @group 音频
 */
export type AudioPanningModel = 'equalpower' | 'HRTF';

/**
 * 音频 voice 句柄契约（`AudioPlayback` 的子集）。
 *
 * @remarks
 * 供 `AudioSystem` 的并发预算 / 统计使用，不直接暴露具体播放实现。
 * @group 音频
 */
export interface AudioVoiceHandle {
    /** 当前播放状态 */
    readonly state: AudioPlaybackState;
    /** 播放结束（自然结束或 stop）时 resolve */
    readonly ended: Promise<void>;
    /** 停止播放 */
    stop(fadeOut?: number): void;
}

/**
 * 注册音频 voice 时的预算选项。
 * @group 音频
 */
export interface AudioVoiceRegisterOptions {
    /** 并发优先级，数值越大越优先保留，默认 `0` */
    priority?: number;
    /** 是否循环播放，同优先级下循环 voice 优先保留，默认 `false` */
    loop?: boolean;
}

/**
 * 音频系统统计快照。
 * @group 音频
 */
export interface AudioSystemStats {
    /** 当前活跃 voice 数 */
    activeVoices: number;
    /** 当前全局并发上限 */
    maxVoices: number;
    /** 累计播放 / 注册请求次数 */
    totalPlayRequests: number;
    /** 累计接受进入预算的 voice 数 */
    voicesAccepted: number;
    /** 因超出预算或优先级不足被拒绝的新 voice 数 */
    voicesDropped: number;
    /** 因预算抢占被停止的已有 voice 数 */
    voicesStolen: number;
    /** 已创建的音频总线数（含主总线；未创建 AudioContext 时为 `0`） */
    buses: number;
    /** 当前挂载的可选分析器数量（默认 `0`） */
    analysers: number;
    /** 是否已创建 AudioContext */
    hasContext: boolean;
    /** 当前 AudioContext 状态；未创建时为 `null` */
    contextState: AudioContextState | null;
    /** 当前主音量（`0 ~ 1`） */
    masterVolume: number;
    /** 当前主静音状态 */
    masterMute: boolean;
}

/**
 * Engine 音频生命周期配置。
 *
 * @remarks
 * 继承 {@link AudioSystemConfig}，在 `Engine.Create` 时注入 `AudioSystem`（不创建 AudioContext）。
 * `suspendOnHidden` 仅在存在 `document` 时生效；无 AudioContext / headless 环境下
 * 生命周期联动均为安全空操作。
 * @group 音频
 */
export interface EngineAudioConfig extends AudioSystemConfig {
    /** `Engine.stop()` 时自动 suspend 运行中的 AudioContext，默认 `true`。 */
    suspendOnEngineStop?: boolean;
    /** `Engine.destroy()` 时关闭 AudioContext 并释放总线，默认 `true`。 */
    destroyOnEngineDestroy?: boolean;
    /** 页面隐藏时自动 suspend、可见时按需恢复，默认 `false`。 */
    suspendOnHidden?: boolean;
}

/**
 * 音频系统的公共配置。
 *
 * @remarks
 * 可通过构造函数传入，也可在首次创建 `AudioContext` 前调用
 * `AudioSystem.instance.configure()` 注入。`latencyHint` 只在下次创建
 * `AudioContext` 时生效；其余字段在已有上下文时会立即应用到 master gain 或系统状态。
 * @group 音频
 */
export interface AudioSystemConfig {
    /** AudioContext latencyHint，默认 {@link DEFAULT_AUDIO_LATENCY_HINT}（`interactive`）。 */
    latencyHint?: AudioContextLatencyCategory;
    /** 主音量 `0 ~ 1`，默认 {@link DEFAULT_AUDIO_MASTER_VOLUME}（1）。 */
    masterVolume?: number;
    /** 主静音开关，默认 {@link DEFAULT_AUDIO_MASTER_MUTE}（false）。 */
    masterMute?: boolean;
    /** 全局同时发声上限，默认 {@link DEFAULT_AUDIO_MAX_VOICES}（32）；`0` 表示禁止新 voice。 */
    maxVoices?: number;
}

/**
 * 音频上下文工厂的入参。
 * @group 音频
 */
export interface AudioContextFactoryConfig {
    /** 已归一化的 AudioContext latencyHint。 */
    readonly latencyHint: AudioContextLatencyCategory;
}

/**
 * AudioContext 创建工厂。
 *
 * @remarks
 * 通过 `setAudioContextFactory()` 注入，用于 Node 测试、自定义音频宿主或需要
 * 复用已有 AudioContext 的环境；传入 `null` 恢复默认浏览器构造。
 * 工厂返回的上下文对象需满足各播放 / 系统接口实际使用到的成员（`createGain`、
 * `destination`、`decodeAudioData`、`state` 等）。
 * @group 音频
 */
export type AudioContextFactory = (config: AudioContextFactoryConfig) => AudioContext;

/**
 * 音频三维空间化参数。
 *
 * @remarks
 * 字段含义与 Web Audio `PannerNode` 一致；`maxDistance` 仅在
 * `distanceModel` 为 `linear` 时参与衰减，但会作为距离剔除参考。
 * @group 音频
 */
export interface AudioSpatialConfig {
    /** 空间化模式，默认 {@link DEFAULT_AUDIO_SPATIAL_MODE}（`2d`）。 */
    mode?: AudioSpatialMode;
    /** 声像模型，默认 {@link DEFAULT_AUDIO_PANNING_MODEL}（`equalpower`）。 */
    panningModel?: AudioPanningModel;
    /** 距离衰减模型，默认 {@link DEFAULT_AUDIO_DISTANCE_MODEL}（`inverse`）。 */
    distanceModel?: AudioDistanceModel;
    /** 参考距离，默认 {@link DEFAULT_AUDIO_REF_DISTANCE}（1）。 */
    refDistance?: number;
    /** 最大距离，默认 {@link DEFAULT_AUDIO_MAX_DISTANCE}（10000）。 */
    maxDistance?: number;
    /** 距离衰减系数，默认 {@link DEFAULT_AUDIO_ROLLOFF_FACTOR}（1）。 */
    rolloffFactor?: number;
    /** 内锥角（度），默认 {@link DEFAULT_AUDIO_CONE_INNER_ANGLE}（360）。 */
    coneInnerAngle?: number;
    /** 外锥角（度），默认 {@link DEFAULT_AUDIO_CONE_OUTER_ANGLE}（360）。 */
    coneOuterAngle?: number;
    /** 外锥外增益（`0 ~ 1`），默认 {@link DEFAULT_AUDIO_CONE_OUTER_GAIN}（0）。 */
    coneOuterGain?: number;
}

/**
 * 音频声源组件配置。
 *
 * @remarks
 * 组件挂在 `Entity` 上，以实体世界坐标作为 3D 声源位置；音频资产只借用不拥有，
 * 由 `AssetStore` / `AssetScope` 负责生命周期。自动播放受浏览器手势策略限制，
 * 默认 `autoplay = false`。
 * @group 音频
 */
export interface AudioSourceComponentConfig extends ComponentConfig {
    /** 音频资产；省略时组件不播放，可在运行时再绑定。 */
    asset?: AudioAsset | null;
    /** 音量 `0 ~ 1`，默认 {@link DEFAULT_AUDIO_SOURCE_VOLUME}（1）。 */
    volume?: number;
    /** 是否循环播放，默认 {@link DEFAULT_AUDIO_SOURCE_LOOP}（false）。 */
    loop?: boolean;
    /** 播放速率（音调），默认 {@link DEFAULT_AUDIO_SOURCE_PLAYBACK_RATE}（1）。 */
    playbackRate?: number;
    /** 起始播放偏移（秒），默认 0。 */
    offset?: number;
    /** 是否在首帧自动播放，默认 {@link DEFAULT_AUDIO_SOURCE_AUTOPLAY}（false）。 */
    autoplay?: boolean;
    /** 所属音频总线，默认 {@link DEFAULT_AUDIO_SOURCE_BUS}（`master`）。 */
    bus?: AudioBusName;
    /** 并发预算排序权重，数值越大越优先，默认 {@link DEFAULT_AUDIO_SOURCE_PRIORITY}（0）。 */
    priority?: number;
    /** 空间化配置；省略时使用 2D 播放。 */
    spatial?: AudioSpatialConfig;
}

/**
 * 音频监听器组件配置。
 *
 * @remarks
 * 监听器通常挂在相机实体上；由于 Web Audio 的 `AudioListener` 在单个
 * `AudioContext` 内全局唯一，多监听器场景只允许一个生效（优先级高者优先）。
 * @group 音频
 */
export interface AudioListenerComponentConfig extends ComponentConfig {
    /** 多监听器竞争权重，数值越大越优先，默认 {@link DEFAULT_AUDIO_LISTENER_PRIORITY}（0）。 */
    priority?: number;
}

/**
 * 音频系统事件表。
 *
 * @remarks
 * 通过 `AudioSystem.on()` / `once()` 监听，`off()` 取消监听。
 * @group 音频
 */
export interface AudioSystemEventMap {
    /** AudioContext 状态变化；参数为变化后的状态（`running` / `suspended` / `closed` 等）。 */
    statechange: AudioContextState;
    /** `unlock()` 成功把非 `running` 状态的 AudioContext 恢复为 `running` 时触发。 */
    unlock: undefined;
    /** 异步音频错误（AudioContext 创建失败、解码失败、resume / suspend 失败等）。 */
    error: Error;
}

/**
 * 音频系统事件名称。
 * @group 音频
 */
export type AudioSystemEventName = keyof AudioSystemEventMap;

/**
 * 音频系统事件监听器。
 * @typeParam K 事件名称
 * @group 音频
 */
export type AudioSystemEventListener<K extends AudioSystemEventName = AudioSystemEventName> =
    (event: AudioSystemEventMap[K]) => void;

/** 默认 AudioContext latencyHint。 */
export const DEFAULT_AUDIO_LATENCY_HINT: AudioContextLatencyCategory = 'interactive';

/** 默认主音量（`0 ~ 1`）。 */
export const DEFAULT_AUDIO_MASTER_VOLUME = 1;

/** 默认主静音开关。 */
export const DEFAULT_AUDIO_MASTER_MUTE = false;

/**
 * 默认全局同时发声上限。
 *
 * @remarks
 * 该值为轻量场景的保守上限；可通过 {@link AudioSystemConfig.maxVoices} 调整。
 */
export const DEFAULT_AUDIO_MAX_VOICES = 32;

/** 主总线名称（固定保留）。 */
export const AUDIO_MASTER_BUS_NAME = 'master';

/** 默认音频总线名称（等同 {@link AUDIO_MASTER_BUS_NAME}）。 */
export const AUDIO_DEFAULT_BUS_NAME = AUDIO_MASTER_BUS_NAME;

/** 默认音源音量。 */
export const DEFAULT_AUDIO_SOURCE_VOLUME = 1;

/** 默认音源播放速率。 */
export const DEFAULT_AUDIO_SOURCE_PLAYBACK_RATE = 1;

/** 默认音源是否循环。 */
export const DEFAULT_AUDIO_SOURCE_LOOP = false;

/** 默认音源是否自动播放。 */
export const DEFAULT_AUDIO_SOURCE_AUTOPLAY = false;

/** 默认音源并发优先级。 */
export const DEFAULT_AUDIO_SOURCE_PRIORITY = 0;

/** 默认音源总线名称。 */
export const DEFAULT_AUDIO_SOURCE_BUS = AUDIO_DEFAULT_BUS_NAME;

/** 默认空间化模式（2D 播放）。 */
export const DEFAULT_AUDIO_SPATIAL_MODE: AudioSpatialMode = '2d';

/** 默认声像模型。 */
export const DEFAULT_AUDIO_PANNING_MODEL: AudioPanningModel = 'equalpower';

/** 默认距离衰减模型。 */
export const DEFAULT_AUDIO_DISTANCE_MODEL: AudioDistanceModel = 'inverse';

/** 默认参考距离。 */
export const DEFAULT_AUDIO_REF_DISTANCE = 1;

/** 默认最大距离。 */
export const DEFAULT_AUDIO_MAX_DISTANCE = 10000;

/** 默认距离衰减系数。 */
export const DEFAULT_AUDIO_ROLLOFF_FACTOR = 1;

/** 默认内锥角（度）。 */
export const DEFAULT_AUDIO_CONE_INNER_ANGLE = 360;

/** 默认外锥角（度）。 */
export const DEFAULT_AUDIO_CONE_OUTER_ANGLE = 360;

/** 默认外锥外增益。 */
export const DEFAULT_AUDIO_CONE_OUTER_GAIN = 0;

/** 默认监听器竞争权重。 */
export const DEFAULT_AUDIO_LISTENER_PRIORITY = 0;

/** Engine.stop 时默认自动 suspend 音频上下文。 */
export const DEFAULT_AUDIO_ENGINE_SUSPEND_ON_STOP = true;

/** Engine.destroy 时默认关闭音频上下文。 */
export const DEFAULT_AUDIO_ENGINE_DESTROY_ON_DESTROY = true;

/** 默认不在页面隐藏时自动 suspend 音频上下文。 */
export const DEFAULT_AUDIO_ENGINE_SUSPEND_ON_HIDDEN = false;
