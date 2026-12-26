/**
 * CPU 粒子活跃状态快照。
 *
 * @remarks
 * 由 `ParticleEmitter.sampleLiveParticles()` / `ParticleMeshEmitter.sampleLiveParticles()`
 * 按需拷贝生成，不共享内部数组；可用于测试、调试、编辑器选择或驱动其他系统。
 * 所有数组长度与 `count` 相关：`positions` / `velocities` 为 `3 * count`，
 * `ages` / `lifetimes` / `rotations` 为 `count`，`quaternions` 为 `4 * count`。
 * `rotations` 仅 billboard 后端有值，`quaternions` 仅网格后端有值，不适用的字段为空数组。
 * GPU 固定池后端不支持回读，不会生成该快照。
 * @group 粒子
 */
export interface ParticleLiveData {
    /** 当前存活粒子数 */
    count: number;
    /** 位置数组（交错 xyz，长度 `3 * count`） */
    positions: Float32Array;
    /** 速度数组（交错 xyz，长度 `3 * count`） */
    velocities: Float32Array;
    /** 年龄数组（秒，长度 `count`） */
    ages: Float32Array;
    /** 生命周期总时长数组（秒，长度 `count`） */
    lifetimes: Float32Array;
    /** billboard 旋转角数组（弧度，长度 `count`；网格后端为空数组） */
    rotations: Float32Array;
    /** 网格粒子姿态四元数数组（xyzw，长度 `4 * count`；billboard 后端为空数组） */
    quaternions: Float32Array;
}
