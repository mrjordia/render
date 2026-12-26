/// <reference types="node" />
/**
 * 动态反射 Step 0 公共契约测试。
 *
 * 覆盖组件类型、Pass 优先级 / 名称、默认限制与统计键。
 */
import { strict as assert } from 'node:assert';
import { COMPONENT_TYPE, PASS_NAME, PASS_PRIORITY } from '../src/constant';
import { RENDER_STATS_TYPE } from '../src/core/render/render-stats';
import { LAYER_ALL } from '../src/layer';
import {
    DEFAULT_REFLECTION_PROBE_INCLUDE_SKYBOX,
    DEFAULT_REFLECTION_PROBE_LAYER_MASK,
    DEFAULT_REFLECTION_PROBE_NEAR,
    DEFAULT_REFLECTION_PROBE_FAR,
    DEFAULT_REFLECTION_PROBE_PRIORITY,
    DEFAULT_REFLECTION_PROBE_RESOLUTION,
    DEFAULT_REFLECTION_PROBE_UPDATE_INTERVAL_FRAMES,
    DEFAULT_REFLECTION_PROBE_UPDATE_MODE,
    MAX_REFLECTION_PROBES,
} from '../src/reflection';
import type {
    ReflectionProbeComponentConfig,
    ReflectionProbeUpdateMode,
} from '../src/reflection';

const tests: Array<[string, () => void]> = [];
function test(name: string, run: () => void): void {
    tests.push([name, run]);
}

test('组件类型与 Pass 契约', () => {
    assert.notEqual(COMPONENT_TYPE.REFLECTION_PROBE, undefined);
    assert.equal(PASS_NAME.REFLECTION, 'ReflectionProbePass');
    assert.equal(PASS_PRIORITY.REFLECTION, 70);
    assert.ok(PASS_PRIORITY.REFLECTION > PASS_PRIORITY.SHADOW);
    assert.ok(PASS_PRIORITY.REFLECTION < PASS_PRIORITY.GEOMETRY);
});

test('动态反射默认限制与默认值', () => {
    assert.equal(MAX_REFLECTION_PROBES, 4);
    assert.equal(DEFAULT_REFLECTION_PROBE_RESOLUTION, 64);
    assert.equal(DEFAULT_REFLECTION_PROBE_NEAR, 0.1);
    assert.equal(DEFAULT_REFLECTION_PROBE_FAR, 100);
    assert.equal(DEFAULT_REFLECTION_PROBE_LAYER_MASK, LAYER_ALL);
    assert.equal(DEFAULT_REFLECTION_PROBE_UPDATE_MODE, 'manual');
    assert.equal(DEFAULT_REFLECTION_PROBE_UPDATE_INTERVAL_FRAMES, 1);
    assert.equal(DEFAULT_REFLECTION_PROBE_INCLUDE_SKYBOX, true);
    assert.equal(DEFAULT_REFLECTION_PROBE_PRIORITY, 0);

    const updateModes: ReflectionProbeUpdateMode[] = ['manual', 'interval', 'every-frame'];
    assert.equal(updateModes.length, 3);

    const config: ReflectionProbeComponentConfig = {
        name: 'probe',
        resolution: DEFAULT_REFLECTION_PROBE_RESOLUTION,
        near: DEFAULT_REFLECTION_PROBE_NEAR,
        far: DEFAULT_REFLECTION_PROBE_FAR,
        layerMask: DEFAULT_REFLECTION_PROBE_LAYER_MASK,
        updateMode: DEFAULT_REFLECTION_PROBE_UPDATE_MODE,
        updateIntervalFrames: DEFAULT_REFLECTION_PROBE_UPDATE_INTERVAL_FRAMES,
        includeSkybox: DEFAULT_REFLECTION_PROBE_INCLUDE_SKYBOX,
        priority: DEFAULT_REFLECTION_PROBE_PRIORITY,
    };
    assert.equal(config.resolution, 64);
    assert.equal(config.updateMode, 'manual');
});

test('动态反射统计键存在且唯一', () => {
    const keys = [
        RENDER_STATS_TYPE.REFLECTION_PROBES_CAPTURED,
        RENDER_STATS_TYPE.REFLECTION_PROBES_DROPPED,
        RENDER_STATS_TYPE.REFLECTION_FACE_DRAWS,
        RENDER_STATS_TYPE.REFLECTION_MIP_DRAWS,
    ];
    for (const key of keys) {
        assert.equal(typeof key, 'string');
        assert.ok(key.length > 0);
    }
    assert.equal(new Set(keys).size, keys.length);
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
    console.error(`reflection-contract: ${failed}/${tests.length} tests failed`);
    process.exit(1);
}

console.log(`reflection-contract: ${tests.length} tests passed`);
