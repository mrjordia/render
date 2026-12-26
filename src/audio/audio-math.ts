import { DEFAULT_AUDIO_MAX_VOICES } from './audio-types';

/**
 * 归一化音量到 `0 ~ 1`。
 *
 * @remarks
 * 非有限值（`NaN` / `±Infinity` / 非数值）返回 `fallback`（同样会被钳制到 `0 ~ 1`）；
 * 有限值按线性音量直接钳制，不做 dB 换算。
 * @param value 原始音量
 * @param fallback 非法值回退值，默认 `1`
 * @returns 归一化后的音量（`0 ~ 1`）
 * @group 音频
 */
export function clampAudioVolume(value: number, fallback = 1): number {
    const safeFallback = Number.isFinite(fallback) ? Math.max(0, Math.min(1, fallback)) : 1;
    if (!Number.isFinite(value)) return safeFallback;
    return Math.max(0, Math.min(1, value));
}

/**
 * 计算考虑静音后的最终输出增益。
 *
 * @param volume 主音量（`0 ~ 1`）
 * @param muted 是否静音
 * @returns 静音时为 `0`，否则为归一化后的音量
 * @group 音频
 */
export function resolveAudioOutputGain(volume: number, muted: boolean): number {
    if (muted) return 0;
    return clampAudioVolume(volume, 1);
}

/**
 * 归一化音频并发上限。
 *
 * @remarks
 * `undefined` 或非有限值返回 `fallback`；有限值向下取整并钳制为不小于 `0`
 *（`0` 表示不允许新的 voice）。
 * @param value 原始上限
 * @param fallback 非法值回退值，默认 {@link DEFAULT_AUDIO_MAX_VOICES}
 * @returns 归一化后的非负整数上限
 * @group 音频
 */
export function normalizeAudioMaxVoices(
    value: number | undefined,
    fallback: number = DEFAULT_AUDIO_MAX_VOICES
): number {
    const safeFallback = Number.isFinite(fallback) && fallback >= 0
        ? Math.floor(fallback)
        : DEFAULT_AUDIO_MAX_VOICES;
    if (value === undefined || !Number.isFinite(value)) return safeFallback;
    return Math.max(0, Math.floor(value));
}

/**
 * 把分贝值转换为线性增益（`10^(db / 20)`）。
 *
 * @param db 分贝值
 * @returns 线性增益；`-Infinity` 返回 `0`，其余非有限值返回 `1`
 * @group 音频
 */
export function audioDecibelsToGain(db: number): number {
    if (db === -Infinity) return 0;
    if (!Number.isFinite(db)) return 1;
    return Math.pow(10, db / 20);
}

/**
 * 把线性增益转换为分贝值（`20 * log10(gain)`）。
 *
 * @param gain 线性增益
 * @returns 分贝值；`gain <= 0` 或非有限值返回 `-Infinity`
 * @group 音频
 */
export function audioGainToDecibels(gain: number): number {
    if (!(gain > 0) || !Number.isFinite(gain)) return -Infinity;
    return 20 * Math.log10(gain);
}
