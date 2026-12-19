import type { COMPONENT_TYPE } from '../../constant';
import type { AbstractCameraComponent } from '../../camera/abstract-camera-component';
import type { GraphicComponent } from '../../graphic/graphic-component';

/**
 * 屏幕空间换算上下文（点 / 线命中的像素容差需要它）。
 *
 * @remarks
 * WebGPU 的线宽固定 1px、点精灵按像素尺寸绘制，"所见即所得"的命中半径必须由
 * 相机投影与画布像素高度换算得出；三角网格与解析体不需要该上下文。
 * @group 空间
 */
export interface RayScreenContext {
    /** 提供像素 ↔ 世界长度换算的相机 */
    camera: AbstractCameraComponent;
    /** 画布像素高度（用于 `worldPerPixelAt`） */
    pixelHeight: number;
}

/**
 * 射线查询选项。
 *
 * @remarks
 * 全部字段可选，省略时按"精确 + 尊重 `pickable` + 使用空间索引"的默认行为执行。
 * `Viewport.pick*` 会额外填入当前相机的 `layerMask`；直接调用 `scene.raycaster`
 * 时 `layerMask` 保持未设置，即不按层过滤。
 * @group 空间
 */
export interface RaycastOptions {
    /**
     * 是否做几何级精确判定。
     *
     * - `true`（默认）：按相交器逐图元判定；
     * - `false`：只做包围球判定（用于悬停预检等高频调用），结果必然带 `approximate = true`。
     */
    precise?: boolean;
    /**
     * 是否跳过 `pickable = false` 的组件与实体子树。
     *
     * 默认 `true`；置 `false` 可做"只查被隐藏的辅助物体"这类反向查询。
     */
    pickableOnly?: boolean;
    /**
     * 相机层掩码过滤器（可选）。
     *
     * @remarks
     * - 省略：不按层过滤（直接调用 `scene.raycaster` 的默认行为）；
     * - 数字：仅命中 `(component.layerMask & layerMask) !== 0` 的对象；
     * - `0`：过滤掉所有对象。
     *
     * `Viewport.pick*` 会默认填入当前相机的 {@link AbstractCameraComponent.layerMask}；
     * 显式传入可覆盖（例如编辑器查询被相机排除的层时传 `LAYER_ALL`）。
     */
    layerMask?: number;
    /**
     * 组件类型白名单（可选快捷过滤）。
     *
     * 不设置时**不按类型过滤**（所有 `GraphicComponent` 都参与），
     * 自定义图形组件无需枚举扩展即可被查中。
     */
    componentTypes?: COMPONENT_TYPE[];
    /** 追加谓词过滤（在其它候选条件之后执行） */
    filter?: (component: GraphicComponent) => boolean;
    /** 是否逐实例判定并返回 `instanceIndex`（默认 `true`） */
    includeInstances?: boolean;
    /** 有空间索引时是否用它做粗筛（默认 `true`） */
    useSpatialIndex?: boolean;
    /** 结果数量上限（超出部分被截断，配合 `sortByDistance` 生效） */
    maxResults?: number;
    /** 是否按距离升序（默认 `true`） */
    sortByDistance?: boolean;
    /** 线段命中半径（世界单位）；省略时按 `screen` 换算，再退回世界单位默认值 */
    lineRadius?: number;
    /** 点命中半径（世界单位）；省略时同上 */
    pointRadius?: number;
    /** 屏幕空间换算上下文（点 / 线需要；三角网格可省略） */
    screen?: RayScreenContext;
}

/** 无屏幕上下文时线段命中的默认半径（世界单位） */
export const DEFAULT_LINE_RADIUS = 0.5;
/** 无屏幕上下文时点命中的默认半径（世界单位） */
export const DEFAULT_POINT_RADIUS = 0.5;
/** 有屏幕上下文时，线段/点的命中半径（像素，取 1px 图元的半宽再留 1 倍容差） */
export const SCREEN_RADIUS_PIXELS = 1;
