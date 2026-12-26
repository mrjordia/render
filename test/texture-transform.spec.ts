/// <reference types="node" />
/**
 * 材质 UV 变换契约测试。
 *
 * 覆盖：UBO 偏移冻结、字段级 fallback 优先级、KHR_texture_transform 语义矩阵、
 * 批量 identity 写入与槽位/边界校验。
 */
import { strict as assert } from 'node:assert';
import {
    MATERIAL_UBO_FLOATS,
    MATERIAL_UBO_RESERVED_FLOAT_OFFSET,
} from '../src/material/clip-plane';
import {
    TEXTURE_UBO_EMISSIVE_TRANSFORM_A_FLOAT_OFFSET,
    TEXTURE_UBO_EMISSIVE_TRANSFORM_B_FLOAT_OFFSET,
    TEXTURE_UBO_EMISSIVE_TRANSFORM_END_FLOAT_OFFSET,
    TEXTURE_UBO_TRANSFORM_A_FLOAT_OFFSET,
    TEXTURE_UBO_TRANSFORM_B_FLOAT_OFFSET,
    TEXTURE_UBO_TRANSFORM_END_FLOAT_OFFSET,
    TEXTURE_UBO_TRANSFORM_FLOAT_OFFSET,
    TEXTURE_UBO_TRANSFORM_FLOATS,
    TEXTURE_UBO_TRANSFORM_TOTAL_END_FLOAT_OFFSET,
    TEXTURE_UV_SLOT,
    TEXTURE_UV_SLOT_COUNT,
    createTextureUvTransformMatrix,
    resolveTextureUvTransform,
    writeTextureUvTransform,
    writeTextureUvTransforms,
} from '../src/material/texture-transform';

function close(actual: number, expected: number, message: string, epsilon = 1e-6): void {
    assert.ok(
        Math.abs(actual - expected) < epsilon,
        `${message}：期望 ${expected}，实际 ${actual}`
    );
}

function closeArray(
    actual: readonly number[],
    expected: readonly number[],
    message: string,
    epsilon = 1e-6
): void {
    assert.equal(actual.length, expected.length, `${message}：长度不一致`);
    for (let i = 0; i < expected.length; i++) {
        close(actual[i], expected[i], `${message}[${i}]`, epsilon);
    }
}

const tests: Array<[string, () => void]> = [];
function test(name: string, run: () => void): void {
    tests.push([name, run]);
}

test('UV 变换 UBO 布局偏移冻结且位于 544B 材质 UBO 内', () => {
    assert.equal(TEXTURE_UV_SLOT_COUNT, 6);
    assert.deepEqual(
        [
            TEXTURE_UV_SLOT.ALBEDO,
            TEXTURE_UV_SLOT.NORMAL,
            TEXTURE_UV_SLOT.METALLIC_ROUGHNESS,
            TEXTURE_UV_SLOT.AO,
            TEXTURE_UV_SLOT.LIGHTMAP,
            TEXTURE_UV_SLOT.EMISSIVE,
        ],
        [0, 1, 2, 3, 4, 5]
    );
    assert.equal(TEXTURE_UBO_TRANSFORM_FLOAT_OFFSET, 80);
    assert.equal(TEXTURE_UBO_TRANSFORM_A_FLOAT_OFFSET, 80);
    assert.equal(TEXTURE_UBO_TRANSFORM_B_FLOAT_OFFSET, 100);
    assert.equal(TEXTURE_UBO_TRANSFORM_FLOATS, 40);
    assert.equal(TEXTURE_UBO_TRANSFORM_END_FLOAT_OFFSET, 120);
    assert.equal(TEXTURE_UBO_EMISSIVE_TRANSFORM_A_FLOAT_OFFSET, 128);
    assert.equal(TEXTURE_UBO_EMISSIVE_TRANSFORM_B_FLOAT_OFFSET, 132);
    assert.equal(TEXTURE_UBO_EMISSIVE_TRANSFORM_END_FLOAT_OFFSET, 136);
    assert.equal(TEXTURE_UBO_TRANSFORM_TOTAL_END_FLOAT_OFFSET, 136);
    assert.equal(MATERIAL_UBO_FLOATS, 136);
    assert.ok(TEXTURE_UBO_TRANSFORM_FLOAT_OFFSET >= MATERIAL_UBO_RESERVED_FLOAT_OFFSET);
    assert.ok(TEXTURE_UBO_TRANSFORM_END_FLOAT_OFFSET <= MATERIAL_UBO_FLOATS);
    assert.ok(TEXTURE_UBO_TRANSFORM_TOTAL_END_FLOAT_OFFSET <= MATERIAL_UBO_FLOATS);
});

test('UV 变换字段级优先级：override > 纹理默认 > identity', () => {
    const identity = resolveTextureUvTransform();
    assert.deepEqual(identity, {
        offset: [0, 0],
        scale: [1, 1],
        rotation: 0,
    });

    const textureDefaults = resolveTextureUvTransform(null, {
        offset: [0.1, 0.2],
        scale: [2, 3],
        rotation: 0.5,
    });
    assert.deepEqual(textureDefaults, {
        offset: [0.1, 0.2],
        scale: [2, 3],
        rotation: 0.5,
    });

    const partialOverride = resolveTextureUvTransform(
        { offset: [0.4, 0.5] },
        textureDefaults
    );
    assert.deepEqual(partialOverride, {
        offset: [0.4, 0.5],
        scale: [2, 3],
        rotation: 0.5,
    });

    const fullOverride = resolveTextureUvTransform(
        { offset: [0.75, 0.25], scale: [4, 5], rotation: -0.25 },
        textureDefaults
    );
    assert.deepEqual(fullOverride, {
        offset: [0.75, 0.25],
        scale: [4, 5],
        rotation: -0.25,
    });
});

test('非有限字段回退到 fallback 或 identity', () => {
    const sanitized = resolveTextureUvTransform(
        {
            offset: [Number.NaN, 0.5],
            scale: [Number.POSITIVE_INFINITY, 2],
            rotation: Number.NaN,
        },
        { offset: [0.25, 0.25], scale: [3, 3], rotation: 1 }
    );
    assert.deepEqual(sanitized, {
        offset: [0.25, 0.5],
        scale: [3, 2],
        rotation: 1,
    });

    const identityFallback = resolveTextureUvTransform({
        offset: [Number.NaN, Number.NaN],
        scale: [Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY],
        rotation: Number.NaN,
    });
    assert.deepEqual(identityFallback, {
        offset: [0, 0],
        scale: [1, 1],
        rotation: 0,
    });
});

test('矩阵计算遵循 KHR_texture_transform：先缩放再旋转', () => {
    closeArray(createTextureUvTransformMatrix(), [1, 0, 0, 1], 'identity');
    closeArray(
        createTextureUvTransformMatrix({
            scale: [2, 3],
            rotation: Math.PI / 2,
        }),
        [0, -3, 2, 0],
        '非均匀缩放后旋转 90°'
    );

    // offset 不进入 2×2 矩阵
    closeArray(
        createTextureUvTransformMatrix({
            offset: [0.5, -0.25],
        }),
        [1, 0, 0, 1],
        '仅 offset'
    );
});

test('批量写入 identity 并按槽位打包 A/B 数组', () => {
    const ubo = new Float32Array(MATERIAL_UBO_FLOATS);
    ubo.fill(7);

    writeTextureUvTransforms(ubo, [
        {
            scale: [2, 3],
            rotation: Math.PI / 2,
            offset: [0.5, -0.25],
        },
        undefined,
        {
            offset: [0.25, 0.75],
        },
    ]);

    const albedoA = TEXTURE_UBO_TRANSFORM_A_FLOAT_OFFSET;
    const albedoB = TEXTURE_UBO_TRANSFORM_B_FLOAT_OFFSET;
    closeArray(
        Array.from(ubo.slice(albedoA, albedoA + 4)),
        [0, -3, 2, 0],
        'albedo A'
    );
    closeArray(
        Array.from(ubo.slice(albedoB, albedoB + 4)),
        [0.5, -0.25, 0, 0],
        'albedo B'
    );

    const normalA = albedoA + 4;
    const normalB = albedoB + 4;
    closeArray(
        Array.from(ubo.slice(normalA, normalA + 4)),
        [1, 0, 0, 1],
        'normal 默认 identity'
    );
    closeArray(
        Array.from(ubo.slice(normalB, normalB + 4)),
        [0, 0, 0, 0],
        'normal 默认 offset'
    );

    const mrA = albedoA + 8;
    const mrB = albedoB + 8;
    closeArray(
        Array.from(ubo.slice(mrA, mrA + 4)),
        [1, 0, 0, 1],
        'metallicRoughness A'
    );
    closeArray(
        Array.from(ubo.slice(mrB, mrB + 4)),
        [0.25, 0.75, 0, 0],
        'metallicRoughness B'
    );

    assert.equal(ubo[MATERIAL_UBO_RESERVED_FLOAT_OFFSET], 7, '不覆盖 lightmapIntensity 区域');
    assert.equal(ubo[TEXTURE_UBO_TRANSFORM_FLOAT_OFFSET - 1], 7, '不写 UV 变换块之前的保留 float');
    assert.equal(ubo[TEXTURE_UBO_TRANSFORM_END_FLOAT_OFFSET], 7, '不写 UV 变换块之后的保留 float');
    assert.equal(ubo[TEXTURE_UBO_EMISSIVE_TRANSFORM_A_FLOAT_OFFSET], 1, 'emissive 槽位默认 identity A');
    assert.equal(ubo[TEXTURE_UBO_EMISSIVE_TRANSFORM_A_FLOAT_OFFSET + 3], 1, 'emissive 槽位默认 identity A');
    assert.deepEqual(
        Array.from(ubo.slice(
            TEXTURE_UBO_EMISSIVE_TRANSFORM_B_FLOAT_OFFSET,
            TEXTURE_UBO_EMISSIVE_TRANSFORM_B_FLOAT_OFFSET + 4
        )),
        [0, 0, 0, 0],
        'emissive 槽位默认零 offset'
    );
});

test('emissive UV 变换写入独立块 float 128..135', () => {
    const ubo = new Float32Array(MATERIAL_UBO_FLOATS);
    ubo.fill(7);

    writeTextureUvTransform(ubo, TEXTURE_UV_SLOT.EMISSIVE, {
        scale: [2, 4],
        rotation: Math.PI / 2,
        offset: [0.25, -0.5],
    });

    closeArray(
        Array.from(ubo.slice(
            TEXTURE_UBO_EMISSIVE_TRANSFORM_A_FLOAT_OFFSET,
            TEXTURE_UBO_EMISSIVE_TRANSFORM_A_FLOAT_OFFSET + 4
        )),
        [0, -4, 2, 0],
        'emissive A'
    );
    closeArray(
        Array.from(ubo.slice(
            TEXTURE_UBO_EMISSIVE_TRANSFORM_B_FLOAT_OFFSET,
            TEXTURE_UBO_EMISSIVE_TRANSFORM_B_FLOAT_OFFSET + 4
        )),
        [0.25, -0.5, 0, 0],
        'emissive B'
    );
    assert.equal(ubo[TEXTURE_UBO_TRANSFORM_END_FLOAT_OFFSET], 7, '不覆盖主 UV 变换块之后的字段');
});

test('非法槽位与不足长度的 UBO 缓冲会抛 RangeError', () => {
    const ubo = new Float32Array(MATERIAL_UBO_FLOATS);
    assert.throws(() => writeTextureUvTransform(ubo, -1), RangeError);
    assert.throws(() => writeTextureUvTransform(ubo, TEXTURE_UV_SLOT_COUNT), RangeError);
    assert.throws(() => writeTextureUvTransform(new Float32Array(100), 0), RangeError);
    assert.throws(
        () => writeTextureUvTransform(new Float32Array(TEXTURE_UBO_EMISSIVE_TRANSFORM_END_FLOAT_OFFSET - 1), 5),
        RangeError
    );
    assert.throws(
        () => writeTextureUvTransforms(new Float32Array(TEXTURE_UBO_TRANSFORM_TOTAL_END_FLOAT_OFFSET - 1)),
        RangeError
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
    console.error(`texture-transform: ${failed}/${tests.length} tests failed`);
    process.exit(1);
}

console.log(`texture-transform: ${tests.length} tests passed`);
