import { Nullable } from "../util/nullable";
import { ResourceManager } from "../core/resource/resource-manager";
import { GPUBufferResource } from "../core/resource/gpu-buffer-resource";
import { INDEX_FORMAT, VERTEX_FORMAT, VERTEX_STEP_MODE } from "../constant";

/**
 * 顶点属性描述（shader location / 偏移 / 格式）。
 * @group 几何
 */
export interface VertexAttributeDesc {
    shaderLocation: number;
    offset: number;
    format: GPUVertexFormat;
}

/**
 * 顶点缓冲入口描述（步进模式 + stride + 属性列表）。
 * @group 几何
 */
export interface VertexInputEntryDesc {
    stepMode: GPUVertexStepMode;
    arrayStride: number;
    attributes: VertexAttributeDesc[];
}

/**
 * 外部持有的顶点输入数据源（缓冲生命周期不由 bundle 管理）。
 * 典型场景：实例矩阵缓冲需要在运行期扩容/替换，但不能重建几何体。
 */
export interface DynamicVertexInputSource {
    readonly gpuBuffer: Nullable<GPUBuffer>;
    readonly byteLength: number;
}

interface VertexInputEntryBase {
    layout: GPUVertexBufferLayout;
}

interface OwnedVertexInputEntry extends VertexInputEntryBase {
    kind: 'owned';
    bufferRes: GPUBufferResource;
}

interface DynamicVertexInputEntry extends VertexInputEntryBase {
    kind: 'dynamic';
    source: () => DynamicVertexInputSource;
}

type VertexInputEntry = OwnedVertexInputEntry | DynamicVertexInputEntry;

/**
 * 顶点缓冲（`GPUBuffer` + 字节长度）。
 * @group 几何
 */
export interface VertexBuffer {
    gpuBuffer: Nullable<GPUBuffer>;
    byteLength: number;
}

interface IndexEntry {
    bufferRes: GPUBufferResource;
    format: GPUIndexFormat;
    count: number;
}

/**
 * 索引信息（缓冲 / 格式 / 数量）。
 * @group 几何
 */
export interface IndexInfo {
    gpuBuffer: Nullable<GPUBuffer>;
    byteLength: number;
    format: GPUIndexFormat;
    count: number;
}

/**
 * 顶点输入捆绑：管理顶点 / 索引缓冲与管线顶点布局。
 *
 * @remarks
 * 支持 owned（bundle 自管生命周期）与 dynamic（外部持有、运行期可替换，如实例矩阵缓冲）两类入口。
 * @group 几何
 */
export class VertexInputBundle {
    private _entries: VertexInputEntry[] = [];
    private _indexBufferInfo: Nullable<IndexEntry> = null;
    private _indexInfo: IndexInfo = {
        gpuBuffer: null,
        byteLength: 0,
        format: INDEX_FORMAT.UINT16,
        count: 0
    };

    private _createLayout(desc: VertexInputEntryDesc): GPUVertexBufferLayout {
        return {
            stepMode: desc.stepMode,
            arrayStride: desc.arrayStride,
            attributes: desc.attributes.map(attr => ({
                shaderLocation: attr.shaderLocation,
                offset: attr.offset,
                format: attr.format
            }))
        };
    }

    public addEntry(
        desc: VertexInputEntryDesc,
        data: ArrayBufferView,
        usage: GPUBufferUsageFlags
    ): void {
        const bufferRes = new GPUBufferResource({
            size: data.byteLength,
            usage: usage | GPUBufferUsage.COPY_DST
        }, data);

        this._entries.push({ kind: 'owned', bufferRes, layout: this._createLayout(desc) });
    }

    /**
     * 添加由外部持有的顶点输入槽位（如实例矩阵缓冲）。
     *
     * 与 {@link addEntry} 的区别：
     *  - 不创建、也不释放 GPUBuffer；缓冲生命周期完全由 `source` 的持有者管理，
     *    因此持有者可在运行期扩容/替换缓冲，gather 时读取最新值；
     *  - 布局在注册后固定（扩容不改变 stride/attributes，无需重建管线）；
     *  - 不能通过 {@link update} / {@link updateRange} 写入，必须由持有者自行提交。
     *
     * @returns 槽位索引
     */
    public addDynamicEntry(desc: VertexInputEntryDesc, source: () => DynamicVertexInputSource): number {
        this._entries.push({ kind: 'dynamic', source, layout: this._createLayout(desc) });
        return this._entries.length - 1;
    }

    /**
     * 添加骨骼索引顶点输入槽位。
     * 格式根据数据类型自动选择: Uint8Array -> uint8x4, Uint16Array -> uint16x4。
     * 每个顶点固定包含 4 个骨骼索引。
     */
    public addBoneIndexEntry(
        shaderLocation: number,
        data: Uint8Array | Uint16Array,
        usage: GPUBufferUsageFlags
    ): void {
        const isUint8 = data instanceof Uint8Array;
        this.addEntry({
            stepMode: VERTEX_STEP_MODE.VERTEX,
            arrayStride: isUint8 ? 4 : 8,
            attributes: [
                {
                    shaderLocation,
                    offset: 0,
                    format: isUint8 ? VERTEX_FORMAT.UINT8X4 : VERTEX_FORMAT.UINT16X4
                }
            ]
        }, data, usage);
    }

    /**
     * 添加骨骼权重顶点输入槽位, 格式固定为 float32x4。
     * 每个顶点固定包含 4 个骨骼权重。
     */
    public addBoneWeightEntry(
        shaderLocation: number,
        data: Float32Array,
        usage: GPUBufferUsageFlags
    ): void {
        this.addEntry({
            stepMode: VERTEX_STEP_MODE.VERTEX,
            arrayStride: 16,
            attributes: [
                { shaderLocation, offset: 0, format: VERTEX_FORMAT.FLOAT32X4 }
            ]
        }, data, usage);
    }

    public setIndex(data: Uint16Array | Uint32Array): void {
        if (this._indexBufferInfo) {
            ResourceManager.instance.release(this._indexBufferInfo.bufferRes);
        }

        const bufferRes = new GPUBufferResource({
            size: data.byteLength,
            usage: GPUBufferUsage.INDEX | GPUBufferUsage.COPY_DST
        }, data);

        let format: GPUIndexFormat;
        if (data instanceof Uint16Array) {
            format = INDEX_FORMAT.UINT16;
        } else {
            format = INDEX_FORMAT.UINT32;
        }

        this._indexBufferInfo = {
            bufferRes,
            format,
            count: data.length
        };
    }

    public update(slotIndex: number, data: ArrayBufferView): void {
        const entry = this._entries[slotIndex];
        if (!entry) throw new Error(`VertexInputBundle 中槽位 slot[${slotIndex}] 不存在!`);
        if (entry.kind !== 'owned') {
            throw new Error(`VertexInputBundle: 槽位 slot[${slotIndex}] 为外部持有的动态缓冲，请通过其持有者更新!`);
        }
        entry.bufferRes.write(data, 0);
    }

    /**
     * 按区间更新某个拥有型槽位（逐帧局部更新使用）。
     * @param bufferByteOffset 目标缓冲字节偏移（4 字节对齐）
     * @param dataElementOffset 数据视图内元素偏移（非字节数）
     * @param elementCount 写入元素个数（非字节数）
     */
    public updateRange(
        slotIndex: number,
        data: ArrayBufferView,
        bufferByteOffset: number,
        dataElementOffset: number,
        elementCount: number
    ): void {
        const entry = this._entries[slotIndex];
        if (!entry) throw new Error(`VertexInputBundle 中槽位 slot[${slotIndex}] 不存在!`);
        if (entry.kind !== 'owned') {
            throw new Error(`VertexInputBundle: 槽位 slot[${slotIndex}] 为外部持有的动态缓冲，请通过其持有者更新!`);
        }
        entry.bufferRes.writeRange(data, bufferByteOffset, dataElementOffset, elementCount);
    }

    public updateIndex(data: Uint16Array | Uint32Array): void {
        if (!this._indexBufferInfo) throw new Error("VertexInputBundle: index buffer not set, cannot updateIndex");
        this._indexBufferInfo.bufferRes.write(data, 0);
        this._indexBufferInfo.count = data.length;
    }

    private _resolveBuffer(entry: VertexInputEntry): Nullable<GPUBuffer> {
        return entry.kind === 'owned' ? entry.bufferRes.buffer : entry.source().gpuBuffer;
    }

    private _resolveByteLength(entry: VertexInputEntry): number {
        return entry.kind === 'owned' ? entry.bufferRes.buffer.size : entry.source().byteLength;
    }

    public getVertexBuffers(): VertexBuffer[] {
        return this._entries.map(entry => ({
            gpuBuffer: this._resolveBuffer(entry),
            byteLength: this._resolveByteLength(entry)
        }));
    }

    /**
     * 把顶点 GPUBuffer 写入复用数组（不生成临时对象/数组）。
     * 返回有效槽位数量；调用方按该数量遍历。
     * 外部持有的动态槽位每次调用都会重新取值，因此缓冲可被持有者替换/扩容。
     */
    public gatherGPUBuffers(out: Array<GPUBuffer | undefined>): number {
        const count = this._entries.length;
        for (let i = 0; i < count; i++) {
            out[i] = this._resolveBuffer(this._entries[i]) ?? undefined;
        }
        return count;
    }

    public getLayouts(): GPUVertexBufferLayout[] {
        return this._entries.map(e => ({ ...e.layout }));
    }

    public get slotCount(): number {
        return this._entries.length;
    }

    public getLayoutAt(slotIndex: number): GPUVertexBufferLayout | undefined {
        const e = this._entries[slotIndex];
        if (!e) return undefined;
        return { ...e.layout };
    }

    public get index(): Nullable<IndexInfo> {
        const info = this._indexBufferInfo;
        if (!info) return null;
        const out = this._indexInfo;
        out.gpuBuffer = info.bufferRes.buffer;
        out.byteLength = info.bufferRes.buffer.size;
        out.format = info.format;
        out.count = info.count;
        return out;
    }

    public destroy(): void {
        for (const entry of this._entries) {
            if (entry.kind === 'owned') {
                ResourceManager.instance.release(entry.bufferRes);
            }
        }
        this._entries.length = 0;

        if (this._indexBufferInfo) {
            ResourceManager.instance.release(this._indexBufferInfo.bufferRes);
            this._indexBufferInfo = null;
        }
    }

    /** 顶点输入槽位视图（对外只暴露公开布局，不泄漏内部资源类型）。 */
    public get entries(): ReadonlyArray<{ readonly layout: GPUVertexBufferLayout }> {
        return this._entries;
    }
}