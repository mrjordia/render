/// <reference types="node" />
/**
 * glTF TEXCOORD_1 → 几何 uv2 接入测试。
 *
 * 覆盖静态/蒙皮几何、缺失属性、缺失 TEXCOORD_0、clone 与异常类型/数量回退。
 */
import { strict as assert } from 'node:assert';
import {
    GLTF_ACCESSOR_TYPE,
    GLTF_COMPONENT_TYPE,
    GLTF_PRIMITIVE_MODE,
} from '../src/asset/formats/gltf/gltf-types';

const g = globalThis as unknown as Record<string, unknown>;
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

const { setGPUDeviceProvider } = require('../src/core/gpu-device-provider') as typeof import('../src/core/gpu-device-provider');
import type {
    GltfAccessor,
    GltfBufferView,
    GltfPrimitive,
    GltfRoot,
} from '../src/asset/formats/gltf/gltf-types';

const { GltfGeometryBuilder } = require('../src/asset/formats/gltf/gltf-geometry-builder') as typeof import('../src/asset/formats/gltf/gltf-geometry-builder');
const {
    GltfMeshGeometry,
    GltfSkinnedMeshGeometry,
} = require('../src/asset/formats/gltf/gltf-geometry') as typeof import('../src/asset/formats/gltf/gltf-geometry');

class TestBuffer {
    public readonly views: GltfBufferView[] = [];
    public readonly accessors: GltfAccessor[] = [];
    private readonly chunks: Uint8Array[] = [];
    private length = 0;

    public add(
        array: Float32Array | Uint8Array | Uint16Array | Uint32Array,
        componentType: GLTF_COMPONENT_TYPE,
        type: GLTF_ACCESSOR_TYPE,
        count: number
    ): number {
        const bytes = new Uint8Array(array.buffer, array.byteOffset, array.byteLength);
        const viewIndex = this.views.length;
        this.views.push({
            buffer: 0,
            byteOffset: this.length,
            byteLength: bytes.byteLength,
        });
        this.chunks.push(bytes);
        this.length += bytes.byteLength;
        const padding = (4 - (this.length % 4)) % 4;
        if (padding > 0) {
            this.chunks.push(new Uint8Array(padding));
            this.length += padding;
        }

        const accessorIndex = this.accessors.length;
        this.accessors.push({
            bufferView: viewIndex,
            componentType,
            count,
            type,
        });
        return accessorIndex;
    }

    public finish(): ArrayBuffer {
        const buffer = new ArrayBuffer(this.length);
        const target = new Uint8Array(buffer);
        let offset = 0;
        for (const chunk of this.chunks) {
            target.set(chunk, offset);
            offset += chunk.byteLength;
        }
        return buffer;
    }
}

const POSITIONS = new Float32Array([
    0, 0, 0,
    1, 0, 0,
    0, 1, 0,
]);
const NORMALS = new Float32Array([
    0, 0, 1,
    0, 0, 1,
    0, 0, 1,
]);
const UV0 = new Float32Array([
    0, 0,
    1, 0,
    0, 1,
]);
const UV1 = new Float32Array([
    0.25, 0.5,
    0.75, 0.5,
    0.25, 1,
]);
const JOINTS = new Uint8Array([
    0, 0, 0, 0,
    0, 0, 0, 0,
    0, 0, 0, 0,
]);
const WEIGHTS = new Float32Array([
    1, 0, 0, 0,
    1, 0, 0, 0,
    1, 0, 0, 0,
]);

interface PrimitiveFixture {
    root: GltfRoot;
    buffer: ArrayBuffer;
}

function createFixture(options: {
    withUv0?: boolean;
    withUv1?: boolean;
    uv1AsVec3?: boolean;
    uv1Count?: number;
    withSkin?: boolean;
} = {}): PrimitiveFixture {
    const {
        withUv0 = true,
        withUv1 = true,
        uv1AsVec3 = false,
        uv1Count = 3,
        withSkin = false,
    } = options;
    const data = new TestBuffer();
    const attributes: Record<string, number> = {};
    attributes.POSITION = data.add(
        POSITIONS,
        GLTF_COMPONENT_TYPE.FLOAT,
        GLTF_ACCESSOR_TYPE.VEC3,
        3
    );
    attributes.NORMAL = data.add(
        NORMALS,
        GLTF_COMPONENT_TYPE.FLOAT,
        GLTF_ACCESSOR_TYPE.VEC3,
        3
    );
    if (withUv0) {
        attributes.TEXCOORD_0 = data.add(
            UV0,
            GLTF_COMPONENT_TYPE.FLOAT,
            GLTF_ACCESSOR_TYPE.VEC2,
            3
        );
    }
    if (withUv1) {
        if (uv1AsVec3) {
            attributes.TEXCOORD_1 = data.add(
                new Float32Array(uv1Count * 3).fill(0.5),
                GLTF_COMPONENT_TYPE.FLOAT,
                GLTF_ACCESSOR_TYPE.VEC3,
                uv1Count
            );
        } else {
            const uv1 = uv1Count === 3
                ? UV1
                : new Float32Array(uv1Count * 2).fill(0.5);
            attributes.TEXCOORD_1 = data.add(
                uv1,
                GLTF_COMPONENT_TYPE.FLOAT,
                GLTF_ACCESSOR_TYPE.VEC2,
                uv1Count
            );
        }
    }
    if (withSkin) {
        attributes.JOINTS_0 = data.add(
            JOINTS,
            GLTF_COMPONENT_TYPE.UNSIGNED_BYTE,
            GLTF_ACCESSOR_TYPE.VEC4,
            3
        );
        attributes.WEIGHTS_0 = data.add(
            WEIGHTS,
            GLTF_COMPONENT_TYPE.FLOAT,
            GLTF_ACCESSOR_TYPE.VEC4,
            3
        );
    }

    const buffer = data.finish();
    const primitive: GltfPrimitive = {
        attributes,
        mode: GLTF_PRIMITIVE_MODE.TRIANGLES,
    };
    const root: GltfRoot = {
        asset: { version: '2.0' },
        buffers: [{ byteLength: buffer.byteLength }],
        bufferViews: data.views,
        accessors: data.accessors,
        meshes: [{ primitives: [primitive] }],
    };
    return { root, buffer };
}

function buildGeometry(fixture: PrimitiveFixture, options: {
    skinned?: boolean;
    generateTangents?: boolean;
} = {}): InstanceType<typeof GltfMeshGeometry> | InstanceType<typeof GltfSkinnedMeshGeometry> {
    const builder = new GltfGeometryBuilder(fixture.root, [fixture.buffer], {
        deferWebGPUInit: true,
    });
    const result = builder.buildPrimitive(0, 0, {
        deferWebGPUInit: true,
        skinned: options.skinned ?? false,
        generateTangents: options.generateTangents ?? false,
    });
    assert.ok(result, 'primitive 应成功构建');
    return result.geometry as InstanceType<typeof GltfMeshGeometry> | InstanceType<typeof GltfSkinnedMeshGeometry>;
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

const tests: Array<[string, () => void]> = [];
function test(name: string, run: () => void): void {
    tests.push([name, run]);
}

test('静态几何读取 TEXCOORD_1 到 uv2，并支持 clone 深拷贝', () => {
    const fixture = createFixture();
    const result = captureWarnings(() => buildGeometry(fixture));
    const geometry = result.value;
    try {
        assert.equal(result.warnings.length, 0);
        assert.ok(geometry instanceof GltfMeshGeometry);
        assert.equal(geometry.hasUv2, true);
        assert.deepEqual(Array.from(geometry.uv2s!), Array.from(UV1));
        assert.deepEqual(Array.from(geometry.uvs), Array.from(UV0));

        const clone = (geometry as InstanceType<typeof GltfMeshGeometry>).clone();
        try {
            assert.equal(clone.hasUv2, true);
            assert.deepEqual(Array.from(clone.uv2s!), Array.from(UV1));
            assert.notEqual(clone.uv2s, geometry.uv2s, 'clone 应复制 uv2 数据');
        } finally {
            clone.destroy();
        }
    } finally {
        geometry.destroy();
    }
});

test('缺失 TEXCOORD_1 时保持无 uv2', () => {
    const result = captureWarnings(() => buildGeometry(createFixture({ withUv1: false })));
    const geometry = result.value;
    try {
        assert.equal(result.warnings.length, 0);
        assert.equal(geometry.hasUv2, false);
        assert.equal(geometry.uv2s, null);
    } finally {
        geometry.destroy();
    }
});

test('仅有 TEXCOORD_1 时 UV0 使用零兜底且 uv2 正常生效', () => {
    const result = captureWarnings(() => buildGeometry(createFixture({ withUv0: false })));
    const geometry = result.value;
    try {
        assert.equal(result.warnings.length, 0);
        assert.equal(geometry.hasUv2, true);
        assert.deepEqual(Array.from(geometry.uv2s!), Array.from(UV1));
        assert.deepEqual(Array.from(geometry.uvs), new Array(6).fill(0));
    } finally {
        geometry.destroy();
    }
});

test('TEXCOORD_1 类型或数量非法时告警并忽略', () => {
    const wrongType = captureWarnings(() => buildGeometry(createFixture({ uv1AsVec3: true })));
    try {
        assert.equal(wrongType.value.hasUv2, false);
        assert.ok(wrongType.warnings.some(w => w.includes('TEXCOORD_1 类型为 VEC3')));
    } finally {
        wrongType.value.destroy();
    }

    const wrongCount = captureWarnings(() => buildGeometry(createFixture({ uv1Count: 2 })));
    try {
        assert.equal(wrongCount.value.hasUv2, false);
        assert.ok(wrongCount.warnings.some(w => w.includes('TEXCOORD_1 数量与顶点数不匹配')));
    } finally {
        wrongCount.value.destroy();
    }
});

test('蒙皮几何读取 TEXCOORD_1 到 uv2，并支持 clone 深拷贝', () => {
    const fixture = createFixture({ withSkin: true });
    const result = captureWarnings(() => buildGeometry(fixture, { skinned: true }));
    const geometry = result.value;
    try {
        assert.equal(result.warnings.length, 0);
        assert.ok(geometry instanceof GltfSkinnedMeshGeometry);
        assert.equal(geometry.hasUv2, true);
        assert.deepEqual(Array.from(geometry.uv2s!), Array.from(UV1));

        const clone = (geometry as InstanceType<typeof GltfSkinnedMeshGeometry>).clone();
        try {
            assert.equal(clone.hasUv2, true);
            assert.deepEqual(Array.from(clone.uv2s!), Array.from(UV1));
            assert.notEqual(clone.uv2s, geometry.uv2s, 'clone 应复制 uv2 数据');
        } finally {
            clone.destroy();
        }
    } finally {
        geometry.destroy();
    }
});

test('uv2 提交到 GPU 顶点布局最后槽位', () => {
    const fakeDevice = {
        queue: { writeBuffer(): void { } },
        createBuffer(desc: GPUBufferDescriptor): GPUBuffer {
            return {
                size: desc.size,
                destroy(): void { },
            } as unknown as GPUBuffer;
        },
    } as unknown as GPUDevice;
    setGPUDeviceProvider(() => fakeDevice);
    const fixture = createFixture();
    const geometry = buildGeometry(fixture, { generateTangents: false });
    try {
        geometry.initWebGPUBuffers();
        const layouts = geometry.getVertexBufferLayouts();
        const uv2Layout = layouts[layouts.length - 1];
        const uv2Attributes = Array.from(uv2Layout.attributes);
        assert.equal(uv2Layout.arrayStride, 8);
        assert.equal(uv2Attributes[0].shaderLocation, 12);
        assert.equal(uv2Attributes[0].format, 'float32x2');
        assert.equal(geometry.vertexBuffers[geometry.vertexBuffers.length - 1].byteLength, UV1.byteLength);
        assert.ok(geometry.getPipelineSignature().includes('12-0-float32x2'));
    } finally {
        geometry.destroy();
        setGPUDeviceProvider(null);
    }
});

(async () => {
    let failed = 0;
    for (const [name, run] of tests) {
        try {
            run();
            console.log(`  ok - ${name}`);
        } catch (error) {
            failed++;
            console.error(`  FAIL - ${name}`);
            console.error(error);
        }
    }

    if (failed > 0) {
        console.error(`gltf-uv1: ${failed}/${tests.length} tests failed`);
        process.exit(1);
    }

    console.log(`gltf-uv1: ${tests.length} tests passed`);
})();
