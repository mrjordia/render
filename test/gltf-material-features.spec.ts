/// <reference types="node" />
/**
 * glTF 常用材质属性接入测试。
 *
 * 覆盖：emissiveFactor / emissiveTexture / KHR_texture_transform、normalTexture.scale、
 * occlusionTexture.strength、alphaMode=OPAQUE/BLEND/MASK（alphaCutoff 与 alphaMaskFallback 兼容）、
 * 非法字段告警回退，以及 unlit 路径对标准材质属性的忽略。
 */
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { COLOR_SPACE } from '../src/color/color-space';
import type {
    GltfMaterial,
    GltfRoot,
    GltfTexture,
    GltfTextureInfo,
    GltfTextureTransform,
} from '../src/asset/formats/gltf/gltf-types';
import type {
    GltfContainer,
    GltfImageSource,
} from '../src/asset/formats/gltf/gltf-container';
import type {
    GltfMaterialBuildOptions,
    GltfTextureResolver,
} from '../src/asset/formats/gltf/gltf-material-builder';
import type { TextureCreateOptions } from '../src/texture/texture-options';

// ts-node 不经过 webpack 的 .wgsl raw loader，先安装最小 require hook
const requireExtensions = require.extensions as unknown as Record<
    string,
    (module: { exports: unknown }, filename: string) => void
>;
requireExtensions['.wgsl'] = (module, filename) => {
    module.exports = readFileSync(filename, 'utf8');
};

const {
    GltfMaterialBuilder,
} = require('../src/asset/formats/gltf/gltf-material-builder') as typeof import('../src/asset/formats/gltf/gltf-material-builder');
const { MeshBasicMaterial } = require('../src/material/mesh-basic-material') as typeof import('../src/material/mesh-basic-material');
const { MeshStandardMaterial } = require('../src/material/mesh-standard-material') as typeof import('../src/material/mesh-standard-material');

interface ResolveCall {
    readonly options: Partial<TextureCreateOptions>;
    readonly cacheKey: string;
    readonly name: string;
}

function makeFakeTexture(name: string): unknown {
    return {
        name,
        colorSpace: COLOR_SPACE.SRGB,
        mipLevelCount: 1,
        uvOffset: [0, 0],
        uvScale: [1, 1],
        uvRotation: 0,
        getView: () => ({}),
        getSampler: () => ({}),
        destroy: () => { },
    };
}

function createHarness(
    rootInput: Partial<GltfRoot>,
    materialOptions?: GltfMaterialBuildOptions
): { builder: InstanceType<typeof GltfMaterialBuilder>; resolved: ResolveCall[] } {
    const root: GltfRoot = {
        asset: { version: '2.0' },
        ...rootInput,
    };
    const images: GltfImageSource[] = (root.images ?? []).map((image, index) => ({
        index,
        name: image.name ?? `image_${index}`,
        uri: image.uri ?? null,
        resolvedUri: image.uri ?? null,
        mimeType: image.mimeType ?? null,
        data: null,
    }));
    const container: GltfContainer = {
        json: root,
        buffers: [],
        images,
        baseUrl: 'http://localhost/assets/',
        sourceUri: 'http://localhost/assets/model.gltf',
        isGLB: false,
        binChunk: null,
    };
    const resolved: ResolveCall[] = [];
    const resolver: GltfTextureResolver = async (_textureIndex, _image, options, cacheKey, name) => {
        resolved.push({ options, cacheKey, name });
        return makeFakeTexture(name) as never;
    };
    const builder = new GltfMaterialBuilder(container, materialOptions, resolver);
    return { builder, resolved };
}

async function captureWarnings<T>(run: () => Promise<T>): Promise<{ value: T; warnings: string[] }> {
    const warnings: string[] = [];
    const originalWarn = console.warn;
    console.warn = (...args: unknown[]) => {
        warnings.push(args.map(String).join(' '));
    };
    let value: T;
    try {
        value = await run();
    } finally {
        console.warn = originalWarn;
    }
    return { value, warnings };
}

function makeTextureRef(index: number, transform?: unknown, texCoord?: number): GltfTextureInfo {
    const info: GltfTextureInfo = { index };
    if (texCoord !== undefined) info.texCoord = texCoord;
    if (transform !== undefined) {
        info.extensions = {
            KHR_texture_transform: transform as GltfTextureTransform,
        };
    }
    return info;
}

function makeStandardMaterial(definition: GltfMaterial): Promise<InstanceType<typeof MeshStandardMaterial>> {
    const textures: GltfTexture[] = [{ source: 0 }, { source: 1 }];
    const images = [{ uri: 'tex0.png' }, { uri: 'tex1.png' }];
    const { builder } = createHarness({
        materials: [definition],
        textures,
        images,
    });
    return builder.build(0) as Promise<InstanceType<typeof MeshStandardMaterial>>;
}

function assertClose(actual: number, expected: number, message: string, epsilon = 1e-6): void {
    assert.ok(Math.abs(actual - expected) < epsilon, `${message}：期望 ${expected}，实际 ${actual}`);
}

function assertColor3(color: { r: number; g: number; b: number }, expected: [number, number, number], message: string): void {
    assertClose(color.r, expected[0], `${message}.r`);
    assertClose(color.g, expected[1], `${message}.g`);
    assertClose(color.b, expected[2], `${message}.b`);
}

const tests: Array<[string, () => Promise<void> | void]> = [];
function test(name: string, run: () => Promise<void> | void): void {
    tests.push([name, run]);
}

test('emissiveFactor / emissiveTexture / KHR_texture_transform 映射', async () => {
    const { builder, resolved } = createHarness({
        materials: [{
            name: 'emissive',
            emissiveFactor: [0.2, 0.4, 0.6],
            emissiveTexture: makeTextureRef(0, {
                offset: [0.1, 0.2],
                rotation: 0.5,
                scale: [2, 3],
            }),
        }],
        textures: [{ source: 0 }],
        images: [{ uri: 'emissive.png' }],
    });
    const { value: built, warnings } = await captureWarnings(() => builder.build(0));
    try {
        assert.equal(warnings.length, 0);
        assert.ok(built instanceof MeshStandardMaterial);
        const material = built as InstanceType<typeof MeshStandardMaterial>;
        assertColor3(material.emissiveColor, [0.2, 0.4, 0.6], 'emissiveColor');
        assert.equal(material.emissiveIntensity, 1);
        assert.ok(material.emissiveTexture);
        assert.deepEqual(material.emissiveUvTransform, {
            offset: [0.1, 0.2],
            rotation: 0.5,
            scale: [2, 3],
        });
        assert.equal(resolved.length, 1);
        assert.equal(resolved[0].options.colorSpace, COLOR_SPACE.SRGB);
        assert.deepEqual(resolved[0].options.uvOffset, [0, 0]);
        assert.deepEqual(resolved[0].options.uvScale, [1, 1]);
        assert.equal(resolved[0].options.uvRotation, 0);
    } finally {
        built.destroy();
    }
});

test('normalTexture.scale / occlusionTexture.strength 映射且不再告警忽略', async () => {
    const material: GltfMaterial = {
        name: 'surface',
        normalTexture: { index: 0, scale: 0.5 },
        occlusionTexture: { index: 1, strength: 0.25 },
    };
    const textures: GltfTexture[] = [{ source: 0 }, { source: 1 }];
    const { builder } = createHarness({
        materials: [material],
        textures,
        images: [{ uri: 'normal.png' }, { uri: 'ao.png' }],
    });
    const { value: built, warnings } = await captureWarnings(() => builder.build(0));
    try {
        assert.equal(warnings.length, 0);
        assert.ok(built instanceof MeshStandardMaterial);
        const standard = built as InstanceType<typeof MeshStandardMaterial>;
        assert.equal(standard.normalScale, 0.5);
        assert.equal(standard.occlusionStrength, 0.25);
    } finally {
        built.destroy();
    }

    const defaultBuilt = await makeStandardMaterial({ name: 'defaults' });
    try {
        assert.equal(defaultBuilt.normalScale, 1);
        assert.equal(defaultBuilt.occlusionStrength, 1);
    } finally {
        defaultBuilt.destroy();
    }
});

test('alphaMode：OPAQUE / BLEND / MASK 与 alphaCutoff 语义', async () => {
    const buildAlpha = (definition: GltfMaterial, options?: GltfMaterialBuildOptions) => {
        const { builder } = createHarness({ materials: [definition] }, options);
        return captureWarnings(() => builder.build(0));
    };

    const opaque = await buildAlpha({
        alphaMode: 'OPAQUE',
        pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 0.2] },
    });
    try {
        const material = opaque.value as InstanceType<typeof MeshStandardMaterial>;
        assert.equal(material.opacity, 1);
        assert.equal(material.blend, false);
        assert.equal(material.alphaTest, 0);
    } finally {
        opaque.value.destroy();
    }

    const blend = await buildAlpha({
        alphaMode: 'BLEND',
        pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 0.2] },
    });
    try {
        const material = blend.value as InstanceType<typeof MeshStandardMaterial>;
        assertClose(material.opacity, 0.2, 'BLEND opacity');
        assert.equal(material.blend, true);
        assert.equal(material.alphaTest, 0);
    } finally {
        blend.value.destroy();
    }

    const maskDefault = await buildAlpha({
        alphaMode: 'MASK',
        pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 0.4] },
    });
    try {
        const material = maskDefault.value as InstanceType<typeof MeshStandardMaterial>;
        assert.equal(material.alphaTest, 0.5, 'MASK 默认 alphaCutoff=0.5');
        assertClose(material.opacity, 0.4, 'MASK opacity 保留 baseColor alpha');
        assert.equal(material.blend, false);
        assert.ok(!maskDefault.warnings.some(w => w.includes('alphaMode=MASK')));
    } finally {
        maskDefault.value.destroy();
    }

    const maskCustom = await buildAlpha({
        alphaMode: 'MASK',
        alphaCutoff: 0.3,
        pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 0.4] },
    });
    try {
        const material = maskCustom.value as InstanceType<typeof MeshStandardMaterial>;
        assert.equal(material.alphaTest, 0.3);
    } finally {
        maskCustom.value.destroy();
    }

    const maskZero = await buildAlpha({
        alphaMode: 'MASK',
        alphaCutoff: 0,
        pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 0.4] },
    });
    try {
        const material = maskZero.value as InstanceType<typeof MeshStandardMaterial>;
        assert.equal(material.alphaTest, 0, 'cutoff=0 等价不透明');
        assert.equal(material.opacity, 1);
        assert.equal(material.blend, false);
    } finally {
        maskZero.value.destroy();
    }

    const maskInvalid = await buildAlpha({
        alphaMode: 'MASK',
        alphaCutoff: Number.NaN,
    });
    try {
        const material = maskInvalid.value as InstanceType<typeof MeshStandardMaterial>;
        assert.equal(material.alphaTest, 0.5);
        assert.ok(maskInvalid.warnings.some(w => w.includes('alphaCutoff 非法')));
    } finally {
        maskInvalid.value.destroy();
    }
});

test('alphaMaskFallback 显式旧降级行为与 unlit MASK', async () => {
    const build = (definition: GltfMaterial, options?: GltfMaterialBuildOptions) => {
        const { builder } = createHarness({ materials: [definition] }, options);
        return captureWarnings(() => builder.build(0));
    };

    const opaque = await build({
        alphaMode: 'MASK',
        alphaCutoff: 0.25,
        pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 0.4] },
    }, { alphaMaskFallback: 'opaque' });
    try {
        const material = opaque.value as InstanceType<typeof MeshStandardMaterial>;
        assert.equal(material.alphaTest, 0);
        assert.equal(material.opacity, 1);
        assert.equal(material.blend, false);
    } finally {
        opaque.value.destroy();
    }

    const blend = await build({
        alphaMode: 'MASK',
        alphaCutoff: 0.25,
        pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 0.4] },
    }, { alphaMaskFallback: 'blend' });
    try {
        const material = blend.value as InstanceType<typeof MeshStandardMaterial>;
        assert.equal(material.alphaTest, 0);
        assertClose(material.opacity, 0.4, 'legacy blend opacity');
        assert.equal(material.blend, true);
    } finally {
        blend.value.destroy();
    }

    const unlit = await build({
        alphaMode: 'MASK',
        alphaCutoff: 0.3,
        extensions: { KHR_materials_unlit: {} },
        pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 0.4] },
    });
    try {
        assert.ok(unlit.value instanceof MeshBasicMaterial);
        const material = unlit.value as InstanceType<typeof MeshBasicMaterial>;
        assert.equal(material.alphaTest, 0.3);
        assertClose(material.opacity, 0.4, 'unlit MASK opacity');
        assert.equal(material.blend, false);
        assert.ok(unlit.warnings.some(w => w.includes('KHR_materials_unlit')));
        assert.ok(!unlit.warnings.some(w => w.includes('alphaMode=MASK')));
    } finally {
        unlit.value.destroy();
    }
});

test('非法 normalScale / occlusionStrength / emissiveFactor 字段告警并回退', async () => {
    const material: GltfMaterial = {
        name: 'invalid',
        normalTexture: { index: 0, scale: Number.NaN },
        occlusionTexture: { index: 1, strength: Number.POSITIVE_INFINITY },
        emissiveFactor: [1, 'bad' as unknown as number, 0],
    };
    const { builder } = createHarness({
        materials: [material],
        textures: [{ source: 0 }, { source: 1 }],
        images: [{ uri: 'normal.png' }, { uri: 'ao.png' }],
    });
    const { value: built, warnings } = await captureWarnings(() => builder.build(0));
    try {
        assert.ok(built instanceof MeshStandardMaterial);
        const standard = built as InstanceType<typeof MeshStandardMaterial>;
        assert.equal(standard.normalScale, 1);
        assert.equal(standard.occlusionStrength, 1);
        assertColor3(standard.emissiveColor, [0, 0, 0], '非法 emissiveFactor 回退');
        assert.ok(warnings.some(w => w.includes('normalTexture.scale 非法')));
        assert.ok(warnings.some(w => w.includes('occlusionTexture.strength 非法')));
        assert.ok(warnings.some(w => w.includes('emissiveFactor 非法')));
    } finally {
        built.destroy();
    }

    const clamped = await makeStandardMaterial({
        name: 'clamped',
        occlusionTexture: { index: 0, strength: 2 },
        emissiveFactor: [-1, 2, 0.5],
    });
    try {
        assert.equal(clamped.occlusionStrength, 1, 'occlusionTexture.strength 应钳制到 [0,1]');
        assertColor3(clamped.emissiveColor, [0, 1, 0.5], 'emissiveFactor 应逐分量钳制到 [0,1]');
    } finally {
        clamped.destroy();
    }
});

test('unlit 忽略 standard-only 属性且不加载对应贴图', async () => {
    const { builder, resolved } = createHarness({
        materials: [{
            name: 'unlit',
            extensions: { KHR_materials_unlit: {} },
            normalTexture: { index: 0, scale: 2 },
            occlusionTexture: { index: 1, strength: 0.5 },
            emissiveFactor: [1, 0.5, 0.2],
            emissiveTexture: makeTextureRef(0),
            pbrMetallicRoughness: { baseColorFactor: [0.2, 0.3, 0.4, 1] },
        }],
        textures: [{ source: 0 }, { source: 1 }],
        images: [{ uri: 'a.png' }, { uri: 'b.png' }],
    });
    const { value: built, warnings } = await captureWarnings(() => builder.build(0));
    try {
        assert.ok(built instanceof MeshBasicMaterial);
        assert.equal(resolved.length, 0, 'unlit Basic 不加载 normal / occlusion / emissive 贴图');
        assert.ok(warnings.some(w => w.includes('KHR_materials_unlit')));
        assert.ok(!warnings.some(w => w.includes('暂不支持')));
    } finally {
        built.destroy();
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
        console.error(`gltf-material-features: ${failed}/${tests.length} tests failed`);
        process.exit(1);
    }

    console.log(`gltf-material-features: ${tests.length} tests passed`);
})();
