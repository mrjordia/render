import { AudioSystem } from './audio-system';
import { clampAudioVolume } from './audio-math';

/**
 * 程序化音频波形类型。
 *
 * @remarks
 * 用于无需外部音频文件的合成音（提示音、测试音、简单音效）。
 * @group 音频
 */
export type AudioWaveform = 'sine' | 'square' | 'triangle' | 'sawtooth';

/**
 * 频率扫描模式。
 *
 * @remarks
 * `linear` 在起止频率间线性变化；`exponential` 按频率比例指数变化（更适合听感）。
 * @group 音频
 */
export type AudioSweepMode = 'linear' | 'exponential';

/**
 * 简单 ADSR 包络配置。
 *
 * @remarks
 * 时间单位均为秒；`sustain` 为 `0 ~ 1` 的电平。包络按样本时间计算，
 * release 阶段固定在总时长末尾（`duration - release` 起）线性降至 0。
 * 省略包络时全程保持 `1`。
 * @group 音频
 */
export interface AudioEnvelopeConfig {
    /** 起音时间（秒），默认 `0`。 */
    attack?: number;
    /** 衰减时间（秒），默认 `0`。 */
    decay?: number;
    /** 延音电平（`0 ~ 1`），默认 `1`。 */
    sustain?: number;
    /** 释音时间（秒），默认 `0`。 */
    release?: number;
}

/**
 * 程序化音频的 PCM 数据。
 *
 * @remarks
 * 与 `AudioBuffer` 解耦：`channels[i]` 为第 i 声道的浮点采样（`-1 ~ 1`），
 * 可直接用于测试、导出或经 {@link createAudioBufferFromPcm} 转为 `AudioBuffer`。
 * @group 音频
 */
export interface AudioPcmData {
    /** 采样率（Hz）。 */
    readonly sampleRate: number;
    /** 各声道采样数据（长度一致）。 */
    readonly channels: readonly Float32Array[];
    /** 实际时长（秒，等于 `length / sampleRate`）。 */
    readonly duration: number;
}

/**
 * 程序化音频公共配置。
 * @group 音频
 */
export interface AudioSynthesisConfigBase {
    /** 时长（秒），默认 {@link DEFAULT_AUDIO_SYNTHESIS_DURATION}（0.25）。 */
    duration?: number;
    /** 采样率（Hz），默认 {@link DEFAULT_AUDIO_SAMPLE_RATE}（44100）。 */
    sampleRate?: number;
    /** 声道数（钳制为 `1 ~ 32`），默认 `1`。 */
    channels?: number;
    /** 音量 `0 ~ 1`，默认 {@link DEFAULT_AUDIO_PROCEDURAL_VOLUME}（0.5）。 */
    volume?: number;
    /** 可选 ADSR 包络。 */
    envelope?: AudioEnvelopeConfig;
}

/**
 * 单音 / 扫频合成配置。
 * @group 音频
 */
export interface AudioToneConfig extends AudioSynthesisConfigBase {
    /** 波形，默认 {@link DEFAULT_AUDIO_TONE_WAVEFORM}（`sine`）。 */
    waveform?: AudioWaveform;
    /** 起始 / 固定频率（Hz），默认 {@link DEFAULT_AUDIO_TONE_FREQUENCY}（440）。 */
    frequency?: number;
    /** 扫频结束频率（Hz）；省略或与 `frequency` 相同时保持固定频率。 */
    frequencyEnd?: number;
    /** 扫频模式，默认 `linear`。 */
    sweep?: AudioSweepMode;
    /** 方波占空比（`0 ~ 1`），默认 `0.5`；仅 `square` 波形生效。 */
    duty?: number;
    /** 初始相位（周期数，`0` 表示波形起点；支持任意有限值，自动按周期取模）。 */
    phase?: number;
}

/**
 * 白噪声合成配置。
 * @group 音频
 */
export interface AudioNoiseConfig extends AudioSynthesisConfigBase {
    /** 伪随机种子（整数），默认 `1`；相同种子生成相同结果。 */
    seed?: number;
}

/** 默认程序化音频采样率（Hz）。 */
export const DEFAULT_AUDIO_SAMPLE_RATE = 44100;

/** 默认合成时长（秒）。 */
export const DEFAULT_AUDIO_SYNTHESIS_DURATION = 0.25;

/** 默认合成音量。 */
export const DEFAULT_AUDIO_PROCEDURAL_VOLUME = 0.5;

/** 默认合成波形。 */
export const DEFAULT_AUDIO_TONE_WAVEFORM: AudioWaveform = 'sine';

/** 默认合成频率（Hz，标准 A4）。 */
export const DEFAULT_AUDIO_TONE_FREQUENCY = 440;

/** 默认方波占空比。 */
export const DEFAULT_AUDIO_SQUARE_DUTY = 0.5;

/** 默认白噪声随机种子。 */
export const DEFAULT_AUDIO_NOISE_SEED = 1;

/**
 * 合成单音 / 扫频 PCM 数据。
 *
 * @remarks
 * 采样值范围为 `[-volume, volume]`，会叠加可选 ADSR 包络。
 * 所有声道内容相同（单声道复制到多声道）；频率 / 时长 / 采样率等非法值回退默认值，
 * 不会修改输入配置。
 * @param config 合成配置
 * @returns PCM 数据
 * @group 音频
 */
export function synthesizeAudioTone(config: AudioToneConfig = {}): AudioPcmData {
    const base = resolveSynthesisBase(config);
    const waveform = normalizeWaveform(config.waveform);
    const f0 = normalizeFrequency(config.frequency, DEFAULT_AUDIO_TONE_FREQUENCY);
    const f1 = normalizeFrequency(config.frequencyEnd, f0);
    const sweep: AudioSweepMode = config.sweep === 'exponential' ? 'exponential' : 'linear';
    const duty = clampAudioVolume(config.duty ?? DEFAULT_AUDIO_SQUARE_DUTY, DEFAULT_AUDIO_SQUARE_DUTY);
    const phaseOffset = normalizePhase(config.phase);
    const mono = new Float32Array(base.length);
    let phase = phaseOffset;

    for (let i = 0; i < base.length; i++) {
        const ratio = base.length > 1 ? i / (base.length - 1) : 0;
        const frequency = resolveSweepFrequency(f0, f1, ratio, sweep);
        const envelope = evaluateEnvelope(i / base.sampleRate, base.duration, base.envelope);
        mono[i] = sampleWaveform(waveform, phase, duty) * base.volume * envelope;
        phase += frequency / base.sampleRate;
        phase -= Math.floor(phase);
    }

    const channels: Float32Array[] = [];
    for (let c = 0; c < base.channels; c++) {
        channels.push(mono.slice());
    }
    return {
        sampleRate: base.sampleRate,
        channels,
        duration: base.duration,
    };
}

/**
 * 合成白噪声 PCM 数据。
 *
 * @remarks
 * 使用确定性伪随机生成器，相同 `seed` 会得到完全一致的采样；
 * 多声道使用相互独立的随机流。采样值范围与包络处理同 {@link synthesizeAudioTone}。
 * @param config 噪声配置
 * @returns PCM 数据
 * @group 音频
 */
export function synthesizeAudioNoise(config: AudioNoiseConfig = {}): AudioPcmData {
    const base = resolveSynthesisBase(config);
    const seed = normalizeNoiseSeed(config.seed);
    const channels: Float32Array[] = [];
    for (let c = 0; c < base.channels; c++) {
        const random = createSeededRandom((seed + Math.imul(c, 0x9E3779B1)) >>> 0);
        const data = new Float32Array(base.length);
        for (let i = 0; i < base.length; i++) {
            const envelope = evaluateEnvelope(i / base.sampleRate, base.duration, base.envelope);
            data[i] = (random() * 2 - 1) * base.volume * envelope;
        }
        channels.push(data);
    }
    return {
        sampleRate: base.sampleRate,
        channels,
        duration: base.duration,
    };
}

/**
 * 把 PCM 数据写入 `AudioBuffer`。
 *
 * @remarks
 * 省略 `target` 时优先使用全局 `AudioBuffer` 构造函数（不会创建 AudioContext）；
 * 环境不支持该构造函数时回退到 `AudioSystem.instance.createBuffer()`。
 * 传入 `target` 时要求声道数、长度、采样率完全匹配，否则抛出 `RangeError`。
 * @param pcm PCM 数据
 * @param target 可选目标 `AudioBuffer`（用于复用 / 测试注入）
 * @returns 写入后的 `AudioBuffer`
 * @group 音频
 */
export function createAudioBufferFromPcm(
    pcm: AudioPcmData,
    target?: AudioBuffer
): AudioBuffer {
    const channels = pcm.channels;
    if (!channels || channels.length === 0) {
        throw new Error('[AudioProcedural] PCM 数据没有声道');
    }
    const length = channels[0]?.length ?? 0;
    if (length <= 0) {
        throw new Error('[AudioProcedural] PCM 数据为空');
    }
    for (let c = 1; c < channels.length; c++) {
        if (channels[c].length !== length) {
            throw new RangeError('[AudioProcedural] 各声道采样长度不一致');
        }
    }
    const sampleRate = Number.isFinite(pcm.sampleRate) && pcm.sampleRate > 0
        ? pcm.sampleRate
        : DEFAULT_AUDIO_SAMPLE_RATE;

    let buffer: AudioBuffer | null = null;
    if (target) {
        if (target.numberOfChannels !== channels.length) {
            throw new RangeError(
                `[AudioProcedural] 目标 AudioBuffer 声道数不匹配：期望 ${channels.length}，实际 ${target.numberOfChannels}`
            );
        }
        if (target.length !== length) {
            throw new RangeError(
                `[AudioProcedural] 目标 AudioBuffer 长度不匹配：期望 ${length}，实际 ${target.length}`
            );
        }
        if (Math.abs(target.sampleRate - sampleRate) > 1e-6) {
            throw new RangeError(
                `[AudioProcedural] 目标 AudioBuffer 采样率不匹配：期望 ${sampleRate}，实际 ${target.sampleRate}`
            );
        }
        buffer = target;
    } else {
        const Ctor = (globalThis as unknown as { AudioBuffer?: typeof AudioBuffer }).AudioBuffer;
        if (typeof Ctor === 'function') {
            try {
                buffer = new Ctor({
                    length,
                    numberOfChannels: channels.length,
                    sampleRate,
                });
            } catch {
                buffer = null;
            }
        }
        if (!buffer) {
            buffer = AudioSystem.instance.createBuffer(channels.length, length, sampleRate);
        }
    }

    for (let c = 0; c < channels.length; c++) {
        const dest = buffer.getChannelData(c);
        if (dest.length < length) {
            throw new RangeError('[AudioProcedural] 目标 AudioBuffer 声道数据长度不足');
        }
        dest.set(channels[c]);
    }
    return buffer;
}

/**
 * 合成单音并创建 `AudioBuffer`。
 *
 * @param config 单音配置
 * @param target 可选目标 `AudioBuffer`
 * @returns 新建 / 写入的 `AudioBuffer`
 * @group 音频
 */
export function createAudioToneBuffer(
    config: AudioToneConfig = {},
    target?: AudioBuffer
): AudioBuffer {
    return createAudioBufferFromPcm(synthesizeAudioTone(config), target);
}

/**
 * 合成白噪声并创建 `AudioBuffer`。
 *
 * @param config 噪声配置
 * @param target 可选目标 `AudioBuffer`
 * @returns 新建 / 写入的 `AudioBuffer`
 * @group 音频
 */
export function createAudioNoiseBuffer(
    config: AudioNoiseConfig = {},
    target?: AudioBuffer
): AudioBuffer {
    return createAudioBufferFromPcm(synthesizeAudioNoise(config), target);
}

interface ResolvedEnvelope {
    attack: number;
    decay: number;
    sustain: number;
    release: number;
}

interface ResolvedSynthesisBase {
    sampleRate: number;
    channels: number;
    length: number;
    duration: number;
    volume: number;
    envelope: ResolvedEnvelope;
}

function resolveSynthesisBase(config: AudioSynthesisConfigBase): ResolvedSynthesisBase {
    const rawSampleRate = config.sampleRate;
    const sampleRate = rawSampleRate !== undefined && Number.isFinite(rawSampleRate) && rawSampleRate > 0
        ? Math.max(1, Math.round(rawSampleRate))
        : DEFAULT_AUDIO_SAMPLE_RATE;
    const rawDuration = config.duration;
    const duration = rawDuration !== undefined && Number.isFinite(rawDuration) && rawDuration > 0
        ? rawDuration
        : DEFAULT_AUDIO_SYNTHESIS_DURATION;
    const rawChannels = config.channels;
    const channels = rawChannels !== undefined && Number.isFinite(rawChannels)
        ? Math.max(1, Math.min(32, Math.floor(rawChannels)))
        : 1;
    const length = Math.max(1, Math.round(duration * sampleRate));
    const actualDuration = length / sampleRate;
    const volume = clampAudioVolume(
        config.volume ?? DEFAULT_AUDIO_PROCEDURAL_VOLUME,
        DEFAULT_AUDIO_PROCEDURAL_VOLUME
    );
    const envelope = resolveEnvelope(config.envelope);
    return {
        sampleRate,
        channels,
        length,
        duration: actualDuration,
        volume,
        envelope,
    };
}

function resolveEnvelope(config?: AudioEnvelopeConfig): ResolvedEnvelope {
    return {
        attack: normalizeEnvelopeTime(config?.attack),
        decay: normalizeEnvelopeTime(config?.decay),
        sustain: clampAudioVolume(config?.sustain ?? 1, 1),
        release: normalizeEnvelopeTime(config?.release),
    };
}

function normalizeEnvelopeTime(value: number | undefined): number {
    return value !== undefined && Number.isFinite(value) && value > 0 ? value : 0;
}

function evaluateEnvelope(t: number, duration: number, env: ResolvedEnvelope): number {
    const body = (time: number): number => {
        if (env.attack > 0 && time < env.attack) {
            return time / env.attack;
        }
        const afterAttack = time - env.attack;
        if (env.decay > 0 && afterAttack < env.decay) {
            const progress = Math.max(0, afterAttack) / env.decay;
            return 1 - (1 - env.sustain) * progress;
        }
        return env.sustain;
    };
    if (env.release > 0) {
        const releaseStart = Math.max(0, duration - env.release);
        if (t >= releaseStart) {
            const levelAtRelease = body(releaseStart);
            const progress = Math.min(1, Math.max(0, (t - releaseStart) / env.release));
            return levelAtRelease * (1 - progress);
        }
    }
    return body(t);
}

function normalizeWaveform(value: AudioWaveform | undefined): AudioWaveform {
    if (value === 'sine' || value === 'square' || value === 'triangle' || value === 'sawtooth') {
        return value;
    }
    return DEFAULT_AUDIO_TONE_WAVEFORM;
}

function normalizeFrequency(value: number | undefined, fallback: number): number {
    return value !== undefined && Number.isFinite(value) && value > 0 ? value : fallback;
}

function normalizePhase(value: number | undefined): number {
    if (value === undefined || !Number.isFinite(value)) return 0;
    return ((value % 1) + 1) % 1;
}

function normalizeNoiseSeed(value: number | undefined): number {
    if (value === undefined || !Number.isFinite(value)) return DEFAULT_AUDIO_NOISE_SEED;
    return Math.floor(value) >>> 0;
}

function resolveSweepFrequency(
    start: number,
    end: number,
    ratio: number,
    mode: AudioSweepMode
): number {
    if (start === end) return start;
    if (mode === 'exponential') {
        return start * Math.pow(end / start, ratio);
    }
    return start + (end - start) * ratio;
}

function sampleWaveform(waveform: AudioWaveform, phase: number, duty: number): number {
    switch (waveform) {
        case 'square':
            return phase < duty ? 1 : -1;
        case 'triangle':
            return 1 - 4 * Math.abs(phase - 0.5);
        case 'sawtooth':
            return 2 * phase - 1;
        case 'sine':
        default:
            return Math.sin(Math.PI * 2 * phase);
    }
}

function createSeededRandom(seed: number): () => number {
    let state = seed >>> 0;
    return () => {
        state = (state + 0x6D2B79F5) >>> 0;
        let t = state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
