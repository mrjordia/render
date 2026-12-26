/// <reference types="node" />
/**
 * 相机射线 / 投影 / layerMask 测试。
 */
import { strict as assert } from 'node:assert';
import { PerspectiveCameraComponent } from '../src/camera/perspective-camera-component';
import { OrthographicCameraComponent } from '../src/camera/orthographic-camera-component';
import { Entity } from '../src/core/entity';
import { Scene } from '../src/core/scene';
import { updateWorldMatrices } from '../src/core/system/transform-system';
import { LAYER_ALL, hasLayer, isLayerVisible, layerBit } from '../src/layer';
import { Ray } from '../src/math/ray';
import { Vector3 } from '../src/math/vector3';

function close(actual: number, expected: number, message: string, epsilon = 1e-4): void {
    assert.ok(
        Math.abs(actual - expected) < epsilon,
        `${message}：期望 ${expected}，实际 ${actual}`
    );
}

function attachCamera<T extends PerspectiveCameraComponent | OrthographicCameraComponent>(
    component: T,
    position: Vector3
): Entity {
    const scene = new Scene({});
    const entity = new Entity('camera');
    entity.addComponent(component);
    entity.transformComponent.position = position;
    scene.add(entity);
    updateWorldMatrices(scene.rootEntities);
    component.updateMatrices();
    return entity;
}

function testPerspectiveCreateRay(): void {
    const camera = new PerspectiveCameraComponent({
        fovInRadian: Math.PI / 2,
        aspect: 1,
        near: 0.1,
        far: 100,
    });
    attachCamera(camera, new Vector3(0, 0, 5));

    const center = camera.createRay(0, 0, new Ray());
    close(center.origin.x, 0, '中心射线起点 x');
    close(center.origin.y, 0, '中心射线起点 y');
    close(center.origin.z, 4.9, '中心射线起点位于近平面');
    close(center.direction.x, 0, '中心射线方向 x');
    close(center.direction.y, 0, '中心射线方向 y');
    close(center.direction.z, -1, '中心射线方向 z');

    const corner = camera.createRay(1, 1, new Ray());
    assert.ok(corner.direction.x > 0, '右上角射线 x 为正');
    assert.ok(corner.direction.y > 0, '右上角射线 y 为正');
    assert.ok(corner.direction.z < 0, '右上角射线朝前');
    const len = Math.hypot(corner.direction.x, corner.direction.y, corner.direction.z);
    close(len, 1, '射线方向已归一化', 1e-3);
    const invSqrt3 = 1 / Math.sqrt(3);
    close(corner.direction.x, invSqrt3, '90° FOV 右上角方向 x', 1e-3);
    close(corner.direction.y, invSqrt3, '90° FOV 右上角方向 y', 1e-3);
    close(corner.direction.z, -invSqrt3, '90° FOV 右上角方向 z', 1e-3);
}

function testOrthographicCreateRay(): void {
    const camera = new OrthographicCameraComponent({
        left: -2,
        right: 2,
        bottom: -2,
        top: 2,
        near: 0.5,
        far: 10,
    });
    attachCamera(camera, new Vector3(0, 0, 5));

    const ray = camera.createRay(1, -1, new Ray());
    close(ray.origin.x, 2, '正交右上/右下角起点 x');
    close(ray.origin.y, -2, '正交右上/右下角起点 y');
    close(ray.origin.z, 4.5, '正交射线起点位于近平面');
    close(ray.direction.x, 0, '正交射线方向 x');
    close(ray.direction.y, 0, '正交射线方向 y');
    close(ray.direction.z, -1, '正交射线方向 z');
}

function testLayerMask(): void {
    const camera = new PerspectiveCameraComponent();
    assert.equal(camera.layerMask, LAYER_ALL, '相机默认看到全部层');

    camera.layerMask = layerBit(3);
    assert.equal(camera.layerMask, layerBit(3), '相机 layerMask 可设置');
    assert.equal(hasLayer(camera.layerMask, 3), true, '包含第 3 层');
    assert.equal(isLayerVisible(layerBit(3), camera.layerMask), true, '同层可见');
    assert.equal(isLayerVisible(layerBit(2), camera.layerMask), false, '其它层不可见');

    const entity = new Entity('layered');
    entity.layer = 5;
    assert.equal(entity.layer, 5, 'Entity.layer 快捷设置');
    assert.equal(entity.layerMask, layerBit(5), 'Entity.layer 同步 layerMask');
}

const tests: Array<[string, () => void]> = [
    ['透视相机 createRay', testPerspectiveCreateRay],
    ['正交相机 createRay', testOrthographicCreateRay],
    ['相机 / Entity layerMask', testLayerMask],
];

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
    console.error(`camera-ray: ${failed}/${tests.length} tests failed`);
    process.exit(1);
}

console.log(`camera-ray: ${tests.length} tests passed`);
