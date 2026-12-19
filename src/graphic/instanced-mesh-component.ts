import { AbstractGeometry } from '../geometry/abstract-geometry';
import { AbstractMaterial } from '../material/abstract-material';
import { RenderableGeometry } from '../geometry/renderable-geometry';
import { InstanceBinding } from '../geometry/instance-binding';
import { InstanceBuffer } from '../geometry/instance-buffer';
import { COMPONENT_TYPE } from '../constant';
import { GraphicComponent, GraphicComponentConfig } from './graphic-component';
import { Matrix44 } from '../math/matrix44';
import { Sphere } from '../math/sphere';
import { Aabb } from '../math/aabb';
import { Color4 } from '../math/color4';
import * as Algebra from '../math/algebra';
import { COLOR_SPACE } from '../color/color-space';

/** 实例化网格组件配置。 */
export interface InstancedMeshComponentConfig extends GraphicComponentConfig {
    /** 初始实例容量（按 2 倍自动增长），默认 64 */
    capacity?: number;
    /** 是否启用每实例颜色（决定实例布局 stride 与 USE_INSTANCE_COLOR），构造后不可更改 */
    withColor?: boolean;
    /** 每实例颜色输入空间；默认 SRGB。 */
    colorSpace?: COLOR_SPACE;
    /** 读取 renderable 时自动提交实例缓冲脏区，默认 true */
    autoFlush?: boolean;
}

/**
 * 实例化网格组件：共享几何体与材质，批独占实例数据。
 *
 * 与 MeshComponent 的关系：
 *  - geometry / materials 语义完全相同（可被多个批次共享，包围体仍表示模型本地范围）；
 *  - 第二参数支持单材质或材质数组；多材质通过 `InstanceBinding` 转发的 `subMeshes` 与 `materialIndex` 映射；
 *  - 实例矩阵保存在 `InstanceBuffer` 中，渲染时作为额外的 instance 顶点槽并入顶点输入；
 *  - 剔除与阴影使用的聚合包围体由组件按需计算并缓存（几何体本身不被污染）。
 *
 * 暂不支持与骨骼动画组合（单 ObjectData 只能绑定一份骨骼调色板）。
 */
export class InstancedMeshComponent extends GraphicComponent {

    private readonly _instanceBuffer: InstanceBuffer;
    private readonly _binding: InstanceBinding;
    private readonly _autoFlush: boolean;

    /** 聚合包围体（实例空间，即实体本地空间） */
    private readonly _batchSphere = new Sphere(0, 0, 0, 0);
    private readonly _batchAabb = new Aabb(0, 0, 0, 0, 0, 0);
    private readonly _tmpMatrix = new Matrix44();
    private readonly _tmpSphere = new Sphere(0, 0, 0, 0);
    /** 已计算包围体对应的实例数据版本 */
    private _boundsRevision = -1;

    constructor(
        geometry: AbstractGeometry,
        material: AbstractMaterial | ReadonlyArray<AbstractMaterial>,
        config: Partial<InstancedMeshComponentConfig> = {},
        type: COMPONENT_TYPE = COMPONENT_TYPE.INSTANCED_MESH
    ) {
        super(type, geometry, material, config);
        this._instanceBuffer = new InstanceBuffer({
            capacity: config.capacity,
            withColor: config.withColor,
            colorSpace: config.colorSpace,
            name: config.name ?? 'instances'
        });
        this._binding = new InstanceBinding(geometry, this._instanceBuffer);
        this._autoFlush = config.autoFlush ?? true;
    }

    /** 批独占的实例缓冲（矩阵/颜色/容量/脏区） */
    public get instanceBuffer(): InstanceBuffer {
        return this._instanceBuffer;
    }

    /** 有效实例数 */
    public get count(): number {
        return this._instanceBuffer.count;
    }

    /** 实例容量 */
    public get capacity(): number {
        return this._instanceBuffer.capacity;
    }

    public setCount(count: number): this {
        this._instanceBuffer.setCount(count);
        return this;
    }

    public setMatrixAt(index: number, matrix: Matrix44): this {
        this._instanceBuffer.setMatrixAt(index, matrix);
        return this;
    }

    /** 批量写入（列主序平铺，长度必须是 16 的倍数） */
    public setMatrices(data: Float32Array): this {
        this._instanceBuffer.updateMatrices(data, 0);
        return this;
    }

    public setColorAt(index: number, color: Color4): this {
        this._instanceBuffer.setColorAt(index, color);
        return this;
    }

    public flush(): this {
        this._instanceBuffer.flush();
        return this;
    }

    public get renderable(): RenderableGeometry {
        if (this._autoFlush) this._instanceBuffer.flush();
        return this._binding;
    }

    public get localBoundingSphere(): Sphere {
        this._ensureBounds();
        return this._batchSphere;
    }

    public get localAabb(): Aabb {
        this._ensureBounds();
        return this._batchAabb;
    }

    /**
     * 按实例矩阵聚合包围体（仅在实例数据变更后重算）。
     * 采用"逐实例变换模型包围球 → 求并集 AABB → 由 AABB 生成包围球"的保守近似，
     * 保证不会因聚合误差被误剔除。
     */
    private _ensureBounds(): void {
        const revision = this._instanceBuffer.contentRevision;
        if (revision === this._boundsRevision) return;
        this._boundsRevision = revision;

        const count = this._instanceBuffer.count;
        if (count === 0) {
            this._batchSphere.elements.set(this.geometry.boundingSphere.elements);
            this._batchAabb.elements.set(this.geometry.aabb.elements);
            return;
        }

        const baseSphere = this.geometry.boundingSphere;
        let minX = Infinity, minY = Infinity, minZ = Infinity;
        let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;

        for (let i = 0; i < count; i++) {
            this._instanceBuffer.getMatrixAt(i, this._tmpMatrix);
            Algebra.TransformSphereByMat44(baseSphere, this._tmpMatrix, this._tmpSphere);
            const se = this._tmpSphere.elements;
            const r = se[3];
            if (se[0] - r < minX) minX = se[0] - r;
            if (se[1] - r < minY) minY = se[1] - r;
            if (se[2] - r < minZ) minZ = se[2] - r;
            if (se[0] + r > maxX) maxX = se[0] + r;
            if (se[1] + r > maxY) maxY = se[1] + r;
            if (se[2] + r > maxZ) maxZ = se[2] + r;
        }

        const cx = (minX + maxX) * 0.5;
        const cy = (minY + maxY) * 0.5;
        const cz = (minZ + maxZ) * 0.5;
        const hx = (maxX - minX) * 0.5;
        const hy = (maxY - minY) * 0.5;
        const hz = (maxZ - minZ) * 0.5;

        const sphere = this._batchSphere.elements;
        sphere[0] = cx;
        sphere[1] = cy;
        sphere[2] = cz;
        sphere[3] = Math.hypot(hx, hy, hz);

        const aabb = this._batchAabb.elements;
        aabb[0] = minX;
        aabb[1] = minY;
        aabb[2] = minZ;
        aabb[3] = maxX;
        aabb[4] = maxY;
        aabb[5] = maxZ;
    }

    public destroy(): void {
        this._instanceBuffer.destroy();
        super.destroy();
    }
}
