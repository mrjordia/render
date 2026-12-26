import * as Algebra from '../math/algebra';
import { COMPONENT_TYPE, LIGHT_TYPE } from '../constant';
import { Component, ComponentConfig } from '../core/component';
import { Color3 } from '../math/color3';
import { Vector3 } from '../math/vector3';
import { COLOR_SPACE, srgbToLinear3 } from '../color/color-space';

/**
 * 灯光组件基础配置。
 * @group 灯光
 */
export interface AbstractLightComponentConfig extends ComponentConfig {
    /** 灯光颜色，默认白色 */
    color: Color3;
    /** 灯光颜色输入空间；默认 SRGB（新管线转换为线性）。 */
    colorSpace?: COLOR_SPACE;
    /** 光照强度，默认 1 */
    intensity: number;
    /** 是否投射阴影，默认 false */
    castShadow: boolean;
    /** 阴影深度偏移（bias），默认 0.001 */
    shadowBias: number;
    /** 阴影深度偏移量，默认 5 */
    shadowDepthOffset: number;
    /** 是否仅在存在投射者时启用阴影（优化），默认 false */
    minimizeByOnlyCaster: boolean;
    /**
     * 阴影法线偏移（单位：阴影贴图纹素，默认 `0` 关闭）。
     *
     * @remarks
     * 沿接收面法线偏移阴影查找位置，用于减少深度偏差导致的接触处阴影脱离
     *（peter-panning）与自阴影；非有限值或负数按 `0` 处理。
     */
    shadowNormalBias?: number;
}

/**
 * 灯光组件抽象基类。
 *
 * @remarks
 * 各具体灯光（环境光 / 平行光 / 点光 / 聚光）共享颜色、强度、阴影开关等公共配置，
 * 并通过 {@link AbstractLightComponent.getLightData} 把自身数据写入灯光 UBO 的指定偏移处
 * （布局见 `light-in.wgsl`）。灯光由 `LightSystem` 每帧收集、排序后上传。
 * @group 灯光
 */
export abstract class AbstractLightComponent extends Component {
    /** 灯光类型（由子类固定）。 */
    public abstract lightType: LIGHT_TYPE;

    protected _config: AbstractLightComponentConfig;
    protected _intensityInternal: number;

    constructor(config: Partial<AbstractLightComponentConfig> = {}) {
        super(COMPONENT_TYPE.LIGHT, config);
        this._config = {
            color: config.color ?? new Color3(1, 1, 1),
            colorSpace: config.colorSpace ?? COLOR_SPACE.SRGB,
            intensity: config.intensity ?? 1.0,
            castShadow: config.castShadow ?? false,
            shadowBias: config.shadowBias ?? 0.001,
            shadowDepthOffset: config.shadowDepthOffset ?? 5,
            minimizeByOnlyCaster: config.minimizeByOnlyCaster ?? false,
            ...config
        };
        this._intensityInternal = this._config.intensity;
        this._config.shadowNormalBias = normalizeShadowNormalBias(this._config.shadowNormalBias);
    }

    /** 阴影深度偏移（bias） */
    public get shadowBias(): number {
        return this._config.shadowBias;
    }

    /** 阴影法线偏移（单位：阴影贴图纹素，默认 0 关闭；非负有限值）。 */
    public get shadowNormalBias(): number {
        return this._config.shadowNormalBias ?? 0;
    }

    public set shadowNormalBias(value: number) {
        this._config.shadowNormalBias = normalizeShadowNormalBias(value);
    }

    /** 是否投射阴影 */
    public get castShadow(): boolean {
        return this._config.castShadow;
    }

    /** 灯光颜色（读取引用；写入时拷贝到内部实例） */
    public get color(): Color3 {
        return this._config.color;
    }

    public set color(color: Color3) {
        Algebra.Copy<Color3>(color, this._config.color);
    }

    /** 光照强度（设置时同步内部 π 缩放值） */
    public get intensity(): number {
        return this._config.intensity;
    }

    public set intensity(intensity: number) {
        this._config.intensity = intensity;
        this._intensityInternal = intensity * 3.14159;
    }

    /** 阴影深度偏移量（用于稳定阴影贴图采样） */
    public get shadowDepthOffset(): number {
        return this._config.shadowDepthOffset;
    }

    public set shadowDepthOffset(offset: number) {
        this._config.shadowDepthOffset = offset;
    }

    /** 是否仅在存在投射者时启用阴影（优化） */
    public get minimizeByOnlyCaster(): boolean {
        return this._config.minimizeByOnlyCaster;
    }

    public set minimizeByOnlyCaster(val: boolean) {
        this._config.minimizeByOnlyCaster = val;
    }

    /**
     * 读取挂载实体的世界空间位置。
     *
     * @remarks
     * 需要本帧 `TransformSystem` 已更新世界矩阵；点光 / 聚光的 UBO 数据和阴影投影统一使用
     * 世界位置，避免灯光挂在父节点下时错误使用本地 `position`。
     * @param out 可选输出向量；省略时创建新向量
     * @returns 世界空间位置
     */
    public getWorldPosition(out?: Vector3): Vector3 {
        return this.entity!.transformComponent.getWorldPosition(out);
    }

    /**
     * 将灯光数据写入 UBO。
     * @param out 目标浮点数组（灯光 UBO 缓冲视图）
     * @param offset 本灯数据起始偏移（float 下标）
     * @param linearizeColor 是否把 sRGB 颜色转换为线性（新颜色管线开启）
     */
    public abstract getLightData(
        out: Float32Array,
        offset: number,
        linearizeColor?: boolean
    ): void;

    /** 写入灯光颜色；新颜色管线中把 sRGB 转换为线性。 */
    protected writeColor(out: Float32Array, offset: number, linearizeColor: boolean): void {
        const color = this._config.color;
        const convert = linearizeColor
            && (this._config.colorSpace ?? COLOR_SPACE.SRGB) === COLOR_SPACE.SRGB;
        if (convert) {
            const [r, g, b] = srgbToLinear3(color.r, color.g, color.b);
            out[offset + 0] = r;
            out[offset + 1] = g;
            out[offset + 2] = b;
            return;
        }
        out[offset + 0] = color.r;
        out[offset + 1] = color.g;
        out[offset + 2] = color.b;
    }

}

function normalizeShadowNormalBias(value: number | undefined): number {
    if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) return 0;
    return value;
}