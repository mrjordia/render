import { AbstractCameraComponent } from '../camera/abstract-camera-component';
import { CUBE_FACE } from '../constant';
import * as Algebra from '../math/algebra';
import { Matrix44 } from '../math/matrix44';
import type { Vector3 } from '../math/vector3';

/** 反射 cube 面相机垂直视场角（90°）。 */
const REFLECTION_FACE_FOV = Math.PI / 2;

interface FaceBasis {
    /** 面中心方向（相机注视方向）。 */
    readonly forward: readonly [number, number, number];
    /** 面内 u 增大方向（NDC +X / 屏幕右方向）。 */
    readonly right: readonly [number, number, number];
    /** 面内 v 增大方向（NDC +Y / 屏幕上方向）。 */
    readonly up: readonly [number, number, number];
}

/**
 * 6 个 cube 面的屏幕基向量。
 *
 * @remarks
 * 与 `cubeFaceDirection(face, u, v)` 保持一致（u 向右、v 向上），
 * 因此渲染结果直接匹配 WebGPU cube 采样约定；由于该约定相当于在立方体内部观察，
 * 视图矩阵行列式为负（镜像），使用它的捕获 Pass 必须设置 `flipWinding: true` 交换正反面剔除。
 */
const FACE_BASES: readonly FaceBasis[] = [
    // +X
    { forward: [1, 0, 0], right: [0, 0, -1], up: [0, 1, 0] },
    // -X
    { forward: [-1, 0, 0], right: [0, 0, 1], up: [0, 1, 0] },
    // +Y
    { forward: [0, 1, 0], right: [1, 0, 0], up: [0, 0, -1] },
    // -Y
    { forward: [0, -1, 0], right: [1, 0, 0], up: [0, 0, 1] },
    // +Z
    { forward: [0, 0, 1], right: [1, 0, 0], up: [0, 1, 0] },
    // -Z
    { forward: [0, 0, -1], right: [-1, 0, 0], up: [0, 1, 0] },
];

/**
 * 计算反射 cube 单面视图矩阵。
 *
 * @param face cube 面索引（0..5）
 * @param position 探针世界坐标
 * @param out 输出矩阵；省略时创建新矩阵
 * @returns 写入结果后的视图矩阵
 * @throws face 越界时抛出 `RangeError`
 * @group 反射
 */
export function computeReflectionFaceViewMatrix(
    face: CUBE_FACE,
    position: Vector3,
    out?: Matrix44
): Matrix44 {
    const basis = FACE_BASES[face as number];
    if (!basis) {
        throw new RangeError(`[ReflectionFaceCamera] face 非法: ${String(face)}`);
    }
    const matrix = out ?? new Matrix44();
    const r = basis.right;
    const u = basis.up;
    const f = basis.forward;
    // 相机 Z 轴 = -forward；视图矩阵列主序布局与 Algebra.LookAtMat44 一致
    const zx = -f[0], zy = -f[1], zz = -f[2];
    const px = position.x, py = position.y, pz = position.z;
    const tx = -(r[0] * px + r[1] * py + r[2] * pz);
    const ty = -(u[0] * px + u[1] * py + u[2] * pz);
    const tz = -(zx * px + zy * py + zz * pz);
    return Algebra.Set16(
        matrix,
        r[0], u[0], zx, 0,
        r[1], u[1], zy, 0,
        r[2], u[2], zz, 0,
        tx, ty, tz, 1
    );
}

/**
 * 反射 cube 面相机：为 6 个面提供 90° 透视投影与镜像视图矩阵。
 *
 * @remarks
 * 该相机不挂载到实体、不参与 `CameraSystem` 常规更新；调用方在每次捕获前通过
 * {@link configure} 设置探针位置与面索引。视图矩阵按 `cubeFaceDirection` 约定构造，
 * 行列式为负，因此捕获几何必须使用 `RenderPassDesc.flipWinding = true`。
 * @group 反射
 */
export class ReflectionFaceCamera extends AbstractCameraComponent {
    private _near: number;
    private _far: number;

    public constructor() {
        super({ name: 'ReflectionFaceCamera' });
        this._near = 0.1;
        this._far = 100;
        this.needUpdate = false;
    }

    /**
     * 配置某个 cube 面的视图 / 投影矩阵与视锥。
     *
     * @param face cube 面索引（0..5）
     * @param position 探针世界坐标
     * @param near 近裁剪面距离（必须 > 0）
     * @param far 远裁剪面距离（必须 > near）
     * @param layerMask 捕获层掩码；省略时保持当前值
     * @throws 参数非法时抛出 `RangeError`
     */
    public configure(
        face: CUBE_FACE,
        position: Vector3,
        near: number,
        far: number,
        layerMask?: number
    ): void {
        if (!Number.isFinite(near) || near <= 0) {
            throw new RangeError(`[ReflectionFaceCamera] near 非法: ${String(near)}`);
        }
        if (!Number.isFinite(far) || far <= near) {
            throw new RangeError(`[ReflectionFaceCamera] far 非法: ${String(far)}`);
        }
        this._near = near;
        this._far = far;
        if (layerMask !== undefined) {
            this.layerMask = layerMask;
        }

        computeReflectionFaceViewMatrix(face, position, this.viewMatrix);
        Algebra.InvertMat44(this.viewMatrix, this.inverseViewMatrix);
        Algebra.MakePerspective(REFLECTION_FACE_FOV, 1, near, far, this.projectionMatrix);
        Algebra.InvertMat44(this.projectionMatrix, this.inverseProjectionMatrix);
        Algebra.MultiplyMat44(this.projectionMatrix, this.viewMatrix, this.viewProjectionMatrix);
        Algebra.FrustumFromViewProjection(this.frustum, this.viewProjectionMatrix);
        this.needUpdate = false;
    }

    protected updateProjectionMatrix(): void {
        Algebra.MakePerspective(REFLECTION_FACE_FOV, 1, this._near, this._far, this.projectionMatrix);
    }

    /**
     * 反射面相机不依赖实体变换，矩阵由 {@link configure} 直接写入；
     * 覆盖为空实现，避免误用常规相机实体更新路径。
     */
    public override updateMatrices(): void {
    }

    /**
     * 指定深度处单像素对应的世界长度（90° FOV、方形面）。
     * @param distance 距相机的视图空间深度
     * @param pixelHeight 面像素高度
     * @returns 单像素世界长度；`pixelHeight <= 0` 时返回 0
     */
    public worldPerPixelAt(distance: number, pixelHeight: number): number {
        if (!(pixelHeight > 0)) return 0;
        return 2 * Math.tan(REFLECTION_FACE_FOV * 0.5) * Math.abs(distance) / pixelHeight;
    }

    /** 当前近裁剪面距离。 */
    public get near(): number {
        return this._near;
    }

    /** 当前远裁剪面距离。 */
    public get far(): number {
        return this._far;
    }
}
