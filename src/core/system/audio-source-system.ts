import { AbstractSystem } from './abstract-system';
import { Entity } from '../entity';
import { COMPONENT_TYPE, SYSTEM_PRIORITY, SYSTEM_TYPE } from '../../constant';
import { AudioSourceComponent } from '../../audio/audio-source-component';
import { AudioListenerComponent } from '../../audio/audio-listener-component';
import { AudioSystem } from '../../audio/audio-system';
import {
    applyAudioListenerPose,
    createAudioSpatialPose,
} from '../../audio/audio-spatial';
import type { AudioSpatialPose } from '../../audio/audio-spatial';

/**
 * 音频系统（ECS）：驱动场景中的 `AudioSourceComponent` 与 `AudioListenerComponent`。
 *
 * @remarks
 * 执行优先级为 `SYSTEM_PRIORITY.AUDIO`（位于 Transform / Camera 之后、Render 之前）：
 * - 遍历实体层级并应用 `entity.enabled` / 祖先级联：非激活实体或禁用的声源组件会立即停止播放；
 *   激活声源会处理自动播放（`autoplay`）并同步 3D Panner 位姿；
 * - 收集激活的监听器组件，按 `priority` 降序选择唯一生效监听器（同优先级取遍历顺序靠前者），
 *   把其世界位姿写入 `AudioContext.listener`（仅在 AudioContext 已存在时更新，避免无音频场景隐式创建上下文）。
 *
 * Web Audio 的监听器在单个 AudioContext 内全局唯一；多视口共享场景时音频监听与声像无法按视口分离，
 * 需要独立监听时请使用独立的 AudioContext / AudioSystem 实例（当前为进程级单例）。
 * @group 系统
 */
export class AudioSourceSystem extends AbstractSystem {
    public readonly type = SYSTEM_TYPE.AUDIO;
    public readonly priority = SYSTEM_PRIORITY.AUDIO;

    private readonly _listeners: AudioListenerComponent[] = [];
    private readonly _listenerPose: AudioSpatialPose = createAudioSpatialPose();
    private _activeListener: AudioListenerComponent | null = null;

    /** 最近一次更新选中的监听器；无激活监听器时为 `null`。 */
    public get activeListener(): AudioListenerComponent | null {
        return this._activeListener;
    }

    public update(_delta: number, entities: Entity[]): void {
        const listeners = this._listeners;
        listeners.length = 0;

        const traverse = (entity: Entity, parentActive: boolean): void => {
            const active = parentActive && entity.enabled;

            const source = entity.getComponent<AudioSourceComponent>(COMPONENT_TYPE.AUDIO_SOURCE);
            if (source) {
                if (!active || !source.enabled) {
                    source.stop();
                } else {
                    source.updateAutoplay();
                    source.updateSpatial();
                }
            }

            const listener = entity.getComponent<AudioListenerComponent>(COMPONENT_TYPE.AUDIO_LISTENER);
            if (listener && active && listener.enabled) {
                listeners.push(listener);
            }

            for (let i = 0; i < entity.children.length; i++) {
                traverse(entity.children[i], active);
            }
        };

        for (let i = 0; i < entities.length; i++) {
            traverse(entities[i], true);
        }

        let selected: AudioListenerComponent | null = null;
        for (let i = 0; i < listeners.length; i++) {
            const candidate = listeners[i];
            if (!selected || candidate.priority > selected.priority) {
                selected = candidate;
            }
        }
        this._activeListener = selected;

        if (selected && AudioSystem.instance.hasContext) {
            selected.getWorldPose(this._listenerPose);
            applyAudioListenerPose(AudioSystem.instance.context.listener, this._listenerPose);
        }
    }

    public destroy(): void {
        this._listeners.length = 0;
        this._activeListener = null;
    }
}
