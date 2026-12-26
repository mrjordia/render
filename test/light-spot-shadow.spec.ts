/// <reference types="node" />
/**
 * 聚光灯阴影 WGSL 分支测试。
 */
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const source = readFileSync(
    join(__dirname, '../src/shader/common/method/calculate-shadow.wgsl'),
    'utf8'
);
const standardFragment = readFileSync(
    join(__dirname, '../src/shader/standard/fragment.wgsl'),
    'utf8'
);
const lambertFragment = readFileSync(
    join(__dirname, '../src/shader/lambert/fragment.wgsl'),
    'utf8'
);

function testSpotShadowBranch(): void {
    assert.ok(source.includes('fn calculateSpotLightShadow('), '应保留聚光灯阴影采样函数');
    assert.ok(source.includes('fn calculateSpotLightShadowWithNormal('), '应包含带法线偏移的聚光灯阴影函数');
    assert.ok(
        source.includes('case LIGHT_TYPE_SPOT:{') &&
        source.includes('return calculateSpotLightShadowWithNormal(worldPos, normal, light, shadowIdx);'),
        'calculateShadowWithNormal switch 应分发到聚光灯分支'
    );
    assert.ok(
        source.includes('let shadow = shadows[shadowIdx];'),
        '聚光灯应采样单层阴影数据'
    );
    assert.ok(
        source.includes('let inRange = distanceToLight <= light.range;') &&
        source.includes('let visibleMask = inRange &&'),
        '聚光灯 range 应作为 visibleMask 条件而非非一致控制流分支'
    );
    assert.ok(
        source.includes('textureSampleCompare(shadowDepthArray, shadowSampler, safeUv + offset, shadowIdx, safeDepth)'),
        '聚光灯应使用 shadowIdx 单层进行 2D 深度比较采样'
    );
    assert.ok(
        source.includes('ndc.z >= 0.0 && ndc.z <= 1.0'),
        '聚光灯阴影深度范围应为 WebGPU NDC [0, 1]'
    );
}

function testNormalOffsetShadowSampling(): void {
    assert.ok(source.includes('fn applyShadowNormalOffset('), '应包含法线偏移辅助函数');
    assert.ok(
        source.includes('return worldPos + safeNormal * (light.shadowNormalBias * texelWorldSize);'),
        '法线偏移量应由 shadowNormalBias 与单纹素世界尺寸相乘'
    );
    assert.ok(
        source.includes('let texelWorldSize = 2.0 * abs(baseClipPos.w) * tanHalfFov / max(shadow.mapSize, 1.0);'),
        '聚光灯阴影纹素世界尺寸应按深度与半视场角计算'
    );
    assert.ok(
        source.includes('let texelWorldSize = 2.0 * abs(baseClipPos.w) / max(pointShadow.mapSize, 1.0);'),
        '点光阴影纹素世界尺寸应按 90° 透视深度计算'
    );
    assert.ok(
        source.includes('let sampleWorldPos = applyShadowNormalOffset(worldPos, normal, light, shadow.texelWorldSize);'),
        '平行光阴影应使用阴影条目上的 texelWorldSize'
    );
    assert.ok(
        source.includes('fn calculateShadow(worldPos:vec3f, light:LightIn) -> f32 {') &&
        source.includes('return calculateShadowWithNormal(worldPos, vec3f(0.0), light);'),
        '旧 calculateShadow API 应保留并转发到无法线偏移路径'
    );
    for (const [name, fragment] of [['standard', standardFragment], ['lambert', lambertFragment]] as const) {
        assert.ok(
            fragment.includes('calculateShadowWithNormal('),
            `${name} fragment 应调用带法线偏移的阴影查询`
        );
        assert.ok(
            !/[^A-Za-z]calculateShadow\(/.test(fragment),
            `${name} fragment 不应再调用不带法线偏移的 calculateShadow`
        );
    }
}

let failed = 0;
const tests: Array<[string, () => void]> = [
    ['calculateShadow 包含聚光灯单层透视采样分支', testSpotShadowBranch],
    ['法线偏移阴影采样与内置材质接线', testNormalOffsetShadowSampling],
];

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
    console.error(`light-spot-shadow: ${failed}/${tests.length} tests failed`);
    process.exit(1);
}

console.log(`light-spot-shadow: ${tests.length} tests passed`);
