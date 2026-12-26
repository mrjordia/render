import type { AbstractTexture } from '../texture/abstract-texture';
import type { Nullable } from '../util/nullable';
import type {
    MaterialFragmentHookName,
    MaterialVertexHookName,
} from './material-hooks';
import type {
    MaterialTextureSchema,
    MaterialUniformInput,
    MaterialUniformSchema,
} from './material-schema';
import type { AbstractMeshMaterial } from './abstract-mesh-material';

/** 扩展 WGSL 前置代码在内置 shader 模板中的占位符键（内部实现约定）。 */
export const MATERIAL_EXTENSION_WGSL_PLACEHOLDER_KEY = 'materialExtensionWgsl';

/** 扩展 uniform 参数 UBO 的 WGSL 结构体名。 */
export const MATERIAL_EXTENSION_UBO_STRUCT_NAME = 'MaterialExtensionParams';

/** 扩展 uniform 参数 UBO 的 WGSL 变量名（钩子代码以 `materialExtensionParams.<field>` 访问）。 */
export const MATERIAL_EXTENSION_UBO_VARIABLE_NAME = 'materialExtensionParams';

/**
 * 未声明自定义采样器的扩展贴图使用的默认共享采样器变量名（binding 1，由内置 shader chunk 声明）。
 */
export const MATERIAL_EXTENSION_DEFAULT_SAMPLER_NAME = 'textureSampler';

/**
 * 材质扩展生命周期上下文。
 * @group 材质
 */
export interface MaterialExtensionLifecycleContext {
    /** 挂载 / 克隆该扩展的材质 */
    readonly material: AbstractMeshMaterial;
}

/**
 * 材质扩展定义（挂载到 `MeshBasicMaterial` / `MeshLambertMaterial` / `MeshStandardMaterial`）。
 *
 * @remarks
 * 定义对象在 `addExtension()` 后视为**不可变**；修改 `globals` / 钩子代码 / defines / schema
 * 需要移除后重新添加。每材质的运行时状态（uniform 值、贴图引用、自定义 state）由引擎维护。
 *
 * 命名与资源约定（冻结）：
 * - `name` 在单个材质内唯一；非法字符在生成 WGSL 标识符时归一化为 `_`，归一化后冲突的扩展会被拒绝；
 * - `uniforms` 字段名与 `textures` 贴图名在材质内全局唯一，多个扩展不得重名（冲突时拒绝新扩展）；
 * - 钩子代码以函数体形式提供（需自行 `return`），参数名由 `MATERIAL_HOOKS[hookName].paramName` 定义，
 *   引擎包装为唯一函数名 `ext_<safeName>_<hookName>`；
 * - 生成的 WGSL 绑定：
 *   - uniform UBO 位于 group 3 binding 8，结构体 `MaterialExtensionParams`，变量 `materialExtensionParams`，
 *     字段按声明的 `uniforms` schema 命名；
 *   - 自定义贴图位于 binding 9..12，变量名 = 贴图名；声明自定义采样器时采样器变量 = `<贴图名>Sampler`
 *     （binding 13..16），否则使用默认采样器变量 `textureSampler`（binding 1）；
 *     未声明采样器时不会自动使用 `texture.getSampler()`，该行为保留为后续可选增强；
 *     内置材质自身的贴图采样器使用 binding 17..22、24（emissive），与扩展槽位互不冲突；
 * - `globals` 代码中定义的函数 / 常量名由扩展作者负责避免与引擎符号及其他扩展冲突；
 * - 扩展钩子函数按 `priority` 升序执行（数值越小越先执行），相同优先级按注册顺序；
 * - 顶点位移与片元 discard 不会改变 `ShadowPass` 投影几何与 CPU 射线拾取；
 *   `MaterialExtension` 不提供阴影覆盖（需要匹配阴影时请使用 `ShaderMaterial.shadow`）。
 *
 * @typeParam TState 可选每材质状态类型（通过 `createState` 创建、`cloneState` 复制）
 * @group 材质
 */
export interface MaterialExtension<TState = unknown> {
    /** 扩展名称（单材质内唯一，用于 `getExtension` / `removeExtension`） */
    readonly name: string;
    /** 执行优先级（默认 0；数值越小越先执行） */
    readonly priority?: number;
    /** 额外 shader define（存在性开关，必须是合法 WGSL/预处理器标识符） */
    readonly defines?: readonly string[];
    /** 扩展 uniform 声明（合并写入 group 3 binding 8 的独立 UBO） */
    readonly uniforms?: MaterialUniformSchema;
    /** 扩展自定义贴图声明（最多 4 个，binding 9..12；自定义采样器 binding 13..16） */
    readonly textures?: MaterialTextureSchema;
    /** 扩展辅助 WGSL 代码（辅助函数 / 常量 / 结构体；插入在钩子函数之前） */
    readonly globals?: string;
    /**
     * 顶点钩子实现（键为 {@link MaterialVertexHookName}，值为函数体 WGSL）。
     * 当前材质不支持的钩子会告警并忽略。
     */
    readonly vertex?: Partial<Record<MaterialVertexHookName, string>>;
    /**
     * 片元钩子实现（键为 {@link MaterialFragmentHookName}，值为函数体 WGSL）。
     * 当前材质不支持的钩子会告警并忽略。
     */
    readonly fragment?: Partial<Record<MaterialFragmentHookName, string>>;
    /** 创建每材质独立状态（可选；省略时 state 为 undefined） */
    createState?: () => TState;
    /** 克隆扩展状态（可选；省略时克隆材质与源材质共享同一 state 引用） */
    cloneState?: (state: TState) => TState;
    /** 扩展成功挂载回调（克隆材质时对新材质同样触发） */
    onAttach?: (state: TState, context: MaterialExtensionLifecycleContext) => void;
    /** 扩展移除 / 材质销毁前回调 */
    onDetach?: (state: TState, context: MaterialExtensionLifecycleContext) => void;
}

/**
 * 已挂载扩展的操作句柄（用于更新扩展 uniform / 贴图与移除扩展）。
 *
 * @remarks
 * 句柄由 `AbstractMeshMaterial.addExtension()` 返回，也可通过 `getExtension(name)` 获取；
 * 扩展被移除后 `setUniform` / `getUniform` / `setTexture` / `getTexture` 会抛错，
 * `remove()` 返回 `false`。
 * @typeParam TState 扩展自定义状态类型
 * @group 材质
 */
export interface MaterialExtensionHandle<TState = unknown> {
    /** 扩展名称 */
    readonly name: string;
    /** 实际生效的优先级（未指定时为 0） */
    readonly priority: number;
    /** 每材质扩展状态（未提供 `createState` 时为 undefined） */
    readonly state: TState | undefined;
    /** 更新扩展 uniform 字段（写入 CPU 缓冲并在已创建 GPU 缓冲时立即上传） */
    setUniform(name: string, value: MaterialUniformInput): this;
    /** 读取扩展 uniform 字段当前值（按 {@link MaterialUniformInput} 布局读取） */
    getUniform(name: string): number | number[];
    /** 替换扩展贴图（仅失效 BindGroup；贴图归调用方所有，不由材质销毁） */
    setTexture(name: string, texture: Nullable<AbstractTexture>): this;
    /** 读取扩展贴图当前引用（未设置时为 null） */
    getTexture(name: string): Nullable<AbstractTexture>;
    /** 从材质移除该扩展（等价于 `material.removeExtension(name)`） */
    remove(): boolean;
}

/** 扩展名称归一化为合法 WGSL 标识符片段：非标识符字符替换为 `_`，数字开头补 `_`。 */
export function sanitizeMaterialExtensionName(name: string): string {
    let safe = name.replace(/[^A-Za-z0-9_]/g, '_');
    if (safe.length === 0) safe = 'ext';
    if (/^[0-9]/.test(safe)) safe = `_${safe}`;
    return safe;
}

/**
 * 生成扩展钩子包装函数名（`ext_<safeName>_<hookName>`）。
 * @group 材质
 */
export function getMaterialExtensionHookFunctionName(safeName: string, hook: string): string {
    return `ext_${safeName}_${hook}`;
}
