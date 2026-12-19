import { Component, ComponentConfig } from "../core/component";
import { Matrix44 } from "../math/matrix44";
import * as Algebra from "../math/algebra";
import { COMPONENT_TYPE } from "../constant";
import { Frustum } from "../math/frustum";
import { Ray } from "../math/ray";
import { Vector3 } from "../math/vector3";
import { LAYER_ALL, normalizeLayerMask } from "../layer";

/**
 * 相机组件基础配置。
 * @group 相机
 */
export interface AbstractCameraComponentConfig extends ComponentConfig {
    /**
     * 相机可见层掩码（32 位）。
     *
     * @remarks
     * 省略时默认 {@link LAYER_ALL}（全部层可见）。
     * 渲染系统、阴影 Pass 与 `Viewport.pick*` 读取该值过滤对象；
     * 判定条件为 `(object.layerMask & camera.layerMask) !== 0`。
     */
    layerMask?: number;
}

/**
 * 相机组件抽象基类。
 *
 * @remarks
 * 负责维护视图矩阵、投影矩阵及其逆与乘积（View-Projection），
 * 以及由 View-Projection 推导出的视锥 {@link Frustum}（用于视锥剔除）。
 * 具体相机（透视 / 正交）通过实现受保护的 `updateProjectionMatrix()` 决定投影方式；
 * 视图矩阵来自实体 `TransformComponent` 的世界矩阵求逆。
 * 矩阵重算入口为 {@link AbstractCameraComponent.updateMatrices}，由 `CameraSystem` 每帧按需调用。
 * @group 相机
 */
export abstract class AbstractCameraComponent extends Component {
    /** 视图矩阵（世界 → 相机空间）。 */
    public readonly viewMatrix: Matrix44 = new Matrix44();
    /** 视图矩阵的逆（相机 → 世界空间）。 */
    public readonly inverseViewMatrix: Matrix44 = new Matrix44();
    /** 投影矩阵（相机 → 裁剪空间）。 */
    public readonly projectionMatrix: Matrix44 = new Matrix44();
    /** 投影矩阵的逆（用于反投影重建射线）。 */
    public readonly inverseProjectionMatrix: Matrix44 = new Matrix44();
    /** 视图-投影矩阵（`projection * view`，世界 → 裁剪空间）。 */
    public readonly viewProjectionMatrix: Matrix44 = new Matrix44();

    /** 当前视锥（由 View-Projection 推导，用于剔除）。 */
    public readonly frustum: Frustum = new Frustum();

    /** 是否需要重算相机矩阵（投影参数或变换变化时置 true）。 */
    public needUpdate: boolean = true;

    /** 相机可见层掩码；修改不需要重算矩阵，也不触发管线重建。 */
    private _layerMask: number;

    /** 上次用于计算视图矩阵的 Transform 世界矩阵版本，用于检测"仅移动相机"的情况 */
    private _lastTransformWorldVersion = -1;

    // ---- createRay 的私有 scratch（每相机一份，天然隔离，跨视口调用不会互相踩） ----
    private readonly _rayNearView = new Vector3();
    private readonly _rayFarView = new Vector3();
    private readonly _rayNearWorld = new Vector3();
    private readonly _rayFarWorld = new Vector3();

    constructor(config: AbstractCameraComponentConfig = {}) {
        super(COMPONENT_TYPE.CAMERA, config);
        this._layerMask = normalizeLayerMask(config.layerMask ?? LAYER_ALL);
    }

    /**
     * 相机可见层掩码（32 位）。
     *
     * @remarks
     * 默认 {@link LAYER_ALL}；`0` 表示该相机不渲染任何层。
     * 修改只影响后续渲染 / 阴影 / 拾取，不影响相机矩阵，因此不会置 `needUpdate`。
     */
    public get layerMask(): number {
        return this._layerMask;
    }

    public set layerMask(value: number) {
        this._layerMask = normalizeLayerMask(value);
    }

    protected abstract updateProjectionMatrix(): void;

    protected updateViewMatrix(): void {
        if (!this.entity) return;
        const trsComp = this.entity.transformComponent;
        Algebra.Copy(trsComp.worldMatrix, this.inverseViewMatrix);
        Algebra.InvertAffine(this.inverseViewMatrix, this.viewMatrix);
    }

    /**
     * 按需重算视图矩阵、投影矩阵及其派生矩阵与视锥。
     *
     * @remarks
     * 同时考虑 `needUpdate` 与实体世界矩阵版本号（`worldVersion`）变化，
     * 因此"仅移动相机"也能触发视图矩阵刷新。
     */
    public updateMatrices(): void {
        if (!this.entity) return;
        const trsComp = this.entity.transformComponent;
        // TransformSystem(priority 1000) 先于 CameraSystem(priority 3000) 执行，
        // 并会在重算世界矩阵后清掉 needUpdate；因此这里以 worldVersion 变化为准，
        // 否则"只移动相机"时视图矩阵不会刷新。
        const transformChanged =
            !!trsComp && trsComp.worldVersion !== this._lastTransformWorldVersion;
        if (!this.needUpdate && !transformChanged) return;
        if (trsComp) this._lastTransformWorldVersion = trsComp.worldVersion;

        this.updateViewMatrix();
        this.updateProjectionMatrix();
        Algebra.InvertMat44(this.projectionMatrix, this.inverseProjectionMatrix);
        Algebra.MultiplyMat44(this.projectionMatrix, this.viewMatrix, this.viewProjectionMatrix);
        Algebra.FrustumFromViewProjection(this.frustum, this.viewProjectionMatrix);
        this.needUpdate = false;
    }

    /**
     * 由 NDC 构造世界空间射线并写入 `out`（不分配对象）。
     *
     * @remarks
     * NDC 约定：`x/y ∈ [-1, 1]`，原点在视口中心，**+y 向上**（与 three.js 一致）；
     * 深度域 `[0, 1]`（WebGPU）。近 / 远平面点分别经 `inverseProjectionMatrix` 与
     * `inverseViewMatrix` 变换得到世界坐标——`Algebra.TransformVecByMat44` 内含透视除法，
     * 正好用于 NDC → 视图空间的反投影。
     *
     * 内部先调用 {@link updateMatrices}（幂等），保证"取射线那一刻"矩阵已可用。
     * 射线 `direction` 已归一化；`out.tMin / out.tMax` **不被修改**，由调用方按需设置。
     * @param ndcX NDC 横坐标（-1 = 视口左边缘，+1 = 右边缘）
     * @param ndcY NDC 纵坐标（-1 = 视口下边缘，+1 = 上边缘）
     * @param out 输出射线
     * @returns 写入结果后的 `out`
     * @group 相机
     */
    public createRay(ndcX: number, ndcY: number, out: Ray): Ray {
        this.updateMatrices();

        const nearView = this._rayNearView;
        const farView = this._rayFarView;
        nearView.x = ndcX; nearView.y = ndcY; nearView.z = 0;
        farView.x = ndcX; farView.y = ndcY; farView.z = 1;

        Algebra.TransformVecByMat44(nearView, this.inverseProjectionMatrix, nearView);
        Algebra.TransformVecByMat44(farView, this.inverseProjectionMatrix, farView);

        const nearWorld = this._rayNearWorld;
        const farWorld = this._rayFarWorld;
        Algebra.TransformVecByMat44(nearView, this.inverseViewMatrix, nearWorld);
        Algebra.TransformVecByMat44(farView, this.inverseViewMatrix, farWorld);

        out.origin.x = nearWorld.x;
        out.origin.y = nearWorld.y;
        out.origin.z = nearWorld.z;

        out.direction.x = farWorld.x - nearWorld.x;
        out.direction.y = farWorld.y - nearWorld.y;
        out.direction.z = farWorld.z - nearWorld.z;
        Algebra.Normalized(out.direction, out.direction);
        return out;
    }

    /**
     * 指定深度处 **1 个像素** 对应的世界长度。
     *
     * @remarks
     * 用于射线拾取的屏幕空间容差换算（WebGPU 线与点固定 1px，"所见即所得"的命中半径
     * 必须由像素换算）；透视相机随距离线性变化，正交相机为常量，口径由子类实现。
     * `pixelHeight <= 0` 时返回 0，调用方应回退到世界单位阈值。
     * @param distance 距相机的视图空间深度（内部取绝对值，允许传负值）
     * @param pixelHeight 画布像素高度
     * @returns 该深度处单像素对应的世界长度
     * @group 相机
     */
    public abstract worldPerPixelAt(distance: number, pixelHeight: number): number;
}