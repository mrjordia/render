import { AbstractMeshMaterial, AbstractMeshMaterialConfig } from './abstract-mesh-material';
import { Nullable } from '../util/nullable';
import { Color3 } from '../math/color3';
import { RenderableGeometry } from '../geometry/renderable-geometry';
import { AbstractTexture } from '../texture/abstract-texture';
import { DefaultValue } from '../default-value';
import { GPUBufferResource } from '../core/resource/gpu-buffer-resource';
import { ResourceManager } from '../core/resource/resource-manager';
import type { GPUSamplerResource } from '../core/resource/gpu-sampler-resource';
import {
    MATERIAL_BINDING_SLOT,
    MATERIAL_BIND_RESOURCE_KIND,
    UNIFORM_BUFFER_SIZE,
    VIEW_DIMENSION,
} from '../constant';
import { ShaderManager } from '../shader/shader-manager';
import { ShaderPreprocessor } from '../shader/shader-preprocessor';
import {
    MaterialUniformWriter,
    compileMaterialResourceSchema,
    generateMaterialResourceWgsl,
} from './material-schema';
import type {
    CompiledMaterialResourceSchema,
    MaterialTextureDecl,
    MaterialTextureSchema,
    MaterialTextureSlotLayout,
    MaterialUniformFieldDecl,
    MaterialUniformInput,
    MaterialUniformSchema,
} from './material-schema';
import {
    MaterialBindGroupLayout,
    MaterialBindGroupLayoutBuilder,
    addMaterialResourceLayoutItems,
    createMaterialSamplerResource,
    resolveMaterialTextureView,
} from './material-layout';
import type { MaterialShaderContext } from './material-shader-context';
import type { MaterialExtension, MaterialExtensionHandle } from './material-extension';
import type { MaterialShadowShaderSource, ShaderMaterialShadowConfig } from './material-shadow';

/** ShaderMaterial 自定义 uniform UBO 的 WGSL 结构体名。 */
export const SHADER_MATERIAL_UBO_STRUCT_NAME = 'ShaderMaterialParams';

/** ShaderMaterial 自定义 uniform UBO 的 WGSL 变量名（shader 中使用 `materialParams.<field>`）。 */
export const SHADER_MATERIAL_UBO_VARIABLE_NAME = 'materialParams';

/** ShaderMaterial 自动声明的默认共享采样器变量名（group 3 binding 1）。 */
export const SHADER_MATERIAL_DEFAULT_SAMPLER_NAME = 'textureSampler';

const SHADER_MATERIAL_BASE_UBO_VARIABLE_NAME = 'ubo';
const WGSL_DEFINE_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;

/**
 * `ShaderMaterial` 顶点阶段可选引擎特性声明。
 *
 * @remarks
 * 每个为 `true` 的标志都表示用户 shader **确实声明/使用了对应顶点属性**：
 * 引擎会先校验当前几何体是否具备该特性（不满足时抛出明确错误并由 `PipelineManager`
 * 记录诊断），满足后追加对应编译开关。
 * @group 材质
 */
export interface ShaderMaterialVertexFeatures {
    /** 蒙皮（`USE_SKINNING`；要求 `geometry.isSkinned`，可使用 `jointsLocation` / `weightsLocation`） */
    skinning?: boolean;
    /** 实例化（`USE_INSTANCING`；要求 `geometry.isInstanced`，可使用 `instanceMatrix0..3`） */
    instancing?: boolean;
    /** 每实例颜色（`USE_INSTANCE_COLOR`；要求 `geometry.isInstanced && geometry.hasInstanceColor`） */
    instanceColor?: boolean;
    /** 每顶点颜色（`USE_VERTEX_COLOR`；要求 `geometry.hasVertexColors`，可使用 `vertexColorLocation`） */
    vertexColors?: boolean;
    /** 切线（`USE_TANGENT`；要求 `geometry.hasTangents`，可使用 `tangentLocation`） */
    tangents?: boolean;
    /** 第二套 UV（`USE_UV2`；要求 `geometry.hasUv2 === true`，可使用 `uv2Location`） */
    uv2?: boolean;
}

/**
 * `ShaderMaterial` 片元阶段可选引擎特性声明。
 * @group 材质
 */
export interface ShaderMaterialFragmentFeatures {
    /**
     * 是否启用雾效（`USE_FOG`；需用户 shader 通过公共 fog chunk 调用 `applyFog`）。
     * 受材质 `fogEnabled` 属性控制（默认 `true`，构造后通过 setter 修改）。
     */
    fog?: boolean;
    /** 是否启用裁剪平面（根据实际 `clipPlanes` / `localClipPlanes` 追加 `USE_CLIP_PLANES_*`） */
    clipping?: boolean;
    /**
     * 最终输出颜色空间处理方式，默认 `'engine'`：
     * - `'engine'`：引擎按 `MaterialShaderContext` 注入 `OUTPUT_HDR` / `OUTPUT_TONEMAP` / `OUTPUT_SRGB`，
     *   并自动提供 `finalizeColor` helper（用户 shader 在最终输出前调用）；
     * - `'raw'`：不注入输出变换 define，也不自动提供 `finalizeColor`，由用户自行处理 HDR / sRGB；
     *   在 HDR、LDR 直接输出、后处理视口下输出空间不同，需自行保证一致性。
     */
    colorOutput?: 'engine' | 'raw';
}

/**
 * `ShaderMaterial` 引擎特性声明。
 * @group 材质
 */
export interface ShaderMaterialFeatures {
    /** 顶点阶段特性（全部默认 `false`） */
    vertex?: ShaderMaterialVertexFeatures;
    /** 片元阶段特性（`colorOutput` 默认 `'engine'`） */
    fragment?: ShaderMaterialFragmentFeatures;
}

/**
 * `ShaderMaterial` 配置。
 *
 * @remarks
 * 继承自 `AbstractMeshMaterialConfig` 的渲染状态（`side`、`opacity`、`transparent`、
 * `depthWriteEnabled`、`blendMode`、`colorWrite`、`depthCompare`、`stencilMode`、`stencilReference`、
 * `albedoColor`、`clipPlanes`、`localClipPlanes` 等）全部沿用既有配置字段。
 * `uniforms` / `textures` schema 在构造后不可变；运行期只更新 uniform / 贴图值。
 * @group 材质
 */
export interface ShaderMaterialConfig extends AbstractMeshMaterialConfig {
    /** 顶点 WGSL 源码（使用引擎预处理器子集；必须包含 `@vertex fn vertexMain`） */
    vertexShader: string;
    /** 片元 WGSL 源码（使用引擎预处理器子集；必须包含 `@fragment fn fragmentMain`） */
    fragmentShader: string;
    /** 额外 shader define（存在性开关，仅支持 `#ifdef` / `#ifndef` 集合语义，不支持带值宏） */
    defines?: readonly string[];
    /** 自定义 uniform schema（写入 group 3 binding 8 的独立参数 UBO） */
    uniforms?: MaterialUniformSchema;
    /** 自定义贴图 schema（最多 4 个，binding 9..12；自定义采样器 binding 13..16） */
    textures?: MaterialTextureSchema;
    /** 引擎特性声明（默认全部关闭；`fragment.colorOutput` 默认 `'engine'`） */
    features?: ShaderMaterialFeatures;
    /**
     * 可选：自定义阴影投射着色器（让顶点位移 / alpha discard 与阴影匹配）。
     * 省略时阴影使用引擎标准几何阴影管线（不匹配自定义位移 / discard）。
     */
    shadow?: ShaderMaterialShadowConfig;
}

interface NormalizedShaderMaterialFeatures {
    vertex: {
        skinning: boolean;
        instancing: boolean;
        instanceColor: boolean;
        vertexColors: boolean;
        tangents: boolean;
        uv2: boolean;
    };
    fragment: {
        fog: boolean;
        clipping: boolean;
        colorOutput: 'engine' | 'raw';
    };
}

function normalizeDefines(defines?: readonly string[]): string[] {
    if (defines === undefined) return [];
    if (!Array.isArray(defines)) {
        throw new Error('[ShaderMaterial] defines 必须是字符串数组');
    }
    const out: string[] = [];
    for (const define of defines) {
        if (typeof define !== 'string' || !WGSL_DEFINE_RE.test(define)) {
            throw new Error(`[ShaderMaterial] define "${String(define)}" 不是合法的预处理器标识符`);
        }
        if (out.indexOf(define) === -1) out.push(define);
    }
    return out;
}

function hashShaderSource(text: string): string {
    let hash = 0x811c9dc5;
    for (let i = 0; i < text.length; i++) {
        hash ^= text.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(16);
}

function normalizeShadowConfig(
    input: ShaderMaterialShadowConfig | null | undefined
): MaterialShadowShaderSource | null {
    if (input === undefined || input === null) return null;
    if (typeof input !== 'object' || Array.isArray(input)) {
        throw new Error('[ShaderMaterial] shadow 配置必须是对象或 null');
    }
    const vertexShader = input.vertexShader;
    const fragmentShader = input.fragmentShader;
    if (vertexShader !== undefined && (typeof vertexShader !== 'string' || vertexShader.trim().length === 0)) {
        throw new Error('[ShaderMaterial] shadow.vertexShader 必须为非空字符串');
    }
    if (fragmentShader !== undefined && (typeof fragmentShader !== 'string' || fragmentShader.trim().length === 0)) {
        throw new Error('[ShaderMaterial] shadow.fragmentShader 必须为非空字符串');
    }
    if (vertexShader === undefined && fragmentShader === undefined) {
        throw new Error('[ShaderMaterial] shadow 配置必须提供 vertexShader 或 fragmentShader');
    }
    const defines = normalizeDefines(input.defines);
    const signature = `shadow:${hashShaderSource(vertexShader ?? '')}:${hashShaderSource(fragmentShader ?? '')}:${hashShaderSource(defines.join(','))}`;
    return {
        signature,
        vertexShader,
        fragmentShader,
        defines,
    };
}

function normalizeFeatures(
    input: ShaderMaterialFeatures | undefined,
    fallbackVertexColors?: boolean
): NormalizedShaderMaterialFeatures {
    const vertex = input?.vertex ?? {};
    const fragment = input?.fragment ?? {};
    const colorOutput = fragment.colorOutput ?? 'engine';
    if (colorOutput !== 'engine' && colorOutput !== 'raw') {
        throw new Error(`[ShaderMaterial] features.fragment.colorOutput 必须为 "engine" 或 "raw"，实际为 "${String(colorOutput)}"`);
    }
    return {
        vertex: {
            skinning: vertex.skinning === true,
            instancing: vertex.instancing === true,
            instanceColor: vertex.instanceColor === true,
            vertexColors: vertex.vertexColors !== undefined ? vertex.vertexColors === true : fallbackVertexColors === true,
            tangents: vertex.tangents === true,
            uv2: vertex.uv2 === true,
        },
        fragment: {
            fog: fragment.fog === true,
            clipping: fragment.clipping === true,
            colorOutput,
        },
    };
}

function cloneFeatures(features: NormalizedShaderMaterialFeatures): NormalizedShaderMaterialFeatures {
    return {
        vertex: { ...features.vertex },
        fragment: { ...features.fragment },
    };
}

function featuresSignature(features: NormalizedShaderMaterialFeatures): string {
    const v = features.vertex;
    const f = features.fragment;
    return `v${v.skinning ? 1 : 0}${v.instancing ? 1 : 0}${v.instanceColor ? 1 : 0}${v.vertexColors ? 1 : 0}${v.tangents ? 1 : 0}${v.uv2 ? 1 : 0}-f${f.fog ? 1 : 0}${f.clipping ? 1 : 0}-${f.colorOutput}`;
}

/**
 * 完全自定义 WGSL 的网格材质（网格路径：`MeshComponent` / 蒙皮 / 实例化 / `passMaterials`）。
 *
 * @remarks
 * **定位**：相比 `MaterialExtension`（扩展内置材质）与低层 `AbstractMaterial` 子类化，
 * `ShaderMaterial` 提供完整的自定义顶点 / 片元 WGSL，同时由引擎负责绑定布局、UBO / 贴图管理、
 * 管线缓存与诊断、颜色输出上下文、设备恢复与克隆语义。`ShaderMaterial` **不支持叠加
 * `MaterialExtension`**（`addExtension` / `getExtension` 始终告警并返回 `null`）。
 *
 * **绑定与资源约定（冻结）**：材质资源固定在 group 3，不新增 bind group；
 * - binding 0：材质基础 UBO（自动 `#include "common/binding/basic-ubo"`，变量 `ubo`，由继承的
 *   `albedoColor` / `opacity` / 裁剪平面参数填充）；
 * - binding 1：默认共享采样器（自动 `#include "common/binding/texture-sampler"`，变量 `textureSampler`）；
 * - binding 8：`uniforms` schema 生成的独立参数 UBO，结构体
 *   {@link SHADER_MATERIAL_UBO_STRUCT_NAME}（`ShaderMaterialParams`），变量
 *   {@link SHADER_MATERIAL_UBO_VARIABLE_NAME}（`materialParams`）；字段通过
 *   `materialParams.<field>` 访问；
 * - binding 9..12：`textures` schema 声明的自定义贴图（最多 4 个），变量名 = 贴图名；
 *   声明自定义采样器的贴图额外占用 binding 13..16（变量名 `<贴图名>Sampler`），
 *   未声明自定义采样器时直接使用 `textureSampler`（不会自动读取 `texture.getSampler()`，
 *   自动使用纹理自身采样器保留为后续可选增强）；贴图缺失回退引擎默认空纹理；
 * - binding 17..22、24 为引擎内置贴图采样器、23 为内置 emissive 贴图、25+ 引擎预留。内置贴图槽位 2..7 不用于 `ShaderMaterial`，请用 `textures` schema 声明。
 *
 * 自动生成 / 保留的 WGSL 变量名：`ubo`、`textureSampler`、`materialParams`
 * （以及贴图名 / `<贴图名>Sampler`）由引擎声明，用户 shader 不得重复声明；
 * 贴图名不得与上述保留名冲突。
 *
 * **WGSL 组装**：顶点 / 片元源码与自动生成声明拼接后交给 {@link ShaderPreprocessor} 处理，
 * 支持 `#include "..."`、`#ifdef / #ifndef / #else / #endif`、`#{key}` 占位符（不是完整 WGSL 宏系统）。
 * 引擎已通过 `ShaderPublic` 自动填充标准顶点属性 location、bind group / binding 索引与常量上限，
 * 可复用的占位符包括：
 * `#{positionLocation}`、`#{uvLocation}`、`#{normalLocation}`、`#{tangentLocation}`、
 * `#{vertexColorLocation}`、`#{uv2Location}`、`#{jointsLocation}`、`#{weightsLocation}`、
 * `#{instanceMatrix0}` .. `#{instanceMatrix3}`、`#{instanceColor}`，以及 `common/binding/*` /
 * `common/method/*` / `common/constants` 使用的 bind group、binding、最大数量占位符。
 *
 * **features 语义**：声明为 `true` 的顶点特性会校验几何体是否具备对应能力（不满足时
 * `getShaderCode` / `getShaderDefines` 抛出带材质名与能力说明的错误，由 `PipelineManager`
 * 记录为可读诊断），满足后追加对应 define：`USE_SKINNING`、`USE_INSTANCING`、
 * `USE_INSTANCE_COLOR`、`USE_VERTEX_COLOR`、`USE_TANGENT`、`USE_UV2`；
 * 继承的 `instanceColorAlpha` / `vertexColorAlpha` 为 `true` 时分别追加
 * `USE_INSTANCE_COLOR_ALPHA` / `USE_VERTEX_COLOR_ALPHA`。
 * 片元 `fog` 在 `fogEnabled` 为 `true` 时追加 `USE_FOG`；`clipping` 依据实际裁剪平面追加
 * `USE_CLIP_PLANES_WORLD` / `USE_CLIP_PLANES_LOCAL`；`colorOutput: 'engine'` 时按
 * {@link MaterialShaderContext} 追加 `OUTPUT_HDR` / `OUTPUT_TONEMAP` / `OUTPUT_SRGB`，
 * 并自动 `#include "common/method/tonemap"` 提供 `finalizeColor`。
 * 输入颜色空间（例如 `textures.colorSpace`）仅作为元数据进入 `featureKey`，
 * 引擎不会自动解码；需要时使用 `common/method/color` 中的转换函数。
 *
 * **引擎特性接入与公共 chunk**：
 * - 自动 include：`common/binding/basic-ubo`（`ubo`）、`common/binding/texture-sampler`
 *   （`textureSampler`），以及 `colorOutput: 'engine'` 时的 `common/method/tonemap`
 *   （`finalizeColor`）。用户 shader 不要重复声明这些变量，也不要 `#include` 内置材质专用
 *   binding chunk（如 `common/binding/standard-ubo`、`common/binding/texture-albedo` 等）：
 *   group 3 的 binding 2..7 不在此材质布局中，自定义资源请通过 `uniforms` / `textures` schema 声明。
 * - 变换 / 蒙皮 / 实例化：`common/binding/camera`、`common/binding/transform`、
 *   `common/binding/skeleton` + `common/method/skinning`、`common/method/instancing`；
 *   `features.vertex.*` 为 `true` 时引擎校验几何能力并追加对应 define。
 * - 裁剪平面：声明 `features.fragment.clipping = true` 并设置 `clipPlanes` / `localClipPlanes` 后，
 *   `#include "common/method/clip-planes"`，调用 `clippedByWorldPlanes(worldPos)` /
 *   `clippedByLocalPlanes(objectPos)`（`ubo.clipParams` 与平面数组已由自动 include 的基础 UBO 提供）；
 *   `positionObject` 语义（普通=模型空间、蒙皮=骨架空间、实例批=批内本地空间）需由用户顶点 shader 计算并传递。
 * - 雾：声明 `features.fragment.fog = true` 且 `fogEnabled = true` 时，
 *   `#include "common/method/fog"` 并调用 `applyFog(color, worldPos)`；雾参数来自视口雾配置。
 * - 灯光 / 接收阴影 / IBL：可 `#include "common/binding/light-in"`（含 `common/constants`）、
 *   `common/method/calculate-shadow`、`common/binding/environment` 等公共 chunk，自行编写光照循环或
 *   完全替换光照模型；接收阴影时结合 `GraphicComponent.receiveShadow`（`transform.receiveShadow`）与
 *   `calculateShadowWithNormal(worldPos, normal, light)`（或兼容旧版 `calculateShadow(worldPos, light)`）；
 *   IBL 可调用 `shIrradiance` / `environmentSpecular`
 *   （`environment.params.z` 表示场景是否有环境）。
 * - 颜色输出：`colorOutput: 'engine'` 时调用 `finalizeColor` 即完成曝光 / 色调映射 / sRGB 编码；
 *   `'raw'` 不注入任何输出 define 与 helper，用户需自行处理色调映射与 sRGB 编码（HDR、LDR 与后处理视口
 *   输出空间不同，容易产生颜色不一致），需要转换函数可 `#include "common/method/color"`。
 *
 * **运行期更新**：`uniforms` / `textures` schema 固定；通过 `setUniform` / `getUniform`、
 * `setTexture` / `getTexture` 修改运行时值（只更新绑定资源 / UBO，不重建管线）。
 * 修改 `vertexShader` / `fragmentShader` / `defines` / `features` 会使 `needsUpdate()` 生效，
 * 下一次绘制重建管线；`features` setter 以传入对象整体替换（`vertexColors` 属性代理
 * `features.vertex.vertexColors`）。初始 `defines` 与 `features` 会进入 `featureKey`，连同 shader
 * 源码 hash、资源 schema 与共享布局签名共同保证管线缓存正确失效。
 *
 * **生命周期与边界**：`clone()` 复制 shader / define / feature / 当前 uniform 值并共享贴图引用、
 * 拥有独立 UBO / BindGroup；`createPassVariant()` 保留 shader 与资源状态；设备丢失恢复后
 * 扩展 UBO 会从 CPU 数据源回放当前 uniform 值。材质不拥有贴图生命周期。
 * `passMaterials` 与 `ClipCapComponent` 均基于 `createPassVariant()` / `clone()` 工作，可直接配合
 * `ShaderMaterial`：作为 `ClipCapComponent` 目标材质时需声明 `features.fragment.clipping` 并在 shader 中
 * 执行裁剪；作为 `capMaterial` 模板时组件会克隆保留 shader / features / 资源状态。
 * 顶点位移与片元 discard 不会改变 `ShadowPass` 的阴影投射几何（投射阴影默认使用几何的标准阴影管线）；
 * `Viewport.pick` / `Raycaster` 仍基于 CPU 几何与 `material.topology`，不受 shader 影响，
 * 如需按自定义几何/位移做拾取，可通过 `scene.raycaster.intersectors.registerByGeometry(...)` /
 * `registerByComponent(...)` 或组件 `getIntersector()` 提供自定义 `RayIntersector`。
 *
 * **阴影投射覆盖（`shadow` 配置）**：默认阴影投射使用引擎标准几何阴影管线，不匹配自定义顶点位移 /
 * alpha discard。配置 `shadow.vertexShader` / `shadow.fragmentShader` 后，`ShadowPass` 会为投射体使用
 * 自定义阴影管线（按阴影签名 + 几何顶点布局签名缓存；无配置或管线创建失败时回退标准阴影管线）。
 * 自定义阴影 shader 只能复用阴影 Pass 既有绑定组与几何顶点属性：
 * - `#include "common/binding/shadow-matrix"`：group 0 binding 0 `shadowMatrices`，字段
 *   `mvp`（lightVP × 实体世界）、`world`（实体世界矩阵）、`lightViewProjection`（光源视图投影）；
 *   实例化时先乘实例矩阵 `world = shadowMatrices.world * instanceMat`；
 * - `USE_SKINNING` 时 `#include "common/binding/skeleton-shadow"` 与 `common/method/skinning`（group 1 骨骼）；
 * - 顶点属性使用与主 shader 相同的 `#{positionLocation}` / `#{uvLocation}` / `#{normalLocation}` /
 *   `#{tangentLocation}` / `#{vertexColorLocation}` / `#{uv2Location}` / `#{jointsLocation}` /
 *   `#{weightsLocation}` / `#{instanceMatrix0}`..`#{instanceMatrix3}` / `#{instanceColor}` 占位符；
 * - **不能访问主材质 group 3 资源**：自定义阴影 shader 无法读取 `materialParams` / `uniforms` / 自定义贴图。
 * 阴影 Pass 自动追加几何能力 define：`USE_SKINNING`（蒙皮且骨骼组件启用）、`USE_INSTANCING`、
 * `USE_INSTANCE_COLOR`、`USE_VERTEX_COLOR`、`USE_TANGENT`、`USE_UV2`，并追加 `shadow.defines`。
 * `shadow.fragmentShader` 必须是深度专用片元入口（无颜色输出，返回 `void`，可使用 `discard`）；
 * 只提供 `fragmentShader` 时标准阴影顶点不输出 varying。自定义阴影管线状态固定与标准阴影一致
 * （`cullMode = FRONT`、`depthBias = 2`、`depthBiasSlopeScale = 1.2`）。`clone()` / `createPassVariant()`
 * 会保留 `shadow` 配置；`MaterialExtension` 不提供阴影覆盖，若扩展修改了顶点位移或 discard，
 * 请改用 `ShaderMaterial` 并在 `shadow` 中实现一致的投影逻辑。
 *
 * 示例：
 * ```ts
 * const material = new ShaderMaterial({
 *     name: 'tint',
 *     vertexShader: `
 *         #include "common/binding/camera"
 *         #include "common/binding/transform"
 *         @vertex fn vertexMain(@location(#{positionLocation}) pos: vec3f) -> @builtin(position) vec4f {
 *             return camera.viewProjection * transform.world * vec4f(pos, 1.0);
 *         }`,
 *     fragmentShader: `
 *         @fragment fn fragmentMain() -> @location(0) vec4f {
 *             return vec4f(finalizeColor(materialParams.tint), materialParams.opacity);
 *         }`,
 *     uniforms: {
 *         tint: { type: 'vec3', value: [1, 0.5, 0.2] },
 *         opacity: { type: 'f32', value: 1 },
 *     },
 * });
 * material.setUniform('tint', [0.2, 0.8, 1]);
 * ```
 * @group 材质
 */
export class ShaderMaterial extends AbstractMeshMaterial {

    private _vertexShader!: string;
    private _fragmentShader!: string;
    private _defines!: string[];
    private _features!: NormalizedShaderMaterialFeatures;
    private _compiledResources!: CompiledMaterialResourceSchema;
    private _sharedLayout!: MaterialBindGroupLayout;
    private _resourceWgsl!: string;
    private _uniformWriter!: MaterialUniformWriter;
    private _textureValues!: Map<string, AbstractTexture | null>;
    private _shaderUboRes: Nullable<GPUBufferResource> = null;
    private readonly _shaderSamplerRes = new Map<string, GPUSamplerResource>();
    private _sourceHash!: string;
    private _definesHash!: string;
    private _featuresSignature!: string;
    private _shadowSource: MaterialShadowShaderSource | null = null;

    constructor(config: Partial<ShaderMaterialConfig> & Pick<ShaderMaterialConfig, 'vertexShader' | 'fragmentShader'>) {
        if (!config || typeof config.vertexShader !== 'string' || typeof config.fragmentShader !== 'string') {
            throw new Error('[ShaderMaterial] 配置必须提供字符串类型的 vertexShader 与 fragmentShader');
        }
        const shadowSource = normalizeShadowConfig(config.shadow);
        super(config);

        this._vertexShader = config.vertexShader;
        this._fragmentShader = config.fragmentShader;
        this._defines = normalizeDefines(config.defines);
        this._shadowSource = shadowSource;
        this._sourceHash = hashShaderSource(`${this._vertexShader}\n/* fragment */\n${this._fragmentShader}`);
        this._definesHash = hashShaderSource(this._defines.join(','));
        this._features = normalizeFeatures(config.features, config.vertexColors);
        this._featuresSignature = featuresSignature(this._features);
        this._vertexColors = this._features.vertex.vertexColors;

        try {
            this._compiledResources = compileMaterialResourceSchema({
                uniforms: config.uniforms,
                textures: config.textures,
            });
        } catch (error) {
            throw new Error(
                `[ShaderMaterial] 材质 "${this.name}" 资源 schema 非法: ` +
                `${error instanceof Error ? error.message : String(error)}`
            );
        }
        this._validateReservedResourceVariables();
        this._sharedLayout = this._buildSharedLayout(this._compiledResources);
        this._uniformWriter = new MaterialUniformWriter(this._compiledResources.uniforms);
        this._textureValues = new Map();
        for (const slot of this._compiledResources.textures) {
            this._textureValues.set(slot.name, slot.texture ?? null);
        }
        try {
            this._resourceWgsl = generateMaterialResourceWgsl(this._compiledResources, {
                structName: SHADER_MATERIAL_UBO_STRUCT_NAME,
                variableName: SHADER_MATERIAL_UBO_VARIABLE_NAME,
            });
        } catch (error) {
            throw new Error(
                `[ShaderMaterial] 材质 "${this.name}" 资源 WGSL 声明生成失败: ` +
                `${error instanceof Error ? error.message : String(error)}`
            );
        }
    }

    private _validateReservedResourceVariables(): void {
        const reserved = new Set<string>([
            SHADER_MATERIAL_BASE_UBO_VARIABLE_NAME,
            SHADER_MATERIAL_DEFAULT_SAMPLER_NAME,
            SHADER_MATERIAL_UBO_VARIABLE_NAME,
        ]);
        for (const slot of this._compiledResources.textures) {
            if (reserved.has(slot.name)) {
                throw new Error(
                    `[ShaderMaterial] 材质 "${this.name}" 的贴图名 "${slot.name}" 与引擎自动声明的 WGSL 变量冲突`
                );
            }
            const samplerVariable = `${slot.name}Sampler`;
            if (slot.hasCustomSampler && reserved.has(samplerVariable)) {
                throw new Error(
                    `[ShaderMaterial] 材质 "${this.name}" 的贴图名 "${slot.name}" 生成的采样器变量 "${samplerVariable}" 与引擎自动声明的 WGSL 变量冲突`
                );
            }
        }
    }

    private _buildSharedLayout(compiled: CompiledMaterialResourceSchema): MaterialBindGroupLayout {
        const visibility = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
        const builder = new MaterialBindGroupLayoutBuilder('ShaderMaterialBindGroupLayout');
        builder.addUniformBuffer(MATERIAL_BINDING_SLOT.MATERIAL_UBO, visibility);
        builder.addSampler(MATERIAL_BINDING_SLOT.DEFAULT_SAMPLER, visibility);
        addMaterialResourceLayoutItems(builder, compiled, {
            uniformVisibility: visibility,
            textureVisibility: visibility,
            samplerVisibility: visibility,
            includeDefaultSampler: false,
        });
        return builder.build();
    }

    protected override getSharedBindGroupLayout(): MaterialBindGroupLayout | null {
        return this._sharedLayout;
    }

    /** 当前顶点 WGSL 源码。 */
    public get vertexShader(): string { return this._vertexShader; }
    public set vertexShader(value: string) {
        if (typeof value !== 'string') {
            throw new Error('[ShaderMaterial] vertexShader 必须为字符串');
        }
        if (this._vertexShader === value) return;
        this._vertexShader = value;
        this._refreshSourceHash();
        this.needsUpdate();
    }

    /** 当前片元 WGSL 源码。 */
    public get fragmentShader(): string { return this._fragmentShader; }
    public set fragmentShader(value: string) {
        if (typeof value !== 'string') {
            throw new Error('[ShaderMaterial] fragmentShader 必须为字符串');
        }
        if (this._fragmentShader === value) return;
        this._fragmentShader = value;
        this._refreshSourceHash();
        this.needsUpdate();
    }

    /** 当前额外 shader define（副本）。 */
    public get defines(): ReadonlyArray<string> { return this._defines.slice(); }
    public set defines(value: readonly string[] | null | undefined) {
        const next = normalizeDefines(value ?? []);
        if (this._defines.length === next.length && this._defines.every((d, i) => d === next[i])) return;
        this._defines = next;
        this._definesHash = hashShaderSource(next.join(','));
        this.needsUpdate();
    }

    /** 当前引擎特性声明（规范化副本）。 */
    public get features(): ShaderMaterialFeatures {
        const copy = cloneFeatures(this._features);
        return { vertex: copy.vertex, fragment: copy.fragment };
    }
    public set features(value: ShaderMaterialFeatures | null | undefined) {
        const next = normalizeFeatures(value ?? undefined);
        const nextSignature = featuresSignature(next);
        if (nextSignature === this._featuresSignature) return;
        this._features = next;
        this._featuresSignature = nextSignature;
        this._vertexColors = next.vertex.vertexColors;
        this.needsUpdate();
    }

    /** 顶点色开关代理到 `features.vertex.vertexColors`（供 `createPassVariant` 等沿用）。 */
    public override get vertexColors(): boolean {
        return this._features.vertex.vertexColors;
    }
    public override set vertexColors(value: boolean) {
        if (this._features.vertex.vertexColors === value) return;
        this._features.vertex.vertexColors = value;
        this._featuresSignature = featuresSignature(this._features);
        this._vertexColors = value;
        this.invalidateFeatureKey();
    }

    /**
     * 当前自定义阴影投射配置（规范化副本；`null` 表示使用引擎标准阴影管线）。
     * @see {@link ShaderMaterialShadowConfig}
     */
    public get shadow(): ShaderMaterialShadowConfig | null {
        if (!this._shadowSource) return null;
        return {
            vertexShader: this._shadowSource.vertexShader,
            fragmentShader: this._shadowSource.fragmentShader,
            defines: this._shadowSource.defines.slice(),
        };
    }
    /**
     * 设置自定义阴影投射配置。修改会改变 {@link shadowSignature}，阴影 Pass 在下次
     * `prepare` 按新签名重建阴影管线；不会重建主渲染管线。
     */
    public set shadow(value: ShaderMaterialShadowConfig | null | undefined) {
        const next = normalizeShadowConfig(value);
        if ((next ? next.signature : null) === (this._shadowSource ? this._shadowSource.signature : null)) return;
        this._shadowSource = next;
    }

    /** 当前自定义阴影签名；`null` 表示使用标准阴影管线。 */
    public get shadowSignature(): string | null {
        return this._shadowSource ? this._shadowSource.signature : null;
    }

    /** 向阴影 Pass 暴露当前自定义阴影着色器来源（未配置 `shadow` 时返回 `null`）。 */
    public override getShadowShaderSource(geometry: RenderableGeometry): MaterialShadowShaderSource | null {
        void geometry;
        return this._shadowSource;
    }

    /** 已声明的 uniform 字段名（按 schema 声明顺序）。 */
    public get uniformNames(): ReadonlyArray<string> {
        return this._compiledResources.uniforms.fields.map(field => field.name);
    }

    /** 已声明的贴图名（按 schema 声明顺序）。 */
    public get textureNames(): ReadonlyArray<string> {
        return this._compiledResources.textures.map(slot => slot.name);
    }

    private _refreshSourceHash(): void {
        this._sourceHash = hashShaderSource(`${this._vertexShader}\n/* fragment */\n${this._fragmentShader}`);
    }

    protected override computeFeatureKey(): string {
        return `${super.computeFeatureKey()}:sm:${this._sourceHash}:def:${this._definesHash}:feat:${this._featuresSignature}` +
            `:res:${this._compiledResources.signature}:mbl:${this._sharedLayout.signature}`;
    }

    private _geometryLabel(geometry: RenderableGeometry): string {
        const named = geometry as unknown as { name?: string };
        return named.name ? `"${named.name}"` : geometry.getPipelineSignature();
    }

    private _validateGeometryFeatures(geometry: RenderableGeometry): void {
        const v = this._features.vertex;
        const label = this._geometryLabel(geometry);
        if (v.skinning && !geometry.isSkinned) {
            throw new Error(
                `[ShaderMaterial] 材质 "${this.name}" 声明 features.vertex.skinning = true，但几何体 ${label} 不是蒙皮网格`
            );
        }
        if (v.instancing && !geometry.isInstanced) {
            throw new Error(
                `[ShaderMaterial] 材质 "${this.name}" 声明 features.vertex.instancing = true，但几何体 ${label} 未启用实例化（isInstanced = false）`
            );
        }
        if (v.instanceColor && (!geometry.isInstanced || !geometry.hasInstanceColor)) {
            throw new Error(
                `[ShaderMaterial] 材质 "${this.name}" 声明 features.vertex.instanceColor = true，但几何体 ${label} 未携带每实例颜色`
            );
        }
        if (v.vertexColors && !geometry.hasVertexColors) {
            throw new Error(
                `[ShaderMaterial] 材质 "${this.name}" 声明 features.vertex.vertexColors = true，但几何体 ${label} 不携带顶点颜色（hasVertexColors = false）`
            );
        }
        if (v.tangents && !geometry.hasTangents) {
            throw new Error(
                `[ShaderMaterial] 材质 "${this.name}" 声明 features.vertex.tangents = true，但几何体 ${label} 不携带切线数据（hasTangents = false）`
            );
        }
        if (v.uv2 && geometry.hasUv2 !== true) {
            throw new Error(
                `[ShaderMaterial] 材质 "${this.name}" 声明 features.vertex.uv2 = true，但几何体 ${label} 不携带第二套 UV（hasUv2 = false）`
            );
        }
    }

    private _collectShaderDefines(geometry: RenderableGeometry, context?: MaterialShaderContext): string[] {
        this._validateGeometryFeatures(geometry);
        const defines: string[] = [];
        const push = (define: string): void => {
            if (defines.indexOf(define) === -1) defines.push(define);
        };
        for (const define of this._defines) push(define);

        const v = this._features.vertex;
        if (v.skinning) push('USE_SKINNING');
        if (v.instancing) push('USE_INSTANCING');
        if (v.instanceColor) {
            push('USE_INSTANCE_COLOR');
            if (this._instanceColorAlpha) push('USE_INSTANCE_COLOR_ALPHA');
        }
        if (v.vertexColors) {
            push('USE_VERTEX_COLOR');
            if (this._vertexColorAlpha) push('USE_VERTEX_COLOR_ALPHA');
        }
        if (v.tangents) push('USE_TANGENT');
        if (v.uv2) push('USE_UV2');

        const f = this._features.fragment;
        if (f.fog && this._fogEnabled) push('USE_FOG');
        if (f.clipping) {
            const clipDefines: string[] = [];
            this.collectClipDefines(clipDefines);
            for (const define of clipDefines) push(define);
        }
        if (f.colorOutput === 'engine') {
            const outputDefines: string[] = [];
            this.collectOutputDefines(outputDefines, context);
            for (const define of outputDefines) push(define);
        }
        return defines;
    }

    public override getShaderDefines(geometry: RenderableGeometry, context?: MaterialShaderContext): string[] {
        return this._collectShaderDefines(geometry, context);
    }

    public override getShaderCode(geometry: RenderableGeometry, context?: MaterialShaderContext): string {
        const defines = this._collectShaderDefines(geometry, context);
        ShaderManager.initialize();
        const sections: string[] = [
            '#include "common/binding/basic-ubo"',
            '#include "common/binding/texture-sampler"',
        ];
        if (this._features.fragment.colorOutput === 'engine') {
            sections.push('#include "common/method/tonemap"');
        }
        if (this._resourceWgsl) {
            sections.push(this._resourceWgsl);
        }
        sections.push(this._vertexShader);
        sections.push(this._fragmentShader);
        return ShaderPreprocessor.process(sections.join('\n'), new Set(defines), this._shaderPublic);
    }

    /** 更新自定义 uniform 字段值（写入 CPU 数据源并在 UBO 已创建时立即上传）。 */
    public setUniform(name: string, value: MaterialUniformInput): this {
        if (!this._compiledResources.uniforms.fieldMap.has(name)) {
            throw new Error(`[ShaderMaterial] 材质 "${this.name}" 未声明 uniform 字段 "${name}"`);
        }
        this._uniformWriter.set(name, value);
        this._writeShaderUboData();
        return this;
    }

    /** 读取自定义 uniform 字段当前值（标量为 number，向量 / 矩阵为列主序分量数组）。 */
    public getUniform(name: string): number | number[] {
        if (!this._compiledResources.uniforms.fieldMap.has(name)) {
            throw new Error(`[ShaderMaterial] 材质 "${this.name}" 未声明 uniform 字段 "${name}"`);
        }
        return this._uniformWriter.get(name);
    }

    /** 替换自定义贴图（贴图归调用方所有，不由材质销毁；仅失效 BindGroup）。 */
    public setTexture(name: string, texture: Nullable<AbstractTexture>): this {
        if (!this._compiledResources.textureMap.has(name)) {
            throw new Error(`[ShaderMaterial] 材质 "${this.name}" 未声明贴图 "${name}"`);
        }
        const next = texture ?? null;
        if (next !== null && (typeof next !== 'object' || typeof next.getView !== 'function')) {
            throw new Error(`[ShaderMaterial] 材质 "${this.name}" 贴图 "${name}" 的 texture 不是可用的 AbstractTexture`);
        }
        this._textureValues.set(name, next);
        this.invalidateBindGroup();
        return this;
    }

    /** 读取自定义贴图当前引用（未设置时为 `null`）。 */
    public getTexture(name: string): Nullable<AbstractTexture> {
        if (!this._compiledResources.textureMap.has(name)) {
            throw new Error(`[ShaderMaterial] 材质 "${this.name}" 未声明贴图 "${name}"`);
        }
        return this._textureValues.get(name) ?? null;
    }

    private _ensureShaderUboResource(): GPUBufferResource | null {
        const layout = this._uniformWriter.layout;
        if (layout.size === 0) return null;
        if (!this._shaderUboRes) {
            this._shaderUboRes = new GPUBufferResource({
                size: layout.size,
                usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
            });
            this._shaderUboRes.write(this._uniformWriter.data, 0);
        }
        return this._shaderUboRes;
    }

    private _writeShaderUboData(): void {
        if (this._shaderUboRes && this._uniformWriter) {
            this._shaderUboRes.write(this._uniformWriter.data, 0);
        }
    }

    private _ensureShaderSamplerResource(slot: MaterialTextureSlotLayout): GPUSamplerResource {
        let resource = this._shaderSamplerRes.get(slot.name);
        if (!resource) {
            if (!slot.samplerDescriptor) {
                throw new Error(`[ShaderMaterial] 材质 "${this.name}" 贴图 "${slot.name}" 缺少采样器描述`);
            }
            resource = createMaterialSamplerResource(slot.samplerDescriptor);
            this._shaderSamplerRes.set(slot.name, resource);
        }
        return resource;
    }

    protected initUniformBuffer(): void {
        if (this._uniformBufferRes) {
            ResourceManager.instance.release(this._uniformBufferRes);
        }
        this._uniformBufferRes = new GPUBufferResource({
            size: UNIFORM_BUFFER_SIZE,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
        });
        this.updateMaterialParamsInternal();
    }

    protected updateMaterialParamsInternal(): void {
        if (!this._uniformBufferRes) return;
        const data = this._materialUboData;
        data.fill(0);
        data[0] = this._albedoColor.r;
        data[1] = this._albedoColor.g;
        data[2] = this._albedoColor.b;
        data[3] = this._opacity;
        this.writeClipPlaneUniformData();
        this.writeMaterialUbo();
    }

    protected setBindGroupEntries(): void {
        const visibility = GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT;
        this.addBindGroupEntryAt(
            MATERIAL_BINDING_SLOT.MATERIAL_UBO,
            MATERIAL_BIND_RESOURCE_KIND.UBO,
            visibility,
            { buffer: this._uniformBufferRes!.buffer, offset: 0, size: UNIFORM_BUFFER_SIZE }
        );
        this.addBindGroupEntryAt(
            MATERIAL_BINDING_SLOT.DEFAULT_SAMPLER,
            MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
            visibility,
            DefaultValue.sampler
        );
        const compiled = this._compiledResources;
        if (compiled.uniforms.fields.length > 0) {
            const uboRes = this._ensureShaderUboResource();
            if (uboRes) {
                this.addBindGroupEntryAt(
                    MATERIAL_BINDING_SLOT.EXTENSION_UBO,
                    MATERIAL_BIND_RESOURCE_KIND.UBO,
                    visibility,
                    { buffer: uboRes.buffer, offset: 0, size: this._uniformWriter.layout.size }
                );
            }
        }
        for (const slot of compiled.textures) {
            const texture = this._textureValues.get(slot.name) ?? null;
            const view = resolveMaterialTextureView({ kind: slot.kind, texture });
            this.addBindGroupEntryAt(
                slot.binding,
                slot.kind === 'cube' ? MATERIAL_BIND_RESOURCE_KIND.TEXTURE_CUBE : MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D,
                visibility,
                view,
                { viewDimension: slot.kind === 'cube' ? VIEW_DIMENSION.CUBE : VIEW_DIMENSION.TWO_D }
            );
            if (slot.hasCustomSampler) {
                const samplerRes = this._ensureShaderSamplerResource(slot);
                this.addBindGroupEntryAt(
                    slot.samplerBinding,
                    MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
                    visibility,
                    samplerRes.sampler,
                    { samplerType: slot.samplerType }
                );
            }
        }
    }

    public override recreate(): void {
        super.recreate();
        if (this._shaderUboRes) {
            this._shaderUboRes.recreate();
            this._writeShaderUboData();
        }
    }

    private _createCloneUniformSchema(): MaterialUniformSchema {
        const schema: Record<string, MaterialUniformFieldDecl> = {};
        for (const field of this._compiledResources.uniforms.fields) {
            const decl: MaterialUniformFieldDecl = { type: field.type };
            if (field.defaultValue !== undefined) {
                decl.value = field.defaultValue as MaterialUniformInput;
            }
            schema[field.name] = decl;
        }
        return schema;
    }

    private _createCloneTextureSchema(): MaterialTextureSchema {
        const schema: Record<string, MaterialTextureDecl> = {};
        for (const slot of this._compiledResources.textures) {
            const decl: MaterialTextureDecl = {
                kind: slot.kind,
                texture: this._textureValues.get(slot.name) ?? null,
                sampler: slot.samplerDescriptor ? { ...slot.samplerDescriptor } : null,
            };
            if (slot.colorSpace !== undefined) {
                decl.colorSpace = slot.colorSpace;
            }
            schema[slot.name] = decl;
        }
        return schema;
    }

    /**
     * 复制材质：复制 shader / defines / features / 当前 uniform 值，贴图按引用共享，
     * 渲染状态与裁剪平面一并复制。变体拥有独立 UBO / BindGroup，不拥有贴图。
     */
    public override clone(): ShaderMaterial {
        const variant = new ShaderMaterial({
            name: this.name,
            vertexShader: this._vertexShader,
            fragmentShader: this._fragmentShader,
            defines: this._defines.slice(),
            uniforms: this._createCloneUniformSchema(),
            textures: this._createCloneTextureSchema(),
            features: {
                vertex: { ...this._features.vertex },
                fragment: { ...this._features.fragment },
            },
            albedoColor: new Color3(this._albedoColor.r, this._albedoColor.g, this._albedoColor.b),
            albedoColorSpace: this._albedoColorSpace,
            opacity: this._opacity,
            transparent: this._transparent,
            depthWriteEnabled: this._depthWriteEnabled,
            blendMode: this._blendMode,
            colorWrite: this._colorWrite,
            depthCompare: this._depthCompare,
            stencilMode: this._stencilMode,
            stencilReference: this._stencilReference,
            side: this._side,
            instanceColorAlpha: this._instanceColorAlpha,
            vertexColors: this._features.vertex.vertexColors,
            vertexColorAlpha: this._vertexColorAlpha,
            clipPlanes: this._clipPlanes,
            localClipPlanes: this._localClipPlanes,
            clipIntersection: this._clipIntersection,
            clipEpsilon: this._clipEpsilon,
            shadow: this._shadowSource ? {
                vertexShader: this._shadowSource.vertexShader,
                fragmentShader: this._shadowSource.fragmentShader,
                defines: this._shadowSource.defines.slice(),
            } : undefined,
        });
        variant._uniformWriter = new MaterialUniformWriter(
            variant._compiledResources.uniforms,
            new Uint8Array(this._uniformWriter.data)
        );
        variant.blend = this.blend;
        variant.fogEnabled = this._fogEnabled;
        variant.renderOrder = this.renderOrder;
        variant.enabled = this.enabled;
        return variant;
    }

    /** ShaderMaterial 不支持 `MaterialExtension`，固定返回空列表。 */
    public override get extensionNames(): ReadonlyArray<string> {
        return [];
    }

    /**
     * ShaderMaterial 不支持叠加 `MaterialExtension`；调用会告警并返回 `null`。
     */
    public override addExtension<TState = unknown>(extension: MaterialExtension<TState>): MaterialExtensionHandle<TState> | null {
        console.warn(
            `[ShaderMaterial] 材质 "${this.name}" 不支持 MaterialExtension` +
            `（收到扩展 "${extension?.name ?? String(extension)}"），已忽略`
        );
        return null;
    }

    /** ShaderMaterial 不支持 `MaterialExtension`，始终返回 `false`。 */
    public override removeExtension(name: string): boolean {
        void name;
        return false;
    }

    /** ShaderMaterial 不支持 `MaterialExtension`，始终返回 `null`。 */
    public override getExtension<TState = unknown>(name: string): MaterialExtensionHandle<TState> | null {
        void name;
        return null;
    }

    public override destroy(): void {
        if (this._shaderUboRes) {
            ResourceManager.instance.release(this._shaderUboRes);
            this._shaderUboRes = null;
        }
        for (const resource of this._shaderSamplerRes.values()) {
            ResourceManager.instance.release(resource);
        }
        this._shaderSamplerRes.clear();
        this._textureValues.clear();
        super.destroy();
    }
}
