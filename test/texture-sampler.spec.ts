/// <reference types="node" />
/**
 * 纹理采样器契约测试。
 *
 * 覆盖：纹理选项到 `GPUSamplerDescriptor` 的映射、anisotropy 规范化与回退告警、
 * 缓存键去重（label 不参与）以及 WebGPU 默认值等价性。
 */
import { strict as assert } from 'node:assert';
import { TEXTURE_FILTER_MODE, TEXTURE_WRAP_MODE } from '../src/constant';
import {
    MAX_TEXTURE_ANISOTROPY,
    createTextureSamplerCacheKey,
    normalizeTextureSamplerOptions,
} from '../src/texture/texture-sampler';
import type { TextureSamplerOptions } from '../src/texture/texture-sampler';

function makeSamplerOptions(overrides: Partial<TextureSamplerOptions> = {}): TextureSamplerOptions {
    return {
        minFilter: TEXTURE_FILTER_MODE.LINEAR,
        magFilter: TEXTURE_FILTER_MODE.LINEAR,
        mipFilter: TEXTURE_FILTER_MODE.LINEAR,
        wrapU: TEXTURE_WRAP_MODE.REPEAT,
        wrapV: TEXTURE_WRAP_MODE.REPEAT,
        anisotropy: 1,
        ...overrides,
    };
}

const tests: Array<[string, () => void]> = [];
function test(name: string, run: () => void): void {
    tests.push([name, run]);
}

test('filter / wrap / mip 映射到 WebGPU 采样器描述符', () => {
    const result = normalizeTextureSamplerOptions(makeSamplerOptions({
        minFilter: TEXTURE_FILTER_MODE.NEAREST,
        magFilter: TEXTURE_FILTER_MODE.LINEAR,
        mipFilter: TEXTURE_FILTER_MODE.LINEAR,
        wrapU: TEXTURE_WRAP_MODE.MIRROR_REPEAT,
        wrapV: TEXTURE_WRAP_MODE.CLAMP_TO_EDGE,
        anisotropy: 1,
    }));

    assert.deepEqual(result.descriptor, {
        addressModeU: TEXTURE_WRAP_MODE.MIRROR_REPEAT,
        addressModeV: TEXTURE_WRAP_MODE.CLAMP_TO_EDGE,
        addressModeW: TEXTURE_WRAP_MODE.CLAMP_TO_EDGE,
        magFilter: TEXTURE_FILTER_MODE.LINEAR,
        minFilter: TEXTURE_FILTER_MODE.NEAREST,
        mipmapFilter: TEXTURE_FILTER_MODE.LINEAR,
        maxAnisotropy: 1,
    } satisfies GPUSamplerDescriptor);
    assert.equal(result.anisotropy, 1);
    assert.equal(result.warnings.length, 0);
    assert.equal(result.cacheKey, createTextureSamplerCacheKey(result.descriptor));
});

test('anisotropy 按 1..16 规范化并钳制超限值', () => {
    const disabled = normalizeTextureSamplerOptions(makeSamplerOptions({ anisotropy: 0 }));
    assert.equal(disabled.anisotropy, 1);
    assert.equal(disabled.descriptor.maxAnisotropy, 1);
    assert.equal(disabled.warnings.length, 0);

    const fractional = normalizeTextureSamplerOptions(makeSamplerOptions({ anisotropy: 4.9 }));
    assert.equal(fractional.anisotropy, 4);
    assert.equal(fractional.descriptor.maxAnisotropy, 4);
    assert.equal(fractional.warnings.length, 0);

    const clamped = normalizeTextureSamplerOptions(makeSamplerOptions({ anisotropy: 64 }));
    assert.equal(clamped.anisotropy, MAX_TEXTURE_ANISOTROPY);
    assert.equal(clamped.descriptor.maxAnisotropy, MAX_TEXTURE_ANISOTROPY);
    assert.equal(clamped.warnings.length, 1);
    assert.ok(clamped.warnings[0].includes('anisotropy'));

    const max = normalizeTextureSamplerOptions(makeSamplerOptions({ anisotropy: MAX_TEXTURE_ANISOTROPY }));
    assert.equal(clamped.cacheKey, max.cacheKey);
    assert.equal(max.warnings.length, 0);
});

test('anisotropy > 1 遇到非 linear 过滤时回退为 1 并告警', () => {
    const cases: Array<[Partial<TextureSamplerOptions>]> = [
        [{ minFilter: TEXTURE_FILTER_MODE.NEAREST }],
        [{ magFilter: TEXTURE_FILTER_MODE.NEAREST }],
        [{ mipFilter: TEXTURE_FILTER_MODE.NEAREST }],
    ];
    for (const [override] of cases) {
        const result = normalizeTextureSamplerOptions(makeSamplerOptions({
            ...override,
            anisotropy: 8,
        }));
        assert.equal(result.anisotropy, 1);
        assert.equal(result.descriptor.maxAnisotropy, 1);
        assert.equal(result.warnings.length, 1);
        assert.ok(result.warnings[0].includes('anisotropy'));
    }
});

test('缓存键规范化 WebGPU 默认值且忽略 label', () => {
    const defaultKey = createTextureSamplerCacheKey({});
    const normalized = normalizeTextureSamplerOptions(makeSamplerOptions({
        minFilter: TEXTURE_FILTER_MODE.NEAREST,
        magFilter: TEXTURE_FILTER_MODE.NEAREST,
        mipFilter: TEXTURE_FILTER_MODE.NEAREST,
        wrapU: TEXTURE_WRAP_MODE.CLAMP_TO_EDGE,
        wrapV: TEXTURE_WRAP_MODE.CLAMP_TO_EDGE,
        anisotropy: 1,
    }));

    assert.equal(normalized.cacheKey, defaultKey);
    assert.equal(
        createTextureSamplerCacheKey({ ...normalized.descriptor, label: 'ignored-label' }),
        normalized.cacheKey
    );
    assert.notEqual(
        createTextureSamplerCacheKey({ ...normalized.descriptor, minFilter: TEXTURE_FILTER_MODE.LINEAR }),
        normalized.cacheKey
    );
    assert.notEqual(
        createTextureSamplerCacheKey({ ...normalized.descriptor, compare: 'less' }),
        normalized.cacheKey
    );
    assert.notEqual(
        createTextureSamplerCacheKey({ ...normalized.descriptor, lodMaxClamp: 16 }),
        normalized.cacheKey
    );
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
    console.error(`texture-sampler: ${failed}/${tests.length} tests failed`);
    process.exit(1);
}

console.log(`texture-sampler: ${tests.length} tests passed`);
