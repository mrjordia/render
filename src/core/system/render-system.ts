import { AbstractSystem } from "./abstract-system";
import { Entity } from "../entity";
import { MeshComponent } from "../../graphic/mesh-component";
import { TransformComponent } from "../transform-component";
import { AbstractCameraComponent } from "../../camera/abstract-camera-component";
import { COMPONENT_TYPE, SYSTEM_PRIORITY, SYSTEM_TYPE, PASS_PRIORITY } from "../../constant";
import { RENDER_STATS_TYPE } from "../render/render-stats";
import { INSTANCING_STATS_TYPE } from "../../geometry/instance-stats";
import { Viewport } from "../viewport";
import { RenderItem } from "./render-item";
import type { LODSelectable } from "../../graphic/lod-mesh-component";
import * as Algebra from "../../math/algebra";
import { Sphere } from "../../math/sphere";
import { Stats } from "../../util/stats";
import { Renderer } from "../renderer";
import { DrawCommand } from "../render/render-command";
import { RenderCommandQueue } from "../render/render-command-queue";
import { PointsComponent } from "../../graphic/points-component";
import { GraphicComponent } from "../../graphic/graphic-component";
import { Geometry } from "../../math/geometry";
import { SkeletonComponent } from "../../animation/skeleton-component";
import { isLayerVisible } from "../../layer";

interface Renderable {
    graphicComponent: GraphicComponent;
    transformComponent: TransformComponent;
    skeletonComponent: SkeletonComponent | null;
}

/**
 * 渲染系统：遍历场景、按相机层与视锥剔除可渲染对象，并按材质 / 排序键收集绘制命令（供 `GeometryPass` 提交）。
 *
 * @remarks
 * **多材质子网格契约**：
 * - 有 `renderable.subMeshes` 时按子网格为每个 `GeometrySubMesh` 产出一个主 `RenderItem`，
 *   使用 `graphicComponent.getMaterialAt(subMesh.materialIndex)` 解析材质并附带子网格 `drawRange`；
 * - 无 `subMeshes` 时保持单绘制项；`materials.length > 1` 但无 `subMeshes` 时告警一次并仅使用主材质；
 * - `passMaterials` 仍按整几何体额外绘制，不按子网格拆分。
 * @group 系统
 */
export class RenderSystem extends AbstractSystem {
    public readonly type = SYSTEM_TYPE.RENDER;
    public readonly priority: number = SYSTEM_PRIORITY.RENDER;

    private readonly _renderer: Renderer;
    private _renderItems: RenderItem[] = [];
    private _sphere = new Sphere(0, 0, 0, 1);
    private _warnedMissingSubMeshes = new WeakSet<GraphicComponent>();

    constructor(renderer: Renderer) {
        super();
        this._renderer = renderer;
    }

    public collectDrawCommands(renderer: Renderer, entities: Entity[], viewport: Viewport): void {
        const cameraComponent = viewport.camera.getComponent<AbstractCameraComponent>(COMPONENT_TYPE.CAMERA);
        if (!cameraComponent) return;

        viewport.cameraSystem.updateData(
            cameraComponent,
            viewport.effectiveFog,
            viewport.effectiveColorManagement
        );
        const targetWidth = viewport.renderTarget ? viewport.renderTarget.width : this._renderer.pixelWidth;
        const targetHeight = viewport.renderTarget ? viewport.renderTarget.height : this._renderer.pixelHeight;
        viewport.updatePixelRect(targetWidth, targetHeight);

        const renderables = this.collectRenderables(entities, cameraComponent.layerMask);
        if (renderables.length === 0) return;

        this.buildRenderItems(renderables, cameraComponent, viewport);
        this.enqueueAllItems(renderer, viewport);
    }

    private collectRenderables(entities: Entity[], cameraLayerMask: number): Renderable[] {
        const result: Renderable[] = [];
        const traverse = (entity: Entity) => {
            if (!entity.enabled) return;

            const meshComponent = entity.getComponent<MeshComponent>(COMPONENT_TYPE.MESH);
            const lodComponent = entity.getComponent<GraphicComponent>(COMPONENT_TYPE.LOD_MESH);
            const pointsComponent = entity.getComponent<PointsComponent>(COMPONENT_TYPE.POINTS);
            const instancedComponent = entity.getComponent<GraphicComponent>(COMPONENT_TYPE.INSTANCED_MESH);
            const particleComponent = entity.getComponent<GraphicComponent>(COMPONENT_TYPE.PARTICLE);
            const particleGpuComponent = entity.getComponent<GraphicComponent>(COMPONENT_TYPE.PARTICLE_GPU);
            const particleMeshComponent = entity.getComponent<GraphicComponent>(COMPONENT_TYPE.PARTICLE_MESH);

            const transformComponent = entity.transformComponent;
            let comp: GraphicComponent | null = null;
            if (meshComponent) comp = meshComponent;
            if (lodComponent) comp = lodComponent;
            if (pointsComponent) comp = pointsComponent;
            if (instancedComponent) comp = instancedComponent;
            if (particleComponent) comp = particleComponent;
            if (particleGpuComponent) comp = particleGpuComponent;
            if (particleMeshComponent) comp = particleMeshComponent;

            if (comp && comp.enabled && transformComponent) {
                // 层过滤必须早于 LOD 选级与视锥剔除：被相机排除的对象不应改变 LOD 派生状态。
                if (!isLayerVisible(comp.layerMask, cameraLayerMask)) {
                    Stats.frameAccumulate(RENDER_STATS_TYPE.CULLED_BY_LAYER);
                } else {
                    const skeletonComponent = entity.getComponentInHierarchy<SkeletonComponent>(COMPONENT_TYPE.SKELETON);
                    result.push({ graphicComponent: comp, transformComponent, skeletonComponent });
                }
            }
            entity.children.forEach(traverse);
        };
        entities.forEach(traverse);
        return result;
    }

    private buildRenderItems(renderables: Renderable[], cameraComponent: AbstractCameraComponent, viewport: Viewport): void {
        this._renderItems.length = 0;
        const frustum = cameraComponent.frustum;
        const viewElements = cameraComponent.viewMatrix.elements;

        for (const r of renderables) {
            const { graphicComponent, transformComponent, skeletonComponent } = r;
            const worldMatrix = transformComponent.worldMatrix;
            const wm = worldMatrix.elements;

            // 视图空间 Z（负值）：与雾 / LOD 共用同一口径。
            // 必须先于 material / renderable 读取，才能把 LOD 选级放在正确的位置。
            const viewZ = viewElements[2] * wm[12] + viewElements[6] * wm[13]
                + viewElements[10] * wm[14] + viewElements[14];

            // LOD：选择与随后的读取必须**成对发生在同一次迭代内**。
            // 级别是每视口派生值，不允许跨视口/跨帧保留。
            const lod = graphicComponent as Partial<LODSelectable>;
            if (typeof lod.selectLOD === 'function') {
                lod.selectLOD(viewZ);
            }

            const renderable = graphicComponent.renderable;

            // 空批（实例化 / 粒子）不产生 draw，避免统计噪声与无意义提交
            if (renderable.instanceCount === 0) continue;

            if (renderable.isInstanced && skeletonComponent?.enabled) {
                RenderSystem._warnSkinnedInstancing();
            }

            // 实例批使用组件侧聚合包围体；LOD 使用全级别并集；普通网格等价于几何体包围球
            const sphere = graphicComponent.localBoundingSphere;
            Algebra.TransformSphereByMat44(sphere, worldMatrix, this._sphere);
            if (!Geometry.frustumContainsSphere(frustum, this._sphere)) {
                Stats.frameAccumulate(RENDER_STATS_TYPE.CULLED_BY_FRUSTUM);
                continue;
            }

            const baseRenderOrder = graphicComponent.renderOrder;

            const objectData = viewport.transformSystem.getObjectData(
                graphicComponent.id,
                skeletonComponent?.enabled && !renderable.isInstanced ? skeletonComponent.bufferResource.buffer : null
            );

            objectData.receiveShadow = graphicComponent.receiveShadow ? 1 : 0;

            const subMeshes = renderable.subMeshes;
            if (subMeshes && subMeshes.length > 0 && (renderable.indexCount ?? 0) > 0) {
                for (let i = 0; i < subMeshes.length; i++) {
                    const subMesh = subMeshes[i];
                    const subMaterial = graphicComponent.getMaterialAt(subMesh.materialIndex);
                    this._renderItems.push({
                        geometry: renderable,
                        material: subMaterial,
                        worldMatrix,
                        viewZ,
                        sortOrder: baseRenderOrder + subMaterial.renderOrder,
                        renderingGroupId: graphicComponent.renderingGroupId,
                        objectData,
                        subMeshIndex: i,
                        drawRange: {
                            firstIndex: subMesh.firstIndex,
                            indexCount: subMesh.indexCount,
                            baseVertex: subMesh.baseVertex ?? 0,
                        },
                    });
                }
            } else {
                if (graphicComponent.materials.length > 1) {
                    this._warnMissingSubMeshes(graphicComponent);
                }
                // 主材质：整几何体绘制
                const material = graphicComponent.material;
                this._renderItems.push({
                    geometry: renderable,
                    material,
                    worldMatrix,
                    viewZ,
                    sortOrder: baseRenderOrder + material.renderOrder,
                    renderingGroupId: graphicComponent.renderingGroupId,
                    objectData,
                });
            }

            // 额外绘制趟：同一几何体 / 同一 ObjectData（变换与骨骼绑定复用），只换材质；
            // 始终覆盖整几何体，不随 subMeshes 拆分。
            const passMaterials = graphicComponent.passMaterials;
            for (let i = 0; i < passMaterials.length; i++) {
                const passMaterial = passMaterials[i];
                const passRenderOrder = baseRenderOrder + passMaterial.renderOrder;
                this._renderItems.push({
                    geometry: renderable,
                    material: passMaterial,
                    worldMatrix,
                    viewZ,
                    sortOrder: passRenderOrder,
                    renderingGroupId: graphicComponent.renderingGroupId,
                    objectData,
                });
            }
        }
    }

    private enqueueAllItems(renderer: Renderer, viewport: Viewport): void {
        const queue: RenderCommandQueue = viewport.commandQueue;
        for (const item of this._renderItems) {
            const isIndexed = item.drawRange !== undefined || (item.geometry.indexCount ?? 0) > 0;
            if (item.geometry.isInstanced) {
                Stats.frameAccumulate(INSTANCING_STATS_TYPE.INSTANCED_DRAW_CALLS);
                Stats.frameAccumulate(INSTANCING_STATS_TYPE.INSTANCE_COUNT, item.geometry.instanceCount);
            }
            queue.enqueueDraw({
                passPriority: PASS_PRIORITY.GEOMETRY,
                renderingGroupId: item.renderingGroupId,
                sortOrder: item.sortOrder,
                viewZ: item.viewZ,
                worldMatrix: item.worldMatrix,
                geometry: item.geometry,
                material: item.material,
                objectData: item.objectData,
                cameraSystem: viewport.cameraSystem,
                lightSystem: viewport.lightSystem,
                viewport,
                isIndexed,
                subMeshIndex: item.subMeshIndex,
                drawRange: item.drawRange,
            } as Omit<DrawCommand, 'type'> & { isIndexed: boolean });
        }
    }

    public render(): void { }

    private static _warnedSkinnedInstancing = false;

    /** 实例化 + 骨骼动画暂不支持，只告警一次避免每帧刷屏 */
    private static _warnSkinnedInstancing(): void {
        if (RenderSystem._warnedSkinnedInstancing) return;
        RenderSystem._warnedSkinnedInstancing = true;
        console.warn('[RenderSystem] 实例化网格暂不支持骨骼动画：已忽略该实体的 SkeletonComponent 绑定');
    }

    /** 多材质但几何体未声明 subMeshes：每个组件告警一次并回退主材质 */
    private _warnMissingSubMeshes(component: GraphicComponent): void {
        if (this._warnedMissingSubMeshes.has(component)) return;
        this._warnedMissingSubMeshes.add(component);
        console.warn(
            `[RenderSystem] 组件 "${component.name}" 设置了 ${component.materials.length} 个材质，` +
            '但几何体没有 subMeshes，已仅使用主材质 materials[0]'
        );
    }

    public destroy(): void {
        this._renderItems.length = 0;
        this._warnedMissingSubMeshes = new WeakSet<GraphicComponent>();
    }
}