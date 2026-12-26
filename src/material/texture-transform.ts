/**
 * 材质贴图槽 UV 变换输入（offset / scale / rotation 均可省略）。
 *
 * @remarks
 * 语义与 glTF `KHR_texture_transform` 保持一致：先按 `scale` 缩放，再绕原点旋转 `rotation` 弧度，
 * 最后加上 `offset`。字段级优先级为：材质槽 override > 纹理默认值 > identity
 *（offset `[0, 0]`、scale `[1, 1]`、rotation `0`）。
 * @group 材质
 */
export interface TextureUvTransform {
    /** UV 偏移，缺省 `[0, 0]`。 */
    readonly offset?: readonly [number, number];
    /** UV 缩放，缺省 `[1, 1]`。 */
    readonly scale?: readonly [number, number];
    /** UV 旋转（弧度），缺省 `0`。 */
    readonly rotation?: number;
}

/**
 * 解析后的完整 UV 变换。
 * @group 材质
 */
export interface ResolvedTextureUvTransform {
    /** 生效的 UV 偏移 */
    readonly offset: readonly [number, number];
    /** 生效的 UV 缩放 */
    readonly scale: readonly [number, number];
    /** 生效的 UV 旋转（弧度） */
    readonly rotation: number;
}

/**
 * 2×2 线性部分矩阵，按行优先打包为 `[a00, a01, a10, a11]`：
 * `u' = a00 * u + a01 * v`，`v' = a10 * u + a11 * v`。
 * @group 材质
 */
export type TextureUvTransformMatrix = readonly [number, number, number, number];

/**
 * 材质贴图槽使用的 UV 集。
 *
 * @remarks
 * - `UV0`（`0`）：第一套 UV，对应 glTF `TEXCOORD_0` 与顶点属性 `uv`；
 * - `UV1`（`1`）：第二套 UV，对应 glTF `TEXCOORD_1` 与顶点属性 `uv2`。
 * @group 材质
 */
export const TEXTURE_UV_SET = {
    UV0: 0,
    UV1: 1,
} as const;

/**
 * 材质贴图槽 UV 集索引（`0` = UV0，`1` = UV1）。
 * @group 材质
 */
export type TextureUvSet = typeof TEXTURE_UV_SET[keyof typeof TEXTURE_UV_SET];

/**
 * 各内置贴图槽的 UV 集配置（用于打包材质 UBO 的 `uvSetMask`）。
 * @group 材质
 */
export interface TextureUvSetConfig {
    /** albedo 贴图槽 UV 集。 */
    albedo?: TextureUvSet | null;
    /** normal 贴图槽 UV 集。 */
    normal?: TextureUvSet | null;
    /** metallicRoughness 贴图槽 UV 集。 */
    metallicRoughness?: TextureUvSet | null;
    /** AO 贴图槽 UV 集。 */
    ao?: TextureUvSet | null;
    /** lightmap 贴图槽 UV 集。 */
    lightmap?: TextureUvSet | null;
    /** emissive 贴图槽 UV 集。 */
    emissive?: TextureUvSet | null;
}

/**
 * 使用 UV 变换的材质内置贴图槽索引。
 *
 * @remarks
 * `ALBEDO`..`LIGHTMAP`（0..4）位于材质 UBO 的连续 UV 变换块；
 * `EMISSIVE`（5）位于 UBO 末尾的独立 emissive UV 变换块（float 128..135）。
 * @group 材质
 */
export enum TEXTURE_UV_SLOT {
    ALBEDO = 0,
    NORMAL = 1,
    METALLIC_ROUGHNESS = 2,
    AO = 3,
    LIGHTMAP = 4,
    EMISSIVE = 5,
}

/** 内置 UV 变换槽位数量（albedo / normal / metallicRoughness / ao / lightmap / emissive）。 */
export const TEXTURE_UV_SLOT_COUNT = 6;

/**
 * 材质 UBO 中连续 UV 变换块的起始 float 下标（byte 320）。
 *
 * @remarks
 * 前序布局：float 76..79 为 `lightmapIntensity / envMapIntensity / alphaTest / normalScale`，
 * `array<vec4f>` 需 16 字节对齐，因此 UV 变换块固定从 float 80 开始；
 * `basic-ubo.wgsl` / `lambert` 不使用的字段需显式保留到 float 80，
 * 保证与 `standard-ubo.wgsl` 的 UV 变换偏移一致。
 */
export const TEXTURE_UBO_TRANSFORM_FLOAT_OFFSET = 80;

/**
 * `uvTransformA`（albedo..lightmap 的 2×2 线性矩阵数组）在材质 UBO 中的起始 float 下标。
 * 仅覆盖 {@link TEXTURE_UV_SLOT.ALBEDO}..{@link TEXTURE_UV_SLOT.LIGHTMAP}（0..4）。
 */
export const TEXTURE_UBO_TRANSFORM_A_FLOAT_OFFSET = TEXTURE_UBO_TRANSFORM_FLOAT_OFFSET;

/**
 * `uvTransformB`（albedo..lightmap 的 offset + 2 个保留分量数组）在材质 UBO 中的起始 float 下标。
 */
export const TEXTURE_UBO_TRANSFORM_B_FLOAT_OFFSET = TEXTURE_UBO_TRANSFORM_A_FLOAT_OFFSET + 5 * 4;

/** 连续 UV 变换块占用的 float 数量（5 槽 × 2 × vec4f）。 */
export const TEXTURE_UBO_TRANSFORM_FLOATS = 5 * 8;

/** 连续 UV 变换块结束后的 float 下标（不含）。 */
export const TEXTURE_UBO_TRANSFORM_END_FLOAT_OFFSET =
    TEXTURE_UBO_TRANSFORM_FLOAT_OFFSET + TEXTURE_UBO_TRANSFORM_FLOATS;

/** emissive 贴图 UV 变换 A（2×2 矩阵）在材质 UBO 中的起始 float 下标。 */
export const TEXTURE_UBO_EMISSIVE_TRANSFORM_A_FLOAT_OFFSET = 128;

/** emissive 贴图 UV 变换 B（offset + 2 个保留分量）在材质 UBO 中的起始 float 下标。 */
export const TEXTURE_UBO_EMISSIVE_TRANSFORM_B_FLOAT_OFFSET = 132;

/** emissive UV 变换块占用的 float 数量（1 槽 × 2 × vec4f）。 */
export const TEXTURE_UBO_EMISSIVE_TRANSFORM_FLOATS = 8;

/** emissive UV 变换块结束后的 float 下标（不含）。 */
export const TEXTURE_UBO_EMISSIVE_TRANSFORM_END_FLOAT_OFFSET =
    TEXTURE_UBO_EMISSIVE_TRANSFORM_A_FLOAT_OFFSET + TEXTURE_UBO_EMISSIVE_TRANSFORM_FLOATS;

/** 全部内置贴图槽 UV 变换写入完成的 float 下标（不含）。 */
export const TEXTURE_UBO_TRANSFORM_TOTAL_END_FLOAT_OFFSET = TEXTURE_UBO_EMISSIVE_TRANSFORM_END_FLOAT_OFFSET;

/**
 * 材质 UBO 中贴图槽 UV 集 bit mask 的 float 下标（float 121）。
 *
 * @remarks
 * bit0..5 分别对应 {@link TEXTURE_UV_SLOT} 的 albedo / normal / metallicRoughness / ao / lightmap / emissive；
 * Standard / Basic / Lambert 共用该偏移，位为 1 表示使用 UV1（`uv2`），为 0 使用 UV0。
 */
export const TEXTURE_UBO_UV_SET_MASK_FLOAT_OFFSET = 121;

function resolvePair(
    primary: readonly [number, number] | undefined,
    secondary: readonly [number, number] | undefined,
    fallback: readonly [number, number],
): [number, number] {
    const pick = (index: 0 | 1): number => {
        const p = primary?.[index];
        if (typeof p === 'number' && Number.isFinite(p)) return p;
        const s = secondary?.[index];
        if (typeof s === 'number' && Number.isFinite(s)) return s;
        return fallback[index];
    };
    return [pick(0), pick(1)];
}

function resolveNumber(
    primary: number | undefined,
    secondary: number | undefined,
    fallback: number,
): number {
    if (typeof primary === 'number' && Number.isFinite(primary)) return primary;
    if (typeof secondary === 'number' && Number.isFinite(secondary)) return secondary;
    return fallback;
}

/**
 * 按字段优先级解析 UV 变换：槽位 override > 纹理默认值 > identity。
 *
 * @param transform 材质槽级 override
 * @param fallback 纹理自身默认 UV 变换
 * @returns 完整且已清洗非有限值的 UV 变换
 * @group 材质
 */
export function resolveTextureUvTransform(
    transform?: TextureUvTransform | null,
    fallback?: TextureUvTransform | null,
): ResolvedTextureUvTransform {
    return {
        offset: resolvePair(transform?.offset, fallback?.offset, [0, 0]),
        scale: resolvePair(transform?.scale, fallback?.scale, [1, 1]),
        rotation: resolveNumber(transform?.rotation, fallback?.rotation, 0),
    };
}

/**
 * 复制 UV 变换对象，避免调用方后续修改原对象影响材质状态。
 * @param transform 待复制的变换
 * @returns 新的部分变换对象；`null` / `undefined` 返回 `null`
 * @group 材质
 */
export function cloneTextureUvTransform(
    transform?: TextureUvTransform | null,
): TextureUvTransform | null {
    if (!transform) return null;
    const copy: {
        offset?: readonly [number, number];
        scale?: readonly [number, number];
        rotation?: number;
    } = {};
    if (transform.offset) copy.offset = [transform.offset[0], transform.offset[1]];
    if (transform.scale) copy.scale = [transform.scale[0], transform.scale[1]];
    if (transform.rotation !== undefined) copy.rotation = transform.rotation;
    return copy;
}

/**
 * 解析材质贴图槽的最终 UV 变换：槽位 override > 纹理默认值 > identity。
 *
 * @param override 材质槽级 override；`null` / `undefined` 表示未覆盖
 * @param texture 纹理对象（仅读取 `uvOffset / uvScale / uvRotation`）
 * @returns 完整解析结果
 * @group 材质
 */
export function resolveMaterialTextureUvTransform(
    override: TextureUvTransform | null | undefined,
    texture: {
        readonly uvOffset: readonly [number, number];
        readonly uvScale: readonly [number, number];
        readonly uvRotation: number;
    } | null | undefined,
): ResolvedTextureUvTransform {
    const fallback = texture
        ? {
            offset: texture.uvOffset,
            scale: texture.uvScale,
            rotation: texture.uvRotation,
        }
        : null;
    return resolveTextureUvTransform(override, fallback);
}

/**
 * 计算 UV 变换的 2×2 线性部分矩阵（不含 offset）。
 *
 * @remarks
 * 按 `KHR_texture_transform` 语义计算 `R(rotation) * S(scale)`：
 * `a00 = cos * sx`、`a01 = -sin * sy`、`a10 = sin * sx`、`a11 = cos * sy`。
 *
 * @param transform UV 变换（省略字段按 identity 处理）
 * @returns 行优先矩阵 `[a00, a01, a10, a11]`
 * @group 材质
 */
export function createTextureUvTransformMatrix(
    transform?: TextureUvTransform | null,
): TextureUvTransformMatrix {
    const resolved = resolveTextureUvTransform(transform);
    const [sx, sy] = resolved.scale;
    const c = Math.cos(resolved.rotation);
    const s = Math.sin(resolved.rotation);
    const normalizeZero = (value: number): number => (value === 0 ? 0 : value);
    return [
        normalizeZero(c * sx),
        normalizeZero(-s * sy),
        normalizeZero(s * sx),
        normalizeZero(c * sy),
    ];
}

/**
 * 将单个贴图槽的 UV 变换写入材质 UBO CPU 缓冲。
 *
 * @param out 材质 UBO float 数组（通常长度 136）
 * @param slot 贴图槽索引（0..{@link TEXTURE_UV_SLOT_COUNT}-1）
 * @param transform UV 变换；省略时写入 identity（A=`[1,0,0,1]`，B=`[0,0,0,0]`）
 * @throws 槽位非法或 `out` 长度不足时抛出 `RangeError`
 * @group 材质
 */
export function writeTextureUvTransform(
    out: Float32Array,
    slot: number,
    transform?: TextureUvTransform | null,
): void {
    if (!Number.isInteger(slot) || slot < 0 || slot >= TEXTURE_UV_SLOT_COUNT) {
        throw new RangeError(`[TextureUvTransform] 非法贴图槽位: ${slot}`);
    }
    const isEmissive = slot === TEXTURE_UV_SLOT.EMISSIVE;
    const aOffset = isEmissive
        ? TEXTURE_UBO_EMISSIVE_TRANSFORM_A_FLOAT_OFFSET
        : TEXTURE_UBO_TRANSFORM_A_FLOAT_OFFSET + slot * 4;
    const bOffset = isEmissive
        ? TEXTURE_UBO_EMISSIVE_TRANSFORM_B_FLOAT_OFFSET
        : TEXTURE_UBO_TRANSFORM_B_FLOAT_OFFSET + slot * 4;
    const requiredEnd = isEmissive
        ? TEXTURE_UBO_EMISSIVE_TRANSFORM_END_FLOAT_OFFSET
        : TEXTURE_UBO_TRANSFORM_END_FLOAT_OFFSET;
    if (out.length < requiredEnd) {
        throw new RangeError(
            `[TextureUvTransform] 材质 UBO 长度不足: ${out.length}，至少需要 ${requiredEnd}`
        );
    }

    const resolved = resolveTextureUvTransform(transform);
    const matrix = createTextureUvTransformMatrix(resolved);
    out[aOffset] = matrix[0];
    out[aOffset + 1] = matrix[1];
    out[aOffset + 2] = matrix[2];
    out[aOffset + 3] = matrix[3];
    out[bOffset] = resolved.offset[0];
    out[bOffset + 1] = resolved.offset[1];
    out[bOffset + 2] = 0;
    out[bOffset + 3] = 0;
}

/**
 * 将全部内置贴图槽的 UV 变换写入材质 UBO CPU 缓冲；未提供的槽位写入 identity。
 *
 * @param out 材质 UBO float 数组（长度至少为 {@link TEXTURE_UBO_TRANSFORM_TOTAL_END_FLOAT_OFFSET}）
 * @param transforms 按 {@link TEXTURE_UV_SLOT} 索引的变换数组；缺失项按 identity 处理
 * @throws `out` 长度不足时抛出 `RangeError`
 * @group 材质
 */
export function writeTextureUvTransforms(
    out: Float32Array,
    transforms: ReadonlyArray<TextureUvTransform | null | undefined> = [],
): void {
    if (out.length < TEXTURE_UBO_TRANSFORM_TOTAL_END_FLOAT_OFFSET) {
        throw new RangeError(
            `[TextureUvTransform] 材质 UBO 长度不足: ${out.length}，至少需要 ${TEXTURE_UBO_TRANSFORM_TOTAL_END_FLOAT_OFFSET}`
        );
    }
    for (let slot = 0; slot < TEXTURE_UV_SLOT_COUNT; slot++) {
        writeTextureUvTransform(out, slot, transforms[slot]);
    }
}

/**
 * 规范化 UV 集取值：仅 `UV1`（1）生效，其他值回退 `UV0`（0）。
 * @param value 待规范化值
 * @returns 规范化后的 UV 集
 * @group 材质
 */
export function normalizeTextureUvSet(value?: TextureUvSet | number | null): TextureUvSet {
    return value === TEXTURE_UV_SET.UV1 ? TEXTURE_UV_SET.UV1 : TEXTURE_UV_SET.UV0;
}

/**
 * 将各贴图槽 UV 集配置打包为位掩码。
 *
 * @param config 各槽位 UV 集配置；省略或为 `UV0` 的槽位对应 bit 为 0
 * @returns `uvSetMask`（bit0..5 对应 {@link TEXTURE_UV_SLOT}）
 * @group 材质
 */
export function buildTextureUvSetMask(config: TextureUvSetConfig = {}): number {
    let mask = 0;
    if (normalizeTextureUvSet(config.albedo) === TEXTURE_UV_SET.UV1) {
        mask |= 1 << TEXTURE_UV_SLOT.ALBEDO;
    }
    if (normalizeTextureUvSet(config.normal) === TEXTURE_UV_SET.UV1) {
        mask |= 1 << TEXTURE_UV_SLOT.NORMAL;
    }
    if (normalizeTextureUvSet(config.metallicRoughness) === TEXTURE_UV_SET.UV1) {
        mask |= 1 << TEXTURE_UV_SLOT.METALLIC_ROUGHNESS;
    }
    if (normalizeTextureUvSet(config.ao) === TEXTURE_UV_SET.UV1) {
        mask |= 1 << TEXTURE_UV_SLOT.AO;
    }
    if (normalizeTextureUvSet(config.lightmap) === TEXTURE_UV_SET.UV1) {
        mask |= 1 << TEXTURE_UV_SLOT.LIGHTMAP;
    }
    if (normalizeTextureUvSet(config.emissive) === TEXTURE_UV_SET.UV1) {
        mask |= 1 << TEXTURE_UV_SLOT.EMISSIVE;
    }
    return mask;
}

/**
 * 将贴图槽 UV 集位掩码写入材质 UBO CPU 缓冲（float 121）。
 *
 * @param out 材质 UBO float 数组（通常长度 136）
 * @param config 各槽位 UV 集配置
 * @throws `out` 长度不足时抛出 `RangeError`
 * @group 材质
 */
export function writeTextureUvSetMask(
    out: Float32Array,
    config: TextureUvSetConfig = {},
): void {
    if (out.length <= TEXTURE_UBO_UV_SET_MASK_FLOAT_OFFSET) {
        throw new RangeError(
            `[TextureUvSet] 材质 UBO 长度不足: ${out.length}，至少需要 ${TEXTURE_UBO_UV_SET_MASK_FLOAT_OFFSET + 1}`
        );
    }
    out[TEXTURE_UBO_UV_SET_MASK_FLOAT_OFFSET] = buildTextureUvSetMask(config);
}
