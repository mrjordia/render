import { AbstractGeometry } from '../geometry/abstract-geometry';
import { AbstractMaterial } from '../material/abstract-material';
import { COMPONENT_TYPE } from '../constant';
import { GraphicComponentConfig, GraphicComponent } from './graphic-component';

/** 网格组件配置。 */
export interface MeshComponentConfig extends GraphicComponentConfig {
}

/**
 * 网格组件（单个几何 + 一个或多个材质）。
 *
 * @remarks
 * 第二参数支持单材质或材质数组：
 * - 单材质：保持原有“整几何体单材质”语义；
 * - 材质数组：与 `geometry.subMeshes` 的 `materialIndex` 配合，每个子网格使用对应材质；
 *   组件 `material` 仍返回主材质 `materials[0]`；越界映射由 `GraphicComponent.getMaterialAt()` 回退主材质；
 * - 多材质仅支持索引网格；`passMaterials` 仍按整几何体额外绘制。
 */
export class MeshComponent extends GraphicComponent {

    constructor(
        geometry: AbstractGeometry,
        material: AbstractMaterial | ReadonlyArray<AbstractMaterial>,
        config: Partial<MeshComponentConfig> = {}
    ) {
        super(COMPONENT_TYPE.MESH, geometry, material, config);
    }
}