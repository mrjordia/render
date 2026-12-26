/**
 * 材质扩展钩子名称（冻结契约，与 `MaterialExtension` 及内置 WGSL 模板一致）。
 * @group 材质
 */
export type MaterialVertexHookName =
    | 'vertexPosition'
    | 'vertexNormal'
    | 'vertexWorldPosition';

/**
 * 材质扩展片元钩子名称（冻结契约）。
 * @group 材质
 */
export type MaterialFragmentHookName =
    | 'fragmentAlbedo'
    | 'fragmentNormal'
    | 'fragmentSurface'
    | 'fragmentAfterLit'
    | 'fragmentBeforeOutput';

/**
 * 全部材质扩展钩子名称。
 * @group 材质
 */
export type MaterialHookName = MaterialVertexHookName | MaterialFragmentHookName;

/**
 * 内置网格材质类别（用于钩子支持矩阵）。
 * @group 材质
 */
export type MaterialHookMaterialKind = 'basic' | 'lambert' | 'standard';

/**
 * 单个材质扩展钩子的契约描述。
 * @group 材质
 */
export interface MaterialHookContract {
    /** 钩子名称 */
    readonly name: MaterialHookName;
    /** 启用该钩子时由材质生成的 define 名（内置 shader 中通过 `#ifdef` 判断） */
    readonly define: string;
    /** 内置 shader 调用的组合函数名（扩展组合器需生成同名函数） */
    readonly functionName: string;
    /** 组合函数的 WGSL 签名 */
    readonly wgslSignature: string;
    /** 钩子函数参数名（扩展钩子函数体可直接引用） */
    readonly paramName: string;
    /** 钩子函数参数类型 */
    readonly paramType: 'vec3f' | 'vec4f';
    /** 钩子函数返回类型 */
    readonly returnType: 'vec3f' | 'vec4f';
    /** 输入 / 输出所在空间与颜色空间说明 */
    readonly space: string;
    /** 支持该钩子的内置材质 */
    readonly materials: readonly MaterialHookMaterialKind[];
    /** 语义、可访问数据与限制说明 */
    readonly description: string;
}

/**
 * 材质扩展钩子契约表（冻结）。
 *
 * @remarks
 * 内置 `basic` / `lambert` / `standard` WGSL 模板在约定位置通过 `#ifdef <define>` 条件调用
 * `<functionName>`；未启用任何扩展时这些块会被预处理器移除，不产生额外函数调用。
 *
 * `MaterialExtension` 组合器启用某钩子时负责：
 * 1. 生成与 {@link MaterialHookContract.wgslSignature} 匹配的组合函数 `<functionName>`，
 *    在该函数内部按扩展优先级依次调用各扩展的钩子实现；
 * 2. 将 {@link MaterialHookContract.define} 加入 shader define 集合；
 * 3. 保证组合函数可访问扩展声明的 uniform / 贴图绑定（binding 8..16）。
 *
 * 钩子函数只允许修改约定参数并返回；不得读写引擎私有全局状态或依赖未声明的绑定。
 * 顶点位移 / 片元 discard 不会改变 `ShadowPass` 的投影几何与基于 CPU 几何的射线拾取。
 * @group 材质
 */
export const MATERIAL_HOOKS: Readonly<Record<MaterialHookName, MaterialHookContract>> = Object.freeze({
    vertexPosition: {
        name: 'vertexPosition',
        define: 'MATERIAL_HOOK_VERTEX_POSITION',
        functionName: 'materialHookVertexPosition',
        wgslSignature: 'fn (localPos: vec3f) -> vec3f',
        paramName: 'localPos',
        paramType: 'vec3f',
        returnType: 'vec3f',
        space: '模型空间（蒙皮后、实例 / 世界矩阵前）；线性坐标',
        materials: ['basic', 'lambert', 'standard'],
        description:
            '修改蒙皮后的局部顶点位置（顶点动画 / 波形 / 弯曲等）。输入输出均为 vec3f，'
            + '返回值参与后续实例矩阵、世界矩阵与投影计算；本地裁剪使用的 positionObject 也基于修改后的位置。'
            + '禁止返回非有限值或在无实例化的材质中假设实例矩阵存在。',
    },
    vertexNormal: {
        name: 'vertexNormal',
        define: 'MATERIAL_HOOK_VERTEX_NORMAL',
        functionName: 'materialHookVertexNormal',
        wgslSignature: 'fn (localNormal: vec3f) -> vec3f',
        paramName: 'localNormal',
        paramType: 'vec3f',
        returnType: 'vec3f',
        space: '模型空间（蒙皮后、法线矩阵前）；方向向量',
        materials: ['lambert', 'standard'],
        description:
            '修改蒙皮后的局部法线。输出会经法线矩阵变换并在写入顶点输出前归一化；'
            + '在 standard 材质中修改后的世界法线会参与切线正交化。避免返回零向量。',
    },
    vertexWorldPosition: {
        name: 'vertexWorldPosition',
        define: 'MATERIAL_HOOK_VERTEX_WORLD_POSITION',
        functionName: 'materialHookVertexWorldPosition',
        wgslSignature: 'fn (worldPos: vec3f) -> vec3f',
        paramName: 'worldPos',
        paramType: 'vec3f',
        returnType: 'vec3f',
        space: '世界空间（实例 / 世界矩阵后、投影前）；线性坐标',
        materials: ['basic', 'lambert', 'standard'],
        description:
            '修改已变换到世界空间的顶点位置。返回值用于 view-projection 投影、positionWorld 输出（雾 / 世界空间裁剪 / 扩展读取）；'
            + '不改变本地裁剪使用的 positionObject。w 分量固定为 1，禁止返回非有限值。',
    },
    fragmentAlbedo: {
        name: 'fragmentAlbedo',
        define: 'MATERIAL_HOOK_FRAGMENT_ALBEDO',
        functionName: 'materialHookFragmentAlbedo',
        wgslSignature: 'fn (albedo: vec3f) -> vec3f',
        paramName: 'albedo',
        paramType: 'vec3f',
        returnType: 'vec3f',
        space: '线性 sRGB 颜色空间；base albedo（光照前）',
        materials: ['basic', 'lambert', 'standard'],
        description:
            '内置贴图采样 / sRGB 解码、材质 albedoColor、实例色与顶点色全部合成后、光照（或 basic 的雾）前修改基础 albedo。'
            + 'basic / lambert / standard 已把实例色 / 顶点色提前并入 albedo，因此三种材质语义一致。'
            + '不修改 alpha；alpha 修改请使用 fragmentBeforeOutput。',
    },
    fragmentNormal: {
        name: 'fragmentNormal',
        define: 'MATERIAL_HOOK_FRAGMENT_NORMAL',
        functionName: 'materialHookFragmentNormal',
        wgslSignature: 'fn (normalWorld: vec3f) -> vec3f',
        paramName: 'normalWorld',
        paramType: 'vec3f',
        returnType: 'vec3f',
        space: '世界空间；方向向量',
        materials: ['lambert', 'standard'],
        description:
            '在法线贴图（standard）与双面背面翻转之后、光照计算之前修改世界空间法线；'
            + '引擎会对返回值做归一化，避免返回零向量。',
    },
    fragmentSurface: {
        name: 'fragmentSurface',
        define: 'MATERIAL_HOOK_FRAGMENT_SURFACE',
        functionName: 'materialHookFragmentSurface',
        wgslSignature: 'fn (surface: vec3f) -> vec3f',
        paramName: 'surface',
        paramType: 'vec3f',
        returnType: 'vec3f',
        space: 'PBR 表面参数；x=metallic，y=roughness，z=ao（线性标量）',
        materials: ['standard'],
        description:
            '在 metallicRoughness / AO 贴图采样之后、光照计算之前修改 PBR 表面参数。'
            + '返回值直接进入后续 GGX / IBL 计算，引擎不做额外钳制；'
            + '通常保持 metallic ∈ [0,1]、roughness > 0、ao ∈ [0,1]。',
    },
    fragmentAfterLit: {
        name: 'fragmentAfterLit',
        define: 'MATERIAL_HOOK_FRAGMENT_AFTER_LIT',
        functionName: 'materialHookFragmentAfterLit',
        wgslSignature: 'fn (color: vec3f) -> vec3f',
        paramName: 'color',
        paramType: 'vec3f',
        returnType: 'vec3f',
        space: '线性 sRGB 颜色空间；内置光照结果（雾与 finalizeColor 前）',
        materials: ['basic', 'lambert', 'standard'],
        description:
            '在内置直接光 / 环境光 / IBL / lightmap / emissive（basic、lambert 为 albedo / 漫反射合成结果）之后、'
            + '雾与色调映射前修改线性颜色，适合自发光、边缘光、风格化叠加。'
            + '在 standard 中 IBL 与 AO 已包含在该结果内；不修改 alpha。',
    },
    fragmentBeforeOutput: {
        name: 'fragmentBeforeOutput',
        define: 'MATERIAL_HOOK_FRAGMENT_BEFORE_OUTPUT',
        functionName: 'materialHookFragmentBeforeOutput',
        wgslSignature: 'fn (output: vec4f) -> vec4f',
        paramName: 'output',
        paramType: 'vec4f',
        returnType: 'vec4f',
        space: '最终输出空间（雾与 finalizeColor 之后；HDR 为线性 HDR，LDR / 直出时已做色调映射及可能的 sRGB 编码）',
        materials: ['basic', 'lambert', 'standard'],
        description:
            '在最终 `return` 之前修改输出 vec4f，适用于 alpha 修改、discard（溶解 / 裁剪）与最终输出空间调整。'
            + '由于已过 finalizeColor，修改 RGB 时需自行考虑当前视口颜色管理（HDR / LDR 编码差异）；'
            + '返回值必须为有限值。',
    },
});

/** 全部钩子名称（固定顺序：顶点钩子 → 片元钩子）。 */
export const MATERIAL_HOOK_NAMES: readonly MaterialHookName[] = Object.freeze([
    'vertexPosition',
    'vertexNormal',
    'vertexWorldPosition',
    'fragmentAlbedo',
    'fragmentNormal',
    'fragmentSurface',
    'fragmentAfterLit',
    'fragmentBeforeOutput',
]);

/** 顶点钩子名称列表。 */
export const MATERIAL_VERTEX_HOOK_NAMES: readonly MaterialVertexHookName[] = Object.freeze([
    'vertexPosition',
    'vertexNormal',
    'vertexWorldPosition',
]);

/** 片元钩子名称列表。 */
export const MATERIAL_FRAGMENT_HOOK_NAMES: readonly MaterialFragmentHookName[] = Object.freeze([
    'fragmentAlbedo',
    'fragmentNormal',
    'fragmentSurface',
    'fragmentAfterLit',
    'fragmentBeforeOutput',
]);
