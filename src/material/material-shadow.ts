/**
 * `ShaderMaterial` 自定义阴影投射配置（用于让顶点位移 / alpha discard 与阴影匹配）。
 *
 * @remarks
 * 阴影 Pass 使用独立的绑定组与精简管线状态（group 0 = 阴影矩阵，group 1 = 骨骼，
 * 不使用主渲染的 group 3 材质绑定组），因此自定义阴影 shader 只能访问：
 * - 阴影矩阵（`#include "common/binding/shadow-matrix"`：`shadowMatrices.mvp` /
 *   `shadowMatrices.world` / `shadowMatrices.lightViewProjection`）；
 * - 骨骼（`USE_SKINNING` 时 `#include "common/binding/skeleton-shadow"` 与
 *   `#include "common/method/skinning"`）；
 * - 几何体顶点属性（`@location(#{positionLocation})` 等占位符，含法线 / UV / 切线 /
 *   顶点色 / UV2 / 实例矩阵 / 实例色 / 骨骼索引与权重）。
 *
 * 不能访问主材质的 `uniforms` / `textures`（`materialParams` 与自定义贴图绑定只在 group 3 存在）。
 * 需要根据材质参数驱动位移时，请使用几何属性 / 顶点色或阴影 shader 自身可表达的常量逻辑。
 *
 * 入口约定：
 * - `vertexShader`（可选）：`@vertex fn vertexMain(...)`；省略时使用引擎标准阴影顶点
 *   （支持蒙皮 / 实例化几何变换，无位移）；
 * - `fragmentShader`（可选）：深度专用片元入口，必须无颜色输出（返回 `void`，可 `discard`），
 *   例如 `@fragment fn fragmentMain() { discard; }`；省略时管线无片元阶段（仅写深度）。
 *   只提供 `fragmentShader` 而未提供 `vertexShader` 时，标准阴影顶点不输出任何 varying，
 *   片元入口只能无输入参数或仅使用 `@builtin(position)`。
 *
 * 自动追加的 define 由阴影 Pass 根据几何体能力注入：`USE_SKINNING`（蒙皮且骨骼组件启用）、
 * `USE_INSTANCING`、`USE_INSTANCE_COLOR`、`USE_VERTEX_COLOR`、`USE_TANGENT`、`USE_UV2`；
 * 另会追加本配置的 `defines`。不要手工重复定义上述几何能力 define。
 *
 * 管线状态固定与引擎标准阴影 Pass 一致（三角形拓扑、`cullMode = FRONT`、
 * `depthBias = 2` / `depthBiasSlopeScale = 1.2`、`depth32float`）。
 *
 * 示例：
 * ```ts
 * const material = new ShaderMaterial({
 *     // ... vertexShader / fragmentShader / ...
 *     shadow: {
 *         vertexShader: `
 *             #include "common/binding/shadow-matrix"
 *             @vertex fn vertexMain(@location(#{positionLocation}) pos: vec3f) -> @builtin(position) vec4f {
 *                 let displaced = pos + vec3f(0.0, 0.15, 0.0);
 *                 return shadowMatrices.lightViewProjection * shadowMatrices.world * vec4f(displaced, 1.0);
 *             }`,
 *         fragmentShader: `
 *             @fragment fn fragmentMain() {
 *                 // if (命中 alpha 阈值条件) { discard; }
 *             }`,
 *     },
 * });
 * ```
 * @group 材质
 */
export interface ShaderMaterialShadowConfig {
    /** 自定义阴影顶点 WGSL 源码（必须包含 `@vertex fn vertexMain`）；省略时使用引擎标准阴影顶点。 */
    readonly vertexShader?: string;
    /**
     * 自定义阴影片元 WGSL 源码（必须包含 `@fragment fn fragmentMain`，无颜色输出，可 `discard`）。
     * 省略时管线无片元阶段（仅写深度）。
     */
    readonly fragmentShader?: string;
    /** 额外阴影 shader define（存在性开关，支持 `#ifdef` / `#ifndef` 集合语义，不支持带值宏）。 */
    readonly defines?: readonly string[];
}

/**
 * 材质向阴影 Pass 暴露的自定义阴影着色器来源。
 *
 * @remarks
 * 由 `AbstractMaterial.getShadowShaderSource()` 返回；`null` 表示使用引擎标准阴影管线。
 * `signature` 必须覆盖所有影响阴影 WGSL / 管线状态的输入（shader 源码、defines 等），
 * 阴影 Pass 会将其纳入管线缓存键，签名变化时自动重建阴影管线。
 * @group 材质
 */
export interface MaterialShadowShaderSource {
    /** 阴影着色器签名（进入阴影 Pass 管线缓存键） */
    readonly signature: string;
    /** 自定义阴影顶点源码；省略时阴影 Pass 回退到标准阴影顶点 */
    readonly vertexShader?: string;
    /** 自定义阴影片元源码；省略时无片元阶段 */
    readonly fragmentShader?: string;
    /** 额外阴影 define（会与几何能力自动 define 合并去重） */
    readonly defines: readonly string[];
}
