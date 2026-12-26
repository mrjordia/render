/// <reference types="node" />
/**
 * 射线数学测试：球 / AABB / 三角形求交与 tMin/tMax 约束。
 *
 * 约定：未命中返回 -1，命中返回 t（单位方向下即世界距离）。
 */
import { strict as assert } from 'node:assert';
import { Ray } from '../src/math/ray';
import {
    rayAabb,
    rayAabbRange,
    raySphere,
    raySphereAt,
    rayTriangle,
    rayTriangleAt,
} from '../src/math/ray-intersect';
import { Vector3 } from '../src/math/vector3';

function close(actual: number, expected: number, message: string): void {
    assert.ok(Math.abs(actual - expected) < 1e-5, `${message}：期望 ${expected}，实际 ${actual}`);
}

function testRayBasics(): void {
    const ray = new Ray();
    assert.equal(ray.tMin, 0);
    assert.equal(ray.tMax, Infinity);

    ray.set(new Vector3(0, 0, 5), new Vector3(0, 0, -1));
    const point = new Vector3(0, 0, 0);
    ray.getPointAt(2, point);
    close(point.z, 3, 'getPointAt');
}

function testRaySphere(): void {
    const ray = new Ray().set(new Vector3(0, 0, 5), new Vector3(0, 0, -1));
    close(raySphereAt(ray, 0, 0, 0, 1), 4, '正面命中');

    const center = new Vector3(0, 0, 0);
    close(raySphere(ray, center, 1), 4, 'Vector3 便利版一致');

    const miss = new Ray().set(new Vector3(0, 5, 5), new Vector3(0, 0, -1));
    assert.equal(raySphereAt(miss, 0, 0, 0, 1), -1, '错过返回 -1');

    const inside = new Ray().set(new Vector3(0, 0, 0), new Vector3(1, 0, 0));
    close(raySphereAt(inside, 0, 0, 0, 1), 1, '起点在球内 → 取出口点');

    const backward = new Ray().set(new Vector3(0, 0, 5), new Vector3(0, 0, 1));
    assert.equal(raySphereAt(backward, 0, 0, 0, 1), -1, '反向不命中');
}

function testRayAabb(): void {
    const ray = new Ray().set(new Vector3(0, 0, 10), new Vector3(0, 0, -1));
    close(rayAabbRange(ray, -1, -1, -1, 1, 1, 1), 9, '正面命中距离');

    const min = new Vector3(-1, -1, -1);
    const max = new Vector3(1, 1, 1);
    close(rayAabb(ray, min, max), 9, 'Vector3 便利版一致');

    const parallel = new Ray().set(new Vector3(0, 0, 10), new Vector3(0, 0, -1));
    close(rayAabbRange(parallel, -0.5, -0.5, -1, 0.5, 0.5, 1), 9, '平行轴 slab 正确');

    const inside = new Ray().set(new Vector3(0, 0, 0), new Vector3(1, 0, 0));
    close(rayAabbRange(inside, -1, -1, -1, 1, 1, 1), 0, '起点在盒内 → 返回 tMin');

    const insideWithMin = new Ray().set(new Vector3(0, 0, 0), new Vector3(1, 0, 0), 0.5, 10);
    close(rayAabbRange(insideWithMin, -1, -1, -1, 1, 1, 1), 0.5, '起点在盒内且 tMin>0 → 返回 tMin');

    const miss = new Ray().set(new Vector3(5, 5, 10), new Vector3(0, 0, -1));
    assert.equal(rayAabbRange(miss, -1, -1, -1, 1, 1, 1), -1, '错过返回 -1');
}

function testRayTriangle(): void {
    const a = new Vector3(-1, -1, 0);
    const b = new Vector3(1, -1, 0);
    const c = new Vector3(0, 1, 0);

    const ray = new Ray().set(new Vector3(0, 0, 5), new Vector3(0, 0, -1));
    close(rayTriangleAt(ray, a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z), 5, '中心命中');
    close(rayTriangle(ray, a, b, c), 5, 'Vector3 便利版一致');

    const outside = new Ray().set(new Vector3(5, 5, 5), new Vector3(0, 0, -1));
    assert.equal(rayTriangle(outside, a, b, c), -1, '三角形外返回 -1');

    const parallel = new Ray().set(new Vector3(0, 0, 5), new Vector3(1, 0, 0));
    assert.equal(rayTriangle(parallel, a, b, c), -1, '平行返回 -1');

    const behind = new Ray().set(new Vector3(0, 0, 5), new Vector3(0, 0, 1));
    assert.equal(rayTriangle(behind, a, b, c), -1, '背向不命中');

    const fromBack = new Ray().set(new Vector3(0, 0, -5), new Vector3(0, 0, 1));
    close(rayTriangle(fromBack, a, b, c), 5, '双面命中');
}

function testRayLimits(): void {
    const ray = new Ray().set(new Vector3(0, 0, 5), new Vector3(0, 0, -1), 0, 3);
    assert.equal(raySphereAt(ray, 0, 0, 0, 1), -1, '超出 tMax 应视为未命中');

    const limited = new Ray().set(new Vector3(0, 0, 5), new Vector3(0, 0, -1), 0, 10);
    close(raySphereAt(limited, 0, 0, 0, 1), 4, 'tMax 内正常命中');
}

const tests: Array<[string, () => void]> = [
    ['Ray 基础操作', testRayBasics],
    ['球求交', testRaySphere],
    ['AABB slab 求交', testRayAabb],
    ['三角形求交', testRayTriangle],
    ['tMin / tMax 约束', testRayLimits],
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
    console.error(`ray-intersect: ${failed}/${tests.length} tests failed`);
    process.exit(1);
}

console.log(`ray-intersect: ${tests.length} tests passed`);
