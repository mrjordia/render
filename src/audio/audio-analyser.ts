import { clampAudioVolume } from './audio-math';

/**
 * 可选音频分析器配置。
 *
 * @remarks
 * 对齐 Web Audio `AnalyserNode` 配置；字段非法时回退默认值 / 当前值。
 * @group 音频
 */
export interface AudioAnalyserConfig {
    /** FFT 大小（2 的幂，`32 ~ 32768`），默认 {@link DEFAULT_AUDIO_ANALYSER_FFT_SIZE}（1024）。 */
    fftSize?: number;
    /** 平滑时间常数（`0 ~ 1`），默认 {@link DEFAULT_AUDIO_ANALYSER_SMOOTHING}（0.8）。 */
    smoothingTimeConstant?: number;
    /** 最小分贝值，默认 {@link DEFAULT_AUDIO_ANALYSER_MIN_DECIBELS}（-100）。 */
    minDecibels?: number;
    /** 最大分贝值，默认 {@link DEFAULT_AUDIO_ANALYSER_MAX_DECIBELS}（-30）；保证大于 `minDecibels`。 */
    maxDecibels?: number;
}

/**
 * 创建 `AudioAnalyser` 的接线参数。
 *
 * @remarks
 * 分析器以旁路方式接入：`source → analyser → 静音增益(0) → destination`，
 * 不会改变原音频链路的响度或输出路由。`destination` 用于把分析节点接入可驱动的音频图，
 * 避免部分实现下没有输出连接导致分析器不被处理。
 * @group 音频
 */
export interface AudioAnalyserOptions extends AudioAnalyserConfig {
    /** 所属 AudioContext。 */
    context: AudioContext;
    /** 被分析的源节点（例如总线增益节点）。 */
    source: AudioNode;
    /** 旁路静音输出的父节点（例如主总线 / `AudioContext.destination`）。 */
    destination: AudioNode;
}

/** 默认分析器 FFT 大小。 */
export const DEFAULT_AUDIO_ANALYSER_FFT_SIZE = 1024;

/** 默认分析器平滑时间常数。 */
export const DEFAULT_AUDIO_ANALYSER_SMOOTHING = 0.8;

/** 默认分析器最小分贝值。 */
export const DEFAULT_AUDIO_ANALYSER_MIN_DECIBELS = -100;

/** 默认分析器最大分贝值。 */
export const DEFAULT_AUDIO_ANALYSER_MAX_DECIBELS = -30;

/**
 * 归一化分析器 FFT 大小。
 *
 * @remarks
 * 合法值为 `32 ~ 32768` 范围内的 2 的幂（向下取整后判断）；
 * `undefined`、非有限值或非法值返回 `fallback`。
 * @param value 原始 FFT 大小
 * @param fallback 非法值回退值，默认 {@link DEFAULT_AUDIO_ANALYSER_FFT_SIZE}
 * @returns 归一化后的 FFT 大小
 * @group 音频
 */
export function normalizeAudioFftSize(
    value: number | undefined,
    fallback: number = DEFAULT_AUDIO_ANALYSER_FFT_SIZE
): number {
    const safeFallback = isValidFftSize(fallback) ? fallback : DEFAULT_AUDIO_ANALYSER_FFT_SIZE;
    if (value === undefined || !Number.isFinite(value)) return safeFallback;
    const rounded = Math.floor(value);
    return isValidFftSize(rounded) ? rounded : safeFallback;
}

/**
 * 可选音频分析器（`AnalyserNode` 薄封装）。
 *
 * @remarks
 * 默认不随 `AudioSystem` 或总线创建，只有显式调用 `AudioSystem.getAnalyser()` 或直接构造时
 * 才会创建 `AnalyserNode`，因此无音频场景不会产生额外开销。
 *
 * 通过 `AudioSystem.getAnalyser(bus, config)` 获取时，分析器旁路挂在指定总线上，
 * 采样的是该总线增益之后的信号（主总线则反映主音量 / 静音后的最终混音）；
 * 调用 `dispose()` / `AudioSystem.removeAnalyser()` / 移除总线 / 销毁音频系统都会断开连接。
 *
 * 数据查询方法默认复用内部缓冲以降低 GC 压力；若需长期保存请自行复制返回数组。
 * `dispose()` 后数据查询会抛出错误，属性 setter 变为空操作。
 * @example
 * ```ts
 * const analyser = AudioSystem.instance.getAnalyser('music', { fftSize: 512 });
 * const spectrum = analyser.getFrequencyData();
 * // ... 绘制频谱 ...
 * analyser.dispose();
 * ```
 * @group 音频
 */
export class AudioAnalyser {
    private readonly _source: AudioNode;
    private readonly _destination: AudioNode;
    private readonly _node: AnalyserNode;
    private readonly _silentGain: GainNode;
    private _fftSize: number;
    private _smoothingTimeConstant: number;
    private _minDecibels: number;
    private _maxDecibels: number;
    private _frequencyData: Float32Array | null = null;
    private _byteFrequencyData: Uint8Array | null = null;
    private _timeDomainData: Float32Array | null = null;
    private _disposed = false;

    /**
     * 创建并接入分析器。
     * @param options 上下文、源 / 目标节点及分析器配置
     */
    public constructor(options: AudioAnalyserOptions) {
        const createAnalyser = (options.context as unknown as {
            createAnalyser?: () => AnalyserNode;
        }).createAnalyser;
        if (typeof createAnalyser !== 'function') {
            throw new Error('[AudioAnalyser] 当前 AudioContext 不支持 createAnalyser');
        }

        this._source = options.source;
        this._destination = options.destination;
        this._fftSize = normalizeAudioFftSize(options.fftSize, DEFAULT_AUDIO_ANALYSER_FFT_SIZE);
        this._smoothingTimeConstant = normalizeSmoothing(
            options.smoothingTimeConstant,
            DEFAULT_AUDIO_ANALYSER_SMOOTHING
        );
        const range = resolveDecibelRange(options.minDecibels, options.maxDecibels);
        this._minDecibels = range.min;
        this._maxDecibels = range.max;

        let node: AnalyserNode | null = null;
        let silentGain: GainNode | null = null;
        try {
            node = options.context.createAnalyser();
            node.fftSize = this._fftSize;
            node.smoothingTimeConstant = this._smoothingTimeConstant;
            node.minDecibels = this._minDecibels;
            node.maxDecibels = this._maxDecibels;

            silentGain = options.context.createGain();
            silentGain.gain.value = 0;

            this._source.connect(node);
            node.connect(silentGain);
            silentGain.connect(this._destination);
        } catch (error) {
            try {
                node?.disconnect();
            } catch {
                // 忽略清理失败
            }
            try {
                silentGain?.disconnect();
            } catch {
                // 忽略清理失败
            }
            throw error;
        }
        this._node = node;
        this._silentGain = silentGain;
    }

    /** 底层 `AnalyserNode`（高级用法；直接修改其配置不会同步本封装的缓存与属性状态）。 */
    public get node(): AnalyserNode {
        return this._node;
    }

    /** 分析器是否已释放。 */
    public get isDisposed(): boolean {
        return this._disposed;
    }

    /** 当前 FFT 大小。 */
    public get fftSize(): number {
        return this._fftSize;
    }

    public set fftSize(value: number) {
        if (this._disposed) return;
        const next = normalizeAudioFftSize(value, this._fftSize);
        if (next === this._fftSize) return;
        this._fftSize = next;
        this._node.fftSize = next;
        this._frequencyData = null;
        this._byteFrequencyData = null;
        this._timeDomainData = null;
    }

    /** 频率数据长度（等于 `fftSize / 2`）。 */
    public get frequencyBinCount(): number {
        return this._node.frequencyBinCount;
    }

    /** 当前平滑时间常数（`0 ~ 1`）。 */
    public get smoothingTimeConstant(): number {
        return this._smoothingTimeConstant;
    }

    public set smoothingTimeConstant(value: number) {
        if (this._disposed || !Number.isFinite(value)) return;
        const next = clampAudioVolume(value, this._smoothingTimeConstant);
        if (next === this._smoothingTimeConstant) return;
        this._smoothingTimeConstant = next;
        this._node.smoothingTimeConstant = next;
    }

    /** 当前最小分贝值。 */
    public get minDecibels(): number {
        return this._minDecibels;
    }

    public set minDecibels(value: number) {
        if (this._disposed || !Number.isFinite(value)) return;
        const next = Math.min(value, this._maxDecibels - 1);
        if (next === this._minDecibels) return;
        this._minDecibels = next;
        this._node.minDecibels = next;
    }

    /** 当前最大分贝值。 */
    public get maxDecibels(): number {
        return this._maxDecibels;
    }

    public set maxDecibels(value: number) {
        if (this._disposed || !Number.isFinite(value)) return;
        const next = Math.max(value, this._minDecibels + 1);
        if (next === this._maxDecibels) return;
        this._maxDecibels = next;
        this._node.maxDecibels = next;
    }

    /**
     * 读取浮点频谱数据（dB）。
     * @param out 可选输出数组（长度必须不小于 `frequencyBinCount`）；省略时复用内部缓冲
     * @returns 写入数据的数组（长度等于 `frequencyBinCount` 或传入数组）
     */
    public getFrequencyData(out?: Float32Array): Float32Array {
        this._ensureUsable();
        const target = this._resolveFrequencyOut(out);
        this._node.getFloatFrequencyData(target as Float32Array<ArrayBuffer>);
        return target;
    }

    /**
     * 读取字节频谱数据（`0 ~ 255`）。
     * @param out 可选输出数组（长度必须不小于 `frequencyBinCount`）；省略时复用内部缓冲
     * @returns 写入数据的数组
     */
    public getByteFrequencyData(out?: Uint8Array): Uint8Array {
        this._ensureUsable();
        const target = this._resolveByteFrequencyOut(out);
        this._node.getByteFrequencyData(target as Uint8Array<ArrayBuffer>);
        return target;
    }

    /**
     * 读取浮点时域波形数据（`-1 ~ 1`，底层调用 `AnalyserNode.getFloatTimeDomainData`）。
     * @param out 可选输出数组（长度必须不小于 `fftSize`）；省略时复用内部缓冲
     * @returns 写入数据的数组
     */
    public getTimeDomainData(out?: Float32Array): Float32Array {
        this._ensureUsable();
        const target = this._resolveTimeDomainOut(out);
        this._node.getFloatTimeDomainData(target as Float32Array<ArrayBuffer>);
        return target;
    }

    /**
     * 释放分析器：断开与源节点的连接并清理旁路静音输出；可重复调用。
     *
     * @remarks
     * 对源节点只断开到分析器的指定连接，不影响源节点原有的输出连接。
     */
    public dispose(): void {
        if (this._disposed) return;
        this._disposed = true;
        disconnectTarget(this._source, this._node);
        disconnectTarget(this._node, this._silentGain);
        disconnectTarget(this._silentGain, this._destination);
        this._frequencyData = null;
        this._byteFrequencyData = null;
        this._timeDomainData = null;
    }

    private _ensureUsable(): void {
        if (this._disposed) {
            throw new Error('[AudioAnalyser] 分析器已释放');
        }
    }

    private _resolveFrequencyOut(out?: Float32Array): Float32Array {
        const bins = this.frequencyBinCount;
        if (out) {
            if (out.length < bins) {
                throw new RangeError(
                    `[AudioAnalyser] 输出数组长度不足：至少需要 ${bins}，实际 ${out.length}`
                );
            }
            return out;
        }
        if (!this._frequencyData || this._frequencyData.length !== bins) {
            this._frequencyData = new Float32Array(bins);
        }
        return this._frequencyData;
    }

    private _resolveByteFrequencyOut(out?: Uint8Array): Uint8Array {
        const bins = this.frequencyBinCount;
        if (out) {
            if (out.length < bins) {
                throw new RangeError(
                    `[AudioAnalyser] 输出数组长度不足：至少需要 ${bins}，实际 ${out.length}`
                );
            }
            return out;
        }
        if (!this._byteFrequencyData || this._byteFrequencyData.length !== bins) {
            this._byteFrequencyData = new Uint8Array(bins);
        }
        return this._byteFrequencyData;
    }

    private _resolveTimeDomainOut(out?: Float32Array): Float32Array {
        const size = this._fftSize;
        if (out) {
            if (out.length < size) {
                throw new RangeError(
                    `[AudioAnalyser] 输出数组长度不足：至少需要 ${size}，实际 ${out.length}`
                );
            }
            return out;
        }
        if (!this._timeDomainData || this._timeDomainData.length !== size) {
            this._timeDomainData = new Float32Array(size);
        }
        return this._timeDomainData;
    }
}

function isValidFftSize(value: number): boolean {
    return Number.isFinite(value)
        && value >= 32
        && value <= 32768
        && Math.floor(value) === value
        && (value & (value - 1)) === 0;
}

function normalizeSmoothing(value: number | undefined, fallback: number): number {
    return clampAudioVolume(value ?? fallback, fallback);
}

function resolveDecibelRange(
    minValue: number | undefined,
    maxValue: number | undefined
): { min: number; max: number } {
    const min = minValue !== undefined && Number.isFinite(minValue)
        ? minValue
        : DEFAULT_AUDIO_ANALYSER_MIN_DECIBELS;
    let max = maxValue !== undefined && Number.isFinite(maxValue)
        ? maxValue
        : DEFAULT_AUDIO_ANALYSER_MAX_DECIBELS;
    if (max <= min) {
        max = min + 1;
    }
    return { min, max };
}

function disconnectTarget(node: AudioNode, target: AudioNode): void {
    try {
        node.disconnect(target);
    } catch {
        // 目标已断开或实现不支持指定目标断开时忽略
    }
}
