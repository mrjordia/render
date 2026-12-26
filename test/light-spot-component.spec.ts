/// <reference types="node" />
/**
 * SpotLightComponent 测试：castShadow、世界方向、有效锥角与 UBO 写入。
 */
import { strict as assert } from 'node:assert';
import { Entity } from '../src/core/entity';
import { updateWorldMatrices } from '../src/core/system/transform-system';
import { SpotLightComponent } from '../src/light/spot-light-component';
import * as Algebra from '../src/math/algebra';
import { Quaternion } from '../src/math/quaternion';
import { Vector3 } from '../src/math/vector3';

function close(actual: number, expected: number, message: string, epsilon = 1e-5): void {
    assert.ok(
        Math.abs(actual - expected) < epsilon,
        `${message}：期望 ${expected}，实际 ${actual}`
    );
}

function testCastShadowFlag(): void {
    const warnings: string[] = [];
    const originalWarn = console.warn;
    console.warn = (...args: unknown[]) => {
        warnings.push(args.map(String).join(' '));
    };

    try {
        const spot = new SpotLightComponent({ castShadow: true });
        assert.equal(spot.castShadow, true, 'castShadow: true 应被接受');
        assert.equal(warnings.length, 0, 'castShadow: true 不应再产生 v1 忽略告警');

        const entity = new Entity('spot');
        entity.transformComponent.position = new Vector3(1, 2, 3);
        entity.addComponent(spot);
        updateWorldMatrices([entity]);

        const data = new Float32Array(24);
        spot.getLightData(data, 0);
        assert.equal(data[14], 1, 'castShadow=true 应写入 LightIn offset 14');

        const noShadow = new SpotLightComponent();
        assert.equal(noShadow.castShadow, false, 'castShadow 默认 false');
        const noShadowEntity = new Entity('spot-no-shadow');
        noShadowEntity.addComponent(noShadow);
        updateWorldMatrices([noShadowEntity]);
        const noShadowData = new Float32Array(24);
        noShadow.getLightData(noShadowData, 0);
        assert.equal(noShadowData[14], 0, 'castShadow=false 应写入 0');
    } finally {
        console.warn = originalWarn;
    }
}

function testWorldDirection(): void {
    const entity = new Entity('spot-direction');
    const spot = new SpotLightComponent();
    entity.addComponent(spot);
    updateWorldMatrices([entity]);

    const direction = spot.getWorldDirection();
    close(direction.x, 0, '默认方向 x');
    close(direction.y, 0, '默认方向 y');
    close(direction.z, -1, '默认方向 z');

    const reused = new Vector3(9, 9, 9);
    assert.equal(spot.getWorldDirection(reused), reused, 'getWorldDirection 应写入传入的 out');
    close(reused.z, -1, '复用 out 的世界方向 z');

    const data = new Float32Array(24);
    spot.getLightData(data, 0);
    close(data[8], 0, 'UBO 方向 x');
    close(data[9], 0, 'UBO 方向 y');
    close(data[10], -1, 'UBO 方向 z');

    const rotation = new Quaternion(0, 0, 0, 1);
    Algebra.AxisAngleToQuat(new Vector3(0, 1, 0), Math.PI / 2, rotation);
    entity.transformComponent.rotation = rotation;
    updateWorldMatrices([entity]);
    const rotated = spot.getWorldDirection();
    close(rotated.y, 0, '绕 Y 旋转后方向 y');
    close(Math.abs(rotated.x), 1, '绕 Y 旋转 90° 后方向应落在 X 轴');
    close(Math.abs(rotated.z), 0, '绕 Y 旋转 90° 后方向 z 应为 0');
    close(Math.hypot(rotated.x, rotated.y, rotated.z), 1, '世界方向应保持归一化');

    const unattached = new SpotLightComponent();
    const fallback = unattached.getWorldDirection();
    close(fallback.x, 0, '无实体回退方向 x');
    close(fallback.y, -1, '无实体回退方向 y');
    close(fallback.z, 0, '无实体回退方向 z');
}

function testEffectiveConeAngles(): void {
    const spot = new SpotLightComponent();
    close(spot.effectiveInnerAngle, Math.PI / 8, '默认有效内锥角');
    close(spot.effectiveOuterAngle, Math.PI / 4, '默认有效外锥角');

    spot.outerAngle = 0.6;
    spot.innerAngle = 0.7;
    close(spot.effectiveOuterAngle, 0.6, '有效外锥角保持设置值');
    close(spot.effectiveInnerAngle, 0.6 - 1e-3, '内锥角大于外锥角时钳制到 outer - 1e-3');

    const entity = new Entity('spot-cone');
    entity.addComponent(spot);
    updateWorldMatrices([entity]);
    const data = new Float32Array(24);
    spot.getLightData(data, 0);
    close(data[11], Math.cos(spot.effectiveInnerAngle), 'UBO 内锥 cos 使用有效内锥角');
    close(data[22], Math.cos(spot.effectiveOuterAngle), 'UBO 外锥 cos 使用有效外锥角');

    spot.innerAngle = -1;
    spot.outerAngle = 99;
    close(spot.innerAngle, 1e-3, '内锥角 setter 最小值钳制');
    close(spot.outerAngle, Math.PI / 2, '外锥角 setter 最大值钳制');

    const invalidConfig = new SpotLightComponent({
        innerAngle: -1,
        outerAngle: Number.NaN,
    });
    close(invalidConfig.innerAngle, 1e-3, '构造配置内锥角钳制');
    close(invalidConfig.outerAngle, 2e-3, '构造配置外锥角钳制');
}

function testShadowNormalBias(): void {
    const spot = new SpotLightComponent();
    close(spot.shadowNormalBias, 0, 'shadowNormalBias 默认 0');

    const configured = new SpotLightComponent({ shadowNormalBias: 2.5 });
    close(configured.shadowNormalBias, 2.5, '构造配置 shadowNormalBias 生效');

    spot.shadowNormalBias = 1.25;
    close(spot.shadowNormalBias, 1.25, 'setter 设置 shadowNormalBias');

    for (const invalid of [-1, Number.NaN, Number.POSITIVE_INFINITY]) {
        spot.shadowNormalBias = invalid;
        close(spot.shadowNormalBias, 0, `非法 shadowNormalBias (${invalid}) 应回退 0`);
    }

    const invalidConfig = new SpotLightComponent({ shadowNormalBias: -3 });
    close(invalidConfig.shadowNormalBias, 0, '构造配置负值应回退 0');
}

let failed = 0;
const tests: Array<[string, () => void]> = [
    ['castShadow 配置与 UBO 写入', testCastShadowFlag],
    ['世界方向解析与回退', testWorldDirection],
    ['有效内外锥角与 UBO cos 写入', testEffectiveConeAngles],
    ['shadowNormalBias 默认值与规范化', testShadowNormalBias],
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
    console.error(`light-spot-component: ${failed}/${tests.length} tests failed`);
    process.exit(1);
}

console.log(`light-spot-component: ${tests.length} tests passed`);
