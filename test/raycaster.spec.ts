/// <reference types="node" />
/**
 * Raycaster 候选过滤 / 排序 / 空间索引一致性测试。
 *
 * 使用无 GPU 的伪几何（仅包围球/AABB）和 `precise: false`，验证：
 *  - 最近命中；
 *  - layerMask / pickable 过滤；
 *  - pickAll 距离排序；
 *  - 空间索引路径与线性遍历路径结果一致。
 */
import { strict as assert } from 'node:assert';
import { COMPONENT_TYPE } from '../src/constant';
import { Entity } from '../src/core/entity';
import { Scene } from '../src/core/scene';
import { updateWorldMatrices } from '../src/core/system/transform-system';
import { GraphicComponent } from '../src/graphic/graphic-component';
import { layerBit } from '../src/layer';
import { Aabb } from '../src/math/aabb';
import { Ray } from '../src/math/ray';
import { Sphere } from '../src/math/sphere';
import { Vector3 } from '../src/math/vector3';

function fakeGeometry(radius: number): any {
    return {
        boundingSphere: new Sphere(0, 0, 0, radius),
        aabb: new Aabb(-radius, -radius, -radius, radius, radius, radius),
    };
}

function makeMesh(
    scene: Scene,
    name: string,
    x: number,
    y: number,
    z: number,
    radius = 1
): GraphicComponent {
    const component = new GraphicComponent(COMPONENT_TYPE.MESH, fakeGeometry(radius), {} as any);
    const entity = new Entity(name);
    entity.addComponent(component);
    entity.transformComponent.position = new Vector3(x, y, z);
    scene.add(entity);
    return component;
}

function makeScene(): {
    scene: Scene;
    near: GraphicComponent;
    mid: GraphicComponent;
    side: GraphicComponent;
} {
    const scene = new Scene({});
    const near = makeMesh(scene, 'near', 0, 0, -6);
    const mid = makeMesh(scene, 'mid', 0, 0, -14);
    const side = makeMesh(scene, 'side', 30, 0, -6);
    updateWorldMatrices(scene.rootEntities);
    near.entity!.layer = 2;
    return { scene, near, mid, side };
}

function testNearestAndPickAll(): void {
    const { scene, near, mid } = makeScene();
    const ray = new Ray().set(new Vector3(0, 0, 0), new Vector3(0, 0, -1));
    const raycaster = scene.raycaster;

    const hit = raycaster.pick(ray, { precise: false });
    assert.equal(hit?.component, near, '命中最近物体');
    assert.ok(hit && Math.abs(hit.distance - 5) < 1e-4, `最近距离应为 5，实际 ${hit?.distance}`);
    assert.equal(hit?.approximate, true, '精筛关闭时标记为近似命中');

    const all = raycaster.pickAll(ray, { precise: false });
    assert.deepEqual(
        all.map(h => h.entity?.name),
        ['near', 'mid'],
        'pickAll 按距离升序返回命中'
    );
    assert.ok(Math.abs(all[1].distance - 13) < 1e-4, '第二个命中距离为 13');
    assert.ok(!all.some(h => h.component === mid && h.distance < 10), '不会把远物体排在前面');

    raycaster.destroy();
    scene.destroy();
}

function testLayerMaskFilter(): void {
    const { scene, near, mid } = makeScene();
    const ray = new Ray().set(new Vector3(0, 0, 0), new Vector3(0, 0, -1));
    const raycaster = scene.createRaycaster({ precise: false });

    assert.equal(raycaster.pick(ray)?.component, near, '不指定 layerMask 时命中 near');

    const defaultLayerHit = raycaster.pick(ray, { layerMask: layerBit(0) });
    assert.equal(defaultLayerHit?.component, mid, 'layerMask=0 跳过位于第 2 层的 near');

    const layer2Hit = raycaster.pick(ray, { layerMask: layerBit(2) });
    assert.equal(layer2Hit?.component, near, 'layerMask=2 只命中第 2 层');

    raycaster.destroy();
    scene.destroy();
}

function testPickableFilter(): void {
    const { scene, near, mid } = makeScene();
    const ray = new Ray().set(new Vector3(0, 0, 0), new Vector3(0, 0, -1));
    const raycaster = scene.raycaster;

    near.entity!.pickable = false;
    assert.equal(
        raycaster.pick(ray, { precise: false })?.component,
        mid,
        'Entity.pickable=false 时跳过子树'
    );

    near.entity!.pickable = true;
    near.pickable = false;
    assert.equal(
        raycaster.pick(ray, { precise: false })?.component,
        mid,
        'GraphicComponent.pickable=false 时不参与拾取'
    );
    assert.equal(
        raycaster.pick(ray, { precise: false, pickableOnly: false })?.component,
        near,
        'pickableOnly=false 时忽略 pickable'
    );

    raycaster.destroy();
    scene.destroy();
}

function testSpatialIndexAgreement(): void {
    const { scene, near, mid } = makeScene();
    const ray = new Ray().set(new Vector3(0, 0, 0), new Vector3(0, 0, -1));
    const raycaster = scene.createRaycaster({ precise: false });

    const linearHit = raycaster.pick(ray, { useSpatialIndex: false });
    scene.createSpatialIndex();
    const indexedHit = raycaster.pick(ray, { useSpatialIndex: true });

    assert.equal(linearHit?.component, near, '线性遍历命中 near');
    assert.equal(indexedHit?.component, near, '空间索引命中 near');
    assert.equal(indexedHit?.component, linearHit?.component, '两条路径结果一致');
    assert.ok(indexedHit && Math.abs(indexedHit.distance - 5) < 1e-4, '索引路径距离正确');
    assert.ok(!indexedHit || indexedHit.component !== mid, '未误命中 mid');

    raycaster.destroy();
    scene.destroy();
}

const tests: Array<[string, () => void]> = [
    ['最近命中与 pickAll 排序', testNearestAndPickAll],
    ['layerMask 过滤', testLayerMaskFilter],
    ['pickable 过滤', testPickableFilter],
    ['空间索引与线性遍历一致', testSpatialIndexAgreement],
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
    console.error(`raycaster: ${failed}/${tests.length} tests failed`);
    process.exit(1);
}

console.log(`raycaster: ${tests.length} tests passed`);
