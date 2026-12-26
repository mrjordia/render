/// <reference types="node" />
/**
 * glTF `EXT_meshopt_compression` 可选注入测试。
 *
 * 覆盖：容器阶段解压与 bufferView 替换、mode/filter 透传、decoder ready、
 * fallback / required / 缺失 decoder 策略，以及 Parser / Loader 选项透传。
 */
import { strict as assert } from 'node:assert';
import { Buffer } from 'node:buffer';
import { readFileSync } from 'node:fs';

// ts-node 不经过 webpack 的 .wgsl raw loader，先安装最小 require hook
const requireExtensions = require.extensions as unknown as Record<
    string,
    (module: { exports: unknown }, filename: string) => void
>;
requireExtensions['.wgsl'] = (module, filename) => {
    module.exports = readFileSync(filename, 'utf8');
};

const g = globalThis as unknown as Record<string, unknown>;
g.GPUShaderStage = { VERTEX: 1, FRAGMENT: 2, COMPUTE: 4 };
g.GPUTextureUsage = {
    COPY_SRC: 1,
    COPY_DST: 2,
    TEXTURE_BINDING: 4,
    STORAGE_BINDING: 8,
    RENDER_ATTACHMENT: 16,
};
g.GPUBufferUsage = {
    MAP_READ: 1,
    MAP_WRITE: 2,
    COPY_SRC: 4,
    COPY_DST: 8,
    INDEX: 16,
    VERTEX: 32,
    UNIFORM: 64,
    STORAGE: 128,
    INDIRECT: 256,
    QUERY_RESOLVE: 512,
};

import type { GltfRoot } from '../src/asset/formats/gltf/gltf-types';
import {
    GLTF_ACCESSOR_TYPE,
    GLTF_COMPONENT_TYPE,
    GLTF_PRIMITIVE_MODE,
} from '../src/asset/formats/gltf/gltf-types';
import type { GltfMeshoptDecoder } from '../src/asset/formats/gltf/gltf-meshopt';
import type { GltfParser } from '../src/asset/formats/gltf/gltf-parser';
import type { GltfAssetResource } from '../src/asset/formats/gltf/gltf-asset';
import type { AssetCreateContext } from '../src/asset/asset-loader';
import type { AssetDescriptor } from '../src/asset/asset-types';
import { ASSET_TYPE } from '../src/asset/asset-types';

const { parseGltfContainer } = require('../src/asset/formats/gltf/gltf-container') as typeof import('../src/asset/formats/gltf/gltf-container');
const { GltfParser: GltfParserClass } = require('../src/asset/formats/gltf/gltf-parser') as typeof import('../src/asset/formats/gltf/gltf-parser');
const { GltfLoader } = require('../src/asset/loaders/gltf-loader') as typeof import('../src/asset/loaders/gltf-loader');
const { GltfModelLoader } = require('../src/asset/loaders/gltf-model-loader') as typeof import('../src/asset/loaders/gltf-model-loader');

interface DecodeCall {
    readonly count: number;
    readonly size: number;
    readonly mode: string;
    readonly filter: string;
    readonly source: number[];
    readonly targetLength: number;
    readonly readyResolved: boolean;
}

function createFakeDecoder(
    write?: (target: Uint8Array) => void | Uint8Array
): {
    decoder: GltfMeshoptDecoder;
    calls: DecodeCall[];
    getReadyResolved: () => boolean;
} {
    let readyResolved = false;
    const ready = Promise.resolve().then(() => {
        readyResolved = true;
    });
    const calls: DecodeCall[] = [];
    const decoder: GltfMeshoptDecoder = {
        supported: true,
        ready,
        decodeGltfBuffer(target, count, size, source, mode, filter) {
            calls.push({
                count,
                size,
                mode,
                filter: filter ?? 'NONE',
                source: Array.from(source),
                targetLength: target.length,
                readyResolved,
            });
            if (write) return write(target);
            for (let i = 0; i < target.length; i++) {
                target[i] = (i + 1) & 0xff;
            }
            return undefined;
        },
    };
    return {
        decoder,
        calls,
        getReadyResolved: () => readyResolved,
    };
}

function dataUri(bytes: Uint8Array): string {
    return `data:application/octet-stream;base64,${Buffer.from(bytes).toString('base64')}`;
}

function jsonToArrayBuffer(value: unknown): ArrayBuffer {
    const bytes = new TextEncoder().encode(JSON.stringify(value));
    return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
}

function expectedSequence(length: number, offset = 0): number[] {
    return Array.from({ length }, (_, index) => (index + offset + 1) & 0xff);
}

function captureWarnings<T>(run: () => T): { value: T; warnings: string[] } {
    const warnings: string[] = [];
    const originalWarn = console.warn;
    console.warn = (...args: unknown[]) => {
        warnings.push(args.map(String).join(' '));
    };
    try {
        return { value: run(), warnings };
    } finally {
        console.warn = originalWarn;
    }
}

async function captureWarningsAsync<T>(
    run: () => Promise<T>
): Promise<{ value: T; warnings: string[] }> {
    const warnings: string[] = [];
    const originalWarn = console.warn;
    console.warn = (...args: unknown[]) => {
        warnings.push(args.map(String).join(' '));
    };
    try {
        return { value: await run(), warnings };
    } finally {
        console.warn = originalWarn;
    }
}

const tests: Array<[string, () => Promise<void> | void]> = [];
function test(name: string, run: () => Promise<void> | void): void {
    tests.push([name, run]);
}

test('容器解码 Meshopt bufferView：参数、mode/filter、ready 与结果替换', async () => {
    const compressed1 = new Uint8Array([1, 2, 3, 4]);
    const compressed2 = new Uint8Array([0, 7, 8, 9]);
    const compressed3 = new Uint8Array([5, 6, 7, 8]);
    const root: GltfRoot = {
        asset: { version: '2.0' },
        extensionsUsed: ['EXT_meshopt_compression'],
        buffers: [
            { byteLength: 38 },
            { byteLength: compressed1.byteLength, uri: dataUri(compressed1) },
            { byteLength: compressed2.byteLength, uri: dataUri(compressed2) },
            { byteLength: compressed3.byteLength, uri: dataUri(compressed3) },
        ],
        bufferViews: [
            {
                buffer: 0,
                byteOffset: 0,
                byteLength: 24,
                extensions: {
                    EXT_meshopt_compression: {
                        buffer: 1,
                        byteOffset: 0,
                        byteLength: 4,
                        byteStride: 12,
                        count: 2,
                        mode: 'ATTRIBUTES',
                        filter: 'OCTAHEDRAL',
                    },
                },
            },
            {
                buffer: 0,
                byteOffset: 24,
                byteLength: 6,
                extensions: {
                    EXT_meshopt_compression: {
                        buffer: 2,
                        byteOffset: 1,
                        byteLength: 3,
                        byteStride: 2,
                        count: 3,
                        mode: 'TRIANGLES',
                    },
                },
            },
            {
                buffer: 0,
                byteOffset: 30,
                byteLength: 8,
                extensions: {
                    EXT_meshopt_compression: {
                        buffer: 3,
                        byteOffset: 0,
                        byteLength: 4,
                        byteStride: 2,
                        count: 4,
                        mode: 'INDICES',
                        filter: 'NONE',
                    },
                },
            },
        ],
    };

    const { decoder, calls, getReadyResolved } = createFakeDecoder();
    const container = await parseGltfContainer(jsonToArrayBuffer(root), {
        extractImages: false,
        meshoptDecoder: decoder,
    });

    assert.equal(getReadyResolved(), true, '应先等待 decoder.ready');
    assert.equal(calls.length, 3);
    assert.deepEqual(calls[0], {
        count: 2,
        size: 12,
        mode: 'ATTRIBUTES',
        filter: 'OCTAHEDRAL',
        source: [1, 2, 3, 4],
        targetLength: 24,
        readyResolved: true,
    });
    assert.deepEqual(calls[1], {
        count: 3,
        size: 2,
        mode: 'TRIANGLES',
        filter: 'NONE',
        source: [7, 8, 9],
        targetLength: 6,
        readyResolved: true,
    });
    assert.deepEqual(calls[2], {
        count: 4,
        size: 2,
        mode: 'INDICES',
        filter: 'NONE',
        source: [5, 6, 7, 8],
        targetLength: 8,
        readyResolved: true,
    });

    const views = container.json.bufferViews!;
    const expected = [
        { length: 24, stride: 12 },
        { length: 6, stride: 2 },
        { length: 8, stride: 2 },
    ];
    for (let i = 0; i < views.length; i++) {
        const view = views[i];
        assert.equal(view.byteOffset, 0);
        assert.equal(view.byteLength, expected[i].length);
        assert.equal(view.byteStride, expected[i].stride);
        assert.equal(view.extensions, undefined, '解码后应移除 EXT_meshopt_compression');
        const data = new Uint8Array(
            container.buffers[view.buffer],
            view.byteOffset ?? 0,
            view.byteLength
        );
        assert.deepEqual(Array.from(data), expectedSequence(expected[i].length));
    }
});

test('无 decoder 且 optional 扩展时使用 fallback bufferView 数据', async () => {
    const fallback = new Uint8Array([10, 11, 12, 13, 14, 15, 16, 17]);
    const compressed = new Uint8Array([1, 2]);
    const root: GltfRoot = {
        asset: { version: '2.0' },
        extensionsUsed: ['EXT_meshopt_compression'],
        buffers: [
            { byteLength: fallback.byteLength, uri: dataUri(fallback) },
            { byteLength: compressed.byteLength, uri: dataUri(compressed) },
        ],
        bufferViews: [
            {
                buffer: 0,
                byteOffset: 0,
                byteLength: fallback.byteLength,
                byteStride: 4,
                extensions: {
                    EXT_meshopt_compression: {
                        buffer: 1,
                        byteOffset: 0,
                        byteLength: compressed.byteLength,
                        byteStride: 4,
                        count: 2,
                        mode: 'ATTRIBUTES',
                    },
                },
            },
        ],
    };

    const { value: container, warnings } = await captureWarningsAsync(() =>
        parseGltfContainer(jsonToArrayBuffer(root), { extractImages: false })
    );
    const view = container.json.bufferViews![0];
    assert.equal(view.buffer, 0);
    assert.equal(view.byteOffset, 0);
    assert.equal(view.byteLength, fallback.byteLength);
    assert.notEqual(view.extensions?.['EXT_meshopt_compression'], undefined);
    assert.deepEqual(
        Array.from(new Uint8Array(container.buffers[0], 0, fallback.byteLength)),
        Array.from(fallback)
    );
    assert.ok(warnings.some(w => w.includes('fallback')));
});

test('decoder 返回结果数组时复制内容，不可用 decoder 按缺失处理', async () => {
    const fallback = new Uint8Array([1, 2, 3, 4]);
    const compressed = new Uint8Array([9, 9]);
    const root: GltfRoot = {
        asset: { version: '2.0' },
        extensionsUsed: ['EXT_meshopt_compression'],
        buffers: [
            { byteLength: fallback.byteLength, uri: dataUri(fallback) },
            { byteLength: compressed.byteLength, uri: dataUri(compressed) },
        ],
        bufferViews: [
            {
                buffer: 0,
                byteOffset: 0,
                byteLength: fallback.byteLength,
                extensions: {
                    EXT_meshopt_compression: {
                        buffer: 1,
                        byteOffset: 0,
                        byteLength: compressed.byteLength,
                        byteStride: 2,
                        count: 2,
                        mode: 'INDICES',
                    },
                },
            },
        ],
    };

    const returned = new Uint8Array([7, 8, 9, 10]);
    const { decoder } = createFakeDecoder(() => returned);
    const container = await parseGltfContainer(jsonToArrayBuffer(root), {
        extractImages: false,
        meshoptDecoder: decoder,
    });
    const view = container.json.bufferViews![0];
    const decoded = new Uint8Array(container.buffers[view.buffer], 0, view.byteLength);
    assert.deepEqual(Array.from(decoded), [7, 8, 9, 10]);
    returned[0] = 0xff;
    assert.equal(decoded[0], 7, '结果应复制到独立 ArrayBuffer');

    for (const unusable of [
        { ...decoder, supported: false },
        { ...decoder, ready: false },
    ]) {
        const { value: fallbackContainer, warnings } = await captureWarningsAsync(() =>
            parseGltfContainer(jsonToArrayBuffer(root), {
                extractImages: false,
                meshoptDecoder: unusable,
            })
        );
        assert.deepEqual(
            Array.from(new Uint8Array(fallbackContainer.buffers[0], 0, fallback.byteLength)),
            Array.from(fallback)
        );
        assert.ok(warnings.some(w => w.includes('fallback')));
    }

    await assert.rejects(
        parseGltfContainer(
            jsonToArrayBuffer({
                ...root,
                extensionsRequired: ['EXT_meshopt_compression'],
            }),
            {
                extractImages: false,
                meshoptDecoder: { ...decoder, ready: false },
            }
        ),
        /required|未提供可用的 meshoptDecoder/
    );
});

test('缺失 decoder 且无 fallback / required 扩展时明确失败', async () => {
    const compressed = new Uint8Array([1, 2, 3, 4]);
    const noFallbackRoot: GltfRoot = {
        asset: { version: '2.0' },
        extensionsUsed: ['EXT_meshopt_compression'],
        buffers: [{ byteLength: 8 }],
        bufferViews: [
            {
                buffer: 0,
                byteOffset: 0,
                byteLength: 8,
                extensions: {
                    EXT_meshopt_compression: {
                        buffer: 0,
                        byteOffset: 0,
                        byteLength: 4,
                        byteStride: 4,
                        count: 2,
                        mode: 'ATTRIBUTES',
                    },
                },
            },
        ],
    };
    await assert.rejects(
        parseGltfContainer(jsonToArrayBuffer(noFallbackRoot), { extractImages: false }),
        /未提供 meshoptDecoder|fallback/
    );

    const requiredRoot: GltfRoot = {
        asset: { version: '2.0' },
        extensionsRequired: ['EXT_meshopt_compression'],
        buffers: [
            { byteLength: 8, uri: dataUri(new Uint8Array(8)) },
            { byteLength: compressed.byteLength, uri: dataUri(compressed) },
        ],
        bufferViews: [
            {
                buffer: 0,
                byteOffset: 0,
                byteLength: 8,
                extensions: {
                    EXT_meshopt_compression: {
                        buffer: 1,
                        byteOffset: 0,
                        byteLength: compressed.byteLength,
                        byteStride: 4,
                        count: 2,
                        mode: 'ATTRIBUTES',
                    },
                },
            },
        ],
    };
    await assert.rejects(
        parseGltfContainer(jsonToArrayBuffer(requiredRoot), { extractImages: false }),
        /required|未提供可用的 meshoptDecoder/
    );
});

test('Meshopt 扩展字段非法时明确失败', async () => {
    const compressed = new Uint8Array([1, 2, 3, 4]);
    const root: GltfRoot = {
        asset: { version: '2.0' },
        extensionsUsed: ['EXT_meshopt_compression'],
        buffers: [
            { byteLength: 8 },
            { byteLength: compressed.byteLength, uri: dataUri(compressed) },
        ],
        bufferViews: [
            {
                buffer: 0,
                byteOffset: 0,
                byteLength: 8,
                extensions: {
                    EXT_meshopt_compression: {
                        buffer: 1,
                        byteOffset: 0,
                        byteLength: compressed.byteLength,
                        byteStride: 4,
                        count: 2,
                        mode: 'INVALID' as unknown as 'ATTRIBUTES',
                    },
                },
            },
        ],
    };
    const { decoder } = createFakeDecoder();
    await assert.rejects(
        parseGltfContainer(jsonToArrayBuffer(root), {
            extractImages: false,
            meshoptDecoder: decoder,
        }),
        /mode 非法/
    );
});

test('GltfLoader / GltfModelLoader / GltfParser 透传 meshoptDecoder', async () => {
    const { decoder } = createFakeDecoder();

    // GltfLoader.parse -> GltfParser
    const parserOptions: { value: { meshoptDecoder?: GltfMeshoptDecoder } | null } = { value: null };
    const fakeParser = {
        async parse(_url: string, options: { meshoptDecoder?: GltfMeshoptDecoder }): Promise<unknown> {
            parserOptions.value = options;
            return { retain(): unknown { return this; } };
        },
    } as unknown as GltfParser;
    const loader = new GltfLoader(GltfModelLoader.instance, fakeParser);
    await loader.parse('http://localhost/model.gltf', { meshoptDecoder: decoder });
    assert.equal(parserOptions.value?.meshoptDecoder, decoder);

    // GltfLoader.load -> GltfModelLoader descriptor formatOptions
    const capturedDescriptor: { value: AssetDescriptor<ASSET_TYPE.MODEL> | null } = { value: null };
    const fakeModelLoader = {
        async load(descriptor: AssetDescriptor<ASSET_TYPE.MODEL>): Promise<unknown> {
            capturedDescriptor.value = descriptor;
            return {};
        },
    } as unknown as InstanceType<typeof GltfModelLoader>;
    const descriptorLoader = new GltfLoader(fakeModelLoader);
    await descriptorLoader.load('http://localhost/model.gltf', {
        meshoptDecoder: decoder,
        key: 'meshopt-test',
    });
    const formatOptions = capturedDescriptor.value?.options?.formatOptions as {
        meshoptDecoder?: GltfMeshoptDecoder;
    } | undefined;
    assert.equal(formatOptions?.meshoptDecoder, decoder);

    // GltfModelLoader.create -> GltfParserOptions
    const modelLoaderParserOptions: { value: { meshoptDecoder?: GltfMeshoptDecoder } | null } = { value: null };
    const modelLoaderParser = {
        async parse(
            _url: string,
            options: { meshoptDecoder?: GltfMeshoptDecoder }
        ): Promise<GltfAssetResource> {
            modelLoaderParserOptions.value = options;
            return {} as GltfAssetResource;
        },
    } as unknown as GltfParser;
    const modelLoader = new GltfModelLoader({ parser: modelLoaderParser });
    const descriptor: AssetDescriptor<ASSET_TYPE.MODEL> = {
        type: ASSET_TYPE.MODEL,
        url: 'http://localhost/model.gltf',
        options: {
            formatOptions: { meshoptDecoder: decoder },
        },
    };
    await modelLoader.create(descriptor, {} as AssetCreateContext);
    assert.equal(modelLoaderParserOptions.value?.meshoptDecoder, decoder);
});

test('GltfParser.parse 使用注入 decoder 完成容器解码并被几何读取', async () => {
    const compressed = new Uint8Array([1, 2, 3, 4]);
    const positions = new Float32Array([
        0, 0, 0,
        1, 0, 0,
        0, 1, 0,
    ]);
    const positionBytes = new Uint8Array(
        positions.buffer,
        positions.byteOffset,
        positions.byteLength
    );
    const root: GltfRoot = {
        asset: { version: '2.0' },
        extensionsUsed: ['EXT_meshopt_compression'],
        buffers: [
            { byteLength: positionBytes.byteLength },
            { byteLength: compressed.byteLength, uri: dataUri(compressed) },
        ],
        bufferViews: [
            {
                buffer: 0,
                byteOffset: 0,
                byteLength: positionBytes.byteLength,
                extensions: {
                    EXT_meshopt_compression: {
                        buffer: 1,
                        byteOffset: 0,
                        byteLength: compressed.byteLength,
                        byteStride: 12,
                        count: 3,
                        mode: 'ATTRIBUTES',
                    },
                },
            },
        ],
        accessors: [
            {
                bufferView: 0,
                componentType: GLTF_COMPONENT_TYPE.FLOAT,
                count: 3,
                type: GLTF_ACCESSOR_TYPE.VEC3,
            },
        ],
        meshes: [
            {
                primitives: [
                    {
                        attributes: { POSITION: 0 },
                        mode: GLTF_PRIMITIVE_MODE.TRIANGLES,
                    },
                ],
            },
        ],
        nodes: [{ mesh: 0 }],
    };
    const { decoder, calls } = createFakeDecoder(target => {
        target.set(positionBytes);
    });
    const parser = new GltfParserClass();
    const asset = await parser.parse('http://localhost/model.gltf', {
        fetch: async () => ({
            ok: true,
            status: 200,
            statusText: 'OK',
            arrayBuffer: async () => jsonToArrayBuffer(root),
        }),
        meshoptDecoder: decoder,
        deferWebGPUInit: true,
        generateTangents: false,
    });
    try {
        assert.equal(calls.length, 1);
        assert.equal(calls[0].mode, 'ATTRIBUTES');
        assert.equal(calls[0].filter, 'NONE');
        const view = asset.container.json.bufferViews![0];
        const data = new Uint8Array(
            asset.container.buffers[view.buffer],
            view.byteOffset ?? 0,
            view.byteLength
        );
        assert.deepEqual(Array.from(data), Array.from(positionBytes));
        assert.equal(asset.geometries.length, 1);
        assert.deepEqual(
            Array.from(asset.geometries[0].positions),
            Array.from(positions)
        );
    } finally {
        asset.destroy();
    }
});

(async () => {
    let failed = 0;
    for (const [name, run] of tests) {
        try {
            await run();
            console.log(`  ok - ${name}`);
        } catch (error) {
            failed++;
            console.error(`  FAIL - ${name}`);
            console.error(error);
        }
    }

    if (failed > 0) {
        console.error(`gltf-meshopt: ${failed}/${tests.length} tests failed`);
        process.exit(1);
    }

    console.log(`gltf-meshopt: ${tests.length} tests passed`);
})();
