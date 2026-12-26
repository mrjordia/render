/// <reference types="node" />
/**
 * 灯光世界位置测试：点光 / 聚光 UBO 与 getWorldPosition 应使用实体世界坐标。
 */
import { strict as assert } from 'node:assert';
import { Entity } from '../src/core/entity';
import { updateWorldMatrices } from '../src/core/system/transform-system';
import { PointLightComponent } from '../src/light/point-light-component';
import { SpotLightComponent } from '../src/light/spot-light-component';
import { Quaternion } from '../src/math/quaternion';
import { Vector3 } from '../src/math/vector3';

function close(actual: number, expected: number, message: string, epsilon = 1e-4): void {
    assert.ok(
        Math.abs(actual - expected) < epsilon,
        `${message}：期望 ${expected}，实际 ${actual}`
    );
}

function assertVec3(actual: Vector3, x: number, y: number, z: number, label: string): void {
    close(actual.x, x, `${label} x`);
    close(actual.y, y, `${label} y`);
    close(actual.z, z, `${label} z`);
}

function setupLights(): {
    root: Entity;
    pointEntity: Entity;
    spotEntity: Entity;
    point: PointLightComponent;
    spot: SpotLightComponent;
} {
    const root = new Entity('light-root');
    root.transformComponent.position = new Vector3(10, 2, -3);

    const pointEntity = new Entity('point-light');
    pointEntity.transformComponent.position = new Vector3(1, 1, 1);
    const point = new PointLightComponent({ range: 8 });
    pointEntity.addComponent(point);
    root.add(pointEntity);

    const spotEntity = new Entity('spot-light');
    spotEntity.transformComponent.position = new Vector3(-1, 2, 0);
    spotEntity.transformComponent.rotation = new Quaternion(0, 0, 0, 1);
    const spot = new SpotLightComponent({ range: 12, innerAngle: Math.PI / 8, outerAngle: Math.PI / 4 });
    spotEntity.addComponent(spot);
    root.add(spotEntity);

    return { root, pointEntity, spotEntity, point, spot };
}

function testWorldPositionAndLightData(): void {
    const { root, pointEntity, spotEntity, point, spot } = setupLights();
    updateWorldMatrices([root]);

    assertVec3(point.getWorldPosition(), 11, 3, -2, '点光世界位置');
    assertVec3(spot.getWorldPosition(), 9, 4, -3, '聚光世界位置');

    const reused = new Vector3(99, 99, 99);
    assert.equal(point.getWorldPosition(reused), reused, 'getWorldPosition 应写入传入的 out');
    assertVec3(reused, 11, 3, -2, '复用 out 的点光世界位置');

    assertVec3(pointEntity.transformComponent.position, 1, 1, 1, '点光本地位置不应被修改');
    assertVec3(spotEntity.transformComponent.position, -1, 2, 0, '聚光本地位置不应被修改');

    const pointData = new Float32Array(24);
    point.getLightData(pointData, 0);
    close(pointData[4], 11, '点光 UBO 位置 x');
    close(pointData[5], 3, '点光 UBO 位置 y');
    close(pointData[6], -2, '点光 UBO 位置 z');

    const spotData = new Float32Array(24);
    spot.getLightData(spotData, 0);
    close(spotData[4], 9, '聚光 UBO 位置 x');
    close(spotData[5], 4, '聚光 UBO 位置 y');
    close(spotData[6], -3, '聚光 UBO 位置 z');
    close(spotData[8], 0, '聚光 UBO 方向 x');
    close(spotData[9], 0, '聚光 UBO 方向 y');
    close(spotData[10], -1, '聚光 UBO 方向 z');
}

function testParentMoveUpdatesWorldPosition(): void {
    const { root, point, spot } = setupLights();
    updateWorldMatrices([root]);

    root.transformComponent.position = new Vector3(-4, 0, 6);
    updateWorldMatrices([root]);

    assertVec3(point.getWorldPosition(), -3, 1, 7, '父节点移动后的点光世界位置');
    assertVec3(spot.getWorldPosition(), -5, 2, 6, '父节点移动后的聚光世界位置');

    const pointData = new Float32Array(24);
    point.getLightData(pointData, 0);
    close(pointData[4], -3, '父节点移动后的点光 UBO 位置 x');
    close(pointData[5], 1, '父节点移动后的点光 UBO 位置 y');
    close(pointData[6], 7, '父节点移动后的点光 UBO 位置 z');

    const spotData = new Float32Array(24);
    spot.getLightData(spotData, 0);
    close(spotData[4], -5, '父节点移动后的聚光 UBO 位置 x');
    close(spotData[5], 2, '父节点移动后的聚光 UBO 位置 y');
    close(spotData[6], 6, '父节点移动后的聚光 UBO 位置 z');
}

let failed = 0;
const tests: Array<[string, () => void]> = [
    ['getWorldPosition / getLightData 使用世界坐标', testWorldPositionAndLightData],
    ['父节点移动后世界位置同步更新', testParentMoveUpdatesWorldPosition],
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
    console.error(`light-world-position: ${failed}/${tests.length} tests failed`);
    process.exit(1);
}

console.log(`light-world-position: ${tests.length} tests passed`);
