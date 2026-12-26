import { Matrix44 } from '../math/matrix44';
import { Vector3 } from '../math/vector3';
import { clampAudioVolume } from './audio-math';
import {
    DEFAULT_AUDIO_CONE_INNER_ANGLE,
    DEFAULT_AUDIO_CONE_OUTER_ANGLE,
    DEFAULT_AUDIO_CONE_OUTER_GAIN,
    DEFAULT_AUDIO_DISTANCE_MODEL,
    DEFAULT_AUDIO_MAX_DISTANCE,
    DEFAULT_AUDIO_PANNING_MODEL,
    DEFAULT_AUDIO_REF_DISTANCE,
    DEFAULT_AUDIO_ROLLOFF_FACTOR,
    DEFAULT_AUDIO_SPATIAL_MODE,
} from './audio-types';
import type {
    AudioDistanceModel,
    AudioPanningModel,
    AudioSpatialConfig,
    AudioSpatialMode,
} from './audio-types';

/**
 * 实体 / 相机的世界空间位姿。
 *
 * @remarks
 * - `position`：世界坐标平移分量；
 * - `forward`：实体局部 -Z 方向（与相机观察方向一致）；
 * - `up`：实体局部 +Y 方向。
 * @group 音频
 */
export interface AudioSpatialPose {
    /** 世界坐标位置 */
    position: Vector3;
    /** 世界空间前方向（局部 -Z 归一化） */
    forward: Vector3;
    /** 世界空间上方向（局部 +Y 归一化） */
    up: Vector3;
}

/**
 * 音频监听器位姿（与 {@link AudioSpatialPose} 同构）。
 * @group 音频
 */
export type AudioListenerPose = AudioSpatialPose;

/**
 * 归一化后的音频空间化参数。
 * @group 音频
 */
export interface ResolvedAudioSpatialConfig {
    /** 空间化模式 */
    mode: AudioSpatialMode;
    /** 声像模型 */
    panningModel: AudioPanningModel;
    /** 距离衰减模型 */
    distanceModel: AudioDistanceModel;
    /** 参考距离 */
    refDistance: number;
    /** 最大距离 */
    maxDistance: number;
    /** 距离衰减系数 */
    rolloffFactor: number;
    /** 内锥角（度） */
    coneInnerAngle: number;
    /** 外锥角（度） */
    coneOuterAngle: number;
    /** 外锥外增益 */
    coneOuterGain: number;
}

/**
 * 创建初始位姿（位置原点、前向 -Z、上向 +Y）。
 * @returns 新的位姿对象
 * @group 音频
 */
export function createAudioSpatialPose(): AudioSpatialPose {
    return {
        position: new Vector3(0, 0, 0),
        forward: new Vector3(0, 0, -1),
        up: new Vector3(0, 1, 0),
    };
}

/**
 * 从世界矩阵提取实体 / 相机位姿。
 *
 * @remarks
 * 矩阵为列主序：第 0 列是局部 +X，第 1 列是局部 +Y，第 2 列是局部 +Z，
 * 第 3 列是平移。相机 / 音频实体约定局部 -Z 为前向，因此 `forward = -第 2 列`；
 * 向量会归一化，退化矩阵回退到 `(0, 0, -1)` / `(0, 1, 0)`。
 * @param worldMatrix 实体世界矩阵
 * @param out 输出位姿；省略时创建新对象
 * @returns 写入结果后的位姿
 * @group 音频
 */
export function computeAudioSpatialPose(
    worldMatrix: Matrix44,
    out: AudioSpatialPose = createAudioSpatialPose()
): AudioSpatialPose {
    const e = worldMatrix.elements;
    out.position.x = e[12];
    out.position.y = e[13];
    out.position.z = e[14];
    normalizeInto(-e[8], -e[9], -e[10], out.forward, 0, 0, -1);
    normalizeInto(e[4], e[5], e[6], out.up, 0, 1, 0);
    return out;
}

/**
 * 从相机 / 监听器实体世界矩阵提取监听器位姿。
 * @param worldMatrix 监听器实体世界矩阵
 * @param out 输出位姿；省略时创建新对象
 * @returns 写入结果后的监听器位姿
 * @group 音频
 */
export function computeAudioListenerPose(
    worldMatrix: Matrix44,
    out: AudioListenerPose = createAudioSpatialPose()
): AudioListenerPose {
    return computeAudioSpatialPose(worldMatrix, out);
}

/**
 * 解析并归一化音频空间化参数。
 *
 * @remarks
 * 非法枚举回退默认值；距离 / 衰减 / 锥角负数钳制为 `0`；
 * `maxDistance <= 0` 回退默认值；`coneOuterGain` 钳制到 `0 ~ 1`。
 * @param config 原始空间化配置；省略时全部使用默认值
 * @returns 归一化后的空间化配置
 * @group 音频
 */
export function resolveAudioSpatialConfig(
    config?: AudioSpatialConfig | null
): ResolvedAudioSpatialConfig {
    const mode: AudioSpatialMode = config?.mode === '3d'
        ? '3d'
        : config?.mode === '2d'
            ? '2d'
            : DEFAULT_AUDIO_SPATIAL_MODE;
    const panningModel: AudioPanningModel = config?.panningModel === 'HRTF'
        ? 'HRTF'
        : config?.panningModel === 'equalpower'
            ? 'equalpower'
            : DEFAULT_AUDIO_PANNING_MODEL;
    const rawDistance = config?.distanceModel;
    const distanceModel: AudioDistanceModel = rawDistance === 'linear'
        || rawDistance === 'inverse'
        || rawDistance === 'exponential'
        ? rawDistance
        : DEFAULT_AUDIO_DISTANCE_MODEL;
    return {
        mode,
        panningModel,
        distanceModel,
        refDistance: normalizeNonNegative(config?.refDistance, DEFAULT_AUDIO_REF_DISTANCE),
        maxDistance: normalizePositive(config?.maxDistance, DEFAULT_AUDIO_MAX_DISTANCE),
        rolloffFactor: normalizeNonNegative(config?.rolloffFactor, DEFAULT_AUDIO_ROLLOFF_FACTOR),
        coneInnerAngle: normalizeNonNegative(config?.coneInnerAngle, DEFAULT_AUDIO_CONE_INNER_ANGLE),
        coneOuterAngle: normalizeNonNegative(config?.coneOuterAngle, DEFAULT_AUDIO_CONE_OUTER_ANGLE),
        coneOuterGain: clampAudioVolume(
            config?.coneOuterGain ?? DEFAULT_AUDIO_CONE_OUTER_GAIN,
            DEFAULT_AUDIO_CONE_OUTER_GAIN
        ),
    };
}

/**
 * 把空间化配置写入 PannerNode。
 * @param panner 目标 PannerNode
 * @param config 归一化后的空间化配置
 * @group 音频
 */
export function applyAudioPannerConfig(
    panner: PannerNode,
    config: ResolvedAudioSpatialConfig
): void {
    panner.panningModel = config.panningModel;
    panner.distanceModel = config.distanceModel;
    panner.refDistance = config.refDistance;
    panner.maxDistance = config.maxDistance;
    panner.rolloffFactor = config.rolloffFactor;
    panner.coneInnerAngle = config.coneInnerAngle;
    panner.coneOuterAngle = config.coneOuterAngle;
    panner.coneOuterGain = config.coneOuterGain;
}

/**
 * 设置 PannerNode 的世界位置（优先 AudioParam，旧实现回退 `setPosition`）。
 * @param panner 目标 PannerNode
 * @param x 世界 X
 * @param y 世界 Y
 * @param z 世界 Z
 * @group 音频
 */
export function setAudioPannerPosition(
    panner: PannerNode,
    x: number,
    y: number,
    z: number
): void {
    const target = panner as unknown as {
        positionX?: AudioParam;
        positionY?: AudioParam;
        positionZ?: AudioParam;
        setPosition?: (x: number, y: number, z: number) => void;
    };
    if (target.positionX && target.positionY && target.positionZ) {
        target.positionX.value = x;
        target.positionY.value = y;
        target.positionZ.value = z;
        return;
    }
    target.setPosition?.(x, y, z);
}

/**
 * 设置 PannerNode 的世界朝向（优先 AudioParam，旧实现回退 `setOrientation`）。
 * @param panner 目标 PannerNode
 * @param x 前向 X
 * @param y 前向 Y
 * @param z 前向 Z
 * @group 音频
 */
export function setAudioPannerOrientation(
    panner: PannerNode,
    x: number,
    y: number,
    z: number
): void {
    const target = panner as unknown as {
        orientationX?: AudioParam;
        orientationY?: AudioParam;
        orientationZ?: AudioParam;
        setOrientation?: (x: number, y: number, z: number) => void;
    };
    if (target.orientationX && target.orientationY && target.orientationZ) {
        target.orientationX.value = x;
        target.orientationY.value = y;
        target.orientationZ.value = z;
        return;
    }
    target.setOrientation?.(x, y, z);
}

/**
 * 把位姿写入 PannerNode（位置 + 朝向）。
 * @param panner 目标 PannerNode
 * @param pose 声源世界位姿
 * @group 音频
 */
export function applyAudioPannerPose(panner: PannerNode, pose: AudioSpatialPose): void {
    setAudioPannerPosition(panner, pose.position.x, pose.position.y, pose.position.z);
    setAudioPannerOrientation(panner, pose.forward.x, pose.forward.y, pose.forward.z);
}

/**
 * 把位姿写入 AudioListener。
 * @param listener 目标 AudioListener
 * @param pose 监听器世界位姿
 * @group 音频
 */
export function applyAudioListenerPose(listener: AudioListener, pose: AudioListenerPose): void {
    const target = listener as unknown as {
        positionX?: AudioParam;
        positionY?: AudioParam;
        positionZ?: AudioParam;
        forwardX?: AudioParam;
        forwardY?: AudioParam;
        forwardZ?: AudioParam;
        upX?: AudioParam;
        upY?: AudioParam;
        upZ?: AudioParam;
        setPosition?: (x: number, y: number, z: number) => void;
        setOrientation?: (
            forwardX: number,
            forwardY: number,
            forwardZ: number,
            upX: number,
            upY: number,
            upZ: number
        ) => void;
    };
    if (
        target.positionX && target.positionY && target.positionZ
        && target.forwardX && target.forwardY && target.forwardZ
        && target.upX && target.upY && target.upZ
    ) {
        target.positionX.value = pose.position.x;
        target.positionY.value = pose.position.y;
        target.positionZ.value = pose.position.z;
        target.forwardX.value = pose.forward.x;
        target.forwardY.value = pose.forward.y;
        target.forwardZ.value = pose.forward.z;
        target.upX.value = pose.up.x;
        target.upY.value = pose.up.y;
        target.upZ.value = pose.up.z;
        return;
    }
    target.setPosition?.(pose.position.x, pose.position.y, pose.position.z);
    target.setOrientation?.(
        pose.forward.x,
        pose.forward.y,
        pose.forward.z,
        pose.up.x,
        pose.up.y,
        pose.up.z
    );
}

function normalizeInto(
    x: number,
    y: number,
    z: number,
    out: Vector3,
    fallbackX: number,
    fallbackY: number,
    fallbackZ: number
): void {
    const length = Math.hypot(x, y, z);
    if (!Number.isFinite(length) || length < 1e-8) {
        out.x = fallbackX;
        out.y = fallbackY;
        out.z = fallbackZ;
        return;
    }
    out.x = x / length;
    out.y = y / length;
    out.z = z / length;
}

function normalizeNonNegative(value: number | undefined, fallback: number): number {
    if (value === undefined || !Number.isFinite(value)) return fallback;
    return Math.max(0, value);
}

function normalizePositive(value: number | undefined, fallback: number): number {
    if (value === undefined || !Number.isFinite(value) || value <= 0) return fallback;
    return value;
}
