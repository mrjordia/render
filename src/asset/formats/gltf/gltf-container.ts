import { GltfBufferView, GltfMeshoptCompressionExtension, GltfRoot } from './gltf-types';
import type { GltfMeshoptDecoder, GltfMeshoptFilter, GltfMeshoptMode } from './gltf-meshopt';

/** GLB 文件头 magic: "glTF" */
const GLB_MAGIC = 0x46546C67;
/** GLB JSON chunk 类型 */
const GLB_CHUNK_JSON = 0x4E4F534A;
/** GLB BIN chunk 类型 */
const GLB_CHUNK_BIN = 0x004E4942;

const TEXT_DECODER = new TextDecoder('utf-8');

/** 用于测试或自定义网络层的最小 fetch 响应接口 */
export interface GltfFetchResponse {
    ok: boolean;
    status: number;
    statusText: string;
    arrayBuffer(): Promise<ArrayBuffer>;
}

/** glTF 资源抓取函数 `(url) => Promise<GltfFetchResponse>`。 */
export type GltfFetch = (url: string) => Promise<GltfFetchResponse>;

/** glTF 容器选项。 */
export interface GltfContainerOptions {
    /** 相对资源（.bin / 图片）的基准目录，默认从 glTF 文件 URL 推导 */
    baseUrl?: string;
    /** 自定义 fetch，便于测试或接入资源系统 */
    fetch?: GltfFetch;
    /** 是否提取图片源，默认 true */
    extractImages?: boolean;
    /**
     * 可选的 `EXT_meshopt_compression` 解码器；不提供时核心不会自动加载 WASM。
     * 自定义 decoder 不参与资产缓存自动 key，使用共享缓存时建议同时提供稳定 `key`。
     */
    meshoptDecoder?: GltfMeshoptDecoder;
}

/** glTF 解析选项。 */
export interface GltfParseOptions extends GltfContainerOptions {
    /** 原始 glTF / GLB 文件 URL */
    sourceUri?: string;
}

/** 图片源：外部 URL 或内嵌字节 */
export interface GltfImageSource {
    index: number;
    name: string;
    /** 原始 uri（外部 URL / data URI），bufferView 图片为 null */
    uri: string | null;
    /** 解析后的绝对 URL，bufferView / data URI 图片为 null */
    resolvedUri: string | null;
    mimeType: string | null;
    /** 内嵌图片字节（data URI 或 bufferView），外部图片为 null */
    data: Uint8Array | null;
}

/** glTF 容器（解析后的 buffer / 访问器 / 图片等数据）。 */
export interface GltfContainer {
    json: GltfRoot;
    /**
     * 二进制数据：前若干项按 glTF `buffers` 索引对齐；
     * Meshopt 等容器阶段解码结果会追加在末尾，并由对应 `bufferView.buffer` 引用。
     */
    buffers: ArrayBuffer[];
    /** 按 glTF images 索引对齐的图片源 */
    images: GltfImageSource[];
    /** 资源基准目录 */
    baseUrl: string;
    /** glTF / GLB 文件 URL */
    sourceUri: string;
    isGLB: boolean;
    /** GLB 的 BIN chunk，普通 .gltf 为 null */
    binChunk: ArrayBuffer | null;
}

/** 解析后的 data URI（mime + 二进制数据）。 */
export interface ParsedDataUri {
    mimeType: string | null;
    data: Uint8Array;
}

const defaultFetch: GltfFetch = (url) => fetch(url);

function fail(message: string): never {
    throw new Error(`[GltfContainer] ${message}`);
}

function getDocumentBase(): string {
    if (typeof document !== 'undefined' && document.baseURI) {
        return document.baseURI;
    }
    return 'http://localhost/';
}

/**
 * 把相对 URI 解析为绝对地址（基于 baseUrl）。
 * @param uri 相对或绝对 URI
 * @param baseUrl 基准地址
 * @returns 解析后的绝对地址
 * @group 资产
 */
export function resolveUri(uri: string, baseUrl: string): string {
    try {
        return new URL(uri, baseUrl).href;
    } catch {
        return uri;
    }
}

function toAbsoluteUrl(url: string): string {
    try {
        return new URL(url, getDocumentBase()).href;
    } catch {
        return url;
    }
}

function normalizeBaseUrl(baseUrl?: string): string {
    const value = baseUrl && baseUrl.length > 0 ? baseUrl : getDocumentBase();
    return value.endsWith('/') ? value : `${value}/`;
}

function deriveBaseUrl(sourceUri?: string): string {
    if (!sourceUri) return normalizeBaseUrl();
    const absolute = toAbsoluteUrl(sourceUri);
    try {
        return new URL('.', absolute).href;
    } catch {
        const index = absolute.lastIndexOf('/');
        return index >= 0 ? absolute.slice(0, index + 1) : normalizeBaseUrl();
    }
}

/** 判断是否为 data URI */
export function isDataUri(uri: string): boolean {
    return uri.startsWith('data:');
}

function decodeBase64(payload: string): Uint8Array {
    const encoded = payload.replace(/\s+/g, '');
    const atobFn = (globalThis as { atob?: (data: string) => string }).atob;
    if (!atobFn) fail('当前环境不支持 atob，无法解析 base64 data URI');

    const binary = atobFn(encoded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i) & 0xFF;
    }
    return bytes;
}

function decodePercentEncoded(payload: string): Uint8Array {
    const bytes: number[] = [];
    for (let i = 0; i < payload.length; i++) {
        const char = payload[i];
        if (char === '%' && i + 2 < payload.length) {
            const value = Number.parseInt(payload.slice(i + 1, i + 3), 16);
            if (!Number.isNaN(value)) {
                bytes.push(value);
                i += 2;
                continue;
            }
        }
        bytes.push(char.charCodeAt(0) & 0xFF);
    }
    return new Uint8Array(bytes);
}

/** 解析 data URI，失败时抛出错误 */
export function parseDataUri(uri: string): ParsedDataUri {
    if (!isDataUri(uri)) fail(`不是 data URI: ${uri.slice(0, 32)}`);

    const commaIndex = uri.indexOf(',');
    if (commaIndex < 0) fail('data URI 缺少逗号分隔符');

    const meta = uri.slice(5, commaIndex);
    const payload = uri.slice(commaIndex + 1);
    const isBase64 = /;base64/i.test(meta);
    const mimeType = meta.split(';')[0] || null;

    return {
        mimeType,
        data: isBase64 ? decodeBase64(payload) : decodePercentEncoded(payload),
    };
}

function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
    if (bytes.byteOffset === 0 && bytes.byteLength === bytes.buffer.byteLength) {
        return bytes.buffer as ArrayBuffer;
    }
    return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
}

function decodeJsonBytes(bytes: Uint8Array): GltfRoot {
    const text = TEXT_DECODER.decode(bytes)
        .replace(/^\uFEFF/, '')
        .replace(/\u0000+$/g, '')
        .trimEnd();
    try {
        return JSON.parse(text) as GltfRoot;
    } catch (error) {
        fail(`glTF JSON 解析失败: ${(error as Error).message}`);
    }
}

function validateRoot(json: GltfRoot): void {
    if (!json || typeof json !== 'object') fail('glTF JSON 根节点无效');
    if (!json.asset || typeof json.asset.version !== 'string') fail('glTF 缺少 asset.version');
    if (!json.asset.version.startsWith('2.')) {
        fail(`不支持的 glTF 版本: ${json.asset.version}，仅支持 2.x`);
    }
}

function isGlbBuffer(buffer: ArrayBuffer): boolean {
    if (buffer.byteLength < 4) return false;
    return new DataView(buffer).getUint32(0, true) === GLB_MAGIC;
}


function parseGlb(buffer: ArrayBuffer): { json: GltfRoot; binChunk: ArrayBuffer | null } {
    if (buffer.byteLength < 12) fail('GLB 文件长度不足 12 字节');

    const view = new DataView(buffer);
    const magic = view.getUint32(0, true);
    if (magic !== GLB_MAGIC) fail('GLB magic 校验失败，文件不是合法 GLB');

    const version = view.getUint32(4, true);
    if (version !== 2) fail(`不支持的 GLB 版本: ${version}`);

    const declaredLength = view.getUint32(8, true);
    if (declaredLength > buffer.byteLength) {
        fail(`GLB 声明长度 ${declaredLength} 超过实际长度 ${buffer.byteLength}`);
    }

    const totalLength = Math.min(declaredLength, buffer.byteLength);
    let offset = 12;
    let jsonChunk: ArrayBuffer | null = null;
    let binChunk: ArrayBuffer | null = null;

    while (offset + 8 <= totalLength) {
        const chunkLength = view.getUint32(offset, true);
        const chunkType = view.getUint32(offset + 4, true);
        const dataStart = offset + 8;
        const dataEnd = dataStart + chunkLength;
        if (dataEnd > totalLength) fail('GLB chunk 长度越界');

        if (chunkType === GLB_CHUNK_JSON) {
            if (jsonChunk) fail('GLB 存在多个 JSON chunk');
            jsonChunk = buffer.slice(dataStart, dataEnd);
        } else if (chunkType === GLB_CHUNK_BIN && !binChunk) {
            binChunk = buffer.slice(dataStart, dataEnd);
        }

        offset = dataEnd;
    }

    if (!jsonChunk) fail('GLB 缺少 JSON chunk');

    return {
        json: decodeJsonBytes(new Uint8Array(jsonChunk)),
        binChunk,
    };
}

const MESHOPT_COMPRESSION_EXTENSION = 'EXT_meshopt_compression';

function isMeshoptFallbackBuffer(json: GltfRoot, bufferIndex: number): boolean {
    const buffer = json.buffers?.[bufferIndex];
    const bufferExt = buffer?.extensions?.[MESHOPT_COMPRESSION_EXTENSION];
    if (
        bufferExt
        && typeof bufferExt === 'object'
        && !Array.isArray(bufferExt)
        && (bufferExt as { fallback?: unknown }).fallback === true
    ) {
        return true;
    }
    return (json.bufferViews ?? []).some(view =>
        view.buffer === bufferIndex
        && view.extensions?.[MESHOPT_COMPRESSION_EXTENSION] !== undefined
    );
}

function hasFallbackBufferData(view: GltfBufferView, buffers: ArrayBuffer[]): boolean {
    const buffer = buffers[view.buffer];
    if (!buffer || buffer.byteLength === 0) return false;
    const offset = view.byteOffset ?? 0;
    return view.byteLength > 0
        && offset >= 0
        && offset + view.byteLength <= buffer.byteLength;
}

async function loadBuffers(
    json: GltfRoot,
    binChunk: ArrayBuffer | null,
    baseUrl: string,
    fetcher: GltfFetch
): Promise<ArrayBuffer[]> {
    const buffers = json.buffers ?? [];

    return Promise.all(buffers.map(async (bufferInfo, index) => {
        let data: ArrayBuffer;
        let isPlaceholder = false;

        if (!bufferInfo.uri) {
            if (index === 0 && binChunk) {
                data = binChunk;
            } else if (isMeshoptFallbackBuffer(json, index)) {
                // Meshopt fallback 占位 buffer 无需实际数据；bufferView 将在解码阶段替换为解压结果
                data = new ArrayBuffer(0);
                isPlaceholder = true;
            } else {
                fail(`buffers[${index}] 缺少 uri，且没有 GLB BIN chunk`);
            }
        } else if (isDataUri(bufferInfo.uri)) {
            data = toArrayBuffer(parseDataUri(bufferInfo.uri).data);
        } else {
            const bufferUrl = resolveUri(bufferInfo.uri, baseUrl);
            const response = await fetcher(bufferUrl);
            if (!response.ok) {
                fail(`加载 ${bufferUrl} 失败: ${response.status} ${response.statusText}`);
            }
            data = await response.arrayBuffer();
        }

        if (!isPlaceholder && bufferInfo.byteLength > data.byteLength) {
            console.warn(
                `[GltfContainer] buffers[${index}] 声明长度 ${bufferInfo.byteLength} ` +
                `大于实际数据长度 ${data.byteLength}`
            );
        }
        return data;
    }));
}

/**
 * 解压所有带 `EXT_meshopt_compression` 的 bufferView。
 *
 * @remarks
 * 解码发生在图片提取与 accessor 读取之前，因此几何、蒙皮、动画、图片等共享同一结果。
 * 无可用 decoder 时：optional 扩展且 fallback bufferView 有真实数据则沿用 fallback；
 * required 扩展或无 fallback 时抛出明确错误。
 */
async function decodeMeshoptBufferViews(
    json: GltfRoot,
    buffers: ArrayBuffer[],
    decoder?: GltfMeshoptDecoder
): Promise<void> {
    const bufferViews = json.bufferViews ?? [];
    const meshoptViews: Array<{
        index: number;
        view: GltfBufferView;
        extension: GltfMeshoptCompressionExtension;
    }> = [];

    for (let index = 0; index < bufferViews.length; index++) {
        const view = bufferViews[index];
        const raw = view.extensions?.[MESHOPT_COMPRESSION_EXTENSION];
        if (raw === undefined) continue;
        if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
            fail(`bufferView[${index}] 的 EXT_meshopt_compression 结构非法`);
        }
        meshoptViews.push({
            index,
            view,
            extension: raw as GltfMeshoptCompressionExtension,
        });
    }
    if (meshoptViews.length === 0) return;

    const required = (json.extensionsRequired ?? []).includes(MESHOPT_COMPRESSION_EXTENSION);
    const usableDecoder = decoder
        && decoder.supported !== false
        && decoder.ready !== false
        ? decoder
        : null;
    if (usableDecoder?.ready && typeof (usableDecoder.ready as Promise<void>).then === 'function') {
        await usableDecoder.ready;
    }

    let warnedFallback = false;
    for (const { index, view, extension } of meshoptViews) {
        if (!usableDecoder) {
            if (required) {
                fail('EXT_meshopt_compression 为 required 扩展，但未提供可用的 meshoptDecoder');
            }
            if (hasFallbackBufferData(view, buffers)) {
                if (!warnedFallback) {
                    console.warn(
                        '[GltfContainer] 未提供 meshoptDecoder，使用 EXT_meshopt_compression bufferView 的 fallback 数据'
                    );
                    warnedFallback = true;
                }
                continue;
            }
            fail(
                `bufferView[${index}] 使用了 EXT_meshopt_compression，` +
                '但未提供 meshoptDecoder 且无可用 fallback 数据'
            );
        }

        const activeDecoder = usableDecoder!;
        const compressedBufferIndex = extension.buffer;
        if (!Number.isInteger(compressedBufferIndex) || compressedBufferIndex < 0) {
            fail(`bufferView[${index}] 的 EXT_meshopt_compression.buffer 非法: ${compressedBufferIndex}`);
        }
        const compressedBuffer = buffers[compressedBufferIndex];
        if (!compressedBuffer) {
            fail(`bufferView[${index}] 的 EXT_meshopt_compression 引用了不存在的 buffer ${compressedBufferIndex}`);
        }
        const sourceOffset = extension.byteOffset ?? 0;
        const sourceLength = extension.byteLength;
        if (
            !Number.isInteger(sourceOffset)
            || sourceOffset < 0
            || !Number.isInteger(sourceLength)
            || sourceLength < 0
            || sourceOffset + sourceLength > compressedBuffer.byteLength
        ) {
            fail(
                `bufferView[${index}] 的 Meshopt 压缩数据越界: ` +
                `offset=${sourceOffset}, length=${sourceLength}, bufferLength=${compressedBuffer.byteLength}`
            );
        }
        if (!Number.isInteger(extension.byteStride) || extension.byteStride <= 0) {
            fail(`bufferView[${index}] 的 EXT_meshopt_compression.byteStride 非法: ${extension.byteStride}`);
        }
        if (!Number.isInteger(extension.count) || extension.count <= 0) {
            fail(`bufferView[${index}] 的 EXT_meshopt_compression.count 非法: ${extension.count}`);
        }
        const mode = extension.mode;
        if (mode !== 'ATTRIBUTES' && mode !== 'TRIANGLES' && mode !== 'INDICES') {
            fail(`bufferView[${index}] 的 EXT_meshopt_compression.mode 非法: ${String(mode)}`);
        }
        const filter = extension.filter ?? 'NONE';
        if (
            filter !== 'NONE'
            && filter !== 'OCTAHEDRAL'
            && filter !== 'QUATERNION'
            && filter !== 'EXPONENTIAL'
        ) {
            fail(`bufferView[${index}] 的 EXT_meshopt_compression.filter 非法: ${String(filter)}`);
        }

        const decodedLength = extension.byteStride * extension.count;
        const target = new Uint8Array(decodedLength);
        let returned: void | Uint8Array;
        try {
            returned = activeDecoder.decodeGltfBuffer(
                target,
                extension.count,
                extension.byteStride,
                new Uint8Array(compressedBuffer, sourceOffset, sourceLength),
                mode as GltfMeshoptMode,
                filter as GltfMeshoptFilter
            );
        } catch (error) {
            fail(`bufferView[${index}] Meshopt 解码失败: ${(error as Error).message}`);
        }
        const decoded = returned instanceof Uint8Array ? returned : target;
        if (decoded.byteLength < decodedLength) {
            fail(
                `bufferView[${index}] Meshopt 解压结果长度不足: ` +
                `${decoded.byteLength} < ${decodedLength}`
            );
        }
        const decodedBytes = decoded.byteLength === decodedLength
            ? decoded
            : decoded.subarray(0, decodedLength);
        // 解码器可能返回 WASM 内存视图，复制到独立 ArrayBuffer 避免后续增长/复用导致数据失效
        const decodedBuffer = toArrayBuffer(decodedBytes.slice());

        if (view.byteLength !== decodedLength) {
            console.warn(
                `[GltfContainer] bufferView[${index}] byteLength=${view.byteLength} ` +
                `与 Meshopt 解压长度 ${decodedLength} 不一致，已按解压长度处理`
            );
        }
        const decodedBufferIndex = buffers.length;
        buffers.push(decodedBuffer);
        view.buffer = decodedBufferIndex;
        view.byteOffset = 0;
        view.byteLength = decodedLength;
        view.byteStride = extension.byteStride;
        if (view.extensions) {
            delete (view.extensions as Record<string, unknown>)[MESHOPT_COMPRESSION_EXTENSION];
            if (Object.keys(view.extensions).length === 0) {
                delete view.extensions;
            }
        }
    }
}

function extractImages(
    json: GltfRoot,
    buffers: ArrayBuffer[],
    baseUrl: string
): GltfImageSource[] {
    const images = json.images ?? [];
    const bufferViews = json.bufferViews ?? [];

    return images.map((image, index) => {
        const name = image.name ?? `image_${index}`;

        if (image.bufferView != null) {
            const bufferView = bufferViews[image.bufferView];
            if (!bufferView) fail(`images[${index}] 引用了不存在的 bufferView ${image.bufferView}`);

            const buffer = buffers[bufferView.buffer];
            if (!buffer) fail(`bufferView ${image.bufferView} 引用了不存在的 buffer ${bufferView.buffer}`);

            const start = bufferView.byteOffset ?? 0;
            const end = start + bufferView.byteLength;
            if (end > buffer.byteLength) fail(`images[${index}] 的 bufferView 越界`);

            return {
                index,
                name,
                uri: null,
                resolvedUri: null,
                mimeType: image.mimeType ?? null,
                data: new Uint8Array(buffer, start, bufferView.byteLength).slice(),
            };
        }

        if (image.uri) {
            if (isDataUri(image.uri)) {
                const parsed = parseDataUri(image.uri);
                return {
                    index,
                    name,
                    uri: image.uri,
                    resolvedUri: null,
                    mimeType: image.mimeType ?? parsed.mimeType,
                    data: parsed.data,
                };
            }
            return {
                index,
                name,
                uri: image.uri,
                resolvedUri: resolveUri(image.uri, baseUrl),
                mimeType: image.mimeType ?? null,
                data: null,
            };
        }

        console.warn(`[GltfContainer] images[${index}] 既没有 uri 也没有 bufferView，已忽略`);
        return {
            index,
            name,
            uri: null,
            resolvedUri: null,
            mimeType: image.mimeType ?? null,
            data: null,
        };
    });
}


/**
 * 解析已经读取到内存的 glTF / GLB 数据。
 * 外部 .bin 与 data URI 缓冲会在该函数内异步加载完成。
 */
export async function parseGltfContainer(
    buffer: ArrayBuffer,
    options: GltfParseOptions = {}
): Promise<GltfContainer> {
    const fetcher = options.fetch ?? defaultFetch;
    const isGLB = isGlbBuffer(buffer);
    const sourceUri = options.sourceUri ?? '';
    const baseUrl = options.baseUrl
        ? normalizeBaseUrl(options.baseUrl)
        : deriveBaseUrl(options.sourceUri);

    let json: GltfRoot;
    let binChunk: ArrayBuffer | null = null;

    if (isGLB) {
        const parsed = parseGlb(buffer);
        json = parsed.json;
        binChunk = parsed.binChunk;
    } else {
        json = decodeJsonBytes(new Uint8Array(buffer));
        binChunk = null;
    }

    validateRoot(json);

    const buffers = await loadBuffers(json, binChunk, baseUrl, fetcher);
    await decodeMeshoptBufferViews(json, buffers, options.meshoptDecoder);
    const images = options.extractImages === false
        ? []
        : extractImages(json, buffers, baseUrl);

    return {
        json,
        buffers,
        images,
        baseUrl,
        sourceUri,
        isGLB,
        binChunk,
    };
}

/** 异步加载 glTF / GLB 文件并完成全部缓冲解析 */
export async function loadGltfContainer(
    url: string,
    options: GltfContainerOptions = {}
): Promise<GltfContainer> {
    const fetcher = options.fetch ?? defaultFetch;
    const sourceUri = toAbsoluteUrl(url);

    const response = await fetcher(sourceUri);
    if (!response.ok) {
        fail(`加载 ${sourceUri} 失败: ${response.status} ${response.statusText}`);
    }

    const buffer = await response.arrayBuffer();
    return parseGltfContainer(buffer, {
        ...options,
        sourceUri,
    });
}

