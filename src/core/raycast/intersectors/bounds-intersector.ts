import * as Algebra from '../../../math/algebra';
import { raySphereAt } from '../../../math/ray-intersect';
import { Sphere } from '../../../math/sphere';
import type { RayHit } from '../ray-hit';
import type { RayIntersectContext, RayIntersector } from '../ray-intersector';

/**
 * 包围体兜底相交器。
 *
 * @remarks
 * 当解析链没有任何明确相交器时使用（自定义几何体 / 未知拓扑 / GPU 粒子等）：
 * 只做世界包围球判定，并把命中标记为 `approximate = true`——"永远有结果，但如实标注"。
 * @group 空间
 */
export class BoundsIntersector implements RayIntersector {

    public readonly name = 'bounds';

    private readonly _sphere = new Sphere(0, 0, 0, 1);

    public intersect(ctx: RayIntersectContext, out: RayHit): number {
        Algebra.TransformSphereByMat44(ctx.component.localBoundingSphere, ctx.worldMatrix, this._sphere);
        const elements = this._sphere.elements;
        const t = raySphereAt(ctx.worldRay, elements[0], elements[1], elements[2], elements[3]);
        if (t < 0) return -1;

        out.distance = t;
        out.approximate = true;
        out.normal = undefined;
        out.subMeshIndex = undefined;
        out.materialIndex = 0;
        ctx.worldRay.getPointAt(t, out.point);
        return t;
    }
}
