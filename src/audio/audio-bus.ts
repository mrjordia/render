import { AUDIO_DEFAULT_BUS_NAME } from './audio-types';
import type { AudioBusName } from './audio-types';
import { clampAudioVolume, resolveAudioOutputGain } from './audio-math';
import { applyAudioGainFade } from './audio-gain';

/**
 * 归一化音频总线名称。
 *
 * @remarks
 * 去除首尾空白；空字符串 / `null` / `undefined` / 仅空白回退到
 * {@link AUDIO_DEFAULT_BUS_NAME}（`master`）。总线名称大小写保持原样。
 * @param name 原始总线名称
 * @returns 归一化后的非空总线名称
 * @group 音频
 */
export function normalizeAudioBusName(name: string | null | undefined): string {
    if (typeof name !== 'string') return AUDIO_DEFAULT_BUS_NAME;
    const trimmed = name.trim();
    return trimmed.length > 0 ? trimmed : AUDIO_DEFAULT_BUS_NAME;
}

/**
 * 音频总线配置。
 * @group 音频
 */
export interface AudioBusConfig {
    /** 总线音量 `0 ~ 1`，默认 `1` */
    volume?: number;
    /** 是否静音，默认 `false` */
    muted?: boolean;
}

/**
 * 音频总线（混音分组）。
 *
 * @remarks
 * 一条总线封装一个 `GainNode`，把该组 voice 汇总后输出到父节点（主总线 / master gain）。
 * 输出增益 = `muted ? 0 : volume`，与主总线增益逐级相乘；因此静音或降低主音量会作用于
 * 所有子总线，而子总线之间互不影响。
 *
 * 总线通过 `AudioSystem.getBus()` / `AudioSystem.removeBus()` 管理，
 * 随 AudioContext 创建 / 释放；也可直接构造用于独立混音链路。
 * 音量 / 静音可带线性淡变（`setVolume` / `setMuted` 的 `fade` 参数）。
 * @example
 * ```ts
 * const sfx = AudioSystem.instance.getBus('sfx');
 * sfx.volume = 0.6;
 * sfx.setMuted(true, 0.2);
 * ```
 * @group 音频
 */
export class AudioBus {
    /** 归一化后的总线名称。 */
    public readonly name: AudioBusName;

    private readonly _context: AudioContext;
    private readonly _gain: GainNode;
    private _volume: number;
    private _muted: boolean;
    private _destroyed = false;

    /**
     * 创建总线并连接到父节点。
     * @param name 总线名称（会经 `normalizeAudioBusName` 归一化）
     * @param context 所属 AudioContext
     * @param destination 父节点（主总线 destination 或外部目标）
     * @param config 初始音量 / 静音配置
     */
    public constructor(
        name: AudioBusName,
        context: AudioContext,
        destination: AudioNode,
        config: AudioBusConfig = {}
    ) {
        this.name = normalizeAudioBusName(name);
        this._context = context;
        this._volume = clampAudioVolume(config.volume ?? 1, 1);
        this._muted = config.muted === true;
        const gain = context.createGain();
        gain.gain.value = resolveAudioOutputGain(this._volume, this._muted);
        gain.connect(destination);
        this._gain = gain;
    }

    /** 总线输出节点；播放 voice 连接到该节点。 */
    public get destination(): AudioNode {
        return this._gain;
    }

    /** 底层 GainNode（高级用法 / 测试观察）。 */
    public get gainNode(): GainNode {
        return this._gain;
    }

    /** 总线音量（`0 ~ 1`，不含静音状态）。 */
    public get volume(): number {
        return this._volume;
    }

    public set volume(value: number) {
        this.setVolume(value);
    }

    /** 当前是否静音。 */
    public get muted(): boolean {
        return this._muted;
    }

    public set muted(value: boolean) {
        this.setMuted(value);
    }

    /** 总线是否已销毁。 */
    public get isDestroyed(): boolean {
        return this._destroyed;
    }

    /**
     * 设置总线音量（可与静音叠加）。
     * @param volume 目标音量 `0 ~ 1`；非有限值保留当前音量
     * @param fade 淡变时长（秒），`<= 0` 立即生效
     */
    public setVolume(volume: number, fade = 0): void {
        if (this._destroyed) return;
        const target = clampAudioVolume(volume, this._volume);
        this._volume = target;
        applyAudioGainFade(
            this._gain.gain,
            this._context.currentTime,
            resolveAudioOutputGain(target, this._muted),
            fade
        );
    }

    /**
     * 设置总线静音。
     * @param muted 是否静音
     * @param fade 淡变时长（秒），`<= 0` 立即生效
     */
    public setMuted(muted: boolean, fade = 0): void {
        if (this._destroyed) return;
        const next = Boolean(muted);
        if (next === this._muted) return;
        this._muted = next;
        applyAudioGainFade(
            this._gain.gain,
            this._context.currentTime,
            resolveAudioOutputGain(this._volume, next),
            fade
        );
    }

    /** 释放总线：断开输出节点；可重复调用。 */
    public destroy(): void {
        if (this._destroyed) return;
        this._destroyed = true;
        try {
            this._gain.disconnect();
        } catch {
            // 节点已断开时忽略
        }
    }
}
