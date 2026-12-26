import type { AudioPlayback } from '../asset/assets/audio-asset';
import { AudioSystem } from './audio-system';
import { clampAudioVolume } from './audio-math';
import { normalizeAudioFade } from './audio-gain';

/** 默认交叉淡变时长（秒）。 */
export const DEFAULT_AUDIO_CROSS_FADE_DURATION = 1;

/**
 * 两路播放句柄交叉淡变选项。
 * @group 音频
 */
export interface AudioCrossFadeOptions {
    /** 淡变时长（秒），默认 {@link DEFAULT_AUDIO_CROSS_FADE_DURATION}（1）；`<= 0` 立即切换。 */
    duration?: number;
    /** 目标句柄淡入后的音量（`0 ~ 1`）；省略时使用目标句柄当前 `volume`。 */
    toVolume?: number;
}

/**
 * 计算相对当前 AudioContext 时间的绝对启动时间（用于 `AudioPlayOptions.when`）。
 *
 * @remarks
 * 读取 `AudioSystem.currentTime` 不会主动创建 AudioContext；未创建时返回 `0 + delay`。
 * 负数 / 非法延迟按 `0` 处理。
 * @param delaySeconds 相对延迟（秒），默认 `0`
 * @param system 音频系统，默认全局单例
 * @returns 可直接传给 `play({ when })` 的绝对时间（AudioContext 时间，秒）
 * @group 音频
 */
export function resolveAudioPlayTime(
    delaySeconds = 0,
    system: AudioSystem = AudioSystem.instance
): number {
    const delay = Number.isFinite(delaySeconds) && delaySeconds > 0 ? delaySeconds : 0;
    return system.currentTime + delay;
}

/**
 * 对两路播放句柄执行交叉淡变。
 *
 * @remarks
 * 目标句柄会先置为 `0`，再在当前 AudioContext 时间内线性淡入到目标音量；
 * 源句柄同时以相同时长线性淡出并在结束时停止（依赖播放实现支持 `stop(fadeOut)` 与
 * 带淡变的 `setVolume`）。两个句柄应处于播放 / 暂停状态；若为同一句柄则直接返回。
 * @param from 淡出的源句柄
 * @param to 淡入的目标句柄
 * @param options 交叉淡变选项
 * @group 音频
 */
export function crossFadeAudioPlayback(
    from: AudioPlayback,
    to: AudioPlayback,
    options: AudioCrossFadeOptions = {}
): void {
    if (from === to) return;
    const fade = normalizeAudioFade(options.duration ?? DEFAULT_AUDIO_CROSS_FADE_DURATION);
    const targetVolume = clampAudioVolume(options.toVolume ?? to.volume, to.volume);
    if (fade <= 0) {
        from.stop();
        to.setVolume(targetVolume, 0);
        return;
    }
    to.setVolume(0, 0);
    to.setVolume(targetVolume, fade);
    from.stop(fade);
}
