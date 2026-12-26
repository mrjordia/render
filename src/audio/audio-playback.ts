import type {
    AudioPlayOptions,
    AudioPlayback,
} from '../asset/assets/audio-asset';
import type { AudioPlaybackState } from './audio-types';
import { clampAudioVolume } from './audio-math';
import {
    applyAudioGainFade,
    applyAudioInitialGain,
    normalizeAudioFade,
} from './audio-gain';

/**
 * 基于 `AudioBufferSourceNode` 的播放句柄。
 *
 * @remarks
 * 支持暂停 / 恢复 / seek、循环区间、精确 `when` 调度、音量与淡入淡出、
 * 运行时播放速率调整与自定义 destination。
 *
 * `AudioBufferSourceNode` 是一次性节点，无法真正暂停或改变起始位置：
 * 暂停、恢复、seek 与播放速率变化通过停止旧 source 并按新的偏移 / 速率重建 source 实现，
 * 过程中保持同一 gain 节点与对外 `ended` 生命周期。
 * @group 音频
 */
export class AudioBufferPlayback implements AudioPlayback {
    /** 播放结束（自然结束或被停止）时 resolve 的 Promise。 */
    public readonly ended: Promise<void>;

    private readonly _context: AudioContext;
    private readonly _buffer: AudioBuffer;
    private readonly _gain: GainNode;
    private readonly _onEnded?: () => void;
    private readonly _loop: boolean;
    private readonly _loopStart: number;
    private readonly _loopEnd: number;
    private _playbackRate: number;
    private _volume: number;
    private _source: AudioBufferSourceNode | null = null;
    private _state: AudioPlaybackState = 'idle';
    private _finished = false;
    private _stopping = false;
    private _startContextTime = 0;
    private _startOffset = 0;
    private _pausedPosition = 0;
    private _resolveEnded!: () => void;

    /**
     * 创建并开始播放。
     * @param context 所属 AudioContext
     * @param destination 默认输出目标节点
     * @param buffer 待播放的音频缓冲
     * @param options 播放选项（音量 / 循环 / 循环区间 / 淡入 / 速率 / 起点 / `when` / 目标节点）
     * @param onEnded 结束回调
     */
    constructor(
        context: AudioContext,
        destination: AudioNode,
        buffer: AudioBuffer,
        options: AudioPlayOptions,
        onEnded?: () => void
    ) {
        this._context = context;
        this._buffer = buffer;
        this._onEnded = onEnded;
        this.ended = new Promise<void>(resolve => {
            this._resolveEnded = resolve;
        });

        const duration = this.duration;
        this._loop = options.loop === true;
        const loopPoints = resolveLoopPoints(duration, options.loopStart, options.loopEnd);
        this._loopStart = loopPoints.start;
        this._loopEnd = loopPoints.end;
        this._playbackRate = normalizePlaybackRate(options.playbackRate ?? 1);
        this._volume = clampAudioVolume(options.volume ?? 1, 1);

        const offset = clampPlaybackTime(options.offset ?? 0, duration);
        this._pausedPosition = offset;
        const startAt = resolveStartTime(context, options.when);

        const gain = context.createGain();
        gain.connect(options.destination ?? destination);
        this._gain = gain;
        applyAudioInitialGain(gain.gain, this._volume, options.fadeIn ?? 0, startAt);

        try {
            this._startSource(startAt, offset);
        } catch (error) {
            this._disposeSource();
            this._disconnectGain();
            this._finished = true;
            this._state = 'stopped';
            this._resolveEnded();
            throw error;
        }
    }

    /** 当前播放状态。 */
    public get state(): AudioPlaybackState {
        return this._state;
    }

    /** 媒体总时长（秒）；空缓冲返回 0。 */
    public get duration(): number {
        const duration = this._buffer.duration;
        return Number.isFinite(duration) && duration > 0 ? duration : 0;
    }

    /**
     * 当前播放位置（秒）。
     * @remarks 循环播放时返回循环区间内映射后的位置；停止后返回停止瞬间的位置。
     */
    public get currentTime(): number {
        const duration = this.duration;
        if (this._state === 'playing' && !this._finished) {
            const elapsed = Math.max(0, this._context.currentTime - this._startContextTime);
            const raw = this._startOffset + elapsed * this._playbackRate;
            if (this._loop) return this._wrapLoopPosition(raw);
            return Math.max(0, Math.min(raw, duration));
        }
        return Math.max(0, Math.min(this._pausedPosition, duration));
    }

    /** 是否循环播放。 */
    public get loop(): boolean {
        return this._loop;
    }

    /** 当前音量（`0 ~ 1`）。 */
    public get volume(): number {
        return this._volume;
    }

    /** 当前播放速率。 */
    public get playbackRate(): number {
        return this._playbackRate;
    }

    /**
     * 设置音量。
     * @param volume 目标音量（`[0, 1]`）
     * @param fade 淡变时长（秒），0 表示立即
     */
    public setVolume(volume: number, fade = 0): void {
        if (this._finished || this._stopping) return;
        const target = clampAudioVolume(volume, this._volume);
        this._volume = target;
        applyAudioGainFade(this._gain.gain, this._context.currentTime, target, fade);
    }

    /**
     * 设置播放速率（播放中立即生效，不中断当前 source）。
     * @param rate 目标速率（必须 > 0；非法值回退 1）
     */
    public setPlaybackRate(rate: number): void {
        const next = normalizePlaybackRate(rate);
        if (next === this._playbackRate) return;
        if (this._finished || this._stopping) {
            this._playbackRate = next;
            return;
        }
        if (this._state === 'playing') {
            const now = this._context.currentTime;
            const position = this.currentTime;
            this._playbackRate = next;
            if (now >= this._startContextTime) {
                this._startOffset = position;
                this._startContextTime = now;
            }
            if (this._source) {
                this._source.playbackRate.value = next;
            }
            return;
        }
        this._playbackRate = next;
    }

    /** 暂停播放，记录当前位置并停止当前 source。 */
    public pause(): void {
        if (this._state !== 'playing' || this._stopping || this._finished) return;
        const position = this.currentTime;
        this._disposeSource();
        this._pausedPosition = position;
        this._state = 'paused';
    }

    /** 从暂停位置恢复播放（按当前 playbackRate 重建 source）。 */
    public resume(): void {
        if (this._state !== 'paused' || this._stopping || this._finished) return;
        try {
            this._startSource(this._context.currentTime, this._pausedPosition);
        } catch (error) {
            console.warn('[AudioPlayback] 恢复播放失败', error);
            this._disposeSource();
            this._finish();
        }
    }

    /**
     * 跳转到指定播放位置。
     * @param time 目标位置（秒）；会钳制到 `[0, duration]`
     */
    public seek(time: number): void {
        if (this._finished || this._stopping) return;
        const target = clampPlaybackTime(time, this.duration);
        if (this._state === 'playing') {
            try {
                this._disposeSource();
                this._startSource(this._context.currentTime, target);
            } catch (error) {
                console.warn('[AudioPlayback] seek 失败', error);
                this._disposeSource();
                this._pausedPosition = target;
                this._state = 'paused';
            }
            return;
        }
        this._pausedPosition = target;
    }

    /**
     * 停止播放。
     * @param fadeOut 淡出时长（秒），0 表示立即停止
     */
    public stop(fadeOut = 0): void {
        if (this._finished || this._stopping) return;
        const fade = normalizeAudioFade(fadeOut);
        if (this._state !== 'playing' || fade <= 0) {
            this._disposeSource();
            this._finish();
            return;
        }
        this._stopping = true;
        applyAudioGainFade(this._gain.gain, this._context.currentTime, 0, fade);
        this._volume = 0;
        const source = this._source;
        if (!source) {
            this._finish();
            return;
        }
        try {
            source.stop(this._context.currentTime + fade);
        } catch {
            this._finish();
        }
    }

    private _startSource(startAt: number, offset: number): void {
        const source = this._context.createBufferSource();
        source.buffer = this._buffer;
        source.loop = this._loop;
        if (this._loop) {
            source.loopStart = this._loopStart;
            source.loopEnd = this._loopEnd;
        }
        source.playbackRate.value = this._playbackRate;
        source.connect(this._gain);
        source.onended = () => this._handleSourceEnded(source);

        this._source = source;
        this._startContextTime = startAt;
        this._startOffset = offset;
        this._pausedPosition = offset;
        this._state = 'playing';
        source.start(startAt, offset);
    }

    private _handleSourceEnded(source: AudioBufferSourceNode): void {
        if (this._source !== source) return;
        this._source = null;
        if (this._finished) return;
        this._finish();
    }

    private _disposeSource(): void {
        const source = this._source;
        if (!source) return;
        this._source = null;
        source.onended = null;
        try {
            source.stop();
        } catch {
            // 已经停止
        }
        try {
            source.disconnect();
        } catch {
            // 忽略
        }
    }

    private _disconnectGain(): void {
        try {
            this._gain.disconnect();
        } catch {
            // 忽略
        }
    }

    private _wrapLoopPosition(raw: number): number {
        const loopStart = this._loopStart;
        const loopEnd = this._loopEnd;
        const region = loopEnd - loopStart;
        if (region <= 0) return Math.max(0, Math.min(raw, this.duration));
        if (raw < loopStart) return raw;
        return loopStart + ((raw - loopStart) % region);
    }

    /** 结束播放：断开节点、resolve `ended` 并触发回调。 */
    private _finish(): void {
        if (this._finished) return;
        this._pausedPosition = this.currentTime;
        this._finished = true;
        this._stopping = false;
        this._state = 'stopped';
        this._disposeSource();
        this._disconnectGain();
        this._resolveEnded();
        this._onEnded?.();
    }
}

/**
 * 基于 `HTMLAudioElement` 的流式播放句柄。
 *
 * @remarks
 * 通过媒体元素播放（适合长音频 / 流式）。提供 AudioContext / destination 时，
 * 通过 `MediaElementAudioSourceNode → GainNode → destination` 路由，
 * 音量 / 淡入淡出 / 主音量与 bus 均生效；未提供 AudioContext（例如无 Web Audio 环境）时
 * 退回直接设置元素音量，此时淡变与 `when` 延迟不生效。
 *
 * 媒体元素不能精确调度到 AudioContext 时间，`when` 以相对延迟近似；
 * `loopStart` / `loopEnd` 在流式模式不生效。
 * @group 音频
 */
export class MediaElementPlayback implements AudioPlayback {
    /** 播放结束（自然结束或被停止）时 resolve 的 Promise。 */
    public readonly ended: Promise<void>;

    private readonly _element: HTMLAudioElement;
    private readonly _context: AudioContext | null;
    private readonly _gain: GainNode | null;
    private readonly _mediaSource: MediaElementAudioSourceNode | null;
    private readonly _onEnded?: () => void;
    private readonly _handleEnded: () => void;
    private readonly _loop: boolean;
    private _playbackRate: number;
    private _volume: number;
    private _state: AudioPlaybackState = 'idle';
    private _finished = false;
    private _stopping = false;
    private _lastTime = 0;
    private _whenTimer: ReturnType<typeof setTimeout> | null = null;
    private _fadeStopTimer: ReturnType<typeof setTimeout> | null = null;
    private _resolveEnded!: () => void;

    /**
     * 应用选项并开始播放。
     * @param element 目标音频元素
     * @param options 播放选项（音量 / 循环 / 淡入 / 速率 / 起点 / `when`）
     * @param onEnded 结束回调
     * @param context 可选 AudioContext；提供后启用 gain 路由
     * @param destination 可选默认输出目标节点；省略时使用 `context.destination`
     */
    constructor(
        element: HTMLAudioElement,
        options: AudioPlayOptions,
        onEnded?: () => void,
        context?: AudioContext | null,
        destination?: AudioNode | null
    ) {
        this._element = element;
        this._onEnded = onEnded;
        this._context = context ?? null;
        this.ended = new Promise<void>(resolve => {
            this._resolveEnded = resolve;
        });

        this._loop = options.loop ?? element.loop;
        this._playbackRate = normalizePlaybackRate(options.playbackRate ?? element.playbackRate ?? 1);
        this._volume = clampAudioVolume(options.volume ?? element.volume, 1);
        element.loop = this._loop;
        element.playbackRate = this._playbackRate;
        if (options.offset !== undefined) {
            try {
                element.currentTime = Math.max(0, options.offset);
            } catch {
                // 元数据未就绪时部分环境不允许写入 currentTime
            }
        }

        let gain: GainNode | null = null;
        let mediaSource: MediaElementAudioSourceNode | null = null;
        if (this._context) {
            const target = options.destination ?? destination ?? this._context.destination;
            let createdGain: GainNode | null = null;
            try {
                createdGain = this._context.createGain();
                createdGain.connect(target);
                const sourceNode = this._context.createMediaElementSource(element);
                sourceNode.connect(createdGain);
                gain = createdGain;
                mediaSource = sourceNode;
            } catch (error) {
                console.warn('[AudioPlayback] 无法通过 AudioContext 路由媒体元素，退回直接播放', error);
                try {
                    createdGain?.disconnect();
                } catch {
                    // 忽略
                }
                gain = null;
                mediaSource = null;
            }
        }
        this._gain = gain;
        this._mediaSource = mediaSource;

        this._handleEnded = () => this._finish();
        element.addEventListener('ended', this._handleEnded);

        if (this._context && this._gain) {
            element.volume = 1;
            applyAudioInitialGain(
                this._gain.gain,
                this._volume,
                options.fadeIn ?? 0,
                resolveStartTime(this._context, options.when)
            );
        } else {
            element.volume = this._volume;
        }

        this._state = 'playing';
        const startDelay = this._resolveStartDelay(options.when);
        if (startDelay > 0) {
            this._whenTimer = setTimeout(() => {
                this._whenTimer = null;
                if (this._state === 'playing' && !this._finished && !this._stopping) {
                    this._playElement();
                }
            }, startDelay);
        } else {
            this._playElement();
        }
    }

    /** 当前播放状态。 */
    public get state(): AudioPlaybackState {
        return this._state;
    }

    /** 当前播放位置（秒）；停止后返回停止瞬间的位置。 */
    public get currentTime(): number {
        if (this._finished) return this._lastTime;
        return this._readElementTime();
    }

    /** 媒体总时长（秒）；元数据未就绪时为 0。 */
    public get duration(): number {
        const duration = this._element.duration;
        return Number.isFinite(duration) && duration > 0 ? duration : 0;
    }

    /** 是否循环播放。 */
    public get loop(): boolean {
        return this._loop;
    }

    /** 当前音量（`0 ~ 1`）。 */
    public get volume(): number {
        return this._volume;
    }

    /** 当前播放速率。 */
    public get playbackRate(): number {
        return this._playbackRate;
    }

    /**
     * 设置音量。
     * @param volume 目标音量（`[0, 1]`）
     * @param fade 淡变时长（秒）；仅在 AudioContext 路由模式下支持
     */
    public setVolume(volume: number, fade = 0): void {
        if (this._finished || this._stopping) return;
        const target = clampAudioVolume(volume, this._volume);
        this._volume = target;
        if (this._gain && this._context) {
            applyAudioGainFade(this._gain.gain, this._context.currentTime, target, fade);
        } else if (!this._finished) {
            this._element.volume = target;
        }
    }

    /**
     * 设置播放速率。
     * @param rate 目标速率（必须 > 0；非法值回退 1）
     */
    public setPlaybackRate(rate: number): void {
        const next = normalizePlaybackRate(rate);
        if (next === this._playbackRate) return;
        this._playbackRate = next;
        try {
            this._element.playbackRate = next;
        } catch {
            // 忽略
        }
    }

    /** 暂停播放（取消未触发的 `when` 延迟）。 */
    public pause(): void {
        if (this._state !== 'playing' || this._stopping || this._finished) return;
        this._clearWhenTimer();
        try {
            this._element.pause();
        } catch {
            // 忽略
        }
        this._state = 'paused';
    }

    /** 从暂停位置恢复播放。 */
    public resume(): void {
        if (this._state !== 'paused' || this._stopping || this._finished) return;
        this._state = 'playing';
        this._playElement();
    }

    /**
     * 跳转到指定时间。
     * @param time 目标时间（秒）；会钳制到 `[0, duration]`
     */
    public seek(time: number): void {
        if (this._finished || this._stopping) return;
        const duration = this.duration;
        let target = Number.isFinite(time) ? Math.max(0, time) : 0;
        if (duration > 0) target = Math.min(target, duration);
        try {
            this._element.currentTime = target;
        } catch {
            // 忽略
        }
    }

    /**
     * 停止播放并复位到开头。
     * @param fadeOut 淡出时长（秒），0 表示立即停止；仅在 AudioContext 路由模式下支持淡出
     */
    public stop(fadeOut = 0): void {
        if (this._finished || this._stopping) return;
        this._clearWhenTimer();
        const fade = normalizeAudioFade(fadeOut);
        if (fade > 0 && this._gain && this._context) {
            this._stopping = true;
            applyAudioGainFade(this._gain.gain, this._context.currentTime, 0, fade);
            this._volume = 0;
            this._fadeStopTimer = setTimeout(() => {
                this._fadeStopTimer = null;
                this._finish();
            }, fade * 1000);
            return;
        }
        this._finish();
    }

    private _resolveStartDelay(when: number | undefined): number {
        if (!this._context || when === undefined || !Number.isFinite(when)) return 0;
        const delay = (when - this._context.currentTime) * 1000;
        return delay > 0 ? delay : 0;
    }

    private _playElement(): void {
        let result: Promise<void> | undefined;
        try {
            result = this._element.play();
        } catch (error) {
            console.warn('[AudioPlayback] 媒体播放失败', error);
            this.stop();
            return;
        }
        if (result && typeof result.catch === 'function') {
            void result.catch(error => {
                console.warn('[AudioPlayback] 媒体播放失败', error);
                this.stop();
            });
        }
    }

    private _readElementTime(): number {
        const value = this._element.currentTime;
        return Number.isFinite(value) && value > 0 ? value : 0;
    }

    private _clearWhenTimer(): void {
        if (this._whenTimer !== null) {
            clearTimeout(this._whenTimer);
            this._whenTimer = null;
        }
    }

    private _clearTimers(): void {
        this._clearWhenTimer();
        if (this._fadeStopTimer !== null) {
            clearTimeout(this._fadeStopTimer);
            this._fadeStopTimer = null;
        }
    }

    /** 结束播放：解绑事件、断开节点、resolve `ended` 并触发回调。 */
    private _finish(): void {
        if (this._finished) return;
        this._lastTime = this._readElementTime();
        this._finished = true;
        this._stopping = false;
        this._state = 'stopped';
        this._clearTimers();
        try {
            this._element.removeEventListener('ended', this._handleEnded);
        } catch {
            // 忽略
        }
        try {
            this._element.pause();
            this._element.currentTime = 0;
        } catch {
            // 忽略媒体元素清理错误
        }
        try {
            this._mediaSource?.disconnect();
        } catch {
            // 忽略
        }
        try {
            this._gain?.disconnect();
        } catch {
            // 忽略
        }
        this._resolveEnded();
        this._onEnded?.();
    }
}

function normalizePlaybackRate(rate: number): number {
    return Number.isFinite(rate) && rate > 0 ? rate : 1;
}

function clampPlaybackTime(time: number, duration: number): number {
    if (!Number.isFinite(time)) return 0;
    const lower = Math.max(0, time);
    return duration > 0 ? Math.min(lower, duration) : lower;
}

function resolveStartTime(context: AudioContext, when: number | undefined): number {
    const now = context.currentTime;
    if (when === undefined || !Number.isFinite(when)) return now;
    return Math.max(now, when);
}

function resolveLoopPoints(
    duration: number,
    start: number | undefined,
    end: number | undefined
): { start: number; end: number } {
    const safeDuration = Number.isFinite(duration) && duration > 0 ? duration : 0;
    let loopStart = start !== undefined && Number.isFinite(start)
        ? Math.max(0, Math.min(start, safeDuration))
        : 0;
    let loopEnd = end !== undefined && Number.isFinite(end)
        ? Math.max(0, Math.min(end, safeDuration))
        : safeDuration;
    if (loopEnd <= loopStart) {
        loopStart = 0;
        loopEnd = safeDuration;
    }
    return { start: loopStart, end: loopEnd };
}
