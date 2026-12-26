import type { ComponentConfig } from '../core/component';
import { LAYER_ALL } from '../layer';

/**
 * 动态反射探针的更新策略。
 *
 * @remarks
 * - `manual`：默认值，仅首次捕获以及调用 `requestUpdate()` 后重新捕获；
 * - `interval`：按 `updateIntervalFrames` 间隔捕获，适合在动态效果与开销间折中；
 * - `every-frame`：每帧捕获 6 个面，开销最高，仅建议用于小场景或单个探针。
 * @group 反射
 */
export type ReflectionProbeUpdateMode = 'manual' | 'interval' | 'every-frame';

/**
 * 单帧最多同时参与捕获的动态反射探针数量。
 *
 * @remarks
 * 多个探针超过该数量时按 `priority` 降序、再按到当前视口相机的距离筛选；
 * 被丢弃的探针计入 `RENDER_STATS_TYPE.REFLECTION_PROBES_DROPPED`。
 * 预算按渲染帧全局计算：同一帧内共享场景被多个视口渲染时，同一探针只捕获一次，
 * 且各视口合计不超过该上限。
 * @group 反射
 */
export const MAX_REFLECTION_PROBES = 4;

/** 动态反射探针默认 cube 面边长（像素）。 */
export const DEFAULT_REFLECTION_PROBE_RESOLUTION = 64;

/** 动态反射探针面相机默认近裁剪面。 */
export const DEFAULT_REFLECTION_PROBE_NEAR = 0.1;

/** 动态反射探针面相机默认远裁剪面。 */
export const DEFAULT_REFLECTION_PROBE_FAR = 100;

/** 动态反射探针默认 layerMask：捕获全部层。 */
export const DEFAULT_REFLECTION_PROBE_LAYER_MASK = LAYER_ALL;

/** 动态反射探针默认更新策略：手动触发，避免静默产生每帧 6 面捕获开销。 */
export const DEFAULT_REFLECTION_PROBE_UPDATE_MODE: ReflectionProbeUpdateMode = 'manual';

/** 动态反射探针 `interval` 模式默认帧间隔。 */
export const DEFAULT_REFLECTION_PROBE_UPDATE_INTERVAL_FRAMES = 1;

/** 动态反射探针默认是否捕获场景背景 / 环境天空。 */
export const DEFAULT_REFLECTION_PROBE_INCLUDE_SKYBOX = true;

/** 动态反射探针默认优先级（数值越大越优先）。 */
export const DEFAULT_REFLECTION_PROBE_PRIORITY = 0;

/**
 * 动态反射探针组件配置。
 *
 * @remarks
 * 探针通常挂在场景中的实体上，使用实体的世界坐标作为捕获位置。
 * 默认配置为 64 像素面、手动更新、捕获全部层，不引入隐式开销；
 * 需要持续动态反射时显式设置 `updateMode` 为 `interval` 或 `every-frame`。
 * @group 反射
 */
export interface ReflectionProbeComponentConfig extends ComponentConfig {
    /** cube 面边长（像素），默认 {@link DEFAULT_REFLECTION_PROBE_RESOLUTION}（64）。 */
    resolution?: number;
    /** 面相机近裁剪面，默认 {@link DEFAULT_REFLECTION_PROBE_NEAR}（0.1）。 */
    near?: number;
    /** 面相机远裁剪面，默认 {@link DEFAULT_REFLECTION_PROBE_FAR}（100）。 */
    far?: number;
    /** 捕获时可见的场景层掩码，默认 {@link DEFAULT_REFLECTION_PROBE_LAYER_MASK}（全部层）。 */
    layerMask?: number;
    /** 更新策略，默认 {@link DEFAULT_REFLECTION_PROBE_UPDATE_MODE}（`manual`）。 */
    updateMode?: ReflectionProbeUpdateMode;
    /**
     * `interval` 模式下两次捕获之间的帧间隔，默认
     * {@link DEFAULT_REFLECTION_PROBE_UPDATE_INTERVAL_FRAMES}（1）。
     */
    updateIntervalFrames?: number;
    /** 是否将场景背景 / 环境立方体捕获到探针，默认 {@link DEFAULT_REFLECTION_PROBE_INCLUDE_SKYBOX}（true）。 */
    includeSkybox?: boolean;
    /** 多探针超出预算时的排序权重，数值越大越优先，默认 {@link DEFAULT_REFLECTION_PROBE_PRIORITY}（0）。 */
    priority?: number;
}

/**
 * 动态反射探针使用的可渲染立方体贴图选项。
 *
 * @remarks
 * 该纹理由 `ReflectionProbeComponent` 持有并作为 `MeshStandardMaterial.reflectionTexture`
 * 的共享来源；材质只借用，不负责销毁探针纹理。探针分辨率变化会重建底层纹理并更新
 * `mipLevelCount` / `revision`，标准材质会自动同步反射采样 mip 与 BindGroup。
 * @group 反射
 */
export interface ReflectionCubeTextureOptions {
    /** cube 面边长（像素）。 */
    faceSize: number;
    /**
     * 颜色格式；省略时由探针按设备 HDR 能力选择，
     * 优先 `rgba16float`，不可用时回退 `rgba8unorm`。
     */
    format?: GPUTextureFormat;
    /** mip 层级数；省略时按 `faceSize` 推导完整 mip 链。 */
    mipLevelCount?: number;
}
