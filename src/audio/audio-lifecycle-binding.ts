import { AudioSystem } from './audio-system';
import {
    DEFAULT_AUDIO_ENGINE_DESTROY_ON_DESTROY,
    DEFAULT_AUDIO_ENGINE_SUSPEND_ON_HIDDEN,
    DEFAULT_AUDIO_ENGINE_SUSPEND_ON_STOP,
} from './audio-types';
import type { EngineAudioConfig } from './audio-types';

/**
 * 可见性事件源的最小接口（默认使用全局 `document`）。
 * @group 音频
 */
export interface AudioVisibilityDocument {
    /** 标准 Page Visibility API 状态 */
    visibilityState?: string;
    /** 旧式隐藏标记；优先于 `visibilityState` */
    hidden?: boolean;
    /** 注册可见性变化监听 */
    addEventListener(type: 'visibilitychange', listener: () => void): void;
    /** 注销可见性变化监听 */
    removeEventListener(type: 'visibilitychange', listener: () => void): void;
}

/**
 * 引擎音频生命周期绑定。
 *
 * @remarks
 * 把 `Engine` 的启停 / 销毁与 `AudioSystem` 的 AudioContext 生命周期分离联动：
 * - `onEngineStop()`：在 `suspendOnEngineStop` 开启且上下文处于 `running` 时自动 suspend；
 * - `onEngineStart()`：恢复由本绑定（或可见性策略）暂停的 AudioContext；不主动解锁
 *   从未解锁过的上下文，避免违反浏览器自动播放策略；
 * - `suspendOnHidden`：监听 `visibilitychange`，隐藏时 suspend，恢复可见且引擎运行中时恢复；
 * - `onEngineDestroy()`：移除监听并按 `destroyOnEngineDestroy` 关闭 AudioContext；
 * - `dispose()`：仅移除监听（设备丢失重建时保留静态暂停标记，新实例可继续恢复）。
 *
 * 无 `document` / 无 AudioContext 的环境（测试、headless）下所有方法均为安全空操作。
 * @group 音频
 */
export class AudioLifecycleBinding {
    private static _suspendedByEngine = false;
    private static _suspendedByVisibility = false;

    private readonly _audio: AudioSystem;
    private readonly _suspendOnEngineStop: boolean;
    private readonly _destroyOnEngineDestroy: boolean;
    private readonly _suspendOnHidden: boolean;
    private readonly _document: AudioVisibilityDocument | null;
    private _visibilityHandler: (() => void) | null = null;
    private _running = false;

    /**
     * @param config 引擎音频生命周期配置
     * @param audio 音频系统（默认全局单例）
     * @param documentLike 可见性事件源；省略时使用全局 `document`，传 `null` 表示禁用
     */
    public constructor(
        config: EngineAudioConfig = {},
        audio: AudioSystem = AudioSystem.instance,
        documentLike?: AudioVisibilityDocument | null
    ) {
        this._audio = audio;
        this._suspendOnEngineStop = config.suspendOnEngineStop
            ?? DEFAULT_AUDIO_ENGINE_SUSPEND_ON_STOP;
        this._destroyOnEngineDestroy = config.destroyOnEngineDestroy
            ?? DEFAULT_AUDIO_ENGINE_DESTROY_ON_DESTROY;
        this._suspendOnHidden = config.suspendOnHidden
            ?? DEFAULT_AUDIO_ENGINE_SUSPEND_ON_HIDDEN;
        this._document = documentLike !== undefined
            ? documentLike
            : resolveVisibilityDocument();
        if (this._suspendOnHidden) {
            this._attachVisibilityListener();
        }
    }

    /**
     * 引擎启动时调用。
     * @remarks 仅恢复由本绑定或可见性策略暂停且当前可见的 AudioContext；
     * 首次自动播放解锁仍由调用方在用户手势中调用 `AudioSystem.unlock()`。
     */
    public onEngineStart(): void {
        this._running = true;
        let shouldResume = false;
        if (AudioLifecycleBinding._suspendedByEngine) {
            AudioLifecycleBinding._suspendedByEngine = false;
            shouldResume = true;
        }
        if (AudioLifecycleBinding._suspendedByVisibility && !this._isHidden()) {
            AudioLifecycleBinding._suspendedByVisibility = false;
            shouldResume = true;
        }
        if (shouldResume) {
            this._tryResume();
        }
    }

    /** 引擎停止时调用；按配置 suspend 运行中的 AudioContext。 */
    public onEngineStop(): void {
        this._running = false;
        if (!this._suspendOnEngineStop) return;
        const audio = this._audio;
        if (audio.hasContext && audio.isUnlocked) {
            AudioLifecycleBinding._suspendedByEngine = true;
            void audio.suspend().catch(() => { });
        }
    }

    /**
     * 引擎销毁时调用：移除可见性监听、重置暂停标记，并按配置销毁音频系统。
     */
    public onEngineDestroy(): void {
        this._running = false;
        this._removeVisibilityListener();
        if (this._destroyOnEngineDestroy) {
            this._audio.destroy();
        }
        AudioLifecycleBinding._suspendedByEngine = false;
        AudioLifecycleBinding._suspendedByVisibility = false;
    }

    /** 释放可见性监听但不销毁音频系统或暂停标记（设备丢失重建时使用）。 */
    public dispose(): void {
        this._removeVisibilityListener();
        this._running = false;
    }

    private _attachVisibilityListener(): void {
        if (!this._document || this._visibilityHandler) return;
        if (typeof this._document.addEventListener !== 'function') return;
        const handler = () => this._onVisibilityChange();
        this._visibilityHandler = handler;
        this._document.addEventListener('visibilitychange', handler);
    }

    private _removeVisibilityListener(): void {
        if (this._document && this._visibilityHandler) {
            try {
                this._document.removeEventListener('visibilitychange', this._visibilityHandler);
            } catch {
                // 忽略卸载失败
            }
        }
        this._visibilityHandler = null;
    }

    private _onVisibilityChange(): void {
        if (this._isHidden()) {
            this._suspendForVisibility();
        } else {
            this._resumeForVisibility();
        }
    }

    private _isHidden(): boolean {
        const documentLike = this._document;
        if (!documentLike) return false;
        if (typeof documentLike.hidden === 'boolean') return documentLike.hidden;
        return documentLike.visibilityState === 'hidden';
    }

    private _suspendForVisibility(): void {
        const audio = this._audio;
        if (audio.hasContext && audio.isUnlocked) {
            AudioLifecycleBinding._suspendedByVisibility = true;
            void audio.suspend().catch(() => { });
        }
    }

    private _resumeForVisibility(): void {
        if (!AudioLifecycleBinding._suspendedByVisibility) return;
        if (this._isHidden() || !this._running) return;
        AudioLifecycleBinding._suspendedByVisibility = false;
        this._tryResume();
    }

    private _tryResume(): void {
        if (!this._audio.hasContext) return;
        void this._audio.unlock().catch(() => { });
    }
}

function resolveVisibilityDocument(): AudioVisibilityDocument | null {
    if (typeof document === 'undefined') return null;
    const doc = document as unknown as AudioVisibilityDocument;
    return typeof doc.addEventListener === 'function' ? doc : null;
}
