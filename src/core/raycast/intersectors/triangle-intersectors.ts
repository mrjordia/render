import * as Algebra from '../../../math/algebra';
import { rayTriangleAt } from '../../../math/ray-intersect';
import { Vector3 } from '../../../math/vector3';
import { Stats } from '../../../util/stats';
import { RENDER_STATS_TYPE } from '../../render/render-stats';
import type { RayHit } from '../ray-hit';
import type { RayIntersectContext, RayIntersector } from '../ray-intersector';
import type { IndexedSource } from './intersect-utils';

/**
 * 三角形相交器的公共实现（判定在**模型空间**执行）。
 *
 * @remarks
 * 模型空间判定的收益：整条射线只做 1 次矩阵求逆，而不是逐顶点 3 次矩阵变换；
 * 由于 `Raycaster` 构造模型射线时**不归一化**方向，`t` 与世界空间数值一致
 * （见 `math/ray-intersect` 的总述）。
 *
 * 世界法线只在**命中后**计算一次（把中选三角形的 3 个顶点变换到世界空间后叉乘），
 * 因此对非均匀缩放同样正确；法线朝向射线起点（`dot(n, dir) > 0` 时取反），
 * 便于贴花 / 高亮统一使用"面向观察者"的法线。
 *
 * 多材质网格：几何体存在 `subMeshes` 时仅遍历各子网格索引区间（含 `baseVertex`），
 * 命中写入 `out.subMeshIndex`；`primitiveIndex` 仍为几何体索引数组内的全局图元序号。
 */
abstract class TriangleIntersectorBase implements RayIntersector {

    public abstract readonly name: string;

    /** 三角形索引步长：列表为 3，带为 1 */
    protected abstract step(): number;

    private readonly _worldA = new Vector3();
    private readonly _worldB = new Vector3();
    private readonly _worldC = new Vector3();
    private readonly _edge1 = new Vector3();
    private readonly _edge2 = new Vector3();
    private readonly _normal = new Vector3();

    public intersect(ctx: RayIntersectContext, out: RayHit): number {
        const positions = ctx.geometry.positions;
        if (!positions) return -1;

        const vertexCount = Math.floor(positions.length / 3);
        if (vertexCount < 3) return -1;

        const indices = (ctx.geometry as unknown as IndexedSource).indices;
        const step = this.step();
        const ray = ctx.ray;

        let bestT = -1;
        let bestIndex = -1;
        let bestBaseVertex = 0;
        let bestSubMeshIndex: number | undefined;

        const subMeshes = ctx.geometry.subMeshes;
        if (indices && subMeshes && subMeshes.length > 0) {
            for (let s = 0; s < subMeshes.length; s++) {
                const subMesh = subMeshes[s];
                const baseVertex = subMesh.baseVertex ?? 0;
                const end = subMesh.firstIndex + subMesh.indexCount;
                for (let i = subMesh.firstIndex; i + 2 < end; i += step) {
                    const a = indices[i] + baseVertex;
                    const b = indices[i + 1] + baseVertex;
                    const c = indices[i + 2] + baseVertex;
                    if (!(a >= 0 && a < vertexCount) ||
                        !(b >= 0 && b < vertexCount) ||
                        !(c >= 0 && c < vertexCount)) {
                        continue;
                    }
                    const ia = a * 3;
                    const ib = b * 3;
                    const ic = c * 3;

                    Stats.frameAccumulate(RENDER_STATS_TYPE.RAYCAST_PRIMITIVE_TESTS);
                    const t = rayTriangleAt(
                        ray,
                        positions[ia], positions[ia + 1], positions[ia + 2],
                        positions[ib], positions[ib + 1], positions[ib + 2],
                        positions[ic], positions[ic + 1], positions[ic + 2]
                    );

                    if (t >= 0 && (bestT < 0 || t < bestT)) {
                        bestT = t;
                        bestIndex = i;
                        bestBaseVertex = baseVertex;
                        bestSubMeshIndex = s;
                    }
                }
            }
        } else {
            const indexCount = indices ? indices.length : vertexCount;
            for (let i = 0; i + 2 < indexCount; i += step) {
                const ia = (indices ? indices[i] : i) * 3;
                const ib = (indices ? indices[i + 1] : i + 1) * 3;
                const ic = (indices ? indices[i + 2] : i + 2) * 3;

                Stats.frameAccumulate(RENDER_STATS_TYPE.RAYCAST_PRIMITIVE_TESTS);
                const t = rayTriangleAt(
                    ray,
                    positions[ia], positions[ia + 1], positions[ia + 2],
                    positions[ib], positions[ib + 1], positions[ib + 2],
                    positions[ic], positions[ic + 1], positions[ic + 2]
                );

                if (t >= 0 && (bestT < 0 || t < bestT)) {
                    bestT = t;
                    bestIndex = i;
                }
            }
        }

        if (bestT < 0) return -1;

        const va = (indices ? indices[bestIndex] + bestBaseVertex : bestIndex) * 3;
        const vb = (indices ? indices[bestIndex + 1] + bestBaseVertex : bestIndex + 1) * 3;
        const vc = (indices ? indices[bestIndex + 2] + bestBaseVertex : bestIndex + 2) * 3;

        out.distance = bestT;
        out.primitiveIndex = Math.floor(bestIndex / step);
        out.subMeshIndex = bestSubMeshIndex;
        ctx.worldRay.getPointAt(bestT, out.point);
        this._writeWorldNormal(ctx, positions, va, vb, vc, out);

        return bestT;
    }

    /** 命中后计算世界法线（朝向射线起点）；退化三角形不写法线 */
    private _writeWorldNormal(
        ctx: RayIntersectContext,
        positions: Float32Array,
        va: number, vb: number, vc: number,
        out: RayHit
    ): void {
        const a = this._worldA;
        const b = this._worldB;
        const c = this._worldC;
        Algebra.Set3(a, positions[va], positions[va + 1], positions[va + 2]);
        Algebra.Set3(b, positions[vb], positions[vb + 1], positions[vb + 2]);
        Algebra.Set3(c, positions[vc], positions[vc + 1], positions[vc + 2]);
        Algebra.TransformVecByMat44(a, ctx.worldMatrix, a);
        Algebra.TransformVecByMat44(b, ctx.worldMatrix, b);
        Algebra.TransformVecByMat44(c, ctx.worldMatrix, c);

        const e1 = this._edge1;
        const e2 = this._edge2;
        e1.x = b.x - a.x; e1.y = b.y - a.y; e1.z = b.z - a.z;
        e2.x = c.x - a.x; e2.y = c.y - a.y; e2.z = c.z - a.z;

        const normal = this._normal;
        Algebra.Cross(e1, e2, normal);
        const lenSq = normal.x * normal.x + normal.y * normal.y + normal.z * normal.z;
        if (!(lenSq > 1e-20)) return;                 // 退化三角形

        const invLen = 1 / Math.sqrt(lenSq);
        normal.x *= invLen; normal.y *= invLen; normal.z *= invLen;

        const direction = ctx.worldRay.direction;
        const facing = normal.x * direction.x + normal.y * direction.y + normal.z * direction.z;
        if (facing > 0) { normal.x = -normal.x; normal.y = -normal.y; normal.z = -normal.z; }

        const target = out.normal ?? new Vector3();
        target.x = normal.x; target.y = normal.y; target.z = normal.z;
        out.normal = target;
    }
}

/**
 * `TRIANGLE_LIST` 相交器：每 3 个索引（或顶点）构成一个三角形。
 * @group 空间
 */
export class TriangleListIntersector extends TriangleIntersectorBase {
    public readonly name = 'triangle-list';
    protected step(): number { return 3; }
}

/**
 * `TRIANGLE_STRIP` 相交器：索引 `(i, i+1, i+2)` 构成第 `i` 个三角形。
 *
 * @remarks
 * 三角带相邻三角形的绕序相反，但本判定是**双面**的（Möller–Trumbore 不做符号剔除），
 * 因此无需为奇数三角形翻转顶点顺序。
 * @group 空间
 */
export class TriangleStripIntersector extends TriangleIntersectorBase {
    public readonly name = 'triangle-strip';
    protected step(): number { return 1; }
}
