import type {
    AudioContextFactory,
    AudioContextFactoryConfig,
} from '../../src/audio/audio-types';

/**
 * 测试用 AudioParam 替身。
 *
 * 记录设定值 / 调度调用，便于在无 Web Audio 的 Node 环境验证音量与淡变逻辑。
 */
export class FakeAudioParam {
    public value: number;
    public readonly scheduled: Array<{ method: string; value: number; time: number }> = [];

    public constructor(value = 1) {
        this.value = value;
    }

    public setValueAtTime(value: number, startTime: number): FakeAudioParam {
        this.value = value;
        this.scheduled.push({ method: 'setValueAtTime', value, time: startTime });
        return this;
    }

    public linearRampToValueAtTime(value: number, endTime: number): FakeAudioParam {
        this.value = value;
        this.scheduled.push({ method: 'linearRampToValueAtTime', value, time: endTime });
        return this;
    }

    public cancelScheduledValues(cancelTime: number): FakeAudioParam {
        this.scheduled.push({ method: 'cancelScheduledValues', value: 0, time: cancelTime });
        return this;
    }
}

/** 测试用 AudioNode 替身。 */
export class FakeAudioNode {
    public readonly connections: unknown[] = [];
    public disconnected = false;

    public connect(destination: unknown): unknown {
        this.connections.push(destination);
        this.disconnected = false;
        return destination;
    }

    public disconnect(destination?: unknown): void {
        if (destination === undefined) {
            this.connections.length = 0;
            this.disconnected = true;
            return;
        }
        for (let i = this.connections.length - 1; i >= 0; i--) {
            if (this.connections[i] === destination) {
                this.connections.splice(i, 1);
            }
        }
        if (this.connections.length === 0) {
            this.disconnected = true;
        }
    }
}

/** 测试用 GainNode 替身。 */
export class FakeGainNode extends FakeAudioNode {
    public readonly gain = new FakeAudioParam(1);
}

/** 测试用 AudioBufferSourceNode 替身。 */
export class FakeAudioBufferSourceNode extends FakeAudioNode {
    public buffer: unknown = null;
    public loop = false;
    public loopStart = 0;
    public loopEnd = 0;
    public readonly playbackRate = new FakeAudioParam(1);
    public onended: (() => void) | null = null;
    public readonly startCalls: Array<{ when: number; offset: number }> = [];
    public readonly stopCalls: number[] = [];
    public started = false;
    public stopped = false;
    private _ended = false;

    public start(when = 0, offset = 0): void {
        this.startCalls.push({ when, offset });
        this.started = true;
    }

    public stop(when = 0): void {
        this.stopCalls.push(when);
        this.stopped = true;
    }

    public triggerEnded(): void {
        if (this._ended) return;
        this._ended = true;
        this.onended?.();
    }
}

/** 测试用 MediaElementAudioSourceNode 替身。 */
export class FakeMediaElementAudioSourceNode extends FakeAudioNode {
    public constructor(public readonly mediaElement: unknown) {
        super();
    }
}

/** 测试用 PannerNode 替身。 */
export class FakeAudioPannerNode extends FakeAudioNode {
    public panningModel = 'equalpower';
    public distanceModel = 'inverse';
    public refDistance = 1;
    public maxDistance = 10000;
    public rolloffFactor = 1;
    public coneInnerAngle = 360;
    public coneOuterAngle = 360;
    public coneOuterGain = 0;
    public readonly positionX = new FakeAudioParam(0);
    public readonly positionY = new FakeAudioParam(0);
    public readonly positionZ = new FakeAudioParam(0);
    public readonly orientationX = new FakeAudioParam(1);
    public readonly orientationY = new FakeAudioParam(0);
    public readonly orientationZ = new FakeAudioParam(0);
}

/** 测试用 AnalyserNode 替身。 */
export class FakeAudioAnalyserNode extends FakeAudioNode {
    public fftSize = 2048;
    public smoothingTimeConstant = 0.8;
    public minDecibels = -100;
    public maxDecibels = -30;
    public frequencyCalls = 0;
    public byteFrequencyCalls = 0;
    public timeDomainCalls = 0;
    public lastFrequencyLength = 0;
    public lastByteFrequencyLength = 0;
    public lastTimeDomainLength = 0;

    public get frequencyBinCount(): number {
        return this.fftSize / 2;
    }

    public getFloatFrequencyData(array: Float32Array): void {
        this.frequencyCalls++;
        const count = Math.min(array.length, this.frequencyBinCount);
        this.lastFrequencyLength = count;
        for (let i = 0; i < count; i++) {
            array[i] = -80 + (i % 32);
        }
    }

    public getByteFrequencyData(array: Uint8Array): void {
        this.byteFrequencyCalls++;
        const count = Math.min(array.length, this.frequencyBinCount);
        this.lastByteFrequencyLength = count;
        for (let i = 0; i < count; i++) {
            array[i] = (i % 64) * 4;
        }
    }

    public getFloatTimeDomainData(array: Float32Array): void {
        this.timeDomainCalls++;
        const count = Math.min(array.length, this.fftSize);
        this.lastTimeDomainLength = count;
        for (let i = 0; i < count; i++) {
            array[i] = Math.sin((i / this.fftSize) * Math.PI * 2);
        }
    }
}

/** 测试用 AudioListener 替身。 */
export class FakeAudioListener {
    public readonly positionX = new FakeAudioParam(0);
    public readonly positionY = new FakeAudioParam(0);
    public readonly positionZ = new FakeAudioParam(0);
    public readonly forwardX = new FakeAudioParam(0);
    public readonly forwardY = new FakeAudioParam(0);
    public readonly forwardZ = new FakeAudioParam(-1);
    public readonly upX = new FakeAudioParam(0);
    public readonly upY = new FakeAudioParam(1);
    public readonly upZ = new FakeAudioParam(0);
}

/** 测试用 AudioBuffer 替身。 */
export class FakeAudioBuffer {
    public readonly duration: number;
    public readonly length: number;
    public readonly sampleRate: number;
    public readonly numberOfChannels: number;
    private readonly _channels: Float32Array[];

    public constructor(numberOfChannels: number, length: number, sampleRate: number) {
        this.numberOfChannels = numberOfChannels;
        this.length = length;
        this.sampleRate = sampleRate;
        this.duration = sampleRate > 0 ? length / sampleRate : 0;
        this._channels = [];
        for (let i = 0; i < numberOfChannels; i++) {
            this._channels.push(new Float32Array(length));
        }
    }

    public getChannelData(channel: number): Float32Array {
        return this._channels[channel] ?? this._channels[0] ?? new Float32Array(0);
    }
}

/** FakeAudioContext 创建选项。 */
export interface FakeAudioContextOptions {
    initialState?: AudioContextState;
    latencyHint?: AudioContextLatencyCategory;
    sampleRate?: number;
    decodeError?: unknown;
    resumeError?: unknown;
    suspendError?: unknown;
    closeError?: unknown;
    decodedBuffer?: FakeAudioBuffer | AudioBuffer;
}

/**
 * 测试用 AudioContext 替身。
 *
 * 只实现 `AudioSystem` 与后续播放测试实际使用的成员：
 * `createGain` / `createBuffer` / `decodeAudioData` / `resume` / `suspend` / `close`
 * 与 `statechange` 监听。
 */
export class FakeAudioContext {
    public state: AudioContextState;
    public currentTime = 0;
    public readonly sampleRate: number;
    public readonly latencyHint: AudioContextLatencyCategory;
    public readonly destination = new FakeAudioNode();
    public readonly listener = new FakeAudioListener();
    public readonly createdGains: FakeGainNode[] = [];
    public readonly createdSources: FakeAudioBufferSourceNode[] = [];
    public readonly createdMediaSources: FakeMediaElementAudioSourceNode[] = [];
    public readonly createdPanners: FakeAudioPannerNode[] = [];
    public readonly createdAnalysers: FakeAudioAnalyserNode[] = [];
    public readonly stateHistory: AudioContextState[] = [];
    public decodeCalls = 0;
    public lastDecodedData: ArrayBuffer | null = null;
    public onstatechange: (() => void) | null = null;

    private readonly _options: FakeAudioContextOptions;
    private readonly _listeners = new Map<string, Set<() => void>>();

    public constructor(options: FakeAudioContextOptions = {}) {
        this._options = options;
        this.state = options.initialState ?? 'suspended';
        this.sampleRate = options.sampleRate ?? 48000;
        this.latencyHint = options.latencyHint ?? 'interactive';
    }

    public addEventListener(type: string, listener: () => void): void {
        let set = this._listeners.get(type);
        if (!set) {
            set = new Set<() => void>();
            this._listeners.set(type, set);
        }
        set.add(listener);
    }

    public removeEventListener(type: string, listener: () => void): void {
        this._listeners.get(type)?.delete(listener);
    }

    public createGain(): FakeGainNode {
        const gain = new FakeGainNode();
        this.createdGains.push(gain);
        return gain;
    }

    public createBufferSource(): FakeAudioBufferSourceNode {
        const source = new FakeAudioBufferSourceNode();
        this.createdSources.push(source);
        return source;
    }

    public createMediaElementSource(element: unknown): FakeMediaElementAudioSourceNode {
        const source = new FakeMediaElementAudioSourceNode(element);
        this.createdMediaSources.push(source);
        return source;
    }

    public createPanner(): FakeAudioPannerNode {
        const panner = new FakeAudioPannerNode();
        this.createdPanners.push(panner);
        return panner;
    }

    public createAnalyser(): FakeAudioAnalyserNode {
        const analyser = new FakeAudioAnalyserNode();
        this.createdAnalysers.push(analyser);
        return analyser;
    }

    public createBuffer(numberOfChannels: number, length: number, sampleRate: number): FakeAudioBuffer {
        return new FakeAudioBuffer(numberOfChannels, length, sampleRate);
    }

    public decodeAudioData(
        data: ArrayBuffer,
        successCallback?: (buffer: AudioBuffer) => void,
        errorCallback?: (error: unknown) => void
    ): Promise<AudioBuffer> {
        this.decodeCalls++;
        this.lastDecodedData = data;

        if (this._options.decodeError !== undefined) {
            const error = this._options.decodeError;
            if (errorCallback) {
                errorCallback(error);
                return new Promise<AudioBuffer>(() => { });
            }
            return Promise.reject(error);
        }

        const buffer = (this._options.decodedBuffer
            ?? new FakeAudioBuffer(2, 1024, this.sampleRate)) as unknown as AudioBuffer;
        if (successCallback) {
            successCallback(buffer);
        }
        return Promise.resolve(buffer);
    }

    public resume(): Promise<void> {
        if (this._options.resumeError !== undefined) {
            return Promise.reject(this._options.resumeError);
        }
        this.setState('running');
        return Promise.resolve();
    }

    public suspend(): Promise<void> {
        if (this._options.suspendError !== undefined) {
            return Promise.reject(this._options.suspendError);
        }
        this.setState('suspended');
        return Promise.resolve();
    }

    public close(): Promise<void> {
        if (this._options.closeError !== undefined) {
            return Promise.reject(this._options.closeError);
        }
        this.setState('closed');
        return Promise.resolve();
    }

    public setState(state: AudioContextState): void {
        if (this.state === state) return;
        this.state = state;
        this.stateHistory.push(state);
        this.emitStateChange();
    }

    public emitStateChange(): void {
        this.onstatechange?.();
        const listeners = this._listeners.get('statechange');
        if (!listeners) return;
        for (const listener of Array.from(listeners)) {
            listener();
        }
    }
}

/** FakeAudioContext 工厂创建结果。 */
export interface FakeAudioContextFactoryResult {
    factory: AudioContextFactory;
    contexts: FakeAudioContext[];
    configs: AudioContextFactoryConfig[];
}

/**
 * 创建可注入 `setAudioContextFactory()` 的 FakeAudioContext 工厂。
 */
export function createFakeAudioContextFactory(
    options: FakeAudioContextOptions = {}
): FakeAudioContextFactoryResult {
    const contexts: FakeAudioContext[] = [];
    const configs: AudioContextFactoryConfig[] = [];
    const factory: AudioContextFactory = config => {
        configs.push(config);
        const context = new FakeAudioContext({
            ...options,
            latencyHint: config.latencyHint,
        });
        contexts.push(context);
        return context as unknown as AudioContext;
    };
    return { factory, contexts, configs };
}
