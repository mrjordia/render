import { Component } from '../core/component';
import { COMPONENT_TYPE } from '../constant';
import { normalizeLayerMask } from '../layer';
import { Vector3 } from '../math/vector3';
import {
    DEFAULT_REFLECTION_PROBE_FAR,
    DEFAULT_REFLECTION_PROBE_INCLUDE_SKYBOX,
    DEFAULT_REFLECTION_PROBE_LAYER_MASK,
    DEFAULT_REFLECTION_PROBE_NEAR,
    DEFAULT_REFLECTION_PROBE_PRIORITY,
    DEFAULT_REFLECTION_PROBE_RESOLUTION,
    DEFAULT_REFLECTION_PROBE_UPDATE_INTERVAL_FRAMES,
    DEFAULT_REFLECTION_PROBE_UPDATE_MODE,
    ReflectionProbeComponentConfig,
    ReflectionProbeUpdateMode,
} from './reflection-types';
import type { ReflectionCubeTexture } from '../texture/reflection-cube-texture';
import {
    ReflectionProbeTarget,
    resolveReflectionProbeColorFormat,
} from '../core/render/reflection-probe-target';

/**
 * 动态反射探针组件。
 *
 * @remarks
 * 组件挂在实体上，以实体世界坐标作为 cube 捕获位置；首次捕获时惰性创建
 * {@link ReflectionProbeTarget}（可渲染 cube + 深度），捕获 pass 将其作为
 * 6 面离线渲染目标并生成完整 mip 链。组件拥有目标纹理，`destroy()` 会释放 GPU 资源；
 * 外部材质（如 `MeshStandardMaterial.reflectionTexture`）只借用纹理，不负责销毁。
 *
 * 更新策略由 {@link updateMode} 控制，默认 `manual`（首次捕获 + `requestUpdate()` 触发），
 * 避免隐式产生每帧 6 面渲染开销。设备丢失恢复导致目标纹理 `revision` 变化时，
 * 即使 `manual` 模式也会自动重新捕获一次，确保新纹理包含有效反射内容。
 *
 * @example
 * ```ts
 * const probe = new ReflectionProbeComponent({ resolution: 128, updateMode: 'manual' });
 * probeEntity.addComponent(probe);
 * scene.add(probeEntity);
 * // 若需在首帧前绑定材质，可先按设备能力确保目标已创建：
 * const reflectionTexture = probe.ensureTarget(engine.renderer.hdrSupported).texture;
 * const material = new MeshStandardMaterial({
 *     reflectionTexture,
 *     reflectionIntensity: 1,
 * });
 * // 动态内容变化后触发重新捕获：
 * probe.requestUpdate();
 * ```
 * @group 反射
 */
export class ReflectionProbeComponent extends Component {
    private _resolution: number;
    private _near: number;
    private _far: number;
    private _layerMask: number;
    private _updateMode: ReflectionProbeUpdateMode;
    private _updateIntervalFrames: number;
    private _includeSkybox: boolean;
    private _priority: number;
    private _target: ReflectionProbeTarget | null = null;
    private _hasCaptured = false;
    private _requestedUpdate = false;
    private _lastCaptureFrame = -1;
    /** 上次捕获时的目标引用与纹理 revision：目标 / 纹理重建后强制重新捕获 */
    private _lastCaptureTarget: ReflectionProbeTarget | null = null;
    private _lastCaptureTextureRevision = -1;

    /**
     * @param config 探针配置；省略字段使用动态反射默认值
     */
    constructor(config: ReflectionProbeComponentConfig = {}) {
        super(COMPONENT_TYPE.REFLECTION_PROBE, config);
        this._resolution = normalizeResolution(config.resolution, DEFAULT_REFLECTION_PROBE_RESOLUTION);
        this._near = normalizeNear(config.near, DEFAULT_REFLECTION_PROBE_NEAR);
        const fallbackFar = Math.max(DEFAULT_REFLECTION_PROBE_FAR, this._near + 1);
        this._far = normalizeFar(config.far, this._near, fallbackFar);
        this._layerMask = normalizeLayerMask(config.layerMask ?? DEFAULT_REFLECTION_PROBE_LAYER_MASK);
        this._updateMode = normalizeUpdateMode(config.updateMode, DEFAULT_REFLECTION_PROBE_UPDATE_MODE);
        this._updateIntervalFrames = normalizeInterval(
            config.updateIntervalFrames,
            DEFAULT_REFLECTION_PROBE_UPDATE_INTERVAL_FRAMES
        );
        this._includeSkybox = config.includeSkybox ?? DEFAULT_REFLECTION_PROBE_INCLUDE_SKYBOX;
        this._priority = normalizePriority(config.priority, DEFAULT_REFLECTION_PROBE_PRIORITY);
    }

    /** cube 面边长（像素）。修改会重建已有目标纹理并请求重新捕获。 */
    public get resolution(): number {
        return this._resolution;
    }

    public set resolution(value: number) {
        const next = normalizeResolution(value, this._resolution);
        if (next === this._resolution) return;
        this._resolution = next;
        if (this._target && !this._target.isDestroyed) {
            this._target.setFaceSize(next);
        }
        this._requestedUpdate = true;
    }

    /**
     * 面相机近裁剪面距离。修改会请求重新捕获；
     * 若新值不小于当前 {@link far}，会自动抬高 far 以保持远裁剪面大于近裁剪面。
     */
    public get near(): number {
        return this._near;
    }

    public set near(value: number) {
        const next = normalizeNear(value, this._near);
        if (next === this._near) return;
        this._near = next;
        if (this._near >= this._far) {
            this._far = Math.max(DEFAULT_REFLECTION_PROBE_FAR, this._near + 1);
        }
        this._requestedUpdate = true;
    }

    /** 面相机远裁剪面距离；必须大于 {@link near}。修改会请求重新捕获。 */
    public get far(): number {
        return this._far;
    }

    public set far(value: number) {
        const next = normalizeFar(value, this._near, this._far);
        if (next === this._far) return;
        this._far = next;
        this._requestedUpdate = true;
    }

    /** 捕获可见层掩码（32 位）；修改会请求重新捕获。 */
    public get layerMask(): number {
        return this._layerMask;
    }

    public set layerMask(value: number) {
        const next = normalizeLayerMask(value);
        if (next === this._layerMask) return;
        this._layerMask = next;
        this._requestedUpdate = true;
    }

    /** 更新策略：`manual` / `interval` / `every-frame`。 */
    public get updateMode(): ReflectionProbeUpdateMode {
        return this._updateMode;
    }

    public set updateMode(value: ReflectionProbeUpdateMode) {
        const next = normalizeUpdateMode(value, this._updateMode);
        if (next === this._updateMode) return;
        this._updateMode = next;
        this._requestedUpdate = true;
    }

    /** `interval` 模式下的捕获间隔帧数（至少 1）。 */
    public get updateIntervalFrames(): number {
        return this._updateIntervalFrames;
    }

    public set updateIntervalFrames(value: number) {
        const next = normalizeInterval(value, this._updateIntervalFrames);
        if (next === this._updateIntervalFrames) return;
        this._updateIntervalFrames = next;
        this._requestedUpdate = true;
    }

    /** 是否将场景背景 / 环境天空捕获到探针。 */
    public get includeSkybox(): boolean {
        return this._includeSkybox;
    }

    public set includeSkybox(value: boolean) {
        const next = !!value;
        if (next === this._includeSkybox) return;
        this._includeSkybox = next;
        this._requestedUpdate = true;
    }

    /** 多探针超出预算时的排序权重，数值越大越优先。修改不触发重新捕获。 */
    public get priority(): number {
        return this._priority;
    }

    public set priority(value: number) {
        this._priority = normalizePriority(value, this._priority);
    }

    /** 探针当前拥有的渲染目标；尚未捕获或已销毁时为 null。 */
    public get target(): ReflectionProbeTarget | null {
        return this._target;
    }

    /**
     * 探针反射纹理（`ReflectionCubeTexture`）；供 `MeshStandardMaterial.reflectionTexture` 借用。
     *
     * @remarks
     * 目标创建前返回 null（可先调用 {@link ensureTarget} 创建，或等待首次捕获后再读取）。
     * 材质不拥有该纹理，探针销毁或分辨率变化会重建 / 调整它；
     * 分辨率变化会递增纹理 `revision` 与更新 `mipLevelCount`，标准材质在下一次绑定访问时
     * 自动刷新反射视图与 mip 参数。使用该纹理的材质应以默认 `destroy(false)` 销毁。
     * 若 {@link ensureTarget} 因设备 HDR 能力变化重建了目标（纹理对象更换），
     * 持有旧纹理的材质需要重新绑定新的 `reflectionTexture`。
     */
    public get reflectionTexture(): ReflectionCubeTexture | null {
        return this._target && !this._target.isDestroyed ? this._target.texture : null;
    }

    /** 是否已完成过至少一次捕获。 */
    public get hasCaptured(): boolean {
        return this._hasCaptured;
    }

    /** 最近一次完成捕获的帧号；尚未捕获时为 -1。 */
    public get lastCaptureFrame(): number {
        return this._lastCaptureFrame;
    }

    /**
     * 显式请求下一次渲染时重新捕获（`manual` 模式的主要触发方式）。
     * @returns 当前组件，便于链式调用
     */
    public requestUpdate(): this {
        this._requestedUpdate = true;
        return this;
    }

    /**
     * 判断本帧是否应执行捕获。
     *
     * @remarks
     * 除更新策略外，若探针目标纹理已被重建（设备丢失恢复、尺寸重建导致 `revision` 变化），
     * 即使处于 `manual` 模式也会返回 true，确保新设备 / 新纹理重新填入有效反射内容。
     * @param frameId 当前渲染帧号（由捕获 Pass 维护）
     * @returns 需要捕获返回 true；组件禁用或未到更新时机返回 false
     */
    public shouldCapture(frameId: number): boolean {
        if (!this.enabled) return false;
        if (this._target && (this._target.isDestroyed || this._target.texture.isDestroyed)) return true;
        if (this._target && this._target !== this._lastCaptureTarget) return true;
        if (this._target && this._target.texture.revision !== this._lastCaptureTextureRevision) return true;
        if (this._requestedUpdate || !this._hasCaptured) return true;
        if (this._updateMode === 'every-frame') return true;
        if (this._updateMode === 'interval') {
            return this._lastCaptureFrame < 0
                || frameId - this._lastCaptureFrame >= this._updateIntervalFrames;
        }
        return false;
    }

    /**
     * 标记本帧已完成捕获（由捕获 Pass 在入队 6 面 + mip 后调用）。
     * 同时记录当前纹理 `revision`，避免重复触发重建后的强制捕获。
     * @param frameId 当前渲染帧号
     */
    public markCaptured(frameId: number): void {
        this._hasCaptured = true;
        this._lastCaptureFrame = frameId;
        this._lastCaptureTarget = this._target && !this._target.isDestroyed ? this._target : null;
        this._lastCaptureTextureRevision =
            this._target && !this._target.isDestroyed ? this._target.texture.revision : -1;
        this._requestedUpdate = false;
    }

    /**
     * 创建或同步渲染目标（按设备 HDR 能力选择默认颜色格式）。
     *
     * @remarks
     * 捕获 Pass 会在首次捕获时自动调用；若需要在首帧渲染前把
     * `reflectionTexture` 绑定给材质，可提前调用本方法（传入 `renderer.hdrSupported`）。
     * 显式分辨率修改会复用本方法已创建的目标并调整尺寸。
     * @param hdrSupported 当前设备是否支持 HDR 渲染目标
     * @returns 探针拥有的渲染目标
     */
    public ensureTarget(hdrSupported: boolean): ReflectionProbeTarget {
        const expectedFormat = resolveReflectionProbeColorFormat(undefined, hdrSupported);
        if (this._target && (
            this._target.isDestroyed
            || this._target.texture.isDestroyed
            || this._target.colorFormat !== expectedFormat
        )) {
            this._target.destroy();
            this._target = null;
        }
        if (!this._target) {
            this._target = new ReflectionProbeTarget({
                name: `${this.name}_target`,
                faceSize: this._resolution,
                hdrSupported,
            });
        } else {
            this._target.setFaceSize(this._resolution);
        }
        return this._target;
    }

    /**
     * 获取探针世界坐标（来自挂载实体的世界矩阵平移分量）。
     * @param out 输出向量；省略时创建新向量
     * @returns 写入结果后的世界坐标；未挂载实体时返回 `(0,0,0)`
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

    public destroy(): void {
        if (this._target) {
            this._target.destroy();
            this._target = null;
        }
        super.destroy();
    }
}

function normalizeResolution(value: number | undefined, fallback: number): number {
    if (value === undefined) return fallback;
    if (!Number.isFinite(value) || value < 1) {
        console.warn(`[ReflectionProbeComponent] resolution 非法: ${String(value)}，保持 ${fallback}`);
        return fallback;
    }
    return Math.floor(value);
}

function normalizeNear(value: number | undefined, fallback: number): number {
    if (value === undefined) return fallback;
    if (!Number.isFinite(value) || value <= 0) {
        console.warn(`[ReflectionProbeComponent] near 非法: ${String(value)}，保持 ${fallback}`);
        return fallback;
    }
    return value;
}

function normalizeFar(value: number | undefined, near: number, fallback: number): number {
    if (value === undefined) return fallback;
    if (!Number.isFinite(value) || value <= near) {
        console.warn(`[ReflectionProbeComponent] far 非法: ${String(value)}（必须大于 near=${near}），保持 ${fallback}`);
        return fallback;
    }
    return value;
}

function normalizeUpdateMode(
    value: ReflectionProbeUpdateMode | undefined,
    fallback: ReflectionProbeUpdateMode
): ReflectionProbeUpdateMode {
    if (value === undefined) return fallback;
    if (value === 'manual' || value === 'interval' || value === 'every-frame') return value;
    console.warn(`[ReflectionProbeComponent] updateMode 非法: ${String(value)}，保持 ${fallback}`);
    return fallback;
}

function normalizeInterval(value: number | undefined, fallback: number): number {
    if (value === undefined) return fallback;
    if (!Number.isFinite(value) || value < 1) {
        console.warn(`[ReflectionProbeComponent] updateIntervalFrames 非法: ${String(value)}，保持 ${fallback}`);
        return fallback;
    }
    return Math.max(1, Math.floor(value));
}

function normalizePriority(value: number | undefined, fallback: number): number {
    if (value === undefined) return fallback;
    if (!Number.isFinite(value)) {
        console.warn(`[ReflectionProbeComponent] priority 非法: ${String(value)}，保持 ${fallback}`);
        return fallback;
    }
    return value;
}
