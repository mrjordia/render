/**
 * `EXT_meshopt_compression` 的 bufferView 解码模式。
 * @group 资产
 */
export type GltfMeshoptMode = 'ATTRIBUTES' | 'TRIANGLES' | 'INDICES';

/**
 * `EXT_meshopt_compression` 的数据重建 filter。
 * @group 资产
 */
export type GltfMeshoptFilter = 'NONE' | 'OCTAHEDRAL' | 'QUATERNION' | 'EXPONENTIAL';

/**
 * 外部 Meshopt 解码器适配接口（形状兼容 `meshoptimizer` 的 `MeshoptDecoder`）。
 *
 * @remarks
 * 引擎核心不内置或依赖 WASM 解码器；调用方通过 glTF 加载选项注入实现后，
 * 容器会在读取 accessor / geometry / animation 之前解压 `EXT_meshopt_compression` bufferView。
 * `decodeGltfBuffer` 可直接写入 `target` 并返回 `void`，也可返回新的结果数组。
 * 自定义 decoder 不参与资产缓存自动 key，使用共享缓存时建议同时传入稳定 `key`。
 * @group 资产
 */
export interface GltfMeshoptDecoder {
    /** 解码器是否可用；缺省视为可用。 */
    supported?: boolean;
    /** 异步初始化完成标记；为 Promise 时在首次解码前等待完成。 */
    ready?: boolean | Promise<void>;
    /**
     * 解压一个 glTF bufferView。
     * @param target 目标缓冲（引擎按 `count * size` 预分配）
     * @param count 元素数量
     * @param size 单元素字节数
     * @param source 压缩数据
     * @param mode 解压模式
     * @param filter 可选的数据重建 filter
     * @returns 写入 `target` 时可返回 `void`，也可返回新的结果数组
     */
    decodeGltfBuffer(
        target: Uint8Array,
        count: number,
        size: number,
        source: Uint8Array,
        mode: GltfMeshoptMode,
        filter?: GltfMeshoptFilter
    ): void | Uint8Array;
}
