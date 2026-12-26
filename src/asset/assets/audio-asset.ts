import { ASSET_TYPE } from '../asset-types';
import type { Asset } from '../asset-types';
import { AudioSystem } from '../../audio/audio-system';
import { AudioBufferPlayback, MediaElementPlayback } from '../../audio/audio-playback';
import { AUDIO_DEFAULT_BUS_NAME } from '../../audio/audio-types';
import type { AudioBusName, AudioPlaybackState } from '../../audio/audio-types';
import { AbstractValueAsset } from './abstract-value-asset';

/**
 * 音频播放选项。
 *
 * @remarks
 * 解码模式支持精确的 `when` 调度、循环区间（`loopStart` / `loopEnd`）与淡入淡出；
 * 流式模式（`HTMLAudioElement`）通过 AudioContext + gain 路由到 master / 总线，
 * 支持循环、淡入淡出，但 `when` 为近似延迟、循环区间不生效。
 * @group 音频
 */
export interface AudioPlayOptions {
    /** 是否循环播放 */
    loop?: boolean;
    /** 音量 `0 ~ 1` */
    volume?: number;
    /** 播放速率（必须 > 0；非法值回退 1） */
    playbackRate?: number;
    /** 起始播放偏移（秒） */
    offset?: number;
    /** 淡入时长（秒） */
    fadeIn?: number;
    /** 自定义输出目标节点；省略时使用所属总线 / `AudioSystem` 主输出 */
    destination?: AudioNode;
    /**
     * 所属音频总线名称，默认 {@link AUDIO_DEFAULT_BUS_NAME}（`master`）。
     * @remarks 通过 `AudioSystem.getBus(bus)` 解析；总线音量 / 静音与主总线逐级相乘。
     * 指定 `destination` 时直接连接到该节点，忽略 `bus`。
     */
    bus?: AudioBusName;
    /**
     * 并发 voice 预算排序权重，数值越大越优先保留，默认 `0`。
     * @remarks 超出 `AudioSystem.maxVoices` 时按优先级 → 是否循环 → 新旧筛选；
     * 被拒绝的新 voice 会立即停止（返回的句柄 `state === 'stopped'`）。
     */
    priority?: number;
    /**
     * 计划开始播放的 AudioContext 时间（秒）。
     * @remarks 省略或早于当前时间时立即开始；解码模式在到点前静音等待，
     * 流式模式以相对当前时间的延迟近似执行。
     */
    when?: number;
    /**
     * 循环起始点（秒），仅在 `loop = true` 时生效；默认 0。
     * @remarks 解码模式生效；流式模式忽略。
     */
    loopStart?: number;
    /**
     * 循环结束点（秒），仅在 `loop = true` 时生效。
     * @remarks 省略或 `<= loopStart` 时回退为整段时长；解码模式生效，流式模式忽略。
     */
    loopEnd?: number;
}

/**
 * 音频播放句柄。
 *
 * @remarks
 * 解码模式基于一次性 `AudioBufferSourceNode`：暂停 / 恢复 / seek 内部通过重建 source
 * 并保持偏移实现；流式模式基于 `HTMLAudioElement`，支持暂停 / 恢复 / seek。
 * 两种模式均实现完整状态机（`state` / `currentTime` / `duration` / `playbackRate`）。
 * @group 音频
 */
export interface AudioPlayback {
    /** 播放自然结束或 stop() 后 resolve（只 resolve 一次） */
    readonly ended: Promise<void>;
    /** 当前播放状态 */
    readonly state: AudioPlaybackState;
    /** 当前播放位置（秒）；循环播放返回循环区间内的位置 */
    readonly currentTime: number;
    /** 媒体总时长（秒）；流式元数据未就绪时为 0 */
    readonly duration: number;
    /** 是否循环播放 */
    readonly loop: boolean;
    /** 当前音量（`0 ~ 1`） */
    readonly volume: number;
    /** 当前播放速率 */
    readonly playbackRate: number;
    /**
     * 设置音量。
     * @param volume 目标音量（`0 ~ 1`）
     * @param fade 淡变时长（秒），0 表示立即；流式模式需路由到 AudioContext 才支持淡变
     */
    setVolume(volume: number, fade?: number): void;
    /**
     * 设置播放速率。
     * @param rate 目标速率（必须 > 0；非法值回退 1）
     */
    setPlaybackRate(rate: number): void;
    /** 暂停播放；非 `playing` 状态或停止淡出过程中为空操作 */
    pause(): void;
    /** 从暂停位置恢复播放；仅 `paused` 状态有效 */
    resume(): void;
    /**
     * 跳转到指定播放位置（秒）。
     * @param time 目标位置；会钳制到 `[0, duration]`
     */
    seek(time: number): void;
    /**
     * 停止播放。
     * @param fadeOut 淡出时长（秒），0 表示立即停止
     */
    stop(fadeOut?: number): void;
}

/** 音频资产；支持解码模式与流式模式。 */
export interface AudioAsset extends Asset {
    readonly duration: number;
    readonly sampleRate: number;
    readonly channels: number;
    /** 解码模式下的 PCM 数据；流式模式为 null */
    readonly buffer: AudioBuffer | null;
    /** 流式模式下的媒体元素；解码模式为 null */
    readonly element: HTMLAudioElement | null;
    play(options?: AudioPlayOptions): AudioPlayback;
}

/** 音频资产初始化选项。 */
export interface AudioAssetInitOptions {
    loop?: boolean;
    /** 0~1 */
    volume?: number;
}

/**
 * AudioAsset 默认实现。
 *
 * - 解码模式：持有 AudioBuffer，每次 play 创建独立的 AudioBufferSourceNode；
 * - 流式模式：持有 HTMLAudioElement，每次 play 克隆独立元素并创建 MediaElementPlayback，
 *   存在 AudioContext 时经 master gain 路由，避免并发播放共享播放状态；
 * - play() 内部 retain，播放结束/stop 时 release。
 * @group 音频
 */
export class AudioAssetImpl extends AbstractValueAsset implements AudioAsset {
    public readonly assetType = ASSET_TYPE.AUDIO;

    private _buffer: AudioBuffer | null;
    private _element: HTMLAudioElement | null;
    private readonly _loop: boolean;
    private readonly _volume: number;
    private readonly _playbacks = new Set<AudioPlayback>();
    private _disposed = false;

    private constructor(
        buffer: AudioBuffer | null,
        element: HTMLAudioElement | null,
        options: AudioAssetInitOptions = {}
    ) {
        super();
        this._buffer = buffer;
        this._element = element;
        this._loop = options.loop ?? false;
        this._volume = clamp01(options.volume ?? 1);
    }

    public static fromBuffer(
        buffer: AudioBuffer,
        options: AudioAssetInitOptions = {}
    ): AudioAssetImpl {
        return new AudioAssetImpl(buffer, null, options);
    }

    public static fromElement(
        element: HTMLAudioElement,
        options: AudioAssetInitOptions = {}
    ): AudioAssetImpl {
        return new AudioAssetImpl(null, element, options);
    }

    public get duration(): number {
        if (this._buffer) return this._buffer.duration;
        if (this._element) {
            return Number.isFinite(this._element.duration) ? this._element.duration : 0;
        }
        return 0;
    }

    public get sampleRate(): number {
        return this._buffer?.sampleRate ?? 0;
    }

    public get channels(): number {
        return this._buffer?.numberOfChannels ?? 0;
    }

    public get buffer(): AudioBuffer | null {
        return this._buffer;
    }

    public get element(): HTMLAudioElement | null {
        return this._element;
    }

    public play(options: AudioPlayOptions = {}): AudioPlayback {
        if (this._disposed) {
            throw new Error('[AudioAsset] 资产已释放，无法播放');
        }

        const loop = options.loop ?? this._loop;
        const volume = options.volume ?? this._volume;
        this.retain();

        let playback!: AudioPlayback;
        let released = false;
        const onEnded = () => {
            if (released) return;
            released = true;
            this._playbacks.delete(playback);
            if (!this._disposed) {
                this.release();
            }
        };

        try {
            const busName = options.bus ?? AUDIO_DEFAULT_BUS_NAME;
            if (this._buffer) {
                const system = AudioSystem.instance;
                const destination = system.getBus(busName).destination;
                void system.unlock().catch(() => { });
                playback = new AudioBufferPlayback(
                    system.context,
                    destination,
                    this._buffer,
                    { ...options, loop, volume },
                    onEnded
                );
            } else if (this._element) {
                let context: AudioContext | null = null;
                let destination: AudioNode | null = null;
                const system = AudioSystem.instance;
                try {
                    destination = system.getBus(busName).destination;
                    context = system.context;
                    void system.unlock().catch(() => { });
                } catch {
                    // 无 AudioContext 环境（如 headless / 测试）：退回媒体元素直接播放
                    context = null;
                    destination = null;
                }
                playback = new MediaElementPlayback(
                    cloneAudioElement(this._element),
                    { ...options, loop, volume },
                    onEnded,
                    context,
                    destination
                );
            } else {
                throw new Error('[AudioAsset] 没有可播放的音频数据');
            }
        } catch (error) {
            if (!this._disposed) this.release();
            throw error;
        }

        this._playbacks.add(playback);
        const priority = options.priority;
        const accepted = AudioSystem.instance.registerVoice(playback, { priority, loop });
        if (!accepted) {
            playback.stop();
        }
        return playback;
    }

    /** 音频是 CPU/媒体资源，设备丢失无需重建。 */
    public recreate(): void {
        // no-op
    }

    public destroy(): void {
        if (this._disposed) return;
        this._disposed = true;

        for (const playback of Array.from(this._playbacks)) {
            try {
                playback.stop();
            } catch {
                // 忽略停止失败
            }
        }
        this._playbacks.clear();
        this._buffer = null;

        if (this._element) {
            try {
                this._element.pause();
                this._element.removeAttribute('src');
                this._element.load();
            } catch {
                // 忽略媒体元素清理错误
            }
            this._element = null;
        }
    }
}

/**
 * 为流式播放创建独立的 `<audio>` 元素。
 *
 * @remarks
 * `MediaElementAudioSourceNode` 与 `HTMLAudioElement` 一一对应且不能重复创建，
 * 因此每次 `play()` 使用克隆元素，避免并发播放共享播放状态 / 互相抢占。
 * 无 DOM 克隆能力的环境退回原元素（保持旧行为）。
 */
function cloneAudioElement(element: HTMLAudioElement): HTMLAudioElement {
    if (typeof element.cloneNode === 'function') {
        const clone = element.cloneNode(false) as HTMLAudioElement;
        try {
            clone.currentTime = 0;
        } catch {
            // 元数据尚未加载时部分环境不允许写入 currentTime
        }
        return clone;
    }
    return element;
}

function clamp01(value: number): number {
    return Math.max(0, Math.min(1, value));
}

