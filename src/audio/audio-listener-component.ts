import { Component } from '../core/component';
import { COMPONENT_TYPE } from '../constant';
import { Vector3 } from '../math/vector3';
import {
    DEFAULT_AUDIO_LISTENER_PRIORITY,
} from './audio-types';
import type { AudioListenerComponentConfig } from './audio-types';
import {
    computeAudioSpatialPose,
    createAudioSpatialPose,
} from './audio-spatial';
import type { AudioSpatialPose } from './audio-spatial';

/**
 * 音频监听器组件。
 *
 * @remarks
 * 通常挂在相机实体上，`AudioSourceSystem` 每帧把实体世界矩阵转换为
 * 位置 / 前向（局部 -Z）/ 上向（局部 +Y）并写入 `AudioContext.listener`。
 * Web Audio 的监听器在单个 `AudioContext` 内全局唯一：多个启用的监听器组件
 * 只允许优先级最高者生效（同优先级取遍历顺序靠前者）。
 *
 * 组件不持有 Web Audio 节点或音频资产；移除 / 销毁时只需清理自身状态。
 * @example
 * ```ts
 * const listenerEntity = cameraEntity;
 * listenerEntity.addComponent(new AudioListenerComponent({ priority: 0 }));
 * ```
 * @group 音频
 */
export class AudioListenerComponent extends Component {
    private _priority: number;
    private readonly _pose: AudioSpatialPose = createAudioSpatialPose();

    /**
     * @param config 监听器配置；省略字段使用默认值
     */
    constructor(config: AudioListenerComponentConfig = {}) {
        super(COMPONENT_TYPE.AUDIO_LISTENER, config);
        this._priority = normalizePriority(config.priority, DEFAULT_AUDIO_LISTENER_PRIORITY);
    }

    /** 多监听器竞争权重，数值越大越优先。 */
    public get priority(): number {
        return this._priority;
    }

    public set priority(value: number) {
        this._priority = normalizePriority(value, this._priority);
    }

    /**
     * 获取监听器所在实体的世界坐标。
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
     * 获取监听器世界位姿（位置 / 前向 / 上向）。
     * @param out 输出位姿；省略时复用内部 scratch
     * @returns 世界位姿；未挂载实体时返回默认位姿（原点、前向 -Z、上向 +Y）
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
}

function normalizePriority(value: number | undefined, fallback: number): number {
    if (value === undefined || !Number.isFinite(value)) return fallback;
    return value;
}
