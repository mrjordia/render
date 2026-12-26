import { clampAudioVolume } from './audio-math';

/**
 * 归一化淡变时长（秒）。
 * @param value 原始淡变时长
 * @returns 非有限值或非正数返回 `0`
 * @group 音频
 */
export function normalizeAudioFade(value: number | undefined): number {
    return value !== undefined && Number.isFinite(value) && value > 0 ? value : 0;
}

/**
 * 对 `AudioParam` 应用增益变化（可选线性淡变）。
 *
 * @param param 目标 AudioParam（通常是 GainNode.gain）
 * @param now 当前 AudioContext 时间
 * @param targetGain 目标线性增益（会被钳制到 `0 ~ 1`）
 * @param fade 淡变时长（秒）；`<= 0` 或非法值立即生效
 * @group 音频
 */
export function applyAudioGainFade(
    param: AudioParam,
    now: number,
    targetGain: number,
    fade: number
): void {
    const fadeSeconds = normalizeAudioFade(fade);
    const target = clampAudioVolume(targetGain, 1);
    param.cancelScheduledValues(now);
    param.setValueAtTime(param.value, now);
    if (fadeSeconds > 0) {
        param.linearRampToValueAtTime(target, now + fadeSeconds);
    } else {
        param.setValueAtTime(target, now);
    }
}

/**
 * 初始化增益，并在 `fadeIn > 0` 时从 `startAt` 开始线性淡入。
 *
 * @param param 目标 AudioParam
 * @param volume 目标线性音量（`0 ~ 1`）
 * @param fadeIn 淡入时长（秒）；非法值或 `<= 0` 立即设置为目标音量
 * @param startAt 淡入开始时间（AudioContext 时间，秒）
 * @group 音频
 */
export function applyAudioInitialGain(
    param: AudioParam,
    volume: number,
    fadeIn: number,
    startAt: number
): void {
    const target = clampAudioVolume(volume, 1);
    const fade = normalizeAudioFade(fadeIn);
    if (fade > 0) {
        param.value = 0;
        param.setValueAtTime(0, startAt);
        param.linearRampToValueAtTime(target, startAt + fade);
    } else {
        param.value = target;
    }
}
