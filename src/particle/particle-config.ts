import * as Algebra from '../math/algebra';
import { EPSILON } from '../math/algebra';
import { Aabb } from '../math/aabb';
import { Color4 } from '../math/color4';
import { Sphere } from '../math/sphere';
import { Vector3 } from '../math/vector3';

/**
 * 发射器形状。
 *
 * @remarks
 * 形状采样均在发射器本地空间进行：
 * - `POINT`：本地原点；
 * - `SPHERE`：半径 `shapeRadius` 的球体积内均匀采样；
 * - `BOX`：尺寸 `shapeSize` 的盒体内均匀采样；
 * - `CONE`：顶点在原点、沿本地 +Y 延伸的圆锥体积内均匀采样，底半径 `shapeRadius`、高 `shapeHeight`；
 * - `RING`：本地 XZ 平面内的圆环面积上均匀采样，半径范围 `[shapeInnerRadius, shapeRadius]`；
 * - `HEMISPHERE`：本地 +Y 上半球、半径 `shapeRadius` 的体积内均匀采样；
 * - `LINE`：沿本地 X 轴、长度 `shapeSize.x`、居中于原点的线段上均匀采样。
 * @group 粒子
 */
export enum PARTICLE_EMITTER_SHAPE {
    POINT = 'point',
    SPHERE = 'sphere',
    BOX = 'box',
    CONE = 'cone',
    RING = 'ring',
    HEMISPHERE = 'hemisphere',
    LINE = 'line',
}

/**
 * 粒子尺寸模式。
 *  - WORLD：世界单位直径，不随距离缩小；
 *  - PERSPECTIVE：按到相机的距离衰减（与 Points 的透视模式一致）。
 */
export enum PARTICLE_SIZE_MODE {
    WORLD = 'world',
    PERSPECTIVE = 'perspective',
}

/**
 * 模拟空间。
 *  - LOCAL：粒子在发射器本地空间积分，实体移动时已有粒子跟着走；
 *  - WORLD：按发射时实体的世界矩阵生成，之后粒子留在世界空间（拖尾/火焰残留）。
 */
export enum PARTICLE_SIMULATION_SPACE {
    LOCAL = 'local',
    WORLD = 'world',
}

/** 网格粒子朝向模式（仅 CPU/GPU 网格粒子后端使用） */
export enum PARTICLE_MESH_ROTATION_MODE {
    /** 随机初始 3D 姿态 + 随机轴翻滚 */
    RANDOM_3D = 'random-3d',
    /** 初始局部 +Y 对齐速度方向，并绕速度轴自旋 */
    ALIGN_TO_VELOCITY = 'align-velocity',
}

/**
 * Billboard 朝向模式（仅 billboard 后端使用；CPU 网格粒子忽略）。
 *
 * @remarks
 * - `SCREEN`：相机屏幕对齐 billboard（默认）；
 * - `VELOCITY_STRETCH`：把速度投影到视平面，沿速度方向拉伸（长轴为 billboard 的 Y 轴，
 *   长度倍率为 `1 + speed * velocityStretch`）；
 * - `AXIS`：固定轴 billboard，billboard 的 Y 轴对齐 `billboardAxis`，再绕该轴朝向相机。
 * @group 粒子
 */
export enum PARTICLE_BILLBOARD_MODE {
    /** 面向相机的屏幕对齐 billboard（默认） */
    SCREEN = 'screen',
    /** 沿速度方向拉伸的 billboard */
    VELOCITY_STRETCH = 'velocity-stretch',
    /** 固定轴 billboard */
    AXIS = 'axis',
}

/**
 * 透明粒子排序模式（仅 CPU billboard 后端支持；GPU / 网格后端忽略）。
 * @group 粒子
 */
export enum PARTICLE_SORT_MODE {
    /** 不排序，保持模拟数组顺序（默认） */
    NONE = 'none',
    /** 按到相机位置的距离从远到近排序（只在打包实例缓冲时重排，不修改模拟数组） */
    CAMERA = 'camera',
}

/** 包围体策略 */
export enum PARTICLE_BOUNDS_MODE {
    /** 保守固定包围体：形状范围 + 最大位移 + 最大尺寸，每帧 O(1) */
    FIXED = 'fixed',
    /** 按存活粒子实时聚合，每帧 O(n)，更紧凑 */
    ADAPTIVE = 'adaptive',
}

/** 生命周期曲线（颜色 / 尺寸） */
export enum PARTICLE_CURVE {
    LINEAR = 0,
    EASE_IN = 1,
    EASE_OUT = 2,
}

/**
 * 颜色渐变关键帧。
 *
 * @remarks
 * `time` 为寿命进度（0 出生，1 死亡），解析时按 `time` 升序排序并把越界值钳制到 `[0, 1]`；
 * 最多支持 {@link MAX_PARTICLE_COLOR_STOPS} 个。`color` 含 alpha 通道，可同时控制颜色与透明度。
 * @group 粒子
 */
export interface ParticleColorStop {
    /** 寿命进度（0~1） */
    time: number;
    /** 该进度点的颜色（RGBA） */
    color: Color4;
}

/**
 * 粒子力场类型。
 *
 * @remarks
 * - `wind`：恒定加速度（`acceleration`）；
 * - `vortex`：绕 `axis` 轴的切向加速度，`center` 为轴心、`strength` 为强度；
 * - `attractor` / `repeller`：向 `position` 吸引或排斥，`strength` 为强度（反平方衰减）；
 * - `turbulence`：基于哈希值噪声的随机加速度场（`frequency` / `amplitude` / `seed`）。
 * @group 粒子
 */
export type ParticleForceType = 'wind' | 'vortex' | 'attractor' | 'repeller' | 'turbulence';

/**
 * 粒子力场配置。
 *
 * @remarks
 * 未使用的字段按类型忽略；解析时会做深拷贝并填入默认值：
 * `acceleration` 默认 `(0,0,0)`、`axis` 默认 `(0,1,0)` 并归一化、`center` / `position`
 * 默认原点、`strength` / `frequency` / `amplitude` 默认 `1`、`seed` 默认 `1`（取低 24 位）。
 * 最多支持 {@link MAX_PARTICLE_FORCES} 个力场。
 * @group 粒子
 */
export interface ParticleForceConfig {
    /** 力场类型 */
    type: ParticleForceType;
    /** 风：恒定加速度向量 */
    acceleration?: Vector3;
    /** 涡流：旋转轴（解析时归一化） */
    axis?: Vector3;
    /** 涡流：轴心位置 */
    center?: Vector3;
    /** 吸引 / 排斥：目标位置 */
    position?: Vector3;
    /** 强度（涡流 / 吸引 / 排斥），默认 `1` */
    strength?: number;
    /** 湍流：噪声频率，默认 `1` */
    frequency?: number;
    /** 湍流：扰动幅值（加速度），默认 `1` */
    amplitude?: number;
    /** 湍流：随机种子（解析时取低 24 位），默认 `1` */
    seed?: number;
}

/**
 * 地面碰撞配置。
 *
 * @remarks
 * 在粒子位置积分后检测 `y < height`：未启用 `kill` 时把粒子推回平面、按 `bounce` 反射法向速度
 * 并按 `friction` 衰减切向速度；启用 `kill` 时移除粒子（GPU 固定池当帧隐藏并在下一帧重生）。
 * @group 粒子
 */
export interface ParticleFloorCollisionConfig {
    /** 地面高度（y），默认 `0` */
    height?: number;
    /** 法向反弹系数 `0 ~ 1`，默认 `0.5`；`0` 表示贴地不反弹 */
    bounce?: number;
    /** 切向摩擦 `0 ~ 1`，默认 `0`；速度乘 `1 - friction` */
    friction?: number;
    /** 接触地面后直接移除粒子，默认 `false` */
    kill?: boolean;
}

/**
 * 粒子盒形销毁边界配置。
 * @remarks 粒子位置超出 `[min, max]` 时移除（GPU 固定池当帧隐藏并在下一帧重生）。
 * @group 粒子
 */
export interface ParticleKillBoundsConfig {
    /** 最小角（本地 / 世界坐标与 simulationSpace 一致） */
    min: Vector3;
    /** 最大角 */
    max: Vector3;
}

/** 图集配置：每颗粒子取一帧；`fps > 0` 时按寿命循环播放帧动画 */
export interface ParticleAtlasConfig {
    columns: number;
    rows: number;
    frameStart: number;
    frameEnd: number;
    /** true：生成时随机取一帧作为静态贴图；false：从 frameStart 开始 */
    randomStartFrame: boolean;
    /** 帧动画速度；0 表示静态帧（不播放） */
    fps: number;
}

/** 粒子发射器配置（发射率 / 生命周期 / 速度 / 颜色等）。 */
export interface ParticleEmitterConfig {
    name: string;
    /** 初始实例容量（按 2 倍自动增长；实际上限受 maxParticles 约束） */
    capacity: number;
    /** 存活粒子硬上限；0 表示不限制 */
    maxParticles: number;
    /** 随机种子：相同种子 + 相同时间步序列 => 完全可复现 */
    seed: number;
    autoPlay: boolean;
    looping: boolean;
    /** 发射持续时间（秒）；Infinity 表示无限 */
    duration: number;
    /** 每秒发射数量 */
    emissionRate: number;
    /** burst() 的默认数量 */
    burstCount: number;
    /** 启动前预模拟秒数，可让火焰/烟雾一开始就处于稳定状态 */
    prewarm: number;
    /** 固定步长（秒）；<= 0 表示按帧 delta 变化步长 */
    fixedStep: number;
    /** 单帧最多推进的子步数 */
    maxSubSteps: number;
    /** 单帧允许的最大 delta（秒），防止切回标签页时粒子爆炸 */
    maxDelta: number;
    shape: PARTICLE_EMITTER_SHAPE;
    shapeRadius: number;
    /** `RING` 内半径 / 形状内径，默认 0；解析时钳制到 `[0, shapeRadius]` */
    shapeInnerRadius: number;
    /** `CONE` 高度（沿本地 +Y），默认 1 */
    shapeHeight: number;
    shapeSize: Vector3;
    /** 速度主方向（会做锥形扰动） */
    direction: Vector3;
    /** 方向扰动半角（弧度） */
    spread: number;
    /** 模拟空间（LOCAL / WORLD），决定粒子是否跟随发射器 */
    simulationSpace: PARTICLE_SIMULATION_SPACE;
    /** 网格粒子朝向模式（billboard 后端忽略） */
    meshRotationMode: PARTICLE_MESH_ROTATION_MODE;
    /** Billboard 朝向模式（网格粒子后端忽略） */
    billboardMode: PARTICLE_BILLBOARD_MODE;
    /**
     * `AXIS` 模式的固定轴（本地空间；WORLD 模拟时视为世界轴），解析时归一化。
     * @remarks 零向量回退为 `(0, 1, 0)`。
     */
    billboardAxis: Vector3;
    /** `VELOCITY_STRETCH` 模式的速度拉伸系数（>= 0，默认 `1`；长度倍率 = `1 + speed * velocityStretch`） */
    velocityStretch: number;
    /** 透明排序模式（默认 `NONE`；仅 CPU billboard 支持 `CAMERA`） */
    sortMode: PARTICLE_SORT_MODE;
    /** 初始旋转区间（弧度） */
    rotationMin: number;
    rotationMax: number;
    /** 角速度区间（弧度/秒） */
    angularSpeedMin: number;
    angularSpeedMax: number;
    speedMin: number;
    speedMax: number;
    lifetimeMin: number;
    lifetimeMax: number;
    startSize: number;
    endSize: number;
    /** 尺寸随机浮动比例（0 表示所有粒子同尺寸） */
    sizeVariance: number;
    sizeCurve: PARTICLE_CURVE;
    colorCurve: PARTICLE_CURVE;
    startColor: Color4;
    endColor: Color4;
    /**
     * 多段颜色渐变（最多 {@link MAX_PARTICLE_COLOR_STOPS} 个，按 `time` 升序排列）。
     * @remarks 为 `null` 或空数组时使用 `startColor` → `endColor` 两段插值；
     * 非空时覆盖 `startColor` / `endColor`，并先应用 `colorCurve` 得到进度再按 `time` 插值。
     */
    colorStops: ParticleColorStop[] | null;
    gravity: Vector3;
    /**
     * 附加力场（最多 {@link MAX_PARTICLE_FORCES} 个），与 `gravity` 叠加为加速度后按半隐式欧拉积分。
     * @remarks 固定包围体（FIXED）只按重力 / 初速度保守估计，不追踪力场轨迹；使用强引力 / 湍流
     * 且粒子可能大幅越界时建议改用 `ADAPTIVE`。
     */
    forces: ParticleForceConfig[];
    /** 地面碰撞配置；`null` 表示关闭 */
    floorCollision: ParticleFloorCollisionConfig | null;
    /** 盒形销毁边界；`null` 表示关闭 */
    killBounds: ParticleKillBoundsConfig | null;
    /** 线性阻力系数（1/s），0 表示无阻力 */
    drag: number;
    atlas: ParticleAtlasConfig | null;
    boundsMode: PARTICLE_BOUNDS_MODE;
}

/** 默认粒子缓冲容量。 */
export const DEFAULT_PARTICLE_CAPACITY = 512;
/** 默认最大粒子数。 */
export const DEFAULT_PARTICLE_MAX_PARTICLES = 10000;
/** 颜色渐变最多支持的关键帧数量（CPU / GPU 后端共用上限）。 */
export const MAX_PARTICLE_COLOR_STOPS = 4;
/** 附加力场最多支持的数量（CPU / GPU 后端共用上限）。 */
export const MAX_PARTICLE_FORCES = 4;

/** 解析为完整配置（向量/颜色均做深拷贝，避免共享默认值被调用方改写） */
export function resolveParticleEmitterConfig(
    config: Partial<ParticleEmitterConfig> = {}
): ParticleEmitterConfig {
    const direction = new Vector3(
        config.direction?.x ?? 0,
        config.direction?.y ?? 1,
        config.direction?.z ?? 0
    );
    if (Algebra.LengthSq(direction) < EPSILON) {
        Algebra.Set3(direction, 0, 1, 0);
    }
    Algebra.Normalize(direction, direction);

    const shapeSize = new Vector3(
        config.shapeSize?.x ?? 1,
        config.shapeSize?.y ?? 1,
        config.shapeSize?.z ?? 1
    );
    const gravity = new Vector3(
        config.gravity?.x ?? 0,
        config.gravity?.y ?? -9.8,
        config.gravity?.z ?? 0
    );

    const startColor = new Color4();
    Algebra.Copy(config.startColor ?? new Color4(1, 1, 1, 1), startColor);
    const endColor = new Color4();
    Algebra.Copy(config.endColor ?? new Color4(1, 1, 1, 0), endColor);

    const billboardAxis = new Vector3(
        config.billboardAxis?.x ?? 0,
        config.billboardAxis?.y ?? 1,
        config.billboardAxis?.z ?? 0
    );
    if (Algebra.LengthSq(billboardAxis) < EPSILON) {
        Algebra.Set3(billboardAxis, 0, 1, 0);
    }
    Algebra.Normalize(billboardAxis, billboardAxis);
    const rawStretch = config.velocityStretch;
    const velocityStretch = rawStretch !== undefined && Number.isFinite(rawStretch)
        ? Math.max(0, rawStretch)
        : 1;

    const shapeRadius = Math.max(0, config.shapeRadius ?? 0.5);
    const rawInnerRadius = config.shapeInnerRadius;
    const shapeInnerRadius = Math.min(
        shapeRadius,
        rawInnerRadius !== undefined && Number.isFinite(rawInnerRadius)
            ? Math.max(0, rawInnerRadius)
            : 0
    );
    const rawHeight = config.shapeHeight;
    const shapeHeight = rawHeight !== undefined && Number.isFinite(rawHeight)
        ? Math.max(0, rawHeight)
        : 1;

    const maxParticles = Math.max(0, Math.floor(config.maxParticles ?? DEFAULT_PARTICLE_MAX_PARTICLES));
    const capacity = Math.max(1, Math.floor(config.capacity ?? DEFAULT_PARTICLE_CAPACITY));

    return {
        name: config.name ?? 'ParticleEmitter',
        capacity: maxParticles > 0 ? Math.min(capacity, maxParticles) : capacity,
        maxParticles,
        seed: (config.seed ?? 1) >>> 0,
        autoPlay: config.autoPlay ?? true,
        looping: config.looping ?? true,
        duration: config.duration ?? Infinity,
        emissionRate: Math.max(0, config.emissionRate ?? 20),
        burstCount: Math.max(0, Math.floor(config.burstCount ?? 16)),
        prewarm: Math.max(0, config.prewarm ?? 0),
        fixedStep: config.fixedStep ?? 1 / 60,
        maxSubSteps: Math.max(1, Math.floor(config.maxSubSteps ?? 4)),
        maxDelta: Math.max(0, config.maxDelta ?? 0.1),
        shape: config.shape ?? PARTICLE_EMITTER_SHAPE.POINT,
        shapeRadius,
        shapeInnerRadius,
        shapeHeight,
        shapeSize,
        direction,
        spread: Math.max(0, config.spread ?? 0.35),
        simulationSpace: config.simulationSpace ?? PARTICLE_SIMULATION_SPACE.LOCAL,
        meshRotationMode: config.meshRotationMode ?? PARTICLE_MESH_ROTATION_MODE.RANDOM_3D,
        billboardMode: resolveBillboardMode(config.billboardMode),
        billboardAxis,
        velocityStretch,
        sortMode: resolveSortMode(config.sortMode),
        rotationMin: config.rotationMin ?? 0,
        rotationMax: config.rotationMax ?? 0,
        angularSpeedMin: config.angularSpeedMin ?? 0,
        angularSpeedMax: config.angularSpeedMax ?? 0,
        speedMin: Math.max(0, config.speedMin ?? 1),
        speedMax: Math.max(0, config.speedMax ?? 2),
        lifetimeMin: Math.max(0, config.lifetimeMin ?? 1),
        lifetimeMax: Math.max(0, config.lifetimeMax ?? 2),
        startSize: Math.max(0, config.startSize ?? 0.2),
        endSize: Math.max(0, config.endSize ?? 0),
        sizeVariance: Math.max(0, config.sizeVariance ?? 0.25),
        sizeCurve: config.sizeCurve ?? PARTICLE_CURVE.LINEAR,
        colorCurve: config.colorCurve ?? PARTICLE_CURVE.LINEAR,
        startColor,
        endColor,
        colorStops: resolveColorStops(config.colorStops),
        gravity,
        forces: resolveForces(config.forces),
        floorCollision: resolveFloorCollision(config.floorCollision),
        killBounds: resolveKillBounds(config.killBounds),
        drag: Math.max(0, config.drag ?? 0),
        atlas: resolveAtlas(config.atlas),
        boundsMode: config.boundsMode ?? PARTICLE_BOUNDS_MODE.FIXED,
    };
}

function resolveBillboardMode(mode: PARTICLE_BILLBOARD_MODE | undefined): PARTICLE_BILLBOARD_MODE {
    if (mode === PARTICLE_BILLBOARD_MODE.VELOCITY_STRETCH
        || mode === PARTICLE_BILLBOARD_MODE.AXIS
        || mode === PARTICLE_BILLBOARD_MODE.SCREEN) {
        return mode;
    }
    return PARTICLE_BILLBOARD_MODE.SCREEN;
}

function resolveSortMode(mode: PARTICLE_SORT_MODE | undefined): PARTICLE_SORT_MODE {
    if (mode === PARTICLE_SORT_MODE.CAMERA || mode === PARTICLE_SORT_MODE.NONE) {
        return mode;
    }
    return PARTICLE_SORT_MODE.NONE;
}

function resolveForces(
    forces: ParticleForceConfig[] | null | undefined
): ParticleForceConfig[] {
    if (!forces || forces.length === 0) return [];
    const result: ParticleForceConfig[] = [];
    for (const raw of forces) {
        if (!raw) continue;
        const type = normalizeForceType(raw.type);
        if (!type) {
            console.warn(`[ParticleConfig] 未知的粒子力场类型: ${String(raw.type)}，已忽略`);
            continue;
        }
        const acceleration = new Vector3(
            raw.acceleration?.x ?? 0,
            raw.acceleration?.y ?? 0,
            raw.acceleration?.z ?? 0
        );
        const axis = new Vector3(
            raw.axis?.x ?? 0,
            raw.axis?.y ?? 1,
            raw.axis?.z ?? 0
        );
        if (Algebra.LengthSq(axis) < EPSILON) {
            Algebra.Set3(axis, 0, 1, 0);
        }
        Algebra.Normalize(axis, axis);
        const center = new Vector3(
            raw.center?.x ?? 0,
            raw.center?.y ?? 0,
            raw.center?.z ?? 0
        );
        const position = new Vector3(
            raw.position?.x ?? 0,
            raw.position?.y ?? 0,
            raw.position?.z ?? 0
        );
        const strength = raw.strength !== undefined && Number.isFinite(raw.strength)
            ? raw.strength
            : 1;
        const frequency = raw.frequency !== undefined && Number.isFinite(raw.frequency)
            ? raw.frequency
            : 1;
        const amplitude = raw.amplitude !== undefined && Number.isFinite(raw.amplitude)
            ? raw.amplitude
            : 1;
        const seed = raw.seed !== undefined && Number.isFinite(raw.seed)
            ? ((Math.floor(raw.seed) >>> 0) & 0x00FFFFFF)
            : 1;
        result.push({
            type,
            acceleration,
            axis,
            center,
            position,
            strength,
            frequency,
            amplitude,
            seed,
        });
        if (result.length >= MAX_PARTICLE_FORCES && forces.length > MAX_PARTICLE_FORCES) {
            console.warn(`[ParticleConfig] forces 最多支持 ${MAX_PARTICLE_FORCES} 个，已截断`);
            break;
        }
    }
    return result;
}

function normalizeForceType(type: ParticleForceType): ParticleForceType | null {
    if (type === 'wind' || type === 'vortex' || type === 'attractor'
        || type === 'repeller' || type === 'turbulence') {
        return type;
    }
    return null;
}

function resolveFloorCollision(
    config: ParticleFloorCollisionConfig | null | undefined
): ParticleFloorCollisionConfig | null {
    if (!config) return null;
    const height = config.height !== undefined && Number.isFinite(config.height)
        ? config.height
        : 0;
    const bounce = clampUnit(config.bounce, 0.5);
    const friction = clampUnit(config.friction, 0);
    return {
        height,
        bounce,
        friction,
        kill: config.kill === true,
    };
}

function resolveKillBounds(
    config: ParticleKillBoundsConfig | null | undefined
): ParticleKillBoundsConfig | null {
    if (!config) return null;
    const min = new Vector3(
        finiteOr(config.min?.x, -Infinity),
        finiteOr(config.min?.y, -Infinity),
        finiteOr(config.min?.z, -Infinity)
    );
    const max = new Vector3(
        finiteOr(config.max?.x, Infinity),
        finiteOr(config.max?.y, Infinity),
        finiteOr(config.max?.z, Infinity)
    );
    return { min, max };
}

function clampUnit(value: number | undefined, fallback: number): number {
    if (value === undefined || !Number.isFinite(value)) return fallback;
    return Math.max(0, Math.min(1, value));
}

function finiteOr(value: number | undefined, fallback: number): number {
    return value !== undefined && Number.isFinite(value) ? value : fallback;
}

function resolveColorStops(
    stops: ParticleColorStop[] | null | undefined
): ParticleColorStop[] | null {
    if (!stops || stops.length === 0) return null;
    const normalized: ParticleColorStop[] = [];
    for (const stop of stops) {
        const rawTime = stop?.time;
        const time = Number.isFinite(rawTime) ? Math.min(1, Math.max(0, rawTime)) : 0;
        const color = new Color4(1, 1, 1, 1);
        if (stop?.color) {
            Algebra.Copy(stop.color, color);
        }
        normalized.push({ time, color });
    }
    normalized.sort((a, b) => a.time - b.time);
    if (normalized.length > MAX_PARTICLE_COLOR_STOPS) {
        console.warn(
            `[ParticleConfig] colorStops 最多支持 ${MAX_PARTICLE_COLOR_STOPS} 个关键帧，已截断`
        );
        normalized.length = MAX_PARTICLE_COLOR_STOPS;
    }
    return normalized;
}

function resolveAtlas(atlas: ParticleAtlasConfig | null | undefined): ParticleAtlasConfig | null {
    if (!atlas) return null;
    const columns = Math.max(1, Math.floor(atlas.columns ?? 1));
    const rows = Math.max(1, Math.floor(atlas.rows ?? 1));
    const frameCount = columns * rows;
    const frameStart = Math.max(0, Math.min(frameCount - 1, Math.floor(atlas.frameStart ?? 0)));
    const frameEnd = Math.max(frameStart, Math.min(frameCount - 1, Math.floor(atlas.frameEnd ?? frameCount - 1)));
    return {
        columns,
        rows,
        frameStart,
        frameEnd,
        randomStartFrame: atlas.randomStartFrame ?? true,
        fps: Math.max(0, atlas.fps ?? 0),
    };
}

/** 生命周期曲线求值，输入自动夹取到 [0, 1] */
export function evaluateParticleCurve(curve: PARTICLE_CURVE, t: number): number {
    const clamped = Math.min(Math.max(t, 0), 1);
    switch (curve) {
        case PARTICLE_CURVE.EASE_IN:
            return clamped * clamped;
        case PARTICLE_CURVE.EASE_OUT: {
            const inverse = 1 - clamped;
            return 1 - inverse * inverse;
        }
        default:
            return clamped;
    }
}

/**
 * 计算保守固定包围体（FIXED 模式）。
 * CPU 与 GPU 后端共用，保证两条路径的剔除范围一致。
 *
 * 公式：形状范围 + 最大速度×最大寿命 + 最大尺寸，并按重力方向扩张。
 * 形状范围按 {@link PARTICLE_EMITTER_SHAPE} 的本地空间包围盒计算。
 */
export function computeParticleFixedBounds(
    config: ParticleEmitterConfig,
    outSphere: Sphere,
    outAabb: Aabb,
    /** 尺寸到半径的换算：billboard 用 0.5（直径为尺寸），网格粒子传几何体包围球半径 */
    sizeRadiusFactor: number = 0.5
): void {
    const life = Math.max(0, config.lifetimeMax);
    const travel = Math.max(0, config.speedMax) * life;
    const stretchFactor = config.billboardMode === PARTICLE_BILLBOARD_MODE.VELOCITY_STRETCH
        ? 1 + Math.max(0, config.speedMax) * Math.max(0, config.velocityStretch)
        : 1;
    const sizePad = Math.max(config.startSize, config.endSize)
        * (1 + Math.max(0, config.sizeVariance))
        * Math.max(0, sizeRadiusFactor)
        * stretchFactor;

    let minX = 0, maxX = 0;
    let minY = 0, maxY = 0;
    let minZ = 0, maxZ = 0;
    if (config.shape === PARTICLE_EMITTER_SHAPE.SPHERE) {
        const r = config.shapeRadius;
        minX = -r; maxX = r;
        minY = -r; maxY = r;
        minZ = -r; maxZ = r;
    } else if (config.shape === PARTICLE_EMITTER_SHAPE.BOX) {
        const hx = config.shapeSize.x * 0.5;
        const hy = config.shapeSize.y * 0.5;
        const hz = config.shapeSize.z * 0.5;
        minX = -hx; maxX = hx;
        minY = -hy; maxY = hy;
        minZ = -hz; maxZ = hz;
    } else if (config.shape === PARTICLE_EMITTER_SHAPE.CONE) {
        const r = config.shapeRadius;
        minX = -r; maxX = r;
        minY = 0; maxY = config.shapeHeight;
        minZ = -r; maxZ = r;
    } else if (config.shape === PARTICLE_EMITTER_SHAPE.RING) {
        const r = config.shapeRadius;
        minX = -r; maxX = r;
        minY = 0; maxY = 0;
        minZ = -r; maxZ = r;
    } else if (config.shape === PARTICLE_EMITTER_SHAPE.HEMISPHERE) {
        const r = config.shapeRadius;
        minX = -r; maxX = r;
        minY = 0; maxY = r;
        minZ = -r; maxZ = r;
    } else if (config.shape === PARTICLE_EMITTER_SHAPE.LINE) {
        const half = config.shapeSize.x * 0.5;
        minX = -half; maxX = half;
        minY = 0; maxY = 0;
        minZ = 0; maxZ = 0;
    }

    const pad = travel + sizePad;
    minX -= pad; maxX += pad;
    minY -= pad; maxY += pad;
    minZ -= pad; maxZ += pad;

    const halfTimeSq = 0.5 * life * life;
    if (config.gravity.x !== 0) {
        const d = Math.abs(config.gravity.x) * halfTimeSq;
        if (config.gravity.x < 0) minX -= d; else maxX += d;
    }
    if (config.gravity.y !== 0) {
        const d = Math.abs(config.gravity.y) * halfTimeSq;
        if (config.gravity.y < 0) minY -= d; else maxY += d;
    }
    if (config.gravity.z !== 0) {
        const d = Math.abs(config.gravity.z) * halfTimeSq;
        if (config.gravity.z < 0) minZ -= d; else maxZ += d;
    }

    Algebra.Set6(outAabb, minX, minY, minZ, maxX, maxY, maxZ);
    const cx = (minX + maxX) * 0.5;
    const cy = (minY + maxY) * 0.5;
    const cz = (minZ + maxZ) * 0.5;
    Algebra.Set4(outSphere, cx, cy, cz, Math.hypot(maxX - cx, maxY - cy, maxZ - cz));
}
