/**
 * 相机层（Camera Layer）位掩码工具。
 *
 * @remarks
 * 引擎使用 32 位掩码描述「渲染对象属于哪些层」以及「相机能看到哪些层」：
 * - 对象侧由 `GraphicComponent.layerMask` / `Entity.layerMask` 提供；
 * - 相机侧由 `AbstractCameraComponent.layerMask` 提供；
 * - 可见条件为 `(objectMask & cameraMask) !== 0`。
 *
 * 默认约定：
 * - 对象 / 实体默认位于第 0 层（{@link LAYER_DEFAULT}）；
 * - 相机默认全部层可见（{@link LAYER_ALL}）。
 *
 * 本模块只做纯位运算，不读写引擎状态、不产生副作用；
 * 非法层索引统一返回 `0` / `false` / `-1`，由调用方决定是否告警。
 *
 * @group 相机
 */

/** 相机层数量（位 0 ~ 31，对应 32 位掩码）。 */
export const MAX_CAMERA_LAYERS = 32;

/** 空掩码：对象不属于任何层，或相机看不到任何层。 */
export const LAYER_NONE = 0;

/** 全部层可见的掩码（32 位全 1）。 */
export const LAYER_ALL = 0xFFFFFFFF;

/** 默认层掩码：第 0 层。 */
export const LAYER_DEFAULT = 1;

/**
 * 判断层索引是否合法。
 *
 * @param index 待判定的层索引
 * @returns 索引为 `0 ~ 31` 的整数时返回 `true`
 * @group 相机
 */
export function isValidLayerIndex(index: number): boolean {
    return Number.isInteger(index) && index >= 0 && index < MAX_CAMERA_LAYERS;
}

/**
 * 把层索引转换为单层掩码。
 *
 * @remarks
 * 结果按 32 位无符号归一化，因此第 31 层返回 `2147483648` 而不是负数。
 * 索引非法时返回 {@link LAYER_NONE}。
 * @param index 层索引（`0 ~ 31`）
 * @returns 单层掩码；非法索引返回 `0`
 * @group 相机
 */
export function layerBit(index: number): number {
    if (!isValidLayerIndex(index)) return LAYER_NONE;
    return (1 << index) >>> 0;
}

/**
 * 把若干层索引合并为一个掩码。
 *
 * @remarks
 * 重复索引与非法索引会被忽略；不传参数时返回 {@link LAYER_NONE}。
 * @param indices 层索引列表
 * @returns 合并后的 32 位掩码
 * @group 相机
 */
export function layerMaskOf(...indices: number[]): number {
    let mask = LAYER_NONE;
    for (let i = 0; i < indices.length; i++) {
        mask = (mask | layerBit(indices[i])) >>> 0;
    }
    return mask;
}

/**
 * 判断掩码是否包含指定层。
 *
 * @param mask 待检查的掩码
 * @param index 层索引
 * @returns 包含该层返回 `true`；索引非法或掩码为空返回 `false`
 * @group 相机
 */
export function hasLayer(mask: number, index: number): boolean {
    const bit = layerBit(index);
    if (bit === LAYER_NONE) return false;
    return (normalizeLayerMask(mask) & bit) !== 0;
}

/**
 * 判断对象层与相机层是否相交。
 *
 * @remarks
 * 这是渲染、阴影与拾取共用的唯一可见性判定入口，避免各模块自行实现位运算导致语义漂移。
 * @param objectMask 对象侧掩码
 * @param cameraMask 相机侧掩码
 * @returns 任一位相交返回 `true`
 * @group 相机
 */
export function isLayerVisible(objectMask: number, cameraMask: number): boolean {
    return (normalizeLayerMask(objectMask) & normalizeLayerMask(cameraMask)) !== 0;
}

/**
 * 提取单层掩码对应的层索引。
 *
 * @remarks
 * 掩码为空或包含多位时返回 `-1`；需要读取多位掩码时请直接使用 `layerMask`。
 * @param mask 待解析的掩码
 * @returns 单层掩码的索引；空掩码或多层掩码返回 `-1`
 * @group 相机
 */
export function layerIndexOf(mask: number): number {
    const value = normalizeLayerMask(mask);
    if (value === LAYER_NONE) return -1;
    if ((value & (value - 1)) !== 0) return -1;
    return 31 - Math.clz32(value);
}

/**
 * 把任意数值归一化为 32 位无符号掩码。
 *
 * @remarks
 * 非有限数值返回 {@link LAYER_NONE}；负数与超过 32 位的值按位截断，
 * 与 JavaScript 位运算符的 32 位语义保持一致。
 * @param value 原始掩码值
 * @returns 归一化后的 32 位无符号掩码
 * @group 相机
 */
export function normalizeLayerMask(value: number): number {
    if (typeof value !== 'number' || !Number.isFinite(value)) return LAYER_NONE;
    return value >>> 0;
}
