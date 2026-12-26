/// <reference types="node" />
/**
 * 材质绑定槽位与着色器占位符契约测试。
 *
 * 覆盖：group 3 binding 17..22 内置采样器槽、23/24 emissive 贴图与采样器槽、25 起保留槽位、
 * 布局校验、ShaderPublic 默认绑定映射，以及新占位符预处理无缺失告警。
 */
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';

// ts-node 不经过 webpack 的 .wgsl raw loader，先安装最小 require hook
const requireExtensions = require.extensions as unknown as Record<
    string,
    (module: { exports: unknown }, filename: string) => void
>;
requireExtensions['.wgsl'] = (module, filename) => {
    module.exports = readFileSync(filename, 'utf8');
};

const {
    MATERIAL_BINDING_SLOT,
    MATERIAL_BIND_RESOURCE_KIND,
    SHADER_PUBLIC_RESERVE_KEY,
} = require('../src/constant') as typeof import('../src/constant');
const {
    MaterialBindGroupLayout,
    MaterialBindGroupLayoutBuilder,
} = require('../src/material/material-layout') as typeof import('../src/material/material-layout');
const { ShaderPublic } = require('../src/shader/shader-public') as typeof import('../src/shader/shader-public');
const { ShaderPreprocessor } = require('../src/shader/shader-preprocessor') as typeof import('../src/shader/shader-preprocessor');

const FRAGMENT_VISIBILITY = 2; // GPUShaderStage.FRAGMENT

const builtinSamplerSlots = [
    MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_START,
    MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_START + 1,
    MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_START + 2,
    MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_START + 3,
    MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_START + 4,
    MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_START + 5,
];

const samplerPlaceholderEntries: Array<[string, number]> = [
    [SHADER_PUBLIC_RESERVE_KEY.BINDING_MATERIAL_SAMPLER_ALBEDO, 17],
    [SHADER_PUBLIC_RESERVE_KEY.BINDING_MATERIAL_SAMPLER_NORMAL, 18],
    [SHADER_PUBLIC_RESERVE_KEY.BINDING_MATERIAL_SAMPLER_METALLIC_ROUGHNESS, 19],
    [SHADER_PUBLIC_RESERVE_KEY.BINDING_MATERIAL_SAMPLER_AO, 20],
    [SHADER_PUBLIC_RESERVE_KEY.BINDING_MATERIAL_SAMPLER_REFLECTION, 21],
    [SHADER_PUBLIC_RESERVE_KEY.BINDING_MATERIAL_SAMPLER_LIGHTMAP, 22],
    [SHADER_PUBLIC_RESERVE_KEY.BINDING_MATERIAL_SAMPLER_EMISSIVE, 24],
];

const tests: Array<[string, () => void]> = [];
function test(name: string, run: () => void): void {
    tests.push([name, run]);
}

test('group 3 冻结槽位：内置采样器为 17..22、emissive 为 23/24，保留区从 25 开始', () => {
    assert.equal(MATERIAL_BINDING_SLOT.MATERIAL_UBO, 0);
    assert.equal(MATERIAL_BINDING_SLOT.DEFAULT_SAMPLER, 1);
    assert.equal(MATERIAL_BINDING_SLOT.BUILTIN_TEXTURE_START, 2);
    assert.equal(MATERIAL_BINDING_SLOT.BUILTIN_TEXTURE_END, 7);
    assert.equal(MATERIAL_BINDING_SLOT.EXTENSION_UBO, 8);
    assert.equal(MATERIAL_BINDING_SLOT.CUSTOM_TEXTURE_START, 9);
    assert.equal(MATERIAL_BINDING_SLOT.CUSTOM_SAMPLER_START, 13);
    assert.equal(MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_START, 17);
    assert.equal(MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_END, 22);
    assert.equal(MATERIAL_BINDING_SLOT.BUILTIN_TEXTURE_EMISSIVE, 23);
    assert.equal(MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_EMISSIVE, 24);
    assert.equal(MATERIAL_BINDING_SLOT.RESERVED_START, 25);
    assert.deepEqual(builtinSamplerSlots, [17, 18, 19, 20, 21, 22]);
});

test('MaterialBindGroupLayout 接受 17..24 内置槽并拒绝越界 / 错误类型', () => {
    const layout = new MaterialBindGroupLayout([
        {
            binding: MATERIAL_BINDING_SLOT.MATERIAL_UBO,
            kind: MATERIAL_BIND_RESOURCE_KIND.UBO,
            visibility: FRAGMENT_VISIBILITY,
        },
        {
            binding: MATERIAL_BINDING_SLOT.DEFAULT_SAMPLER,
            kind: MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
            visibility: FRAGMENT_VISIBILITY,
        },
        ...builtinSamplerSlots.map(binding => ({
            binding,
            kind: MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
            visibility: FRAGMENT_VISIBILITY,
        })),
        {
            binding: MATERIAL_BINDING_SLOT.BUILTIN_TEXTURE_EMISSIVE,
            kind: MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D,
            visibility: FRAGMENT_VISIBILITY,
        },
        {
            binding: MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_EMISSIVE,
            kind: MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
            visibility: FRAGMENT_VISIBILITY,
        },
    ]);

    assert.deepEqual(
        layout.items.map(item => item.binding),
        [0, 1, 17, 18, 19, 20, 21, 22, 23, 24]
    );
    assert.equal(layout.samplerCount, 8);
    assert.equal(layout.textureCount, 1);
    assert.ok(layout.signature.includes('17:sampler:2:default'));
    assert.ok(layout.signature.includes('23:tex:'));
    assert.ok(layout.signature.includes('24:sampler:2:default'));

    const built = new MaterialBindGroupLayoutBuilder()
        .addSampler(MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_START, FRAGMENT_VISIBILITY)
        .addTexture(MATERIAL_BINDING_SLOT.BUILTIN_TEXTURE_EMISSIVE, FRAGMENT_VISIBILITY)
        .addSampler(MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_EMISSIVE, FRAGMENT_VISIBILITY)
        .build();
    assert.equal(built.samplerCount, 2);
    assert.equal(built.textureCount, 1);

    assert.throws(
        () => new MaterialBindGroupLayout([
            {
                binding: MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_START,
                kind: MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D,
                visibility: FRAGMENT_VISIBILITY,
            },
        ]),
        /binding 17/
    );
    assert.throws(
        () => new MaterialBindGroupLayout([
            {
                binding: MATERIAL_BINDING_SLOT.BUILTIN_TEXTURE_EMISSIVE,
                kind: MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
                visibility: FRAGMENT_VISIBILITY,
            },
        ]),
        /binding 23/
    );
    assert.throws(
        () => new MaterialBindGroupLayout([
            {
                binding: MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_EMISSIVE,
                kind: MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D,
                visibility: FRAGMENT_VISIBILITY,
            },
        ]),
        /binding 24/
    );
    assert.throws(
        () => new MaterialBindGroupLayoutBuilder()
            .addSampler(MATERIAL_BINDING_SLOT.RESERVED_START, FRAGMENT_VISIBILITY),
        /非法 binding 槽位/
    );
    assert.throws(
        () => new MaterialBindGroupLayout([
            {
                binding: MATERIAL_BINDING_SLOT.RESERVED_START + 1,
                kind: MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
                visibility: FRAGMENT_VISIBILITY,
            },
        ]),
        /非法 binding 槽位/
    );
});

test('ShaderPublic 默认提供内置采样器占位符映射', () => {
    const pub = new ShaderPublic();
    for (const [key, binding] of samplerPlaceholderEntries) {
        assert.equal(pub.get(key), binding, `${key} 应映射到 binding ${binding}`);
    }
});

test('内置采样器占位符预处理无缺失告警', () => {
    const names = [
        'samplerAlbedo',
        'samplerNormal',
        'samplerMetallicRoughness',
        'samplerAO',
        'samplerReflection',
        'samplerLightmap',
        'samplerEmissive',
    ];
    const source = samplerPlaceholderEntries
        .map(([key], index) =>
            `@group(#{bindGroupMaterial}) @binding(#{${key}}) var ${names[index]}: sampler;`
        )
        .join('\n');

    const warnings: string[] = [];
    const originalWarn = console.warn;
    console.warn = (...args: unknown[]) => {
        warnings.push(args.map(String).join(' '));
    };
    let output = '';
    try {
        output = ShaderPreprocessor.process(source, new Set(), new ShaderPublic());
    } finally {
        console.warn = originalWarn;
    }

    assert.equal(warnings.length, 0);
    assert.ok(!output.includes('#{'));
    for (let i = 0; i < samplerPlaceholderEntries.length; i++) {
        const binding = samplerPlaceholderEntries[i][1];
        assert.ok(
            output.includes(`@binding(${binding}) var ${names[i]}: sampler;`),
            `缺少 binding ${binding} 的采样器声明`
        );
    }
});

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
    console.error(`material-binding-contract: ${failed}/${tests.length} tests failed`);
    process.exit(1);
}

console.log(`material-binding-contract: ${tests.length} tests passed`);
