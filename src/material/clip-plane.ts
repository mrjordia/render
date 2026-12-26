import { MAX_LOCAL_CLIP_PLANES, MAX_WORLD_CLIP_PLANES, UNIFORM_BUFFER_SIZE } from '../constant';
import type { Plane } from '../math/plane';

/**
 * 材质裁剪平面（clip plane）数据布局与打包。
 *
 * 语义（与 three.js / Babylon 一致，正反面通过 `side` 控制）：
 *   `dot(normal, p) + d >= 0` 保留，`< 0` 丢弃（fragment `discard`）。
 *
 * 材质 UBO 布局（544B，与 `constant.ts` 的 `UNIFORM_BUFFER_SIZE` 注释一致）：
 *   byte 0..15     albedo + opacity
 *   byte 16..31    PBR 参数（basic / lambert 用占位 pad，保证 clip 偏移一致）
 *   byte 32..47    clipParams: x=世界平面数 y=本地平面数 z=clipIntersection w=epsilon
 *   byte 48..175   worldClipPlanes[MAX_WORLD_CLIP_PLANES]
 *   byte 176..303  localClipPlanes[MAX_LOCAL_CLIP_PLANES]
 *   byte 304..319  lightmapIntensity / envMapIntensity / alphaTest / normalScale（float 76..79）
 *   byte 320..479  内置贴图 UV 变换：uvTransformA[5] + uvTransformB[5]（见 `texture-transform.ts`）
 *   byte 480..495  occlusionStrength（float 120）+ uvSetMask（float 121，bit0..5 贴图槽 UV 集）+ 2 个保留 float
 *   byte 496..511  emissive vec4f（rgb=线性 emissiveColor，a=emissiveIntensity；float 124..127）
 *   byte 512..543  emissive 贴图 UV 变换：emissiveUvTransformA / emissiveUvTransformB（float 128..135）
 */

/** clip 数据块在材质 UBO 中的起始字节偏移 */
export const CLIP_PLANE_UBO_BYTE_OFFSET = 32;
/** clip 数据块在材质 UBO 中的起始 float 下标（32B / 4） */
export const CLIP_PLANE_UBO_FLOAT_OFFSET = CLIP_PLANE_UBO_BYTE_OFFSET / 4; // 8

/** clipParams 相对 clip 块基址的 float 偏移 */
export const CLIP_PARAMS_REL_FLOAT = 0;
/** 世界平面数组相对 clip 块基址的 float 偏移（clipParams 占 4 个 float） */
export const WORLD_CLIP_REL_FLOAT = CLIP_PARAMS_REL_FLOAT + 4; // 4
/** 本地平面数组相对 clip 块基址的 float 偏移 */
export const LOCAL_CLIP_REL_FLOAT = WORLD_CLIP_REL_FLOAT + MAX_WORLD_CLIP_PLANES * 4; // 36

/** clip 数据块 float 数量：clipParams(4) + 世界(8×4) + 本地(8×4) */
export const CLIP_PLANE_UBO_FLOATS =
    CLIP_PARAMS_REL_FLOAT + 4 +
    MAX_WORLD_CLIP_PLANES * 4 +
    MAX_LOCAL_CLIP_PLANES * 4; // 68

/** 材质 UBO 已用 float 数量（含 albedo/PBR 参数与 clip 块），单位 float */
export const MATERIAL_UBO_USED_FLOATS = CLIP_PLANE_UBO_FLOAT_OFFSET + CLIP_PLANE_UBO_FLOATS; // 76
/** 材质 UBO 预留区起始 float 下标（新字段登记见 `constant.ts` 的 544B 布局说明） */
export const MATERIAL_UBO_RESERVED_FLOAT_OFFSET = MATERIAL_UBO_USED_FLOATS; // 76
/** alphaTest 阈值在材质 UBO 中的 float 下标（Basic / Lambert / Standard 共用）。 */
export const MATERIAL_UBO_ALPHA_TEST_FLOAT_OFFSET = 78;
/** normalScale 法线 XY 缩放在材质 UBO 中的 float 下标（Standard 使用）。 */
export const MATERIAL_UBO_NORMAL_SCALE_FLOAT_OFFSET = 79;
/** occlusionStrength AO 强度在材质 UBO 中的 float 下标（Standard 使用）。 */
export const MATERIAL_UBO_OCCLUSION_STRENGTH_FLOAT_OFFSET = 120;
/** emissive vec4f（rgb=线性 emissiveColor，a=emissiveIntensity）在材质 UBO 中的 float 下标（Standard 使用）。 */
export const MATERIAL_UBO_EMISSIVE_FLOAT_OFFSET = 124;
/** 材质 UBO 总 float 数量（544B / 4） */
export const MATERIAL_UBO_FLOATS = UNIFORM_BUFFER_SIZE / 4; // 136

/** 视为"无效法线"的长度阈值（避免除零产生 NaN 污染整个 UBO） */
export const CLIP_PLANE_NORMAL_EPSILON = 1e-8;

/**
 * 裁剪平面打包（写入材质 UBO）选项。
 * @group 材质
 */
export interface ClipPlanePackOptions {
    /** 平面组合语义：false=并集（任一平面外即丢弃），true=交集（全部平面外才丢弃） */
    intersection?: boolean;
    /** 边缘 epsilon，用于抑制共面 z-fighting */
    epsilon?: number;
    /** 写入 `out` 的起始 float 下标（默认 clip 块基址） */
    floatOffset?: number;
}

/**
 * 裁剪平面打包结果（实际写入的世界 / 本地空间平面数量）。
 * @group 材质
 */
export interface ClipPlanePackResult {
    /** 实际写入的世界空间平面数（≤ {@link MAX_WORLD_CLIP_PLANES}） */
    worldCount: number;
    /** 实际写入的本地空间平面数（≤ {@link MAX_LOCAL_CLIP_PLANES}） */
    localCount: number;
}

/**
 * 把裁剪平面打包进材质 UBO 暂存数组。
 *
 * - 法线在打包时归一化（`d` 同步缩放），使 `d` 的物理量纲与世界单位一致；
 * - 非法平面（法线长度≈0 / 含非有限值）会被跳过且不计数，避免污染着色器；
 * - 超出配额的平面直接忽略（不报错），调用方可读取返回值做告警。
 *
 * @param out 目标数组（通常是材质 UBO 的整块暂存数组）
 */
export function packClipPlanes(
    worldPlanes: ReadonlyArray<Plane> | null | undefined,
    localPlanes: ReadonlyArray<Plane> | null | undefined,
    out: Float32Array,
    options: ClipPlanePackOptions = {},
): ClipPlanePackResult {
    const base = options.floatOffset ?? CLIP_PLANE_UBO_FLOAT_OFFSET;

    const worldCount = writePlanes(worldPlanes, out, base + WORLD_CLIP_REL_FLOAT, MAX_WORLD_CLIP_PLANES);
    const localCount = writePlanes(localPlanes, out, base + LOCAL_CLIP_REL_FLOAT, MAX_LOCAL_CLIP_PLANES);

    out[base + CLIP_PARAMS_REL_FLOAT] = worldCount;
    out[base + CLIP_PARAMS_REL_FLOAT + 1] = localCount;
    out[base + CLIP_PARAMS_REL_FLOAT + 2] = options.intersection ? 1 : 0;

    const epsilon = options.epsilon;
    out[base + CLIP_PARAMS_REL_FLOAT + 3] =
        typeof epsilon === 'number' && Number.isFinite(epsilon) ? Math.max(0, epsilon) : 0;

    return { worldCount, localCount };
}

/**
 * 写入一组平面，返回实际写入数量。
 * 槽位不足时按顺序截断；非法平面不占用槽位（后续平面顺延）。
 */
function writePlanes(
    planes: ReadonlyArray<Plane> | null | undefined,
    out: Float32Array,
    floatOffset: number,
    maxPlanes: number,
): number {
    if (!planes || planes.length === 0) return 0;

    let written = 0;
    for (let i = 0; i < planes.length && written < maxPlanes; i++) {
        const elements = planes[i]?.elements;
        if (!elements || elements.length < 4) continue;

        const nx = elements[0];
        const ny = elements[1];
        const nz = elements[2];
        const d = elements[3];
        if (!Number.isFinite(nx) || !Number.isFinite(ny) || !Number.isFinite(nz) || !Number.isFinite(d)) {
            continue;
        }

        const length = Math.sqrt(nx * nx + ny * ny + nz * nz);
        if (!(length > CLIP_PLANE_NORMAL_EPSILON)) continue;

        const inv = 1 / length;
        const offset = floatOffset + written * 4;
        out[offset] = nx * inv;
        out[offset + 1] = ny * inv;
        out[offset + 2] = nz * inv;
        out[offset + 3] = d * inv;
        written++;
    }

    return written;
}
