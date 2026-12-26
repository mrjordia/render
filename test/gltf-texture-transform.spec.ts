/// <reference types="node" />
/**
 * glTF 纹理 sampler / KHR_texture_transform 测试。
 *
 * 覆盖：glTF sampler -> TextureCreateOptions 映射、材质各贴图槽 UV 变换映射、
 * 共享纹理在不同材质槽使用不同变换、unlit 映射、texCoord 告警与非法变换字段告警。
 */
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { TEXTURE_FILTER_MODE, TEXTURE_WRAP_MODE } from '../src/constant';
import { COLOR_SPACE } from '../src/color/color-space';
import {
    GLTF_TEXTURE_FILTER,
    GLTF_TEXTURE_WRAP,
} from '../src/asset/formats/gltf/gltf-types';
import type {
    GltfMaterial,
    GltfRoot,
    GltfSampler,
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
import type { AbstractTexture } from '../src/texture/abstract-texture';
import type { TextureCreateOptions } from '../src/texture/texture-options';
import { TEXTURE_UV_SET } from '../src/material/texture-transform';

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
    buildTextureCreateOptions,
} = require('../src/asset/formats/gltf/gltf-material-builder') as typeof import('../src/asset/formats/gltf/gltf-material-builder');
const { MeshBasicMaterial } = require('../src/material/mesh-basic-material') as typeof import('../src/material/mesh-basic-material');
const { MeshStandardMaterial } = require('../src/material/mesh-standard-material') as typeof import('../src/material/mesh-standard-material');

interface ResolveCall {
    readonly options: Partial<TextureCreateOptions>;
    readonly cacheKey: string;
    readonly name: string;
}

function makeFakeTexture(name: string): AbstractTexture {
    return {
        name,
        colorSpace: COLOR_SPACE.SRGB,
        mipLevelCount: 1,
        uvOffset: [0, 0],
        uvScale: [1, 1],
        uvRotation: 0,
        getView: () => ({} as GPUTextureView),
        getSampler: () => ({} as GPUSampler),
        destroy: () => { },
    } as unknown as AbstractTexture;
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
        return makeFakeTexture(name);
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

const tests: Array<[string, () => Promise<void> | void]> = [];
function test(name: string, run: () => Promise<void> | void): void {
    tests.push([name, run]);
}

test('glTF sampler 映射到 TextureCreateOptions', () => {
    const options = buildTextureCreateOptions({
        minFilter: GLTF_TEXTURE_FILTER.NEAREST_MIPMAP_LINEAR,
        magFilter: GLTF_TEXTURE_FILTER.NEAREST,
        wrapS: GLTF_TEXTURE_WRAP.CLAMP_TO_EDGE,
        wrapT: GLTF_TEXTURE_WRAP.MIRRORED_REPEAT,
    });
    assert.equal(options.minFilter, TEXTURE_FILTER_MODE.NEAREST);
    assert.equal(options.mipFilter, TEXTURE_FILTER_MODE.LINEAR);
    assert.equal(options.generateMipmap, true);
    assert.equal(options.magFilter, TEXTURE_FILTER_MODE.NEAREST);
    assert.equal(options.wrapU, TEXTURE_WRAP_MODE.CLAMP_TO_EDGE);
    assert.equal(options.wrapV, TEXTURE_WRAP_MODE.MIRROR_REPEAT);
    assert.deepEqual(options.uvOffset, [0, 0]);
    assert.deepEqual(options.uvScale, [1, 1]);
    assert.equal(options.uvRotation, 0);

    const defaults = buildTextureCreateOptions(undefined);
    assert.equal(defaults.minFilter, TEXTURE_FILTER_MODE.LINEAR);
    assert.equal(defaults.mipFilter, TEXTURE_FILTER_MODE.LINEAR);
    assert.equal(defaults.generateMipmap, true);
    assert.equal(defaults.magFilter, TEXTURE_FILTER_MODE.LINEAR);
    assert.equal(defaults.wrapU, TEXTURE_WRAP_MODE.REPEAT);
    assert.equal(defaults.wrapV, TEXTURE_WRAP_MODE.REPEAT);
});

test('Standard 材质各贴图槽解析 KHR_texture_transform，且不写入纹理 options', async () => {
    const material: GltfMaterial = {
        name: 'transformed',
        pbrMetallicRoughness: {
            baseColorTexture: makeTextureRef(0, {
                offset: [0.1, 0.2],
                rotation: 0.5,
                scale: [2, 3],
            }),
            metallicRoughnessTexture: makeTextureRef(2, { rotation: 0.25 }),
        },
        normalTexture: makeTextureRef(1, { offset: [0.3, 0.4] }),
        occlusionTexture: makeTextureRef(3, { scale: [0.5, 0.5] }),
    };
    const samplers: GltfSampler[] = [{
        minFilter: GLTF_TEXTURE_FILTER.NEAREST,
        magFilter: GLTF_TEXTURE_FILTER.NEAREST,
        wrapS: GLTF_TEXTURE_WRAP.CLAMP_TO_EDGE,
        wrapT: GLTF_TEXTURE_WRAP.REPEAT,
    }];
    const textures: GltfTexture[] = [
        { source: 0, sampler: 0 },
        { source: 1 },
        { source: 2 },
        { source: 3 },
    ];
    const { builder, resolved } = createHarness({
        materials: [material],
        textures,
        samplers,
        images: [{ uri: 'tex0.png' }, { uri: 'tex1.png' }, { uri: 'tex2.png' }, { uri: 'tex3.png' }],
    });

    const { value: built, warnings } = await captureWarnings(() => builder.build(0));
    try {
        assert.equal(warnings.length, 0);
        assert.ok(built instanceof MeshStandardMaterial);
        const standard = built as InstanceType<typeof MeshStandardMaterial>;

        assert.deepEqual(standard.albedoUvTransform, {
            offset: [0.1, 0.2],
            rotation: 0.5,
            scale: [2, 3],
        });
        assert.deepEqual(standard.normalUvTransform, { offset: [0.3, 0.4] });
        assert.deepEqual(standard.metallicRoughnessUvTransform, { rotation: 0.25 });
        assert.deepEqual(standard.aoUvTransform, { scale: [0.5, 0.5] });
        assert.equal(standard.lightmapUvTransform, null);

        assert.equal(resolved.length, 4);
        const baseColorCall = resolved[0];
        assert.equal(baseColorCall.options.minFilter, TEXTURE_FILTER_MODE.NEAREST);
        assert.equal(baseColorCall.options.magFilter, TEXTURE_FILTER_MODE.NEAREST);
        assert.equal(baseColorCall.options.wrapU, TEXTURE_WRAP_MODE.CLAMP_TO_EDGE);
        assert.equal(baseColorCall.options.wrapV, TEXTURE_WRAP_MODE.REPEAT);
        assert.equal(baseColorCall.options.colorSpace, COLOR_SPACE.SRGB);
        for (const call of resolved) {
            assert.deepEqual(call.options.uvOffset, [0, 0]);
            assert.deepEqual(call.options.uvScale, [1, 1]);
            assert.equal(call.options.uvRotation, 0);
        }
        assert.equal(resolved[1].options.colorSpace, COLOR_SPACE.LINEAR_SRGB);
        assert.equal(resolved[2].options.colorSpace, COLOR_SPACE.LINEAR_SRGB);
        assert.equal(resolved[3].options.colorSpace, COLOR_SPACE.LINEAR_SRGB);
    } finally {
        built.destroy();
    }
});

test('同一纹理在不同材质使用不同变换时复用纹理实例', async () => {
    const textures: GltfTexture[] = [{ source: 0 }];
    const { builder, resolved } = createHarness({
        materials: [
            {
                name: 'a',
                pbrMetallicRoughness: {
                    baseColorTexture: makeTextureRef(0, { offset: [0.1, 0.1] }),
                },
            },
            {
                name: 'b',
                pbrMetallicRoughness: {
                    baseColorTexture: makeTextureRef(0, { offset: [0.5, 0.5] }),
                },
            },
        ],
        textures,
        images: [{ uri: 'shared.png' }],
    });

    const { value: materialA } = await captureWarnings(() => builder.build(0));
    const { value: materialB } = await captureWarnings(() => builder.build(1));
    try {
        assert.ok(materialA instanceof MeshStandardMaterial);
        assert.ok(materialB instanceof MeshStandardMaterial);
        const standardA = materialA as InstanceType<typeof MeshStandardMaterial>;
        const standardB = materialB as InstanceType<typeof MeshStandardMaterial>;

        assert.equal(resolved.length, 1, '相同 textureIndex / colorSpace 应复用纹理');
        assert.equal(standardA.albedoTexture, standardB.albedoTexture);
        assert.deepEqual(standardA.albedoUvTransform, { offset: [0.1, 0.1] });
        assert.deepEqual(standardB.albedoUvTransform, { offset: [0.5, 0.5] });
    } finally {
        materialA.destroy();
        materialB.destroy();
    }
});

test('KHR_materials_unlit 映射为 Basic 时同样应用 albedo UV 变换', async () => {
    const { builder } = createHarness({
        materials: [{
            name: 'unlit',
            extensions: { KHR_materials_unlit: {} },
            pbrMetallicRoughness: {
                baseColorTexture: makeTextureRef(0, {
                    offset: [0.25, 0.75],
                    scale: [2, 2],
                }),
            },
        }],
        textures: [{ source: 0 }],
        images: [{ uri: 'unlit.png' }],
    });

    const { value: built, warnings } = await captureWarnings(() => builder.build(0));
    try {
        assert.ok(built instanceof MeshBasicMaterial);
        const basic = built as InstanceType<typeof MeshBasicMaterial>;
        assert.deepEqual(basic.albedoUvTransform, {
            offset: [0.25, 0.75],
            scale: [2, 2],
        });
        assert.ok(warnings.some(w => w.includes('KHR_materials_unlit')));
        assert.ok(!warnings.some(w => w.includes('KHR_texture_transform')));
    } finally {
        built.destroy();
    }
});

test('texCoord 与 KHR_texture_transform.texCoord 映射到材质 UV set', async () => {
    const { builder: builderA } = createHarness({
        materials: [{
            pbrMetallicRoughness: {
                baseColorTexture: makeTextureRef(0, { offset: [0.5, 0.5] }, 1),
            },
        }],
        textures: [{ source: 0 }],
        images: [{ uri: 'uv1.png' }],
    });
    const { value: materialA, warnings: warningsA } = await captureWarnings(() => builderA.build(0));
    try {
        assert.ok(!warningsA.some(w => w.includes('TEXCOORD_1')));
        const standardA = materialA as InstanceType<typeof MeshStandardMaterial>;
        assert.equal(standardA.albedoUvSet, TEXTURE_UV_SET.UV1);
        assert.deepEqual(standardA.albedoUvTransform, { offset: [0.5, 0.5] });
    } finally {
        materialA.destroy();
    }

    const { builder: builderB } = createHarness({
        materials: [{
            pbrMetallicRoughness: {
                baseColorTexture: makeTextureRef(0, {
                    offset: [0.5, 0.5],
                    texCoord: 1,
                }),
            },
        }],
        textures: [{ source: 0 }],
        images: [{ uri: 'uv1-transform.png' }],
    });
    const { value: materialB, warnings: warningsB } = await captureWarnings(() => builderB.build(0));
    try {
        assert.ok(!warningsB.some(w => w.includes('KHR_texture_transform.texCoord=1')));
        const standardB = materialB as InstanceType<typeof MeshStandardMaterial>;
        assert.equal(standardB.albedoUvSet, TEXTURE_UV_SET.UV1);
        assert.deepEqual(standardB.albedoUvTransform, { offset: [0.5, 0.5] });
    } finally {
        materialB.destroy();
    }

    const { builder: builderC } = createHarness({
        materials: [{
            pbrMetallicRoughness: {
                baseColorTexture: makeTextureRef(0, undefined, 2),
            },
        }],
        textures: [{ source: 0 }],
        images: [{ uri: 'uv2-unsupported.png' }],
    });
    const { value: materialC, warnings: warningsC } = await captureWarnings(() => builderC.build(0));
    try {
        assert.ok(warningsC.some(w => w.includes('TEXCOORD_2')));
        const standardC = materialC as InstanceType<typeof MeshStandardMaterial>;
        assert.equal(standardC.albedoUvSet, TEXTURE_UV_SET.UV0);
    } finally {
        materialC.destroy();
    }
});

test('glTF 各贴图槽 texCoord 映射到材质 UV set，包含 unlit', async () => {
    const textures: GltfTexture[] = [
        { source: 0 },
        { source: 1 },
        { source: 2 },
        { source: 3 },
        { source: 4 },
    ];
    const images = [
        { uri: 'tex0.png' },
        { uri: 'tex1.png' },
        { uri: 'tex2.png' },
        { uri: 'tex3.png' },
        { uri: 'tex4.png' },
    ];
    const { builder } = createHarness({
        materials: [
            {
                name: 'standard',
                pbrMetallicRoughness: {
                    baseColorTexture: makeTextureRef(0, undefined, 1),
                    metallicRoughnessTexture: makeTextureRef(2, { texCoord: 1 }),
                },
                normalTexture: makeTextureRef(1, undefined, 1),
                occlusionTexture: makeTextureRef(3, undefined, 0),
                emissiveTexture: makeTextureRef(4, { offset: [0.2, 0.3], texCoord: 1 }),
            },
            {
                name: 'unlit',
                extensions: { KHR_materials_unlit: {} },
                pbrMetallicRoughness: {
                    baseColorTexture: makeTextureRef(0, undefined, 1),
                },
            },
        ],
        textures,
        images,
    });

    const { value: standardMaterial, warnings } = await captureWarnings(() => builder.build(0));
    try {
        const standard = standardMaterial as InstanceType<typeof MeshStandardMaterial>;
        assert.ok(!warnings.some(w => w.includes('TEXCOORD_')));
        assert.equal(standard.albedoUvSet, TEXTURE_UV_SET.UV1);
        assert.equal(standard.normalUvSet, TEXTURE_UV_SET.UV1);
        assert.equal(standard.metallicRoughnessUvSet, TEXTURE_UV_SET.UV1);
        assert.equal(standard.aoUvSet, TEXTURE_UV_SET.UV0);
        assert.equal(standard.emissiveUvSet, TEXTURE_UV_SET.UV1);
        assert.deepEqual(standard.emissiveUvTransform, { offset: [0.2, 0.3] });
    } finally {
        standardMaterial.destroy();
    }

    const { value: unlitMaterial } = await captureWarnings(() => builder.build(1));
    try {
        assert.ok(unlitMaterial instanceof MeshBasicMaterial);
        const unlit = unlitMaterial as InstanceType<typeof MeshBasicMaterial>;
        assert.equal(unlit.albedoUvSet, TEXTURE_UV_SET.UV1);
    } finally {
        unlitMaterial.destroy();
    }
});

test('非法 KHR_texture_transform 字段告警并忽略对应字段', async () => {
    const { builder } = createHarness({
        materials: [{
            pbrMetallicRoughness: {
                baseColorTexture: makeTextureRef(0, {
                    offset: [1],
                    scale: [Number.NaN, 2],
                    rotation: 0.5,
                }),
            },
        }],
        textures: [{ source: 0 }],
        images: [{ uri: 'invalid-transform.png' }],
    });

    const { value: built, warnings } = await captureWarnings(() => builder.build(0));
    try {
        const standard = built as InstanceType<typeof MeshStandardMaterial>;
        assert.deepEqual(standard.albedoUvTransform, { rotation: 0.5 });
        assert.ok(warnings.some(w => w.includes('offset 非法')));
        assert.ok(warnings.some(w => w.includes('scale 非法')));
    } finally {
        built.destroy();
    }

    const { builder: malformedBuilder } = createHarness({
        materials: [{
            pbrMetallicRoughness: {
                baseColorTexture: {
                    index: 0,
                    extensions: {
                        KHR_texture_transform: 'invalid' as unknown as GltfTextureTransform,
                    },
                },
            },
        }],
        textures: [{ source: 0 }],
        images: [{ uri: 'malformed-transform.png' }],
    });
    const { value: malformed, warnings: malformedWarnings } = await captureWarnings(
        () => malformedBuilder.build(0)
    );
    try {
        assert.ok(malformedWarnings.some(w => w.includes('KHR_texture_transform 结构非法')));
        const standard = malformed as InstanceType<typeof MeshStandardMaterial>;
        assert.equal(standard.albedoUvTransform, null);
    } finally {
        malformed.destroy();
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
        console.error(`gltf-texture-transform: ${failed}/${tests.length} tests failed`);
        process.exit(1);
    }

    console.log(`gltf-texture-transform: ${tests.length} tests passed`);
})();
