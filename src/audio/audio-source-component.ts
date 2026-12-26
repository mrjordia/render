import { Component } from '../core/component';
import { COMPONENT_TYPE } from '../constant';
import { Vector3 } from '../math/vector3';
import { AudioSystem } from './audio-system';
import { normalizeAudioBusName } from './audio-bus';
import { clampAudioVolume } from './audio-math';
import {
    applyAudioPannerConfig,
    applyAudioPannerPose,
    computeAudioSpatialPose,
    createAudioSpatialPose,
    resolveAudioSpatialConfig,
} from './audio-spatial';
import type { AudioSpatialPose, ResolvedAudioSpatialConfig } from './audio-spatial';
import {
    DEFAULT_AUDIO_SOURCE_AUTOPLAY,
    DEFAULT_AUDIO_SOURCE_BUS,
    DEFAULT_AUDIO_SOURCE_LOOP,
    DEFAULT_AUDIO_SOURCE_PLAYBACK_RATE,
    DEFAULT_AUDIO_SOURCE_PRIORITY,
    DEFAULT_AUDIO_SOURCE_VOLUME,
} from './audio-types';
import type {
    AudioBusName,
    AudioDistanceModel,
    AudioPanningModel,
    AudioSourceComponentConfig,
    AudioSpatialMode,
} from './audio-types';
import type { AudioAsset, AudioPlayback, AudioPlayOptions } from '../asset/assets/audio-asset';

/**
 * 音频声源组件。
 *
 * @remarks
 * 挂在实体上，以实体世界坐标作为声源位置；`AudioSourceSystem` 每帧同步实体级联状态、
 * 自动播放与 3D Panner 位姿。音频资产只借用不拥有（`play()` 内部按资产引用计数管理），
 * 组件销毁 / 从实体移除会停止当前播放并释放 Panner。
 *
 * 空间化：
 * - `spatialMode = '2d'`：直接路由到所属总线；
 * - `spatialMode = '3d'`：创建 `PannerNode`，按实体世界位置与局部 -Z 朝向驱动，
 *   再连接到总线 → 主总线；距离 / 锥角 / 声像模型由对应属性控制。
 *
 * `bus` / `loop` / `offset` / `spatialMode` 修改对下一次 `play()` 生效；
 * `volume` / `playbackRate` 在播放中会即时应用到当前播放句柄。
 * @example
 * ```ts
 * const source = new AudioSourceComponent({
 *     asset: musicAsset,
 *     loop: true,
 *     volume: 0.6,
 *     spatial: { mode: '3d', distanceModel: 'inverse', refDistance: 2 },
 * });
 * emitterEntity.addComponent(source);
 * scene.add(emitterEntity);
 * source.play();
 * ```
 * @group 音频
 */
export class AudioSourceComponent extends Component {
    private _asset: AudioAsset | null;
    private _volume: number;
    private _loop: boolean;
    private _playbackRate: number;
    private _offset: number;
    private _autoplay: boolean;
    private _autoplayConsumed = false;
    private _bus: string;
    private _priority: number;
    private _spatial: ResolvedAudioSpatialConfig;
    private _playback: AudioPlayback | null = null;
    private _panner: PannerNode | null = null;
    private readonly _pose: AudioSpatialPose = createAudioSpatialPose();

    /**
     * @param config 声源配置；省略字段使用默认值
     */
    constructor(config: AudioSourceComponentConfig = {}) {
        super(COMPONENT_TYPE.AUDIO_SOURCE, config);
        this._asset = config.asset ?? null;
        this._volume = clampAudioVolume(
            config.volume ?? DEFAULT_AUDIO_SOURCE_VOLUME,
            DEFAULT_AUDIO_SOURCE_VOLUME
        );
        this._loop = config.loop ?? DEFAULT_AUDIO_SOURCE_LOOP;
        this._playbackRate = normalizePlaybackRate(
            config.playbackRate ?? DEFAULT_AUDIO_SOURCE_PLAYBACK_RATE,
            DEFAULT_AUDIO_SOURCE_PLAYBACK_RATE
        );
        this._offset = normalizeOffset(config.offset ?? 0, 0);
        this._autoplay = config.autoplay ?? DEFAULT_AUDIO_SOURCE_AUTOPLAY;
        this._bus = normalizeAudioBusName(config.bus ?? DEFAULT_AUDIO_SOURCE_BUS);
        this._priority = normalizePriority(config.priority, DEFAULT_AUDIO_SOURCE_PRIORITY);
        this._spatial = resolveAudioSpatialConfig(config.spatial);
    }

    /**
     * 音频资产（借用）。
     * @remarks 修改资产会停止当前播放并重置自动播放消费状态。
     */
    public get asset(): AudioAsset | null {
        return this._asset;
    }

    public set asset(value: AudioAsset | null) {
        if (this._asset === value) return;
        this.stop();
        this._asset = value;
        this._autoplayConsumed = false;
    }

    /** 声源音量（`0 ~ 1`）；播放中修改会立即应用。 */
    public get volume(): number {
        return this._volume;
    }

    public set volume(value: number) {
        this.setVolume(value);
    }

    /**
     * 设置音量（可带淡变）。
     * @param volume 目标音量 `0 ~ 1`；非有限值保留当前音量
     * @param fade 淡变时长（秒），`<= 0` 立即生效
     */
    public setVolume(volume: number, fade = 0): void {
        this._volume = clampAudioVolume(volume, this._volume);
        this._playback?.setVolume(this._volume, fade);
    }

    /** 是否循环播放；修改对下一次 `play()` 生效。 */
    public get loop(): boolean {
        return this._loop;
    }

    public set loop(value: boolean) {
        this._loop = Boolean(value);
    }

    /** 播放速率（必须 > 0）；播放中修改会立即应用。 */
    public get playbackRate(): number {
        return this._playbackRate;
    }

    public set playbackRate(value: number) {
        const next = normalizePlaybackRate(value, this._playbackRate);
        if (next === this._playbackRate) return;
        this._playbackRate = next;
        this._playback?.setPlaybackRate(next);
    }

    /** 起始播放偏移（秒），对下一次 `play()` 生效。 */
    public get offset(): number {
        return this._offset;
    }

    public set offset(value: number) {
        this._offset = normalizeOffset(value, this._offset);
    }

    /** 是否在首次激活时自动播放（受浏览器自动播放策略限制）。 */
    public get autoplay(): boolean {
        return this._autoplay;
    }

    public set autoplay(value: boolean) {
        this._autoplay = Boolean(value);
        this._autoplayConsumed = false;
    }

    /** 所属音频总线；修改对下一次 `play()` 生效。 */
    public get bus(): AudioBusName {
        return this._bus;
    }

    public set bus(value: AudioBusName) {
        this._bus = normalizeAudioBusName(value);
    }

    /** 并发预算排序权重（数值越大越优先保留）。 */
    public get priority(): number {
        return this._priority;
    }

    public set priority(value: number) {
        this._priority = normalizePriority(value, this._priority);
    }

    /** 空间化模式；修改对下一次 `play()` 生效。 */
    public get spatialMode(): AudioSpatialMode {
        return this._spatial.mode;
    }

    public set spatialMode(value: AudioSpatialMode) {
        const next: AudioSpatialMode = value === '3d'
            ? '3d'
            : value === '2d'
                ? '2d'
                : this._spatial.mode;
        this._spatial.mode = next;
    }

    /** 声像模型；修改会立即应用到当前 Panner。 */
    public get panningModel(): AudioPanningModel {
        return this._spatial.panningModel;
    }

    public set panningModel(value: AudioPanningModel) {
        const next: AudioPanningModel = value === 'HRTF'
            ? 'HRTF'
            : value === 'equalpower'
                ? 'equalpower'
                : this._spatial.panningModel;
        if (next === this._spatial.panningModel) return;
        this._spatial.panningModel = next;
        this._applyPannerConfig();
    }

    /** 距离衰减模型；修改会立即应用到当前 Panner。 */
    public get distanceModel(): AudioDistanceModel {
        return this._spatial.distanceModel;
    }

    public set distanceModel(value: AudioDistanceModel) {
        const next: AudioDistanceModel = value === 'linear'
            || value === 'inverse'
            || value === 'exponential'
            ? value
            : this._spatial.distanceModel;
        if (next === this._spatial.distanceModel) return;
        this._spatial.distanceModel = next;
        this._applyPannerConfig();
    }

    /** 参考距离；修改会立即应用到当前 Panner。 */
    public get refDistance(): number {
        return this._spatial.refDistance;
    }

    public set refDistance(value: number) {
        const next = normalizeNonNegative(value, this._spatial.refDistance);
        if (next === this._spatial.refDistance) return;
        this._spatial.refDistance = next;
        this._applyPannerConfig();
    }

    /** 最大距离；修改会立即应用到当前 Panner。 */
    public get maxDistance(): number {
        return this._spatial.maxDistance;
    }

    public set maxDistance(value: number) {
        const next = normalizePositive(value, this._spatial.maxDistance);
        if (next === this._spatial.maxDistance) return;
        this._spatial.maxDistance = next;
        this._applyPannerConfig();
    }

    /** 距离衰减系数；修改会立即应用到当前 Panner。 */
    public get rolloffFactor(): number {
        return this._spatial.rolloffFactor;
    }

    public set rolloffFactor(value: number) {
        const next = normalizeNonNegative(value, this._spatial.rolloffFactor);
        if (next === this._spatial.rolloffFactor) return;
        this._spatial.rolloffFactor = next;
        this._applyPannerConfig();
    }

    /** 内锥角（度）；修改会立即应用到当前 Panner。 */
    public get coneInnerAngle(): number {
        return this._spatial.coneInnerAngle;
    }

    public set coneInnerAngle(value: number) {
        const next = normalizeNonNegative(value, this._spatial.coneInnerAngle);
        if (next === this._spatial.coneInnerAngle) return;
        this._spatial.coneInnerAngle = next;
        this._applyPannerConfig();
    }

    /** 外锥角（度）；修改会立即应用到当前 Panner。 */
    public get coneOuterAngle(): number {
        return this._spatial.coneOuterAngle;
    }

    public set coneOuterAngle(value: number) {
        const next = normalizeNonNegative(value, this._spatial.coneOuterAngle);
        if (next === this._spatial.coneOuterAngle) return;
        this._spatial.coneOuterAngle = next;
        this._applyPannerConfig();
    }

    /** 外锥外增益（`0 ~ 1`）；修改会立即应用到当前 Panner。 */
    public get coneOuterGain(): number {
        return this._spatial.coneOuterGain;
    }

    public set coneOuterGain(value: number) {
        const next = clampAudioVolume(value, this._spatial.coneOuterGain);
        if (next === this._spatial.coneOuterGain) return;
        this._spatial.coneOuterGain = next;
        this._applyPannerConfig();
    }

    /** 当前播放句柄；未播放时为 `null`。 */
    public get playback(): AudioPlayback | null {
        return this._playback;
    }

    /** 是否处于播放中。 */
    public get isPlaying(): boolean {
        return this._playback?.state === 'playing';
    }

    /** 当前播放位置（秒）；未播放时为 0。 */
    public get currentTime(): number {
        return this._playback?.currentTime ?? 0;
    }

    /** 当前活跃的 3D Panner；2D 模式或未播放时为 `null`。 */
    public get panner(): PannerNode | null {
        return this._panner;
    }

    /**
     * 开始播放（若已有 `playing` / `paused` 句柄则复用返回）。
     * @returns 播放句柄；未绑定资产、未创建 AudioContext 失败或超出全局 voice 预算被拒绝时返回 `null`
     */
    public play(): AudioPlayback | null {
        if (!this._asset) return null;
        const current = this._playback;
        if (current && (current.state === 'playing' || current.state === 'paused')) {
            return current;
        }
        this._releasePanner();
        this._autoplayConsumed = true;

        const options: AudioPlayOptions = {
            loop: this._loop,
            volume: this._volume,
            playbackRate: this._playbackRate,
            offset: this._offset,
            bus: this._bus,
            priority: this._priority,
        };
        let panner: PannerNode | null = null;
        try {
            if (this._spatial.mode === '3d') {
                const system = AudioSystem.instance;
                const bus = system.getBus(this._bus);
                panner = system.context.createPanner();
                applyAudioPannerConfig(panner, this._spatial);
                panner.connect(bus.destination);
                this._panner = panner;
                this.updateSpatial();
                options.destination = panner;
            }
            const playback = this._asset.play(options);
            if (playback.state === 'stopped') {
                // 被并发预算拒绝（或立即结束）：返回 null，不把失败句柄留在组件上
                this._releasePanner();
                return null;
            }
            this._playback = playback;
            void playback.ended.then(() => this._handlePlaybackEnded(playback));
            return playback;
        } catch (error) {
            if (panner) {
                try {
                    panner.disconnect();
                } catch {
                    // 忽略
                }
                if (this._panner === panner) this._panner = null;
            }
            this._playback = null;
            throw error;
        }
    }

    /**
     * 停止播放。
     * @param fadeOut 淡出时长（秒），0 表示立即停止
     */
    public stop(fadeOut = 0): void {
        const playback = this._playback;
        if (!playback) {
            this._releasePanner();
            return;
        }
        if (fadeOut > 0) {
            playback.stop(fadeOut);
            return;
        }
        playback.stop();
        this._playback = null;
        this._releasePanner();
    }

    /** 暂停播放。 */
    public pause(): void {
        this._playback?.pause();
    }

    /** 从暂停位置恢复播放。 */
    public resume(): void {
        this._playback?.resume();
    }

    /**
     * 跳转播放位置。
     * @param time 目标位置（秒）
     */
    public seek(time: number): void {
        this._playback?.seek(time);
    }

    /**
     * 获取声源实体世界坐标。
     * @param out 输出向量；省略时创建新向量
     * @returns 世界坐标；未挂载实体时返回原点
     */
    public getWorldPosition(out: Vector3 = new Vector3()): Vector3 {
        if (!this.entity) {
            out.x = 0;
            out.y = 0;
            out.z = 0;
            return out;
        }
        const e = this.entity.transformComponent.worldMatrix.elements;
        out.x = e[12];
        out.y = e[13];
        out.z = e[14];
        return out;
    }

    /**
     * 获取声源世界位姿（位置 / 前向 / 上向）。
     * @param out 输出位姿；省略时复用内部 scratch
     * @returns 世界位姿；未挂载实体时返回默认位姿
     */
    public getWorldPose(out: AudioSpatialPose = this._pose): AudioSpatialPose {
        if (!this.entity) {
            out.position.x = 0;
            out.position.y = 0;
            out.position.z = 0;
            out.forward.x = 0;
            out.forward.y = 0;
            out.forward.z = -1;
            out.up.x = 0;
            out.up.y = 1;
            out.up.z = 0;
            return out;
        }
        return computeAudioSpatialPose(this.entity.transformComponent.worldMatrix, out);
    }

    /**
     * 把实体世界位姿同步到当前 3D Panner（由 `AudioSourceSystem` 每帧调用）。
     * @remarks 2D 模式或未创建 Panner 时为空操作。
     */
    public updateSpatial(): void {
        if (!this._panner) return;
        const pose = this.getWorldPose(this._pose);
        applyAudioPannerPose(this._panner, pose);
    }

    /**
     * 处理自动播放（由 `AudioSourceSystem` 在激活状态下调用）。
     * @remarks 每个资产 / 启用周期最多自动播放一次；浏览器手势策略可能阻止启动并输出告警。
     */
    public updateAutoplay(): void {
        if (this._autoplayConsumed || !this._autoplay || !this._asset) return;
        this._autoplayConsumed = true;
        try {
            this.play();
        } catch (error) {
            console.warn('[AudioSourceComponent] 自动播放失败', error);
        }
    }

    public override onDetach(): void {
        this.stop();
        super.onDetach();
    }

    public override destroy(): void {
        this.stop();
        this._releasePanner();
        this._playback = null;
        this._asset = null;
        super.destroy();
    }

    private _handlePlaybackEnded(playback: AudioPlayback): void {
        if (this._playback !== playback) return;
        this._playback = null;
        this._releasePanner();
    }

    private _applyPannerConfig(): void {
        if (!this._panner) return;
        applyAudioPannerConfig(this._panner, this._spatial);
    }

    private _releasePanner(): void {
        const panner = this._panner;
        if (!panner) return;
        this._panner = null;
        try {
            panner.disconnect();
        } catch {
            // 忽略
        }
    }
}

function normalizePlaybackRate(value: number, fallback: number): number {
    return Number.isFinite(value) && value > 0 ? value : fallback;
}

function normalizeOffset(value: number, fallback: number): number {
    return Number.isFinite(value) ? Math.max(0, value) : fallback;
}

function normalizePriority(value: number | undefined, fallback: number): number {
    if (value === undefined || !Number.isFinite(value)) return fallback;
    return value;
}

function normalizeNonNegative(value: number, fallback: number): number {
    return Number.isFinite(value) ? Math.max(0, value) : fallback;
}

function normalizePositive(value: number, fallback: number): number {
    return Number.isFinite(value) && value > 0 ? value : fallback;
}
