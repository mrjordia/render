import {
    AUDIO_DEFAULT_BUS_NAME,
    AUDIO_MASTER_BUS_NAME,
    DEFAULT_AUDIO_LATENCY_HINT,
    DEFAULT_AUDIO_MASTER_MUTE,
    DEFAULT_AUDIO_MASTER_VOLUME,
    DEFAULT_AUDIO_MAX_VOICES,
} from './audio-types';
import type {
    AudioBusName,
    AudioSystemConfig,
    AudioSystemEventMap,
    AudioSystemEventName,
    AudioSystemEventListener,
    AudioSystemStats,
    AudioVoiceHandle,
    AudioVoiceRegisterOptions,
} from './audio-types';
import { getAudioContextFactory } from './audio-context-provider';
import {
    clampAudioVolume,
    normalizeAudioMaxVoices,
} from './audio-math';
import { AudioBus, normalizeAudioBusName } from './audio-bus';
import { AudioAnalyser } from './audio-analyser';
import type { AudioAnalyserConfig } from './audio-analyser';
import { selectAudioVoices } from './audio-voice-selection';
import type { AudioVoiceCandidate } from './audio-voice-selection';

export type { AudioSystemConfig } from './audio-types';

type RawAudioEventListener = (event: unknown) => void;

interface AudioVoiceEntry {
    readonly id: number;
    readonly handle: AudioVoiceHandle;
    readonly priority: number;
    readonly loop: boolean;
    readonly startedAt: number;
}

interface AudioVoiceCounter {
    totalPlayRequests: number;
    voicesAccepted: number;
    voicesDropped: number;
    voicesStolen: number;
}

/**
 * 音频系统单例。
 *
 * @remarks
 * 负责 AudioContext 生命周期、主音量 / 静音、音频总线（混音分组）、并发上限、
 * `unlock / resume / suspend` 与音频解码；同时提供状态事件（`statechange` / `unlock` / `error`）
 * 以及可注入的 AudioContext 工厂（测试 / 自定义宿主）。
 *
 * 配置可通过构造函数或 {@link configure} 注入：在首次创建 AudioContext 前调用
 * `configure()` 可按需设置 `latencyHint`、`masterVolume`、`masterMute`、`maxVoices`；
 * 已有上下文时 `masterVolume` / `masterMute` 立即应用到主总线（master gain），
 * `latencyHint` 仅对下一次创建的 AudioContext 生效。
 *
 * 输出链路：`voice gain → AudioBus gain → master gain → AudioContext.destination`。
 * 总线通过 {@link getBus} 获取或创建，音量与主总线逐级相乘；`masterMute` 会静音全部总线。
 * 可选频谱 / 波形分析器通过 {@link getAnalyser} 按总线旁路挂载，默认不创建。
 *
 * @example
 * ```ts
 * AudioSystem.instance.configure({
 *     latencyHint: 'interactive',
 *     masterVolume: 0.8,
 *     masterMute: false,
 *     maxVoices: 32,
 * });
 * AudioSystem.instance.on('statechange', state => console.log(state));
 * const sfx = AudioSystem.instance.getBus('sfx');
 * sfx.volume = 0.6;
 * await AudioSystem.instance.unlock();
 * ```
 * @group 音频
 */
export class AudioSystem {
    private static _instance: AudioSystem | null = null;

    /** 全局音频系统单例；未配置时按默认配置创建。 */
    public static get instance(): AudioSystem {
        if (!AudioSystem._instance) {
            AudioSystem._instance = new AudioSystem();
        }
        return AudioSystem._instance;
    }

    private _context: AudioContext | null = null;
    private _masterBus: AudioBus | null = null;
    private readonly _buses = new Map<string, AudioBus>();
    private readonly _analysers = new Map<string, AudioAnalyser>();
    private _masterVolume: number;
    private _masterMute: boolean;
    private _maxVoices: number;
    private _latencyHint: AudioContextLatencyCategory;
    private _lastState: AudioContextState | null = null;
    private readonly _listeners = new Map<AudioSystemEventName, Set<RawAudioEventListener>>();
    private readonly _voices = new Map<number, AudioVoiceEntry>();
    private _nextVoiceId = 1;
    private readonly _voiceCounter: AudioVoiceCounter = {
        totalPlayRequests: 0,
        voicesAccepted: 0,
        voicesDropped: 0,
        voicesStolen: 0,
    };

    /**
     * @param config 音频系统配置；省略字段使用默认值
     */
    constructor(config: AudioSystemConfig = {}) {
        this._latencyHint = normalizeLatencyHint(config.latencyHint, DEFAULT_AUDIO_LATENCY_HINT);
        this._masterVolume = clampAudioVolume(
            config.masterVolume ?? DEFAULT_AUDIO_MASTER_VOLUME,
            DEFAULT_AUDIO_MASTER_VOLUME
        );
        this._masterMute = config.masterMute ?? DEFAULT_AUDIO_MASTER_MUTE;
        this._maxVoices = normalizeAudioMaxVoices(config.maxVoices, DEFAULT_AUDIO_MAX_VOICES);
    }

    /** 是否已创建 AudioContext（不会触发懒创建）。 */
    public get hasContext(): boolean {
        return this._context !== null;
    }

    /** 当前 AudioContext；首次访问时按当前配置懒创建。 */
    public get context(): AudioContext {
        if (!this._context) {
            this._createContext();
        }
        return this._context!;
    }

    /** 主输出节点（master gain）；首次访问时懒创建 AudioContext。 */
    public get destination(): AudioNode {
        if (!this._masterBus) {
            this._createContext();
        }
        return this._masterBus!.destination;
    }

    /**
     * 当前 AudioContext 状态。
     * @remarks 与 `context.state` 一致；首次访问会懒创建 AudioContext。
     */
    public get state(): AudioContextState {
        return this.context.state;
    }

    /** 当前 AudioContext 是否处于 `running`（未创建时为 `false`）。 */
    public get isUnlocked(): boolean {
        return this._context?.state === 'running';
    }

    /**
     * 当前 AudioContext 时间（秒）。
     * @remarks 用于计算 `AudioPlayOptions.when` 等精确调度时间；不会触发 AudioContext 懒创建，
     * 未创建时返回 `0`。
     */
    public get currentTime(): number {
        return this._context?.currentTime ?? 0;
    }

    /**
     * 主音量（`0 ~ 1`）。
     * @remarks 非有限值保留当前值；写入立即更新主总线增益（静音时有效增益为 `0`）。
     * 已有主总线时以总线当前音量为准，避免直接修改 `getBus('master')` 后状态不同步。
     */
    public get masterVolume(): number {
        return this._masterBus ? this._masterBus.volume : this._masterVolume;
    }

    public set masterVolume(value: number) {
        this._masterVolume = clampAudioVolume(value, this.masterVolume);
        if (this._masterBus) {
            this._masterBus.setVolume(this._masterVolume);
        }
    }

    /** 主静音开关；写入立即更新主总线增益。 */
    public get masterMute(): boolean {
        return this._masterBus ? this._masterBus.muted : this._masterMute;
    }

    public set masterMute(value: boolean) {
        const next = Boolean(value);
        if (next === this.masterMute) return;
        this._masterMute = next;
        if (this._masterBus) {
            this._masterBus.setMuted(next);
        }
    }

    /**
     * 全局同时发声上限。
     * @remarks 非有限值保留当前值；有限值向下取整且不小于 `0`（`0` 表示禁止新 voice）。
     * 该字段由语音预算选择逻辑读取，音频系统自身不直接管理播放句柄。
     */
    public get maxVoices(): number {
        return this._maxVoices;
    }

    public set maxVoices(value: number) {
        this._maxVoices = normalizeAudioMaxVoices(value, this._maxVoices);
    }

    /** 当前 AudioContext 的 latencyHint；修改需通过 {@link configure}，并对下次创建生效。 */
    public get latencyHint(): AudioContextLatencyCategory {
        return this._latencyHint;
    }

    /**
     * 批量更新音频系统配置（可在首次创建 AudioContext 前调用）。
     *
     * @param config 部分配置；省略字段保持当前值
     * @returns 当前系统实例，便于链式调用
     */
    public configure(config: Partial<AudioSystemConfig>): this {
        if (config.latencyHint !== undefined) {
            this._latencyHint = normalizeLatencyHint(config.latencyHint, this._latencyHint);
        }
        if (config.masterVolume !== undefined) {
            this.masterVolume = config.masterVolume;
        }
        if (config.masterMute !== undefined) {
            this.masterMute = config.masterMute;
        }
        if (config.maxVoices !== undefined) {
            this.maxVoices = config.maxVoices;
        }
        return this;
    }

    /**
     * 设置主音量（等价于 `masterVolume` setter，可指定淡变时长）。
     * @param value 目标音量 `0 ~ 1`
     * @param fade 淡变时长（秒），`<= 0` 立即生效
     */
    public setMasterVolume(value: number, fade = 0): void {
        this._masterVolume = clampAudioVolume(value, this.masterVolume);
        if (this._masterBus) {
            this._masterBus.setVolume(this._masterVolume, fade);
        }
    }

    /**
     * 设置主静音（可指定淡变时长）。
     * @param muted 是否静音
     * @param fade 淡变时长（秒），`<= 0` 立即生效
     */
    public setMasterMute(muted: boolean, fade = 0): void {
        const next = Boolean(muted);
        if (next === this.masterMute) return;
        this._masterMute = next;
        if (this._masterBus) {
            this._masterBus.setMuted(next, fade);
        }
    }

    /**
     * 获取或创建音频总线。
     *
     * @remarks
     * 名称为空 / 仅空白时归一化为主总线；`master` 为系统内置主总线（与
     * {@link masterVolume} / {@link masterMute} 同步）。其他名称按需创建子总线并连接到主总线；
     * 同一名称重复调用返回同一实例。首次调用会懒创建 AudioContext。
     * @param name 总线名称，默认 `master`
     * @returns 对应的音频总线实例
     */
    public getBus(name: AudioBusName = AUDIO_DEFAULT_BUS_NAME): AudioBus {
        const normalized = normalizeAudioBusName(name);
        if (!this._masterBus || !this._context) {
            this._createContext();
        }
        if (normalized === AUDIO_MASTER_BUS_NAME) {
            return this._masterBus!;
        }
        let bus = this._buses.get(normalized);
        if (!bus || bus.isDestroyed) {
            bus = new AudioBus(normalized, this._context!, this._masterBus!.destination);
            this._buses.set(normalized, bus);
        }
        return bus;
    }

    /**
     * 判断命名总线是否已存在。
     * @param name 总线名称
     * @returns 主总线在已创建 AudioContext 时返回 `true`；子总线按是否已创建返回
     */
    public hasBus(name: AudioBusName): boolean {
        const normalized = normalizeAudioBusName(name);
        if (normalized === AUDIO_MASTER_BUS_NAME) return this._masterBus !== null;
        const bus = this._buses.get(normalized);
        return !!bus && !bus.isDestroyed;
    }

    /** 当前已创建的音频总线名称列表（主总线在前）。 */
    public get busNames(): string[] {
        const names: string[] = [];
        if (this._masterBus) names.push(this._masterBus.name);
        for (const name of this._buses.keys()) names.push(name);
        return names;
    }

    /**
     * 移除并销毁命名子总线。
     *
     * @remarks
     * 主总线不可移除（返回 `false`）。已连接到该总线的播放句柄会因总线断开而静音，
     * 建议先停止相关播放再移除。
     * @param name 总线名称
     * @returns 实际移除返回 `true`；不存在或为主总线返回 `false`
     */
    public removeBus(name: AudioBusName): boolean {
        const normalized = normalizeAudioBusName(name);
        if (normalized === AUDIO_MASTER_BUS_NAME) return false;
        const bus = this._buses.get(normalized);
        if (!bus) return false;
        const analyser = this._analysers.get(normalized);
        if (analyser) {
            this._analysers.delete(normalized);
            try {
                analyser.dispose();
            } catch {
                // 忽略分析器释放失败
            }
        }
        this._buses.delete(normalized);
        bus.destroy();
        return true;
    }

    /**
     * 获取或创建指定总线上的可选分析器。
     *
     * @remarks
     * 默认不创建任何 `AnalyserNode`；首次调用会按需创建 AudioContext / 总线并挂载分析器。
     * 分析器以旁路方式接入总线增益之后，通过静音增益驱动自身，
     * 不会改变原有响度与输出路由；同一总线重复调用返回同一实例（`config` 仅在首次创建时生效）。
     * 可通过 {@link removeAnalyser}、{@link removeBus} 或 {@link destroy} 释放。
     * @param name 总线名称，默认 `master`
     * @param config 可选分析器配置（`fftSize` / 平滑 / 分贝范围）
     * @returns 该总线对应的音频分析器
     */
    public getAnalyser(
        name: AudioBusName = AUDIO_DEFAULT_BUS_NAME,
        config?: AudioAnalyserConfig
    ): AudioAnalyser {
        const normalized = normalizeAudioBusName(name);
        if (!this._masterBus || !this._context) {
            this._createContext();
        }
        const existing = this._analysers.get(normalized);
        if (existing && !existing.isDisposed) {
            return existing;
        }
        if (existing) {
            this._analysers.delete(normalized);
        }
        const bus = this.getBus(normalized);
        const destination = normalized === AUDIO_MASTER_BUS_NAME
            ? this._context!.destination
            : this._masterBus!.destination;
        const analyser = new AudioAnalyser({
            context: this._context!,
            source: bus.gainNode,
            destination,
            fftSize: config?.fftSize,
            smoothingTimeConstant: config?.smoothingTimeConstant,
            minDecibels: config?.minDecibels,
            maxDecibels: config?.maxDecibels,
        });
        this._analysers.set(normalized, analyser);
        return analyser;
    }

    /**
     * 判断指定总线是否已挂载分析器。
     * @param name 总线名称
     */
    public hasAnalyser(name: AudioBusName): boolean {
        const analyser = this._analysers.get(normalizeAudioBusName(name));
        return !!analyser && !analyser.isDisposed;
    }

    /** 当前已挂载（未释放）分析器的总线名称列表。 */
    public get analyserNames(): string[] {
        const names: string[] = [];
        for (const [name, analyser] of this._analysers) {
            if (!analyser.isDisposed) names.push(name);
        }
        return names;
    }

    /**
     * 移除并释放指定总线上的分析器。
     * @param name 总线名称
     * @returns 实际移除并释放返回 `true`；不存在返回 `false`
     */
    public removeAnalyser(name: AudioBusName): boolean {
        const normalized = normalizeAudioBusName(name);
        const analyser = this._analysers.get(normalized);
        if (!analyser) return false;
        this._analysers.delete(normalized);
        analyser.dispose();
        return true;
    }

    /**
     * 按并发预算注册一个音频 voice。
     *
     * @remarks
     * 注册时会把当前活跃 voice 与新 voice 交给 `selectAudioVoices()` 按
     * `priority` → 循环优先 → 较新优先筛选：
     * - 新 voice 未进入保留集合：计数 `voicesDropped` 并返回 `false`（调用方应停止 / 丢弃新 voice）；
     * - 新 voice 被保留：被挤出的旧 voice 会调用 `stop()` 抢占并计入 `voicesStolen`，
     *   新 voice 加入活跃集合并自动在 `ended` 后注销。
     * `maxVoices = 0` 时全部拒绝。已停止的句柄会被直接拒绝。
     * @param handle 播放句柄（满足 `AudioVoiceHandle` 的 `AudioPlayback`）
     * @param options 优先级与循环标记
     * @returns 新 voice 是否被接受
     */
    public registerVoice(
        handle: AudioVoiceHandle,
        options: AudioVoiceRegisterOptions = {}
    ): boolean {
        this._voiceCounter.totalPlayRequests++;
        if (handle.state === 'stopped') {
            this._voiceCounter.voicesDropped++;
            return false;
        }
        const now = this._context?.currentTime ?? 0;
        const priority = options.priority !== undefined && Number.isFinite(options.priority)
            ? options.priority
            : 0;
        const loop = options.loop === true;
        const newId = this._nextVoiceId++;
        const candidates: AudioVoiceCandidate[] = [];
        for (const entry of this._voices.values()) {
            candidates.push({
                id: String(entry.id),
                priority: entry.priority,
                loop: entry.loop,
                age: Math.max(0, now - entry.startedAt),
            });
        }
        candidates.push({ id: String(newId), priority, loop, age: 0 });
        const selection = selectAudioVoices(candidates, this._maxVoices);
        const newIdText = String(newId);
        const accepted = selection.selected.some(candidate => candidate.id === newIdText);
        if (!accepted) {
            this._voiceCounter.voicesDropped++;
            return false;
        }
        for (const dropped of selection.dropped) {
            const id = Number(dropped.id);
            const entry = this._voices.get(id);
            if (!entry) continue;
            this._voices.delete(id);
            this._voiceCounter.voicesStolen++;
            try {
                entry.handle.stop();
            } catch {
                // 忽略抢占时的停止失败
            }
        }
        const entry: AudioVoiceEntry = {
            id: newId,
            handle,
            priority,
            loop,
            startedAt: now,
        };
        this._voices.set(newId, entry);
        this._voiceCounter.voicesAccepted++;
        void handle.ended.then(() => {
            if (this._voices.get(newId) === entry) {
                this._voices.delete(newId);
            }
        });
        return true;
    }

    /**
     * 直接注销一个音频 voice（通常由 `ended` 自动处理）。
     * @param handle 之前注册的播放句柄
     */
    public unregisterVoice(handle: AudioVoiceHandle): void {
        for (const [id, entry] of this._voices) {
            if (entry.handle === handle) {
                this._voices.delete(id);
                return;
            }
        }
    }

    /**
     * 获取音频系统统计快照。
     * @returns 当前活跃 voice、预算计数、总线与上下文状态
     */
    public stats(): AudioSystemStats {
        return {
            activeVoices: this._voices.size,
            maxVoices: this._maxVoices,
            totalPlayRequests: this._voiceCounter.totalPlayRequests,
            voicesAccepted: this._voiceCounter.voicesAccepted,
            voicesDropped: this._voiceCounter.voicesDropped,
            voicesStolen: this._voiceCounter.voicesStolen,
            buses: this.busNames.length,
            analysers: this.analyserNames.length,
            hasContext: this.hasContext,
            contextState: this._context?.state ?? null,
            masterVolume: this.masterVolume,
            masterMute: this.masterMute,
        };
    }

    /**
     * 订阅音频系统事件。
     *
     * @param event 事件名称
     * @param listener 事件回调
     * @returns 当前系统实例，便于链式调用
     */
    public on<K extends AudioSystemEventName>(
        event: K,
        listener: AudioSystemEventListener<K>
    ): this {
        let set = this._listeners.get(event);
        if (!set) {
            set = new Set<RawAudioEventListener>();
            this._listeners.set(event, set);
        }
        set.add(listener as unknown as RawAudioEventListener);
        return this;
    }

    /**
     * 取消订阅音频系统事件。
     *
     * @param event 事件名称
     * @param listener 之前通过 {@link on} / {@link once} 注册的回调
     * @returns 当前系统实例，便于链式调用
     */
    public off<K extends AudioSystemEventName>(
        event: K,
        listener: AudioSystemEventListener<K>
    ): this {
        this._listeners.get(event)?.delete(listener as unknown as RawAudioEventListener);
        return this;
    }

    /**
     * 订阅一次音频系统事件（触发后自动取消订阅）。
     *
     * @param event 事件名称
     * @param listener 事件回调
     * @returns 当前系统实例，便于链式调用
     */
    public once<K extends AudioSystemEventName>(
        event: K,
        listener: AudioSystemEventListener<K>
    ): this {
        const wrapper: AudioSystemEventListener<K> = payload => {
            this.off(event, wrapper);
            listener(payload);
        };
        return this.on(event, wrapper);
    }

    /**
     * 恢复 AudioContext 运行（必须在用户手势中调用以解除浏览器自动播放限制）。
     *
     * @remarks
     * 当上下文状态非 `running` 时会调用 `resume()`；成功恢复后触发一次
     * `unlock` 事件（同时 `statechange` 会先反映状态变化）。失败时触发 `error` 并抛出。
     */
    public async unlock(): Promise<void> {
        const context = this.context;
        let resumed = false;
        const state = context.state as string;
        if (state === 'suspended' || state === 'interrupted') {
            try {
                await context.resume();
            } catch (error) {
                const normalized = toAudioError(error);
                this._emit('error', normalized);
                throw normalized;
            }
            resumed = true;
        }
        this._handleStateChange();
        if (resumed && context.state === 'running') {
            this._emit('unlock', undefined);
        }
    }

    /** {@link unlock} 的别名。 */
    public async resume(): Promise<void> {
        await this.unlock();
    }

    /** 暂停 AudioContext 运行；当前非 `running` 时为空操作。 */
    public async suspend(): Promise<void> {
        const context = this._context;
        if (!context || context.state !== 'running') return;
        try {
            await context.suspend();
        } catch (error) {
            const normalized = toAudioError(error);
            this._emit('error', normalized);
            throw normalized;
        }
        this._handleStateChange();
    }

    /**
     * 解码音频字节为 `AudioBuffer`。
     *
     * @param data 音频文件字节；内部会复制一份传给 `decodeAudioData`
     * @returns 解码后的 AudioBuffer；失败时触发 `error` 事件并 reject
     */
    public async decode(data: ArrayBuffer): Promise<AudioBuffer> {
        const context = this.context;
        return new Promise<AudioBuffer>((resolve, reject) => {
            const onError = (error: unknown) => {
                const normalized = toAudioError(error);
                this._emit('error', normalized);
                reject(normalized);
            };
            try {
                context.decodeAudioData(data.slice(0), resolve, onError);
            } catch (error) {
                onError(error);
            }
        });
    }

    /**
     * 创建指定声道 / 长度 / 采样率的空 `AudioBuffer`。
     * @param channels 声道数
     * @param length 帧数
     * @param sampleRate 采样率
     * @returns 新建的空 AudioBuffer
     */
    public createBuffer(channels: number, length: number, sampleRate: number): AudioBuffer {
        return this.context.createBuffer(channels, length, sampleRate);
    }

    /**
     * 关闭并释放当前 AudioContext 与全部音频总线。
     *
     * @remarks
     * 触发 `statechange`（`closed`）后会清空上下文与子总线引用；主音量 / 静音配置与
     * 事件监听器保留，下次访问 `context` / `destination` / `getBus` 会按当前配置重新创建
     * AudioContext。子总线需在重建后重新通过 {@link getBus} 获取并配置。
     */
    public destroy(): void {
        for (const entry of Array.from(this._voices.values())) {
            try {
                entry.handle.stop();
            } catch {
                // 忽略销毁时的停止失败
            }
        }
        this._voices.clear();
        this._nextVoiceId = 1;
        this._voiceCounter.totalPlayRequests = 0;
        this._voiceCounter.voicesAccepted = 0;
        this._voiceCounter.voicesDropped = 0;
        this._voiceCounter.voicesStolen = 0;

        for (const analyser of Array.from(this._analysers.values())) {
            try {
                analyser.dispose();
            } catch {
                // 忽略分析器释放失败
            }
        }
        this._analysers.clear();

        const context = this._context;
        if (!context) return;
        const masterBus = this._masterBus;
        if (masterBus) {
            this._masterVolume = masterBus.volume;
            this._masterMute = masterBus.muted;
        }
        for (const bus of this._buses.values()) {
            bus.destroy();
        }
        this._buses.clear();
        masterBus?.destroy();
        this._context = null;
        this._masterBus = null;
        this._lastState = null;
        if (context.state !== 'closed') {
            this._emit('statechange', 'closed');
            void context.close().catch(() => { });
        }
    }

    private _createContext(): void {
        let context: AudioContext;
        try {
            context = this._createRawContext();
            const masterBus = new AudioBus(
                AUDIO_MASTER_BUS_NAME,
                context,
                context.destination,
                { volume: this._masterVolume, muted: this._masterMute }
            );

            this._context = context;
            this._masterBus = masterBus;
            this._lastState = context.state;
            this._attachStateListener(context);
        } catch (error) {
            const normalized = toAudioError(error);
            this._emit('error', normalized);
            throw normalized;
        }
    }

    private _createRawContext(): AudioContext {
        const factory = getAudioContextFactory();
        if (factory) {
            const context = factory({ latencyHint: this._latencyHint });
            if (!context) {
                throw new Error('[AudioSystem] AudioContext 工厂返回空值');
            }
            return context;
        }
        const globalWithAudio = globalThis as unknown as {
            AudioContext?: typeof AudioContext;
            webkitAudioContext?: typeof AudioContext;
        };
        const Ctor = globalWithAudio.AudioContext ?? globalWithAudio.webkitAudioContext;
        if (!Ctor) {
            throw new Error('[AudioSystem] 当前环境不支持 AudioContext');
        }
        return new Ctor({ latencyHint: this._latencyHint });
    }

    private _attachStateListener(context: AudioContext): void {
        const handler = () => this._handleStateChange();
        if (typeof context.addEventListener === 'function') {
            context.addEventListener('statechange', handler);
            return;
        }
        (context as unknown as { onstatechange?: (() => void) | null }).onstatechange = handler;
    }

    private _handleStateChange(): void {
        const context = this._context;
        if (!context) return;
        const state = context.state;
        if (state === this._lastState) return;
        this._lastState = state;
        this._emit('statechange', state);
    }

    private _emit<K extends AudioSystemEventName>(event: K, payload: AudioSystemEventMap[K]): void {
        const listeners = this._listeners.get(event);
        if (!listeners || listeners.size === 0) return;
        for (const listener of Array.from(listeners)) {
            try {
                listener(payload);
            } catch (error) {
                console.error(`[AudioSystem] 事件监听器异常: ${event}`, error);
            }
        }
    }
}

function normalizeLatencyHint(
    value: AudioContextLatencyCategory | undefined,
    fallback: AudioContextLatencyCategory
): AudioContextLatencyCategory {
    if (value === undefined) return fallback;
    if (value === 'balanced' || value === 'interactive' || value === 'playback') return value;
    console.warn(`[AudioSystem] latencyHint 非法: ${String(value)}，保持 ${fallback}`);
    return fallback;
}

function toAudioError(value: unknown): Error {
    return value instanceof Error ? value : new Error(String(value));
}
