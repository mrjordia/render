/**
 * 代数图元类型标识（与底层存储长度/语义对应，用于泛型运算分发）。
 * @group 常量
 */
export enum ALGEBRA_PRIMITIVE_TYPE {
    VECTOR2, VECTOR3, VECTOR4, AABB, COLOR3, COLOR4, FRUSTUM, MATRIX33, MATRIX44, PLANE, QUATERNION, SPHERE,
}

/**
 * 渲染/纹理格式常量（当前仅深度 32 位浮点）。
 * @group 常量
 */
export enum FORMAT {
    DEPTH_32_FLOAT = "depth32float",
}

/**
 * 缓冲用途类型（当前仅 Uniform）。
 * @group 常量
 */
export enum BUFFER_TYPE {
    UNIFORM = "uniform",
}

/**
 * 组件类型标识（Ecs 中用于区分组件类别与检索）。
 * @group 常量
 */
export enum COMPONENT_TYPE {
    TRANSFORM, MESH, POINTS, CAMERA, LIGHT, SKELETON, ANIMATION,
    MORPH, BONE_ATTACHMENT,
    /**
     * 实例化网格批次。
     * 几何体（模型资产）与材质共享，每个实例的矩阵/颜色由组件侧的实例缓冲持有；
     * 暂不支持与骨骼动画同时使用（单 ObjectData 只能绑定一份骨骼调色板）。
     */
    INSTANCED_MESH,
    /** 粒子发射器（一个实体 = 一个发射器 = 一次 draw） */
    PARTICLE,
    /** GPU 粒子发射器（固定池连续发射，ComputePass 每帧更新实例缓冲） */
    PARTICLE_GPU,
    /** CPU 网格粒子（实例化网格 + 粒子模拟） */
    PARTICLE_MESH,
    /** GPGPU 计算作业（携带一个 GpgpuRunner，由 GpgpuSystem/GpgpuPass 每帧驱动） */
    GPGPU,
    /**
     * 裁剪封口（剖切截面填充）。
     * 组件会为目标网格自动生成 mask（背面写模板）与 cap（模板相等填充）两趟绘制。
     */
    CLIP_CAP,
    /**
     * LOD 网格：同一实体持有多个（几何体 + 材质 + 距离上界）级别，
     * 渲染时按视图空间 Z 自动选级。
     *
     * 级别是**每视口派生值**：`selectLOD(viewZ)` 与随后的 getter 读取必须成对发生。
     */
    LOD_MESH,
    /**
     * 动态反射探针：组件位置作为捕获点，运行时将所在场景渲染到可渲染 cube 纹理。
     */
    REFLECTION_PROBE,
    /**
     * 音频声源：挂在实体上，按实体世界坐标播放 2D / 3D 音频。
     */
    AUDIO_SOURCE,
    /**
     * 音频监听器：通常挂在相机实体上，把实体世界位姿同步到 `AudioContext.listener`。
     *
     * @remarks
     * 单个 AudioContext 只有全局唯一的监听器，多监听器场景只允许一个生效。
     */
    AUDIO_LISTENER,
}

/**
 * 面剔除模式：剔除正面 / 剔除背面 / 不剔除（双面）。
 * @group 常量
 */
export enum CULL_MODE {
    FRONT = 'front',
    BACK = 'back',
    NONE = 'none'
}

/**
 * alpha 处理模式（预乘 / 不透明）。
 * @group 常量
 */
export enum ALPHA_MODE {
    PREMULTIPLIED = 'premultiplied',
    OPAQUE = 'opaque'
}

/**
 * 材质混合模式（仅在 `material.blend = true` 时生效）。
 * - ALPHA：标准 src-alpha / one-minus-src-alpha
 * - ADDITIVE：src=one / dst=one（适合火花、光效，且不受逐粒子排序影响）
 * - PREMULTIPLIED：src=one / dst=one-minus-src-alpha（贴图已预乘 alpha）
 */
export enum BLEND_MODE {
    ALPHA = 'alpha',
    ADDITIVE = 'additive',
    PREMULTIPLIED = 'premultiplied',
}

/**
 * 雾类型。
 *
 * 数值会写入雾 UBO 的 `params.w`，着色器按 0/1/2 分支：
 *  - LINEAR：按 near/far 线性插值
 *  - EXPONENTIAL：FogExp2，`1 - exp(-(density·d)²)`（默认指数形式）
 *  - EXPONENTIAL_CLASSIC：经典指数，`1 - exp(-density·d)`
 */
export enum FOG_TYPE {
    LINEAR = 0,
    EXPONENTIAL = 1,
    EXPONENTIAL_CLASSIC = 2,
}

/**
 * 索引缓冲的整数格式（16 位 / 32 位无符号）。
 * @group 常量
 */
export enum INDEX_FORMAT {
    UINT16 = 'uint16',
    UINT32 = 'uint32'
}

/**
 * 网格材质的渲染面朝向（映射自 {@link CULL_MODE}）。
 * @group 常量
 */
export enum MESH_MATERIAL_SIDE {
    FRONT = CULL_MODE.FRONT,
    BACK = CULL_MODE.BACK,
    DOUBLE = CULL_MODE.NONE
}
/**
 * 内建系统的执行优先级（数值越大越晚执行）；同一帧内按此顺序遍历系统。
 * @group 常量
 */
export enum SYSTEM_PRIORITY {
    /** 在 TRANSFORM 之前：属性动画写入 Transform 后同帧计算世界矩阵 */
    ANIMATION = 500,
    RENDER = 5000,
    TRANSFORM = 1000,
    /** 在 Transform 之后、渲染之前：读取骨骼世界矩阵同步挂点 */
    ATTACHMENT = 2500,
    CAMERA = 3000,
    LIGHT = 4000,
    /** 在 Transform/Attachment/Light 之后、Render 之前：读取当前帧姿态并提交粒子数据 */
    PARTICLE = 4500,
    /** 在粒子之后、Render 之前：推进 GPGPU 作业（uniform 打包、回读请求入队） */
    GPGPU = 4900,
    /** 在 Transform 之后、Render 之前：同步裁剪封口面片（依赖世界矩阵与目标包围体） */
    CLIP_CAP = 4800,
    /** 在 Transform / Camera 之后、Render 之前：同步音频监听器与空间声源，推进音频播放 */
    AUDIO = 4600,
}

/**
 * 系统类型标识（字符串，便于调试与序列化）。
 * @group 常量
 */
export enum SYSTEM_TYPE {
    RENDER = 'render',
    CAMERA = 'camera',
    TRANSFORM = 'transform',
    LIGHT = 'light',
    ANIMATION = 'animation',
    ATTACHMENT = 'attachment',
    PARTICLE = 'particle',
    GPGPU = 'gpgpu',
    CLIP_CAP = 'clip-cap',
    AUDIO = 'audio',
}

/**
 * GPU 功耗偏好（对应 `requestAdapter` 的 `powerPreference`）。
 * @group 常量
 */
export enum GPU_POWER_PREFERENCE {
    HIGH_PERFORMANCE = "high-performance",
    LOW_POWER = "low-power"
}

/**
 * 唯一 ID 生成模式（性能优先 / 平衡）。
 * @group 常量
 */
export enum UUID_MODE {
    PERFORMANCE = 'performance',
    BALANCED = 'balanced'
}

/**
 * 附件加载操作（进入 RenderPass 时保留或清空）。
 * @group 常量
 */
export enum ATTACHMENT_LOAD_OP {
    LOAD = 'load',
    CLEAR = 'clear',
}

/**
 * 附件存储操作（离开 RenderPass 时保留或丢弃）。
 * @group 常量
 */
export enum ATTACHMENT_STORE_OP {
    STORE = 'store',
    DISCARD = 'discard',
}

/**
 * WGSL 着色器入口函数名约定（顶点 / 片元 / 计算）。
 * @group 常量
 */
export enum ENTRY_POINT {
    VERTEX = 'vertexMain',
    FRAGMENT = 'fragmentMain',
    COMPUTE = 'computeMain'
}

/**
 * 深度比较函数（值与 WebGPU `GPUCompareFunction` 一致）。
 * @group 常量
 */
export enum DEPTH_COMPARE_MODE {
    NEVER = 'never',
    LESS = 'less',
    EQUAL = 'equal',
    LESS_EQUAL = 'less-equal',
    GREATER = 'greater',
    NOT_EQUAL = 'not-equal',
    GREATER_EQUAL = 'greater-equal',
    ALWAYS = 'always'
}

/** 模板比较函数（值与 WebGPU `GPUCompareFunction` 保持一致） */
export enum STENCIL_COMPARE {
    NEVER = 'never',
    LESS = 'less',
    EQUAL = 'equal',
    LESS_EQUAL = 'less-equal',
    GREATER = 'greater',
    NOT_EQUAL = 'not-equal',
    GREATER_EQUAL = 'greater-equal',
    ALWAYS = 'always'
}

/** 模板操作（值与 WebGPU `GPUStencilOperation` 保持一致） */
export enum STENCIL_OP {
    KEEP = 'keep',
    ZERO = 'zero',
    REPLACE = 'replace',
    INVERT = 'invert',
    INCREMENT_CLAMP = 'increment-clamp',
    DECREMENT_CLAMP = 'decrement-clamp',
    INCREMENT_WRAP = 'increment-wrap',
    DECREMENT_WRAP = 'decrement-wrap'
}

/**
 * 语义化模板模式（会进入管线特征签名）。
 *
 * 参考值（stencil reference）是 **动态状态**，通过 `RenderPassEncoder.setStencilReference`
 * 按 draw 设置（`material.stencilReference`），不产生管线变体。
 *
 * 采用语义化枚举而不是开放 compare/ops，是为了把管线变体数量控制在有限集合内；
 * 需要新语义时在此枚举追加，并在 `resolveStencilState` 中定义对应状态。
 */
export enum STENCIL_PASS_MODE {
    /** 关闭（默认）：compare=always，所有操作 keep，写掩码 0（等价于未启用模板） */
    NONE = 'none',
    /** 写入遮罩：always + replace，写掩码 0xFF（封口 mask 趟 / 遮罩写入） */
    MASK_WRITE = 'mask-write',
    /** 引用值相等才通过：equal + keep，只读（封口填充 / 遮罩内绘制） */
    TEST_EQUAL = 'test-equal',
    /** 引用值不等才通过：not-equal + keep，只读（遮罩外绘制 / portal） */
    TEST_NOT_EQUAL = 'test-not-equal'
}

/**
 * 灯光类型（数值写入灯光 UBO，供着色器分支）。
 * @group 常量
 */
export enum LIGHT_TYPE {
    /** 环境光（无位置/方向，全局常亮） */
    AMBIENT = 0,
    /** 平行光（方向光，如太阳） */
    DIRECTIONAL = 1,
    /** 点光源（全向，按距离衰减） */
    POINT = 2,
    /** 聚光灯（带内外锥角） */
    SPOT = 3
}

/**
 * 渲染 Pass 的提交优先级（数值越大越晚执行）。
 * @group 常量
 */
export enum PASS_PRIORITY {
    CLEAR = 0,
    /** GPGPU 作业入队（早于粒子 compute，保证"通用计算产出 → 粒子消费"的顺序） */
    GPGPU = 20,
    /** 在阴影/几何之前提交 GPU 计算（粒子模拟等） */
    COMPUTE = 25,
    SHADOW = 50,
    /** 天空盒：清屏之后、几何之前（`depthWrite = false`，几何随后覆盖） */
    SKYBOX = 60,
    /**
     * 动态反射探针捕获：早于主几何，复用阴影与环境数据；
     * 捕获与 mip 链均作为离线块先于普通视口绘制提交。
     */
    REFLECTION = 70,
    GEOMETRY = 100,
    LIGHTING = 200,
    POST_PROCESS = 300,
    COPY_SCREEN = 400,
    FINAL = 500,
}

/** 单帧最大灯光数（编入 WGSL 与 UBO 布局，属编译期上限）。 */
export const MAX_LIGHTS = 8;

/** 可投射阴影的最大灯光数。 */
export const MAX_SHADOW_CAST_LIGHTS = 4;
/** 阴影 cube 贴图的面数（固定 6）。 */
export const MAX_SHADOW_CUBE_FACES = 6;
/** 级联阴影的最大级数。 */
export const MAX_SHADOW_CASCADES = 4;
/** 阴影纹理层数上限（投射灯数 × 每灯面数）。 */
export const MAX_SHADOW_TEXTURE_LAYERS = MAX_SHADOW_CAST_LIGHTS * MAX_SHADOW_CUBE_FACES;

/**
 * 资源类型标识（GPU 资源与部分 CPU 资源，供 ResourceManager 分类管理）。
 * @group 常量
 */
export enum RESOURCE_TYPE {
    BUFFER = 'buffer',
    TEXTURE = 'texture',
    SAMPLER = 'sampler',
    PIPELINE_LAYOUT = 'pipelineLayout',
    RENDER_PIPELINE = 'renderPipeline',
    COMPUTE_PIPELINE = 'computePipeline',
    BIND_GROUP_LAYOUT = 'bindGroupLayout',
    /** 骨架（CPU 资源，可复用于多个蒙皮实例） */
    SKELETON = 'skeleton',
    /** 动画剪辑（CPU 资源，可复用于多个动画实例） */
    ANIMATION_CLIP = 'animationClip',
    /** 模型资源（glTF/GLB 解析结果及其实例化模板） */
    MODEL = 'model',
}

/**
 * 各渲染 Pass 的名称约定。
 * @group 常量
 */
export enum PASS_NAME {
    CLEAR = 'ClearPass',
    GPGPU = 'GpgpuPass',
    COMPUTE = 'ComputePass',
    SHADOW = 'ShadowPass',
    SKYBOX = 'SkyboxPass',
    REFLECTION = 'ReflectionProbePass',
    GEOMETRY = 'GeometryPass',
    POST_PROCESS = 'PostProcessPass',
    COPY_TO_SCREEN = 'CopyToScreenPass',
    PRESENT = 'PresentPass',
    OUTPUT = 'OutputPass',
    FINAL_BUILD = 'FinalBuildPass'
}

/** 循环安全上限（用于防止异常情况下死循环）。 */
export const SAFE_LOOP = 500;

/**
 * 材质相关 BindGroup 的组索引（与 WGSL `@group` 一致）。
 *
 * @remarks
 * 材质绑定固定使用 {@link MATERIAL_BIND_GROUP_INDEX.MATERIAL}（group 3）。
 * WebGPU 默认 `maxBindGroups = 4` 已被 camera / light / transform / material 用满，
 * `MaterialExtension`、`ShaderMaterial` 与低层自定义材质均**不得**新增 bind group。
 *
 * group 3 内的 binding 槽位契约（冻结；扩展 / 自定义材质须遵守）：
 * - `0`：材质 UBO（544B，布局见 {@link UNIFORM_BUFFER_SIZE} 与 `material/clip-plane.ts`）；
 * - `1`：默认共享采样器；
 * - `2..7`：引擎内置贴图槽（albedo=2、normal=3、metallicRoughness=4、ao=5、reflection cube=6、lightmap=7）；
 *   各内置材质只声明实际使用的槽位；
 * - `8`：扩展 / 自定义材质参数 UBO（独立绑定，不占用 544B 材质 UBO 的预留区）；
 * - `9..12`：自定义贴图槽（最多 4 个，2D / cube，按声明顺序分配）；未声明槽位不进入布局，
 *   缺失贴图回退默认空纹理；
 * - `13..16`：自定义采样器槽（最多 4 个，与自定义贴图槽一一对应）；省略时回退 binding 1 的默认采样器；
 * - `17..22`：内置贴图采样器槽（引擎内部使用：albedo / normal / metallicRoughness / ao / reflection / lightmap）；
 *   材质作者不得占用；
 * - `23`：内置 emissive 2D 贴图槽（引擎内部使用，材质作者不得占用）；
 * - `24`：内置 emissive 采样器槽（引擎内部使用，材质作者不得占用）；
 * - `25+`：预留给引擎，材质作者不得占用。
 *
 * 槽位数量按 WebGPU 默认限制（每阶段 uniform buffer 12、采样纹理 16、采样器 16）核算；
 * 新增槽位前必须重新核算各 shader 阶段的资源总数。
 * @group 常量
 */
export enum MATERIAL_BIND_GROUP_INDEX {
    CAMERA = 0,
    LIGHT = 1,
    TRANSFORM = 2,
    MATERIAL = 3,
}

/**
 * 材质 BindGroup（group 3）内的冻结 binding 槽位编号。
 *
 * @remarks
 * 与 {@link MATERIAL_BIND_GROUP_INDEX}.MATERIAL 配套使用：
 * - `MATERIAL_UBO`：内置材质 UBO；
 * - `DEFAULT_SAMPLER`：默认共享采样器；
 * - `BUILTIN_TEXTURE_START`..`BUILTIN_TEXTURE_END`：内置贴图槽（albedo=2 .. lightmap=7）；
 * - `EXTENSION_UBO`：扩展 / 自定义材质参数 UBO（独立于内置 544B 材质 UBO）；
 * - `CUSTOM_TEXTURE_START`：自定义贴图槽起始，最多 {@link MAX_CUSTOM_MATERIAL_TEXTURES} 个；
 * - `CUSTOM_SAMPLER_START`：自定义采样器槽起始，最多 {@link MAX_CUSTOM_MATERIAL_SAMPLERS} 个；
 * - `BUILTIN_SAMPLER_START`..`BUILTIN_SAMPLER_END`：内置贴图采样器槽（引擎内部使用，材质作者不得占用）；
 * - `BUILTIN_TEXTURE_EMISSIVE`：内置 emissive 贴图槽（引擎内部使用，材质作者不得占用）；
 * - `BUILTIN_SAMPLER_EMISSIVE`：内置 emissive 采样器槽（引擎内部使用，材质作者不得占用）；
 * - `RESERVED_START` 及以后：引擎保留，材质作者不得占用。
 * @group 常量
 */
export enum MATERIAL_BINDING_SLOT {
    MATERIAL_UBO = 0,
    DEFAULT_SAMPLER = 1,
    BUILTIN_TEXTURE_START = 2,
    BUILTIN_TEXTURE_END = 7,
    EXTENSION_UBO = 8,
    CUSTOM_TEXTURE_START = 9,
    CUSTOM_SAMPLER_START = 13,
    BUILTIN_SAMPLER_START = 17,
    BUILTIN_SAMPLER_END = 22,
    BUILTIN_TEXTURE_EMISSIVE = 23,
    BUILTIN_SAMPLER_EMISSIVE = 24,
    RESERVED_START = 25,
}

/** 材质自定义贴图槽最大数量（group 3 binding 9..12）。 */
export const MAX_CUSTOM_MATERIAL_TEXTURES = 4;

/** 材质自定义采样器槽最大数量（group 3 binding 13..16）。 */
export const MAX_CUSTOM_MATERIAL_SAMPLERS = 4;

/** 材质扩展 / 自定义参数 UBO 的字节上限（默认 4KB，缓冲大小按 16 字节对齐）。 */
export const MATERIAL_CUSTOM_UBO_MAX_BYTES = 4096;

/**
 * Transform BindGroup 内的 binding 索引。
 * @group 常量
 */
export enum TRANSFORM_BINDING_INDEX {
    TRANSFORM_MATRIX = 0,
    SKELETON_BONES = 1,
}

/** 阴影 Pass 的 BindGroup 索引 */
export enum SHADOW_BIND_GROUP_INDEX {
    LIGHT_MATRIX = 0,
    SKELETON = 1,
}

/** 阴影 Pass 的 LIGHT_MATRIX BindGroup 内 binding 索引 */
export enum SHADOW_BINDING_INDEX {
    /** 阴影矩阵动态 UBO（每投射体 256B 槽位：mvp / world / lightViewProjection） */
    MATRICES = 0,
}

/** 骨骼矩阵 BindGroup 内的 binding 索引 */
export enum SKELETON_BINDING_INDEX {
    BONES = 0,
}

/**
 * Camera BindGroup（`@group(0)`）内的 binding 索引。
 * @group 常量
 */
export enum CAMERA_BINDING_INDEX {
    VIEW_PROJECTION_MATRIX = 0,
    /**
     * 雾参数 UBO。
     * 放在 camera 组内而不是新增 bind group：默认 `maxBindGroups = 4`
     * 已被 camera/light/transform/material 用满。
     */
    FOG = 1,
    /** 输出变换 UBO：exposure / toneMapping / flags（16B） */
    OUTPUT = 2,
}

/**
 * Light/Environment BindGroup（`@group(1)`）内的 binding 索引。
 * @group 常量
 */
export enum LIGHT_BINDING_INDEX {
    LIGHTS_IN = 0,
    LIGHTS_SHADOW = 1,
    SHADOW_SAMPLER = 2,
    SHADOW_TEXTURE = 3,
    /** 环境参数 UBO（SH9 + params，160B） */
    ENVIRONMENT = 4,
    /** 预过滤镜面 cube（PMREM mip 链） */
    ENV_SPECULAR = 5,
    /** BRDF LUT（split-sum 的 DFG） */
    ENV_BRDF_LUT = 6,
    /** 环境采样器（LINEAR + CLAMP_TO_EDGE，cube 需要） */
    ENV_SAMPLER = 7,
    /**
     * 本帧实际灯数（16B UBO：`count` + 3 个保留）。
     * 片元循环用它提前 `break`，避免灯少时也付满 `MAX_LIGHTS` 次代价。
     */
    LIGHT_PARAMS = 8,
}

/**
 * `EnvironmentUniform` 字节数：`sh: array<vec4f, 9>`（144B）+ `params: vec4f`（16B）。
 *
 * `params = (intensity, specularMipCount, flags, rotation)`；
 * flags bit0 = 有 specular cube、bit1 = 有 SH9。
 */
export const ENVIRONMENT_UNIFORM_BYTES = 160;

/**
 * 材质 UBO 分配字节数。
 *
 * 544B 布局（136 floats，与 `material/clip-plane.ts` 中的常量必须严格一致）：
 *   0..15     albedo + opacity
 *   16..31    PBR 参数（metallic / roughness / reflection；basic、lambert 用 pad 占位）
 *   32..47    clipParams（世界平面数 / 本地平面数 / clipIntersection 标志 / epsilon）
 *   48..175   worldClipPlanes[8]（世界空间裁剪平面，xyz 法线 + w 常数项）
 *   176..303  localClipPlanes[8]（对象/实例批本地空间裁剪平面）
 *   304..319  lightmapIntensity / envMapIntensity / alphaTest / normalScale（float 76..79；
 *             basic、lambert 的 76、77 为保留，78 为 alphaTest，79 为保留）
 *   320..479  内置贴图 UV 变换：uvTransformA[5] + uvTransformB[5]（每槽 2×vec4f，见 `material/texture-transform.ts`）
 *   480..495  occlusionStrength（float 120）+ uvSetMask（float 121，bit0..5 贴图槽 UV 集）+ 2 个保留 float
 *   496..511  emissive：vec4f（rgb=线性 emissiveColor，a=emissiveIntensity；float 124..127）
 *   512..543  emissive 贴图 UV 变换：emissiveUvTransformA / emissiveUvTransformB（float 128..135）
 *
 * 扩展 / 自定义材质参数必须使用 group 3 的 binding 8 独立 UBO，
 * 不向本 UBO 的预留区追加字段。
 */
export const UNIFORM_BUFFER_SIZE = 544;

/** 世界空间裁剪平面配额（材质级） */
export const MAX_WORLD_CLIP_PLANES = 8;
/** 对象（实例批）本地空间裁剪平面配额（材质级） */
export const MAX_LOCAL_CLIP_PLANES = 8;

/**
 * 裁剪封口多趟绘制顺序。
 * - mask 趟（背面写模板）先于 cap 趟（模板相等填充）；
 * - 两者都位于**不透明桶**内（`sortOrder` 在混合桶之后参与比较），因此顺序为
 *   "不透明物体 → mask → cap → 透明物体"。
 */
export const CLIP_CAP_MASK_RENDER_ORDER = 1000;
/** 裁剪封口填充（cap）趟的绘制顺序（模板相等填充，紧随 mask 趟）。 */
export const CLIP_CAP_FILL_RENDER_ORDER = 1001;

/**
 * 渲染命令类型（命令队列中的操作码）。
 * @group 常量
 */
export enum RENDER_COMMAND_TYPE {
    BEGIN_RENDER_PASS = 1,
    END_RENDER_PASS = 2,
    CLEAR_DEPTH = 3,
    DRAW = 4,
    DRAW_INDEXED = 5,
    POST_BLIT = 6,
    COPY_SCREEN = 7,
    BIND_PIPELINE = 8,
    BIND_GROUP = 9,
    SET_VERTEX_BUFFER = 10,
    SET_INDEX_BUFFER = 11,
    DRAW_RAW = 12,
    DRAW_INDEXED_RAW = 13,
    SHADOW_DRAW = 14,
    /** GPU 计算分发（在所有 RenderPass 之前提交） */
    COMPUTE_DISPATCH = 15,
    /** 缓冲拷贝（回读暂存等；与 compute 一同先于渲染编码） */
    BUFFER_COPY = 16,
    /**
     * 在当前 RenderPass **内部**画一个全屏三角形。
     *
     * 与 `POST_BLIT` 的区别：不 begin/end RenderPass，只 setPipeline/bindGroup/draw(3)，
     * 因此可以安全地插在「ClearPass 开 pass」与「GeometryPass 加 draw」之间（天空盒）。
     */
    FULLSCREEN_DRAW = 17,
}

/**
 * 纹理环绕（寻址）模式。
 * @group 常量
 */
export enum TEXTURE_WRAP_MODE {
    CLAMP_TO_EDGE = "clamp-to-edge",
    REPEAT = "repeat",
    MIRROR_REPEAT = "mirror-repeat"
}

/**
 * 纹理过滤模式（最近邻 / 线性）。
 * @group 常量
 */
export enum TEXTURE_FILTER_MODE {
    NEAREST = "nearest",
    LINEAR = "linear",
}

/**
 * 纯色占位纹理类型（白色 / 品红 / 默认法线）。
 * @group 常量
 */
export enum SOLID_TEXTURE_TYPE {
    WHITE = 'white',
    MAGENTA = 'magenta',
    NORMAL_DEFAULT = 'normal-default'
}

/**
 * 着色器公共保留键（用于模板替换的宏 / 绑定占位符）。
 * @group 常量
 */
export enum SHADER_PUBLIC_RESERVE_KEY {
    BIND_GROUP_CAMERA = 'bindGroupCamera',
    BIND_GROUP_LIGHT = 'bindGroupLight',
    BIND_GROUP_TRANSFORM = 'bindGroupTransform',
    BIND_GROUP_MATERIAL = 'bindGroupMaterial',
    MAX_LIGHT_COUNT = 'maxLightCount',
    MAX_SHADOW_LIGHT_COUNT = 'maxShadowLightCount',
    LIGHT_TYPE_AMBIENT = 'lightTypeAmbient',
    LIGHT_TYPE_DIRECTIONAL = 'lightTypeDirectional',
    LIGHT_TYPE_POINT = 'lightTypePoint',
    LIGHT_TYPE_SPOT = 'lightTypeSpot',
    BINDING_TRANSFORM_MATRIX = 'bindingTransformMatrix',
    BINDING_TRANSFORM_SKELETON = 'bindingTransformSkeleton',
    BINDING_SKELETON_BONES = 'bindingSkeletonBones',
    MAX_BONE_COUNT = 'maxBoneCount',
    BIND_GROUP_SHADOW_SKELETON = 'bindGroupShadowSkeleton',
    BINDING_CAMERA_VIEW_PROJECTION = 'bindingCameraViewProjection',
    BINDING_CAMERA_FOG = 'bindingCameraFog',
    BINDING_CAMERA_OUTPUT = 'bindingCameraOutput',
    BINDING_LIGHT_LIGHTS_IN = 'bindingLightLightsIn',
    BINDING_LIGHT_LIGHTS_SHADOW = 'bindingLightLightsShadow',
    BINDING_LIGHT_SHADOW_SAMPLER = 'bindingLightShadowSampler',
    BINDING_LIGHT_SHADOW_TEXTURE = 'bindingLightShadowTexture',
    /** 环境（IBL）绑定，与灯光同组（group 1 = scene） */
    BINDING_LIGHT_ENVIRONMENT = 'bindingLightEnvironment',
    BINDING_LIGHT_ENV_SPECULAR = 'bindingLightEnvSpecular',
    BINDING_LIGHT_ENV_BRDF_LUT = 'bindingLightEnvBrdfLut',
    BINDING_LIGHT_ENV_SAMPLER = 'bindingLightEnvSampler',
    /** 本帧灯数 UBO（binding 8） */
    BINDING_LIGHT_LIGHT_PARAMS = 'bindingLightParams',
    /** 内置贴图采样器绑定（group 3 binding 17..22、24） */
    BINDING_MATERIAL_SAMPLER_ALBEDO = 'bindingMaterialSamplerAlbedo',
    BINDING_MATERIAL_SAMPLER_NORMAL = 'bindingMaterialSamplerNormal',
    BINDING_MATERIAL_SAMPLER_METALLIC_ROUGHNESS = 'bindingMaterialSamplerMetallicRoughness',
    BINDING_MATERIAL_SAMPLER_AO = 'bindingMaterialSamplerAO',
    BINDING_MATERIAL_SAMPLER_REFLECTION = 'bindingMaterialSamplerReflection',
    BINDING_MATERIAL_SAMPLER_LIGHTMAP = 'bindingMaterialSamplerLightmap',
    BINDING_MATERIAL_SAMPLER_EMISSIVE = 'bindingMaterialSamplerEmissive',
    /** 裁剪平面数组长度占位符（世界空间 / 对象本地空间） */
    MAX_WORLD_CLIP_PLANE_COUNT = 'maxWorldClipPlaneCount',
    MAX_LOCAL_CLIP_PLANE_COUNT = 'maxLocalClipPlaneCount',
    /** 阴影 Pass 的矩阵 BindGroup 索引（group 0） */
    BIND_GROUP_SHADOW_MATRIX = 'bindGroupShadowMatrix',
    /** 阴影 Pass 的矩阵 binding 索引（binding 0） */
    BINDING_SHADOW_MATRIX = 'bindingShadowMatrix',
}

/**
 * 点精灵尺寸模式（屏幕像素恒定 / 透视缩放）。
 * @group 常量
 */
export enum POINT_SIZE_MODE {
    PIXEL = 'pixel',
    PERSPECTIVE = 'perspective'
}

/**
 * 图元拓扑（对应 WebGPU `GPUPrimitiveTopology`）。
 * @group 常量
 */
export enum TOPOLOGY {
    POINT_LIST = 'point-list',
    LINE_LIST = 'line-list',
    LINE_STRIP = 'line-strip',
    TRIANGLE_LIST = 'triangle-list',
    TRIANGLE_STRIP = 'triangle-strip'
}

/**
 * cube 贴图的 6 个面索引（对应 WebGPU 的正/负轴顺序）。
 * @group 常量
 */
export enum CUBE_FACE {
    POSITIVE_X = 0,
    NEGATIVE_X = 1,
    POSITIVE_Y = 2,
    NEGATIVE_Y = 3,
    POSITIVE_Z = 4,
    NEGATIVE_Z = 5,
}

/** cube 贴图面数（固定 6）。 */
export const CUBE_FACE_COUNT = 6;

/**
 * 材质绑定资源种类（UBO / 采样器 / 2D 纹理 / cube 纹理）。
 * @group 常量
 */
export enum MATERIAL_BIND_RESOURCE_KIND {
    UBO, SAMPLER, TEXTURE_2D, TEXTURE_CUBE
}

/**
 * 采样器类型（当前仅比较采样器）。
 * @group 常量
 */
export enum SAMPLER_TYPE {
    COMPARISON = 'comparison',
}

/**
 * 纹理采样的数据类型（深度 / 浮点）。
 * @group 常量
 */
export enum SAMPLE_TYPE {
    DEPTH = 'depth',
    FLOAT = 'float',
}

/**
 * 纹理视图维度（2D / 2D 数组 / cube）。
 * @group 常量
 */
export enum VIEW_DIMENSION {
    TWO_D = '2d',
    TWO_D_ARRAY = '2d-array',
    CUBE = 'cube',
}

/**
 * 过滤模式（线性 / 最近邻）。
 * @group 常量
 */
export enum FILTER_MODE {
    LINEAR = 'linear',
    NEAREST = 'nearest',
}

/**
 * 寻址模式（当前仅 clamp-to-edge）。
 * @group 常量
 */
export enum ADDRESS_MODE {
    CLAMP_TO_EDGE = 'clamp-to-edge',
}

/**
 * GPU 纹理格式。
 * @group 常量
 */
export enum TEXTURE_FORMAT {
    DEPTH_24_PLUS_STENCIL_18 = 'depth24plus-stencil8',
    RGBA_8_UNORM = 'rgba8unorm',
    /** HDR 场景颜色目标 */
    RGBA_16_FLOAT = 'rgba16float',
    /** 32 位浮点单通道（S4：MSAA 深度解析目标，也用于需要「原样深度」的后处理） */
    R32_FLOAT = 'r32float',
    /** 32 位浮点 RGBA（HDR 环境贴图的最高保真选项；默认仍用 rgba16float） */
    RGBA_32_FLOAT = 'rgba32float',
}

/**
 * 顶点属性格式（对应 WebGPU `GPUVertexFormat`）。
 * @group 常量
 */
export enum VERTEX_FORMAT {
    FLOAT32X3 = 'float32x3',
    FLOAT32X2 = 'float32x2',
    FLOAT32X4 = 'float32x4',
    FLOAT32 = 'float32',
    UINT8X4 = 'uint8x4',
    UINT16X4 = 'uint16x4',
}

/**
 * 顶点步进模式（逐顶点 / 逐实例）。
 * @group 常量
 */
export enum VERTEX_STEP_MODE {
    VERTEX = 'vertex',
    INSTANCE = 'instance',
}

/**
 * 通用网格渲染的顶点 `@location` 预算（集中登记，避免不同组件互相占位冲突）。
 *
 * 现有占位：
 *   0 位置 / 1 UV / 2 法线 / 3 切线 / 4 骨骼索引 / 5 骨骼权重
 *   6-9 实例矩阵列 / 10 实例颜色 / 11 顶点色 / 12-15 预留
 *
 * 注意：基础几何体 7 槽 + 实例 1 槽 = 8 已是 WebGPU `maxVertexBuffers` 默认上限，
 * 因此 12-15 仅作语义预留，不再新增基础顶点槽。
 *
 * 注意：Points / BasePoints / BaseLine 使用各自特化的布局（点渲染会复用 1-5），
 * 与本预算不共享管线；新增通用组件时请只引用本枚举。
 */
export enum VERTEX_ATTRIBUTE_LOCATION {
    POSITION = 0,
    UV = 1,
    NORMAL = 2,
    TANGENT = 3,
    JOINTS = 4,
    WEIGHTS = 5,
    INSTANCE_MATRIX_0 = 6,
    INSTANCE_MATRIX_1 = 7,
    INSTANCE_MATRIX_2 = 8,
    INSTANCE_MATRIX_3 = 9,
    INSTANCE_COLOR = 10,
    /** 每顶点颜色（网格几何体可选属性，占用第 7 个基础槽） */
    VERTEX_COLOR = 11,
    /** 第二套 UV（lightmap 采样；占用预留区第一个槽） */
    UV2 = 12,
}

/**
 * 存储缓冲的访问模式（当前仅 write-only）。
 * @group 常量
 */
export enum STORAGE_ACCESS {
    WRITE_ONLY = 'write-only',
}

/**
 * 动画关键帧插值方式（线性 / 步进 / 三次样条）。
 * @group 常量
 */
export enum ANIMATION_INTERPOLATE {
    LINEAR, STEP, CUBIC_SPLINE
}

/**
 * 动画播放循环方式（单次 / 循环 / 往返）。
 * @group 常量
 */
export enum ANIMATION_WRAP {
    ONCE, LOOP, PINGPONG
}

/** 动画层混合模式 */
export enum ANIMATION_BLEND_MODE {
    /** 普通层：按权重覆盖/插值到下层姿态 */
    NORMAL = 'normal',
    /** 加法层：将采样姿态与绑定姿态的差值叠加到下层姿态 */
    ADDITIVE = 'additive',
}

/** 动画事件类型 */
export enum ANIMATION_EVENT_TYPE {
    START = 'start',
    COMPLETE = 'complete',
    LOOP = 'loop',
    KEYFRAME = 'keyframe',
}

/** 单实例最大骨骼数（编入蒙皮调色板与着色器上限）。 */
export const MAX_BONES = 128;

/**
 * 动画轨道类型（平移 / 旋转 / 缩放）。
 * @group 常量
 */
export enum ANIMATION_TRACK_TYPE {
    TRANSLATION, ROTATION, SCALE,
}

// 统计键已按模块分离（Stats 本身不依赖任何模块，只接收字符串键）：
//   · 渲染核心：`core/render/render-stats.ts`      → RENDER_STATS_TYPE
//   · 动画：    `animation/animation-stats.ts`     → ANIMATION_STATS_TYPE
//   · 实例化：  `geometry/instance-stats.ts`       → INSTANCING_STATS_TYPE
// 新增指标时请在对应模块内扩展，无需修改 `util/stats.ts`。