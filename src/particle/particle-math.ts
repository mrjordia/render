import * as Algebra from '../math/algebra';
import { EPSILON } from '../math/algebra';
import { Color4 } from '../math/color4';
import { Vector3 } from '../math/vector3';
import { PARTICLE_EMITTER_SHAPE } from './particle-config';
import type {
    ParticleColorStop,
    ParticleFloorCollisionConfig,
    ParticleForceConfig,
    ParticleKillBoundsConfig,
} from './particle-config';

/**
 * 创建可复现的粒子伪随机数生成器（LCG）。
 *
 * @remarks
 * 相同 `seed` 且相同调用顺序会产生完全一致的随机序列；CPU billboard 与 CPU 网格粒子
 * 共用同一实现，保证跨后端与测试可复现。`seed = 0` 按 `1` 处理。
 * @param seed 随机种子（会被转为 32 位无符号整数）
 * @returns 每次调用返回 `[0, 1]` 区间的随机数
 * @group 粒子
 */
export function createParticleRandom(seed: number): () => number {
    let state = (seed >>> 0) || 1;
    return () => {
        state = (state * 1664525 + 1013904223) >>> 0;
        return state / 0xffffffff;
    };
}

/**
 * 在指定区间内取随机数。
 *
 * @remarks
 * 当 `max <= min` 时直接返回 `min` 且**不消耗**随机数（与历史实现保持一致，
 * 便于保持既有种子序列稳定）。
 * @param random 随机数生成器
 * @param min 区间下界（含）
 * @param max 区间上界（不含）
 * @returns `[min, max)` 区间内的随机数；区间非法时为 `min`
 * @group 粒子
 */
export function randomParticleRange(
    random: () => number,
    min: number,
    max: number
): number {
    if (!(max > min)) return min;
    return min + (max - min) * random();
}

/**
 * 由发射主方向构建正交基（right / up），用于锥形方向采样。
 *
 * @param direction 已归一化的主方向
 * @param outRight 输出右向量
 * @param outUp 输出上向量
 * @group 粒子
 */
export function prepareParticleDirectionBasis(
    direction: Vector3,
    outRight: Vector3,
    outUp: Vector3
): void {
    const fallbackUp = Math.abs(direction.y) > 0.99 ? new Vector3(1, 0, 0) : new Vector3(0, 1, 0);
    Algebra.Cross(direction, fallbackUp, outRight);
    if (Algebra.LengthSq(outRight) < EPSILON) {
        Algebra.Set3(outRight, 1, 0, 0);
    }
    Algebra.Normalize(outRight, outRight);
    Algebra.Cross(outRight, direction, outUp);
    Algebra.Normalize(outUp, outUp);
}

/**
 * 形状采样附加参数（`RING` 内半径与 `CONE` 高度）。
 * @group 粒子
 */
export interface ParticleShapeSamplingOptions {
    /** `RING` 内半径；默认 `0`，超过外半径时按外半径处理 */
    innerRadius?: number;
    /** `CONE` 高度（沿本地 +Y）；默认 `1` */
    height?: number;
}

/**
 * 按发射形状采样一个本地空间位移。
 *
 * @remarks
 * 支持 `POINT`（原点）、`SPHERE`（半径内均匀体积采样）、`BOX`（尺寸内均匀采样）、
 * `CONE`（顶点在原点、沿 +Y 的圆锥体积）、`RING`（XZ 平面圆环面积）、
 * `HEMISPHERE`（+Y 上半球体积）与 `LINE`（沿 X 轴、长度 `shapeSize.x`）。
 * 与 `shader/particle/compute.wgsl` 的采样公式与随机数消耗顺序保持一致：
 * 球 / 半球 / 圆锥为 3 次，盒体为 3 次（某轴尺寸为 0 时该轴不消耗），
 * 圆环为 2 次，线段为 1 次（长度为 0 时不消耗），点不消耗。
 * @param shape 发射器形状
 * @param shapeRadius 球 / 圆环外半径 / 圆锥底半径 / 半球半径
 * @param shapeSize 盒尺寸（`BOX`）或线段长度（`LINE` 使用 `x`）
 * @param random 随机数生成器
 * @param out 输出位移
 * @param options 形状附加参数（`RING` 内半径、`CONE` 高度）
 * @group 粒子
 */
export function sampleParticleShapePosition(
    shape: PARTICLE_EMITTER_SHAPE,
    shapeRadius: number,
    shapeSize: Vector3,
    random: () => number,
    out: Vector3,
    options: ParticleShapeSamplingOptions = {}
): void {
    if (shape === PARTICLE_EMITTER_SHAPE.SPHERE) {
        const u = random() * 2 - 1;
        const phi = random() * Math.PI * 2;
        const r = shapeRadius * Math.cbrt(random());
        const s = Math.sqrt(Math.max(0, 1 - u * u));
        Algebra.Set3(out, r * s * Math.cos(phi), r * u, r * s * Math.sin(phi));
        return;
    }

    if (shape === PARTICLE_EMITTER_SHAPE.HEMISPHERE) {
        const u = random() * 2 - 1;
        const phi = random() * Math.PI * 2;
        const r = shapeRadius * Math.cbrt(random());
        const s = Math.sqrt(Math.max(0, 1 - u * u));
        Algebra.Set3(out, r * s * Math.cos(phi), Math.abs(r * u), r * s * Math.sin(phi));
        return;
    }

    if (shape === PARTICLE_EMITTER_SHAPE.CONE) {
        const height = options.height !== undefined && Number.isFinite(options.height)
            ? Math.max(0, options.height)
            : 1;
        const u = random();
        const v = random();
        const phi = random() * Math.PI * 2;
        const y = height * Math.cbrt(u);
        const crossRadius = height > 0 ? shapeRadius * (y / height) : shapeRadius;
        const rho = crossRadius * Math.sqrt(v);
        Algebra.Set3(out, rho * Math.cos(phi), y, rho * Math.sin(phi));
        return;
    }

    if (shape === PARTICLE_EMITTER_SHAPE.BOX) {
        const hx = shapeSize.x * 0.5;
        const hy = shapeSize.y * 0.5;
        const hz = shapeSize.z * 0.5;
        Algebra.Set3(
            out,
            randomParticleRange(random, -hx, hx),
            randomParticleRange(random, -hy, hy),
            randomParticleRange(random, -hz, hz)
        );
        return;
    }

    if (shape === PARTICLE_EMITTER_SHAPE.RING) {
        const outer = Math.max(0, shapeRadius);
        const rawInner = options.innerRadius;
        const inner = rawInner !== undefined && Number.isFinite(rawInner)
            ? Math.min(outer, Math.max(0, rawInner))
            : 0;
        const r = Math.sqrt(inner * inner + random() * (outer * outer - inner * inner));
        const phi = random() * Math.PI * 2;
        Algebra.Set3(out, r * Math.cos(phi), 0, r * Math.sin(phi));
        return;
    }

    if (shape === PARTICLE_EMITTER_SHAPE.LINE) {
        const half = shapeSize.x * 0.5;
        Algebra.Set3(out, randomParticleRange(random, -half, half), 0, 0);
        return;
    }

    Algebra.Set3(out, 0, 0, 0);
}

/**
 * 按多段颜色渐变关键帧求值（RGBA 线性插值）。
 *
 * @remarks
 * `stops` 应为解析后的升序数组（`resolveParticleEmitterConfig` 已排序并限制数量）。
 * 进度小于首个关键帧时返回首帧颜色，大于末个关键帧时返回末帧颜色；
 * 相邻关键帧时间相同时取后一帧颜色；`colorCurve` 由调用方先行应用。
 * @param stops 颜色关键帧（非空有序数组）
 * @param t 寿命进度（会被钳制到 `[0, 1]`）
 * @param out 输出颜色
 * @returns 写入结果后的 `out`
 * @group 粒子
 */
export function evaluateParticleColorStops(
    stops: readonly ParticleColorStop[],
    t: number,
    out: Color4
): Color4 {
    const clamped = Math.min(Math.max(t, 0), 1);
    if (stops.length === 0) return out;
    if (clamped <= stops[0].time) {
        Algebra.Copy(stops[0].color, out);
        return out;
    }
    const last = stops[stops.length - 1];
    if (clamped >= last.time) {
        Algebra.Copy(last.color, out);
        return out;
    }
    for (let i = 0; i < stops.length - 1; i++) {
        const a = stops[i];
        const b = stops[i + 1];
        if (clamped < a.time || clamped > b.time) continue;
        const span = b.time - a.time;
        if (!(span > 0)) {
            Algebra.Copy(b.color, out);
            return out;
        }
        const k = (clamped - a.time) / span;
        out.r = a.color.r + (b.color.r - a.color.r) * k;
        out.g = a.color.g + (b.color.g - a.color.g) * k;
        out.b = a.color.b + (b.color.b - a.color.b) * k;
        out.a = a.color.a + (b.color.a - a.color.a) * k;
        return out;
    }
    Algebra.Copy(last.color, out);
    return out;
}

/**
 * 在主方向周围的球冠内采样单位方向（`spread` 为半角弧度）。
 *
 * @remarks
 * `spread <= 0` 时直接返回主方向且不消耗随机数；否则消耗 2 次随机数，
 * 在 `[0, spread]` 半角范围内均匀采样。
 * @param direction 主方向（已归一化）
 * @param right 主方向正交基右向量
 * @param up 主方向正交基上向量
 * @param spread 方向扰动半角（弧度）
 * @param random 随机数生成器
 * @param out 输出单位方向
 * @group 粒子
 */
export function sampleParticleConeDirection(
    direction: Vector3,
    right: Vector3,
    up: Vector3,
    spread: number,
    random: () => number,
    out: Vector3
): void {
    if (spread <= 0) {
        Algebra.Copy(direction, out);
        return;
    }

    const cosMax = Math.cos(Math.min(spread, Math.PI));
    const cosTheta = 1 - random() * (1 - cosMax);
    const sinTheta = Math.sqrt(Math.max(0, 1 - cosTheta * cosTheta));
    const phi = random() * Math.PI * 2;
    const x = Math.cos(phi) * sinTheta;
    const y = Math.sin(phi) * sinTheta;

    out.elements[0] = direction.x * cosTheta + right.x * x + up.x * y;
    out.elements[1] = direction.y * cosTheta + right.y * x + up.y * y;
    out.elements[2] = direction.z * cosTheta + right.z * x + up.z * y;
    Algebra.Normalize(out, out);
}

/**
 * 计算全部附加力场在指定位置的合加速度。
 *
 * @remarks
 * 与 `shader/particle/compute.wgsl` 的 `forceAcceleration` 保持同一公式：
 * - `wind`：恒定加速度；
 * - `vortex`：`strength * cross(axis, radialTangential)`；
 * - `attractor` / `repeller`：`±delta * strength / max(dist³, 1e-4)`，吸引为正、排斥为负；
 * - `turbulence`：三个分量分别以 `seed / seed+1 / seed+2` 做三维值噪声（范围 `[-1, 1]`）后乘幅值。
 * 力场与 `gravity` 叠加后按半隐式欧拉积分。
 * @param forces 已解析的力场列表
 * @param x 粒子位置 x
 * @param y 粒子位置 y
 * @param z 粒子位置 z
 * @param out 输出合加速度（会覆盖原值）
 * @returns 写入结果后的 `out`
 * @group 粒子
 */
export function computeParticleForcesAcceleration(
    forces: readonly ParticleForceConfig[],
    x: number,
    y: number,
    z: number,
    out: Vector3
): Vector3 {
    let ax = 0;
    let ay = 0;
    let az = 0;
    for (let i = 0; i < forces.length; i++) {
        const force = forces[i];
        if (force.type === 'wind') {
            const acceleration = force.acceleration;
            if (acceleration) {
                ax += acceleration.x;
                ay += acceleration.y;
                az += acceleration.z;
            }
            continue;
        }
        if (force.type === 'vortex') {
            const axis = force.axis;
            if (!axis) continue;
            const cx = force.center?.x ?? 0;
            const cy = force.center?.y ?? 0;
            const cz = force.center?.z ?? 0;
            const rx = x - cx;
            const ry = y - cy;
            const rz = z - cz;
            const axial = rx * axis.x + ry * axis.y + rz * axis.z;
            const tx = rx - axis.x * axial;
            const ty = ry - axis.y * axial;
            const tz = rz - axis.z * axial;
            const strength = force.strength ?? 1;
            ax += (axis.y * tz - axis.z * ty) * strength;
            ay += (axis.z * tx - axis.x * tz) * strength;
            az += (axis.x * ty - axis.y * tx) * strength;
            continue;
        }
        if (force.type === 'attractor' || force.type === 'repeller') {
            const position = force.position;
            if (!position) continue;
            const dx = position.x - x;
            const dy = position.y - y;
            const dz = position.z - z;
            const distSq = dx * dx + dy * dy + dz * dz;
            if (distSq < 1e-8) continue;
            const dist = Math.sqrt(distSq);
            const denom = Math.max(distSq * dist, 1e-4);
            const sign = force.type === 'attractor' ? 1 : -1;
            const scale = sign * (force.strength ?? 1) / denom;
            ax += dx * scale;
            ay += dy * scale;
            az += dz * scale;
            continue;
        }
        if (force.type === 'turbulence') {
            const frequency = force.frequency ?? 1;
            const amplitude = force.amplitude ?? 1;
            const seed = force.seed !== undefined && Number.isFinite(force.seed)
                ? (Math.floor(force.seed) >>> 0) & 0x00FFFFFF
                : 1;
            const qx = x * frequency;
            const qy = y * frequency;
            const qz = z * frequency;
            ax += valueNoise3(qx, qy, qz, seed) * amplitude;
            ay += valueNoise3(qx, qy, qz, seed + 1) * amplitude;
            az += valueNoise3(qx, qy, qz, seed + 2) * amplitude;
        }
    }
    return out.set(ax, ay, az);
}

function hashParticleLattice(ix: number, iy: number, iz: number, seed: number): number {
    let h = (
        Math.imul(ix >>> 0, 374761393)
        + Math.imul(iy >>> 0, 668265263)
        + Math.imul(iz >>> 0, 2147483647)
        + Math.imul(seed >>> 0, 747796405)
    ) >>> 0;
    h = (h ^ (h >>> 13)) >>> 0;
    h = Math.imul(h, 1274126177) >>> 0;
    h = (h ^ (h >>> 16)) >>> 0;
    return (h & 0x00FFFFFF) / 16777215;
}

function valueNoise3(x: number, y: number, z: number, seed: number): number {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const iz = Math.floor(z);
    const fx = x - ix;
    const fy = y - iy;
    const fz = z - iz;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const uz = fz * fz * (3 - 2 * fz);
    const c000 = hashParticleLattice(ix, iy, iz, seed);
    const c100 = hashParticleLattice(ix + 1, iy, iz, seed);
    const c010 = hashParticleLattice(ix, iy + 1, iz, seed);
    const c110 = hashParticleLattice(ix + 1, iy + 1, iz, seed);
    const c001 = hashParticleLattice(ix, iy, iz + 1, seed);
    const c101 = hashParticleLattice(ix + 1, iy, iz + 1, seed);
    const c011 = hashParticleLattice(ix, iy + 1, iz + 1, seed);
    const c111 = hashParticleLattice(ix + 1, iy + 1, iz + 1, seed);
    const x00 = c000 + (c100 - c000) * ux;
    const x10 = c010 + (c110 - c010) * ux;
    const x01 = c001 + (c101 - c001) * ux;
    const x11 = c011 + (c111 - c011) * ux;
    const y0 = x00 + (x10 - x00) * uy;
    const y1 = x01 + (x11 - x01) * uy;
    const value = y0 + (y1 - y0) * uz;
    return value * 2 - 1;
}

/**
 * 解析地面碰撞与盒形销毁边界。
 *
 * @remarks
 * 在粒子位置积分之后调用，直接修改 `positions` / `velocities` 中对应粒子的数据：
 * - 超出 `killBounds` 时返回 `true`（调用方应移除粒子）；
 * - 低于 `floorCollision.height` 时：`kill` 为真返回 `true`，否则把 y 推回平面、
 *   按 `bounce` 反射法向速度、把切向速度乘 `1 - friction`。
 * 返回值仅表示是否应移除，数组变更均由本函数完成。
 * @param positions 位置数组（3 * count 交错 xyz）
 * @param velocities 速度数组（3 * count 交错 xyz）
 * @param index 粒子下标
 * @param floor 地面碰撞配置；`null` 关闭
 * @param killBounds 盒形销毁边界；`null` 关闭
 * @returns 粒子是否被销毁
 * @group 粒子
 */
export function resolveParticleCollision(
    positions: Float32Array,
    velocities: Float32Array,
    index: number,
    floor: ParticleFloorCollisionConfig | null,
    killBounds: ParticleKillBoundsConfig | null
): boolean {
    const p = index * 3;
    if (killBounds) {
        const min = killBounds.min;
        const max = killBounds.max;
        if (positions[p] < min.x || positions[p] > max.x
            || positions[p + 1] < min.y || positions[p + 1] > max.y
            || positions[p + 2] < min.z || positions[p + 2] > max.z) {
            return true;
        }
    }
    if (floor) {
        const height = floor.height ?? 0;
        if (positions[p + 1] < height) {
            if (floor.kill === true) return true;
            const bounce = floor.bounce ?? 0.5;
            const friction = floor.friction ?? 0;
            positions[p + 1] = height;
            if (velocities[p + 1] < 0) {
                velocities[p + 1] = -velocities[p + 1] * bounce;
            }
            const keep = 1 - friction;
            velocities[p] *= keep;
            velocities[p + 2] *= keep;
        }
    }
    return false;
}

/**
 * 在单位球面上均匀采样一个随机方向（用于网格粒子的随机 3D 初始姿态与旋转轴）。
 *
 * @param random 随机数生成器
 * @param out 输出单位方向
 * @group 粒子
 */
export function randomParticleUnitVector(
    random: () => number,
    out: Vector3
): void {
    const z = random() * 2 - 1;
    const phi = random() * Math.PI * 2;
    const r = Math.sqrt(Math.max(0, 1 - z * z));
    Algebra.Set3(out, r * Math.cos(phi), z, r * Math.sin(phi));
}
