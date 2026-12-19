import { Component, ComponentConfig } from '../core/component';
import { Entity } from '../core/entity';
import {
    CLIP_CAP_FILL_RENDER_ORDER,
    CLIP_CAP_MASK_RENDER_ORDER,
    COMPONENT_TYPE,
    DEPTH_COMPARE_MODE,
    MESH_MATERIAL_SIDE,
    STENCIL_PASS_MODE,
} from '../constant';
import { PlaneGeometry } from '../geometry/plane-geometry';
import { AbstractMeshMaterial, MaterialPassVariantOverrides } from '../material/abstract-mesh-material';
import { MeshBasicMaterial } from '../material/mesh-basic-material';
import * as Algebra from '../math/algebra';
import { Color3 } from '../math/color3';
import { Matrix44 } from '../math/matrix44';
import { Plane } from '../math/plane';
import { Quaternion } from '../math/quaternion';
import { Vector3 } from '../math/vector3';
import { Nullable } from '../util/nullable';
import { GraphicComponent } from './graphic-component';
import { MeshComponent } from './mesh-component';

/** 裁剪封口组件配置。 */
export interface ClipCapComponentConfig extends ComponentConfig {
    /** 世界空间裁剪平面（需与目标材质的世界裁剪平面一致） */
    plane: Plane;
    /**
     * 自定义截面材质（模板）。
     * 组件内部会 `createPassVariant()` 克隆一份私有实例：**不修改、不销毁传入材质**，
     * 贴图 / PBR / 混合模式 / fog 等外观完全由它决定。
     */
    capMaterial?: AbstractMeshMaterial;
    /** 克隆后先应用的外观覆盖（如 `{ blend: true }`）；模板状态仍会被强制 */
    capMaterialOverrides?: MaterialPassVariantOverrides;
    /** 快捷方式：未指定 `capMaterial` 时生效（默认橙色） */
    color?: Color3;
    /** 快捷方式透明度（默认 1） */
    opacity?: number;
    /** cap 面朝向；优先级：本字段 > `capMaterialOverrides.side` > `DOUBLE` */
    capSide?: MESH_MATERIAL_SIDE;
    /** 深度比较；优先级：本字段 > overrides > `LESS`（传 null 表示沿用视口） */
    depthCompare?: Nullable<DEPTH_COMPARE_MODE>;
    /** 是否写深度；优先级：本字段 > overrides > `true` */
    depthWriteEnabled?: Nullable<boolean>;
    /** 面片尺寸放大系数（默认 1.2，需覆盖整个截面） */
    sizeScale?: number;
    /**
     * 模板参考值。
     * - `'auto'`（默认）：创建组件时从 1..255 的静态池自动分配，destroy 时释放；
     * - `number`：显式指定（夹取到 1..255；与其它封口重复时会告警）。
     *
     * 多个封口共用同一参考值会互相填充（重叠区可能闪烁），因此推荐保持 `'auto'`。
     */
    stencilReference?: number | 'auto';
    /** mask 趟绘制顺序（默认 1000） */
    maskRenderOrder?: number;
    /** cap 趟绘制顺序（默认 1001） */
    capRenderOrder?: number;
    /** 目标网格组件；省略时自动取同一实体上的 MESH 组件 */
    target?: GraphicComponent;
}

const NORMAL_EPSILON = 1e-6;

/**
 * 裁剪封口（capping）组件。
 *
 * 使用方式：给**被裁剪的实体**添加本组件（实体上需已有 `MeshComponent`）：
 * ```ts
 * const cap = new ClipCapComponent({ plane: worldPlane, color: new Color3(0.9, 0.5, 0.2) });
 * entity.addComponent(cap);
 *
 * // 需要贴图 / PBR 光照时传材质模板（组件内部克隆，模板不被修改/渲染）
 * entity.addComponent(new ClipCapComponent({ plane: worldPlane, capMaterial: new MeshStandardMaterial({ ... }) }));
 * ```
 *
 * 工作方式（全部在同一 `renderingGroupId` 内完成）：
 * 1. **mask 趟**：复制目标材质为 `MASK_WRITE` 变体（背面 + 不写颜色 + 写模板），
 *    挂在目标的子实体上（局部变换为单位矩阵 → 世界变换一致）；
 * 2. **cap 趟**：平面上的一块四边形（`PlaneGeometry`），`TEST_EQUAL` 只填充模板区域，
 *    `depthCompare = LESS` 保证不覆盖更近的表面；
 * 3. 绘制顺序由 `sortOrder` 保证：不透明物体(0) → mask(1000) → cap(1001) → 透明物体；
 * 4. mask / cap 内部实体的 `layerMask` 每帧同步为 target 的 `layerMask`，保证与目标同层可见。
 *
 * cap 材质：
 * - `color/opacity` 是快捷路径（内置 `MeshBasicMaterial`，默认不受雾影响）；
 * - `capMaterial` 传入模板时由 `createPassVariant()` 克隆，外观完全由模板决定；
 *   组件强制模板测试 / 参考值 / 颜色写 / 绘制顺序，并清空裁剪平面；
 * - `target.material` 支持任意 `AbstractMeshMaterial` 子类；使用 `ShaderMaterial` 作为目标时需声明
 *   `features.fragment.clipping` 并在 shader 中通过公共 clip-planes chunk 执行裁剪，封口才会生效；
 * - `capMaterial` 模板同样支持 `ShaderMaterial`（`clone()` / `createPassVariant()` 保留 shader / features /
 *   资源状态）；
 * - 运行时可通过 `cap.capMaterial` 调整外观（`albedoColor` / 贴图等）。
 *
 * 由 `ClipCapSystem` 每帧调用 {@link sync}（优先级 4800，位于 Transform 之后、Render 之前）。
 *
 * 限制：
 * - 多材质目标（`target.materials.length > 1`）不支持：挂载时告警并跳过封口；运行时目标变为多材质时
 *   禁用 mask / cap 并告警一次，避免材质 / 裁剪平面语义不一致；
 * - 仅支持**世界空间**裁剪平面（`material.clipPlanes`），本地裁剪暂不封口；
 * - 目标为封闭网格时效果最好；多个封口请使用不同的 `stencilReference`；
 * - 面片按目标世界包围盒放大生成，依赖包围体保守性（实例批暂不支持）；
 * - cap 贴图使用面片 UV（0..1 包围盒映射），会按面片拉伸。
 */
export class ClipCapComponent extends Component {
    /** 已占用的模板参考值计数（1..255）；0 是清空值，不能用作封口 ref */
    private static readonly _claimedReferences = new Map<number, number>();

    private _plane: Plane;
    private _color: Color3;
    private _opacity: number;
    private _sizeScale: number;
    private _stencilReference: number;
    /** 是否已占用参考值（避免重复释放） */
    private _referenceClaimed = false;
    private _maskRenderOrder: number;
    private _capRenderOrder: number;
    private _target: Nullable<GraphicComponent>;
    /** 用户提供的 cap 材质模板（组件只读，不修改/不销毁） */
    private _capMaterialTemplate: Nullable<AbstractMeshMaterial>;
    private _capMaterialOverrides: MaterialPassVariantOverrides | undefined;
    private _capSide: MESH_MATERIAL_SIDE | undefined;
    private _capDepthCompare: Nullable<DEPTH_COMPARE_MODE> | undefined;
    private _capDepthWrite: Nullable<boolean> | undefined;

    private _maskEntity: Nullable<Entity> = null;
    private _maskMaterial: Nullable<AbstractMeshMaterial> = null;
    private _capEntity: Nullable<Entity> = null;
    private _capMaterial: Nullable<AbstractMeshMaterial> = null;
    /** 运行时目标变为多材质时只告警一次 */
    private _warnedRuntimeMultiMaterial = false;

    /** 复用的临时对象（避免每帧分配） */
    private readonly _normal = new Vector3(1, 0, 0);
    private readonly _tangent = new Vector3();
    private readonly _bitangent = new Vector3();
    private readonly _up = new Vector3();
    private readonly _center = new Vector3();
    private readonly _scale = new Vector3(1, 1, 1);
    private readonly _rotation = new Quaternion(0, 0, 0, 1);
    private readonly _position = new Vector3();
    private readonly _corners = [
        new Vector3(), new Vector3(), new Vector3(), new Vector3(),
        new Vector3(), new Vector3(), new Vector3(), new Vector3(),
    ];
    private readonly _quadWorld = new Matrix44();
    private readonly _parentInverse = new Matrix44();
    private readonly _localMatrix = new Matrix44();

    constructor(config: ClipCapComponentConfig) {
        super(COMPONENT_TYPE.CLIP_CAP, config);
        this._plane = config.plane;
        this._color = config.color ?? new Color3(0.95, 0.55, 0.22);
        this._opacity = Math.max(0, Math.min(1, config.opacity ?? 1));
        this._sizeScale = Math.max(1, config.sizeScale ?? 1.2);
        this._stencilReference = ClipCapComponent.acquireReference(config.stencilReference);
        this._referenceClaimed = true;
        this._maskRenderOrder = config.maskRenderOrder ?? CLIP_CAP_MASK_RENDER_ORDER;
        this._capRenderOrder = config.capRenderOrder ?? CLIP_CAP_FILL_RENDER_ORDER;
        this._target = config.target ?? null;
        this._capMaterialTemplate = config.capMaterial ?? null;
        this._capMaterialOverrides = config.capMaterialOverrides;
        this._capSide = config.capSide;
        this._capDepthCompare = config.depthCompare;
        this._capDepthWrite = config.depthWriteEnabled;
        if (config.capMaterial && config.color) {
            console.warn('[ClipCapComponent] 同时指定了 capMaterial 与 color：以 capMaterial 为准');
        }
    }

    /**
     * 内部 cap 材质（克隆实例）。
     * 可在运行时调整外观（`albedoColor` / 贴图等），模板状态（模板测试、参考值、颜色写、绘制顺序）会被强制。
     */
    public get capMaterial(): Nullable<AbstractMeshMaterial> {
        return this._capMaterial;
    }

    /** 内部 mask 材质（目标材质的绘制趟变体），用于排查模板配置 */
    public get maskMaterial(): Nullable<AbstractMeshMaterial> {
        return this._maskMaterial;
    }

    /** 实际使用的模板参考值（`stencilReference: 'auto'` 时由静态池分配） */
    public get stencilReference(): number {
        return this._stencilReference;
    }

    /** 世界空间裁剪平面（引用语义：移动平面后由 `ClipCapSystem` 自动跟随） */
    public get plane(): Plane { return this._plane; }

    public set plane(value: Plane) { this._plane = value; }

    public onAttach(entity: Entity): void {
        super.onAttach(entity);
        this.buildPasses(entity);
    }

    /** 解析目标网格：显式传入优先，否则取同一实体上的 MESH 组件 */
    private resolveTarget(entity: Entity): Nullable<GraphicComponent> {
        if (this._target) return this._target;
        return entity.getComponent<GraphicComponent>(COMPONENT_TYPE.MESH);
    }

    private buildPasses(entity: Entity): void {
        const target = this.resolveTarget(entity);
        if (!target) {
            console.warn('[ClipCapComponent] 未找到目标网格：请在带有 MeshComponent 的实体上添加，或通过 target 指定');
            this.releaseStencilReference();
            return;
        }
        if (target.materials.length > 1) {
            console.warn(
                '[ClipCapComponent] 目标为多材质网格（materials.length > 1），多材质封口暂不支持，已跳过'
            );
            this.releaseStencilReference();
            return;
        }
        if (!(target.material instanceof AbstractMeshMaterial)) {
            console.warn('[ClipCapComponent] 目标材质不支持绘制趟变体（仅 Mesh 材质支持封口）');
            this.releaseStencilReference();
            return;
        }
        if (target.renderable.isInstanced) {
            // mask 趟需要复用实例数据，当前实现只支持单实例网格
            console.warn('[ClipCapComponent] 实例批封口暂不支持（mask 趟无法复用实例数据）');
            this.releaseStencilReference();
            return;
        }
        this._target = target;

        // —— mask 趟：同几何体、同世界变换（子实体局部变换为单位矩阵）——
        this._maskMaterial = target.material.createPassVariant({
            side: MESH_MATERIAL_SIDE.BACK,
            colorWrite: false,
            blend: false,
            depthWriteEnabled: false,
            depthCompare: DEPTH_COMPARE_MODE.LESS,
            stencilMode: STENCIL_PASS_MODE.MASK_WRITE,
            stencilReference: this._stencilReference,
            renderOrder: this._maskRenderOrder,
        });
        const maskEntity = new Entity(`${entity.name}:clip-mask`);
        maskEntity.addComponent(new MeshComponent(target.geometry, this._maskMaterial, {
            name: `${entity.name}:clip-mask`,
            castShadow: false,
            receiveShadow: false,
        }));
        entity.add(maskEntity);
        this._maskEntity = maskEntity;
        maskEntity.layerMask = target.layerMask;

        // —— cap 趟：平面上的四边形，模板相等处填充 ——
        const capMaterial = this._capMaterialTemplate
            ? this._capMaterialTemplate.createPassVariant(this._capMaterialOverrides)
            : new MeshBasicMaterial({
                name: `${entity.name}:clip-cap`,
                albedoColor: new Color3(this._color.r, this._color.g, this._color.b),
                opacity: this._opacity,
                transparent: this._opacity < 1,
            });
        if (!this._capMaterialTemplate) {
            // 快捷路径保持既有行为：截面不受雾影响
            capMaterial.fogEnabled = false;
        }
        // 默认外观（可被 capSide / depthCompare / depthWriteEnabled / overrides 覆盖）
        capMaterial.side = this.resolveCapSide();
        capMaterial.depthCompare = this.resolveCapDepthCompare();
        capMaterial.depthWriteEnabled = this.resolveCapDepthWrite();
        // 强制状态：模板测试 / 参考值 / 颜色写 / 绘制顺序 / 不参与裁剪
        capMaterial.stencilMode = STENCIL_PASS_MODE.TEST_EQUAL;
        capMaterial.stencilReference = this._stencilReference;
        capMaterial.colorWrite = true;
        capMaterial.renderOrder = this._capRenderOrder;
        capMaterial.clipPlanes = [];
        capMaterial.localClipPlanes = [];
        this._capMaterial = capMaterial;

        const capEntity = new Entity(`${entity.name}:clip-cap`);
        capEntity.addComponent(new MeshComponent(
            new PlaneGeometry({ width: 1, height: 1 }),
            capMaterial,
            {
                name: `${entity.name}:clip-cap`,
                castShadow: false,
                receiveShadow: false,
                // 几何体由本组件创建，随组件一起释放
                ownsGeometry: true,
            }
        ));
        entity.add(capEntity);
        this._capEntity = capEntity;
        capEntity.layerMask = target.layerMask;

        this.sync();
    }

    /**
     * 申请一个模板参考值：
     * - 显式数字：夹取到 1..255（0 是清空值，会填满整个面片），重复占用会告警；
     * - `'auto'` / 省略：从 1..255 中取最小空闲值（池耗尽时告警回退 1）。
     */
    private static acquireReference(requested: number | 'auto' | undefined): number {
        if (typeof requested === 'number' && Number.isFinite(requested)) {
            const reference = Math.max(1, Math.min(255, Math.floor(requested)));
            if (reference !== requested) {
                console.warn(`[ClipCapComponent] stencilReference=${requested} 已夹取为 ${reference}（有效范围 1..255）`);
            }
            ClipCapComponent.claimReference(reference);
            return reference;
        }
        return ClipCapComponent.acquireAutoReference();
    }

    private static acquireAutoReference(): number {
        for (let reference = 1; reference <= 255; reference++) {
            if (!ClipCapComponent._claimedReferences.has(reference)) {
                ClipCapComponent._claimedReferences.set(reference, 1);
                return reference;
            }
        }
        console.warn('[ClipCapComponent] 模板参考值池（1..255）已耗尽，回退为 1；请检查是否有大量未释放的封口组件');
        ClipCapComponent.claimReference(1);
        return 1;
    }

    private static claimReference(reference: number): void {
        const count = ClipCapComponent._claimedReferences.get(reference) ?? 0;
        if (count > 0) {
            console.warn(
                `[ClipCapComponent] stencilReference=${reference} 已被其它封口占用：` +
                '多个封口共用同一参考值会互相填充（重叠区可能闪烁），建议使用默认的 \'auto\''
            );
        }
        ClipCapComponent._claimedReferences.set(reference, count + 1);
    }

    private static releaseReference(reference: number): void {
        const count = ClipCapComponent._claimedReferences.get(reference);
        if (!count) return;
        if (count <= 1) {
            ClipCapComponent._claimedReferences.delete(reference);
        } else {
            ClipCapComponent._claimedReferences.set(reference, count - 1);
        }
    }

    /** 释放构造期占用的参考值（destroy / 构建失败时调用，幂等） */
    private releaseStencilReference(): void {
        if (!this._referenceClaimed) return;
        this._referenceClaimed = false;
        ClipCapComponent.releaseReference(this._stencilReference);
    }

    /** cap 面朝向：capSide > overrides.side > DOUBLE */
    private resolveCapSide(): MESH_MATERIAL_SIDE {
        if (this._capSide !== undefined) return this._capSide;
        const override = this._capMaterialOverrides?.side;
        return override ?? MESH_MATERIAL_SIDE.DOUBLE;
    }

    /** cap 深度比较：配置 > overrides > LESS（null 表示沿用视口） */
    private resolveCapDepthCompare(): Nullable<DEPTH_COMPARE_MODE> {
        if (this._capDepthCompare !== undefined) return this._capDepthCompare;
        const override = this._capMaterialOverrides?.depthCompare;
        return override !== undefined ? override : DEPTH_COMPARE_MODE.LESS;
    }

    /** cap 是否写深度：配置 > overrides > true（null 表示沿用视口） */
    private resolveCapDepthWrite(): Nullable<boolean> {
        if (this._capDepthWrite !== undefined) return this._capDepthWrite;
        const override = this._capMaterialOverrides?.depthWriteEnabled;
        return override !== undefined ? override : true;
    }

    /**
     * 每帧同步：刷新 mask 趟的裁剪平面、cap 面片的变换与启用状态。
     * 由 `ClipCapSystem` 自动调用；手动驱动渲染循环时也可直接调用。
     */
    public sync(): void {
        const entity = this.entity;
        const target = this._target;
        if (!entity || !target || !this._maskEntity || !this._capEntity || !this._maskMaterial || !this._capMaterial) {
            return;
        }

        if (target.materials.length > 1) {
            if (!this._warnedRuntimeMultiMaterial) {
                this._warnedRuntimeMultiMaterial = true;
                console.warn(
                    '[ClipCapComponent] 目标已变为多材质网格（materials.length > 1），多材质封口暂不支持，已跳过'
                );
            }
            this._maskEntity.enabled = false;
            this._capEntity.enabled = false;
            return;
        }
        this._warnedRuntimeMultiMaterial = false;

        // mask / cap 是内部子实体，必须跟随目标组件的相机层；target 可能在运行时换层。
        this._maskEntity.layerMask = target.layerMask;
        this._capEntity.layerMask = target.layerMask;

        const source = target.material as AbstractMeshMaterial;
        const elements = this._plane.elements;
        const length = Math.sqrt(
            elements[0] * elements[0] + elements[1] * elements[1] + elements[2] * elements[2]
        );
        const active = entity.enabled && target.enabled && source.hasWorldClipPlanes
            && length > NORMAL_EPSILON && Number.isFinite(elements[3]);

        this._maskEntity.enabled = active;
        this._capEntity.enabled = active;
        if (!active) return;

        const inv = 1 / length;
        const nx = elements[0] * inv;
        const ny = elements[1] * inv;
        const nz = elements[2] * inv;
        const d = elements[3] * inv;
        Algebra.Set3(this._normal, nx, ny, nz);

        // mask 趟沿用目标的裁剪平面（引用复制；数量不变时不会重建管线）
        this._maskMaterial.clipPlanes = source.clipPlanes;
        this._maskMaterial.localClipPlanes = source.localClipPlanes;
        this._maskMaterial.clipIntersection = source.clipIntersection;
        this._maskMaterial.clipEpsilon = source.clipEpsilon;
        this._maskMaterial.stencilReference = this._stencilReference;

        // cap 材质：每帧断言"封口所必需"的模板状态（外观仍可通过 capMaterial 访问器修改）
        const capMaterial = this._capMaterial;
        capMaterial.stencilMode = STENCIL_PASS_MODE.TEST_EQUAL;
        capMaterial.stencilReference = this._stencilReference;
        capMaterial.colorWrite = true;
        capMaterial.renderOrder = this._capRenderOrder;
        if (capMaterial.hasWorldClipPlanes) capMaterial.clearClipPlanes();
        if (capMaterial.hasLocalClipPlanes) capMaterial.clearLocalClipPlanes();

        // 目标世界包围盒 → 中心与半径（保守覆盖整个截面）
        const targetEntity = target.entity;
        if (!targetEntity) return;
        const world = targetEntity.transformComponent.worldMatrix;
        const aabb = target.localAabb;
        const corners = this._corners;
        Algebra.Set3(corners[0], aabb.minX, aabb.minY, aabb.minZ);
        Algebra.Set3(corners[1], aabb.maxX, aabb.minY, aabb.minZ);
        Algebra.Set3(corners[2], aabb.minX, aabb.maxY, aabb.minZ);
        Algebra.Set3(corners[3], aabb.maxX, aabb.maxY, aabb.minZ);
        Algebra.Set3(corners[4], aabb.minX, aabb.minY, aabb.maxZ);
        Algebra.Set3(corners[5], aabb.maxX, aabb.minY, aabb.maxZ);
        Algebra.Set3(corners[6], aabb.minX, aabb.maxY, aabb.maxZ);
        Algebra.Set3(corners[7], aabb.maxX, aabb.maxY, aabb.maxZ);

        let minX = Infinity, minY = Infinity, minZ = Infinity;
        let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
        for (let i = 0; i < corners.length; i++) {
            Algebra.TransformVecByMat44(corners[i], world, corners[i]);
            const corner = corners[i];
            minX = Math.min(minX, corner.x); maxX = Math.max(maxX, corner.x);
            minY = Math.min(minY, corner.y); maxY = Math.max(maxY, corner.y);
            minZ = Math.min(minZ, corner.z); maxZ = Math.max(maxZ, corner.z);
        }
        const dx = maxX - minX;
        const dy = maxY - minY;
        const dz = maxZ - minZ;
        const radius = 0.5 * Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (!(radius > NORMAL_EPSILON)) {
            this._capEntity.enabled = false;
            return;
        }
        Algebra.Set3(this._center, (minX + maxX) * 0.5, (minY + maxY) * 0.5, (minZ + maxZ) * 0.5);

        // 中心投影到平面：p' = p - (dot(n, p) + d) * n
        const distance = nx * this._center.x + ny * this._center.y + nz * this._center.z + d;
        this._center.x -= nx * distance;
        this._center.y -= ny * distance;
        this._center.z -= nz * distance;

        // cap 面片朝向：切面外法线 = -n（指向被切掉的一侧）。
        // 若用 +n，cap 只有在被切侧可见时永远背对相机/光照，受光材质会看起来"未受光"。
        const ox = -nx;
        const oy = -ny;
        const oz = -nz;

        // 平面基（t, b, nOut）：PlaneGeometry 位于 XY 平面、法线为 +Z → 映射到外法线
        if (Math.abs(oy) < 0.99) {
            Algebra.Set3(this._up, 0, 1, 0);
        } else {
            Algebra.Set3(this._up, 1, 0, 0);
        }
        Algebra.Set3(this._normal, ox, oy, oz);
        Algebra.Cross(this._up, this._normal, this._tangent);
        Algebra.Normalize(this._tangent, this._tangent);
        Algebra.Cross(this._normal, this._tangent, this._bitangent);

        const size = radius * this._sizeScale * 2;
        const q = this._quadWorld.elements;
        q[0] = this._tangent.x * size; q[1] = this._tangent.y * size; q[2] = this._tangent.z * size; q[3] = 0;
        q[4] = this._bitangent.x * size; q[5] = this._bitangent.y * size; q[6] = this._bitangent.z * size; q[7] = 0;
        q[8] = ox; q[9] = oy; q[10] = oz; q[11] = 0;
        q[12] = this._center.x; q[13] = this._center.y; q[14] = this._center.z; q[15] = 1;

        // 世界 → 父级本地（cap 实体是目标实体的子节点）
        Algebra.InvertAffine(entity.transformComponent.worldMatrix, this._parentInverse);
        Algebra.MultiplyMat44(this._parentInverse, this._quadWorld, this._localMatrix);
        Algebra.DecomposeMat44(this._localMatrix, this._scale, this._rotation, this._position);

        const transform = this._capEntity.transformComponent;
        transform.scale = this._scale;
        transform.rotation = this._rotation;
        transform.position = this._position;
    }

    public destroy(): void {
        const entity = this.entity;
        if (this._maskEntity) {
            if (entity) entity.remove(this._maskEntity);
            this._maskEntity.destroy();
            this._maskEntity = null;
        }
        if (this._capEntity) {
            if (entity) entity.remove(this._capEntity);
            this._capEntity.destroy();
            this._capEntity = null;
        }
        this._maskMaterial?.destroy();
        this._capMaterial?.destroy();
        this._maskMaterial = null;
        this._capMaterial = null;
        this._target = null;
        this.releaseStencilReference();
        super.destroy();
    }
}
