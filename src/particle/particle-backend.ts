import {
    PARTICLE_BOUNDS_MODE,
    PARTICLE_BILLBOARD_MODE,
    PARTICLE_SIMULATION_SPACE,
    PARTICLE_SORT_MODE,
} from './particle-config';
import type { ParticleEmitterConfig } from './particle-config';

/**
 * 粒子后端标识。
 * @group 粒子
 */
export enum PARTICLE_BACKEND {
    /** CPU billboard（`ParticleEmitterComponent`） */
    CPU_BILLBOARD = 'cpu-billboard',
    /** GPU compute 固定池（`ParticleGpuEmitterComponent`） */
    GPU_BILLBOARD = 'gpu-billboard',
    /** CPU 实例化网格（`ParticleMeshEmitterComponent`） */
    CPU_MESH = 'cpu-mesh',
}

/**
 * 粒子后端能力描述。
 *
 * @remarks
 * 用于在文档 / 运行时告警中统一说明三个后端的能力边界，避免配置在某个后端静默失效。
 * @group 粒子
 */
export interface ParticleBackendCapabilities {
    /** 后端标识 */
    readonly backend: PARTICLE_BACKEND;
    /** 支持的模拟空间 */
    readonly simulationSpaces: readonly PARTICLE_SIMULATION_SPACE[];
    /** 支持的包围体模式 */
    readonly boundsModes: readonly PARTICLE_BOUNDS_MODE[];
    /** 是否支持 `burst()` / `config.burstCount` */
    readonly burst: boolean;
    /** 是否支持 `prewarm()` / `config.prewarm` */
    readonly prewarm: boolean;
    /** 是否支持 `config.duration` / `config.looping` 发射时长控制 */
    readonly durationControl: boolean;
    /** 是否支持 `config.fixedStep` / `config.maxSubSteps` 固定子步 */
    readonly fixedStep: boolean;
    /** 是否支持图集 `config.atlas` */
    readonly atlas: boolean;
    /** 是否支持图集帧区间 `frameStart` / `frameEnd`（`false` 时忽略区间并按完整图集处理） */
    readonly atlasFrameRange: boolean;
    /** 是否支持 `manualStep()` */
    readonly manualStep: boolean;
    /** 是否支持 `sampleLiveParticles()` 快照回读 */
    readonly liveSampling: boolean;
    /** 是否支持 `timeScale` */
    readonly timeScale: boolean;
    /** 支持的 billboard 朝向模式（空数组表示后端不使用 billboard，例如 CPU 网格粒子） */
    readonly billboardModes: readonly PARTICLE_BILLBOARD_MODE[];
    /** 是否支持 `sortMode: 'camera'` 透明排序 */
    readonly cameraSorting: boolean;
    /** 设备丢失后是否保留模拟状态（`false` 表示状态清零后重新初始化） */
    readonly persistentOnDeviceLost: boolean;
}

const CPU_BILLBOARD_CAPABILITIES: ParticleBackendCapabilities = Object.freeze({
    backend: PARTICLE_BACKEND.CPU_BILLBOARD,
    simulationSpaces: Object.freeze([
        PARTICLE_SIMULATION_SPACE.LOCAL,
        PARTICLE_SIMULATION_SPACE.WORLD,
    ]) as readonly PARTICLE_SIMULATION_SPACE[],
    boundsModes: Object.freeze([
        PARTICLE_BOUNDS_MODE.FIXED,
        PARTICLE_BOUNDS_MODE.ADAPTIVE,
    ]) as readonly PARTICLE_BOUNDS_MODE[],
    burst: true,
    prewarm: true,
    durationControl: true,
    fixedStep: true,
    atlas: true,
    atlasFrameRange: true,
    manualStep: true,
    liveSampling: true,
    timeScale: true,
    billboardModes: Object.freeze([
        PARTICLE_BILLBOARD_MODE.SCREEN,
        PARTICLE_BILLBOARD_MODE.VELOCITY_STRETCH,
        PARTICLE_BILLBOARD_MODE.AXIS,
    ]) as readonly PARTICLE_BILLBOARD_MODE[],
    cameraSorting: true,
    persistentOnDeviceLost: true,
});

const GPU_BILLBOARD_CAPABILITIES: ParticleBackendCapabilities = Object.freeze({
    backend: PARTICLE_BACKEND.GPU_BILLBOARD,
    simulationSpaces: Object.freeze([
        PARTICLE_SIMULATION_SPACE.LOCAL,
    ]) as readonly PARTICLE_SIMULATION_SPACE[],
    boundsModes: Object.freeze([
        PARTICLE_BOUNDS_MODE.FIXED,
    ]) as readonly PARTICLE_BOUNDS_MODE[],
    burst: false,
    prewarm: false,
    durationControl: false,
    fixedStep: false,
    atlas: true,
    atlasFrameRange: true,
    manualStep: false,
    liveSampling: false,
    timeScale: true,
    billboardModes: Object.freeze([
        PARTICLE_BILLBOARD_MODE.SCREEN,
        PARTICLE_BILLBOARD_MODE.VELOCITY_STRETCH,
        PARTICLE_BILLBOARD_MODE.AXIS,
    ]) as readonly PARTICLE_BILLBOARD_MODE[],
    cameraSorting: false,
    persistentOnDeviceLost: false,
});

const CPU_MESH_CAPABILITIES: ParticleBackendCapabilities = Object.freeze({
    backend: PARTICLE_BACKEND.CPU_MESH,
    simulationSpaces: Object.freeze([
        PARTICLE_SIMULATION_SPACE.LOCAL,
    ]) as readonly PARTICLE_SIMULATION_SPACE[],
    boundsModes: Object.freeze([
        PARTICLE_BOUNDS_MODE.FIXED,
    ]) as readonly PARTICLE_BOUNDS_MODE[],
    burst: true,
    prewarm: true,
    durationControl: true,
    fixedStep: true,
    atlas: false,
    atlasFrameRange: false,
    manualStep: true,
    liveSampling: true,
    timeScale: true,
    billboardModes: Object.freeze([]) as readonly PARTICLE_BILLBOARD_MODE[],
    cameraSorting: false,
    persistentOnDeviceLost: true,
});

const PARTICLE_BACKEND_CAPABILITIES: Record<PARTICLE_BACKEND, ParticleBackendCapabilities> = {
    [PARTICLE_BACKEND.CPU_BILLBOARD]: CPU_BILLBOARD_CAPABILITIES,
    [PARTICLE_BACKEND.GPU_BILLBOARD]: GPU_BILLBOARD_CAPABILITIES,
    [PARTICLE_BACKEND.CPU_MESH]: CPU_MESH_CAPABILITIES,
};

/**
 * 获取指定粒子后端的能力描述。
 *
 * @param backend 后端标识
 * @returns 只读能力矩阵
 * @group 粒子
 */
export function getParticleBackendCapabilities(
    backend: PARTICLE_BACKEND
): ParticleBackendCapabilities {
    return PARTICLE_BACKEND_CAPABILITIES[backend];
}

/**
 * 检查并告警当前后端不支持的发射器配置。
 *
 * @remarks
 * 在组件 / 模拟器构造时调用一次，避免每帧刷屏。仅当配置显式传入且当前后端不支持时告警；
 * 返回值列出被忽略或降级的字段名，便于调用方与测试断言。
 * GPU 后端不支持的 `simulationSpace` / `boundsMode` 会被强制回退为 `LOCAL` / `FIXED`，
 * 其余字段保持既有忽略行为。
 * @param backend 后端标识
 * @param config 原始（未强制覆盖）发射器配置
 * @param source 告警前缀（通常为组件或模拟器名称）
 * @returns 被忽略 / 降级的字段名列表
 * @group 粒子
 */
export function warnUnsupportedParticleConfig(
    backend: PARTICLE_BACKEND,
    config: Partial<ParticleEmitterConfig>,
    source: string
): string[] {
    const capabilities = getParticleBackendCapabilities(backend);
    const unsupported: string[] = [];
    const warn = (message: string): void => {
        console.warn(`[${source}] ${message}`);
    };

    if (config.simulationSpace !== undefined
        && capabilities.simulationSpaces.indexOf(config.simulationSpace) === -1) {
        unsupported.push('simulationSpace');
        warn(`后端 ${backend} 不支持 simulationSpace=${String(config.simulationSpace)}，已回退为 LOCAL`);
    }
    if (config.boundsMode !== undefined
        && capabilities.boundsModes.indexOf(config.boundsMode) === -1) {
        unsupported.push('boundsMode');
        warn(`后端 ${backend} 不支持 boundsMode=${String(config.boundsMode)}，已回退为 FIXED`);
    }
    if (!capabilities.prewarm
        && config.prewarm !== undefined
        && Number.isFinite(config.prewarm)
        && config.prewarm > 0) {
        unsupported.push('prewarm');
        warn(`后端 ${backend} 不支持 prewarm=${config.prewarm}，已忽略`);
    }
    if (!capabilities.durationControl
        && config.duration !== undefined
        && Number.isFinite(config.duration)) {
        unsupported.push('duration');
        warn(`后端 ${backend} 不支持有限的 duration=${config.duration}（及 looping），已忽略`);
    }
    if (!capabilities.burst
        && config.burstCount !== undefined) {
        unsupported.push('burstCount');
        warn(`后端 ${backend} 不支持 burst / burstCount，已忽略`);
    }
    if (!capabilities.fixedStep
        && (config.fixedStep !== undefined || config.maxSubSteps !== undefined)) {
        unsupported.push('fixedStep');
        warn(`后端 ${backend} 不支持 fixedStep / maxSubSteps，按帧 delta 推进`);
    }
    if (!capabilities.atlas && config.atlas !== undefined && config.atlas !== null) {
        unsupported.push('atlas');
        warn(`后端 ${backend} 不支持图集 atlas，已忽略`);
    }
    if (!capabilities.atlasFrameRange
        && capabilities.atlas
        && config.atlas !== undefined
        && config.atlas !== null
        && (config.atlas.frameStart !== undefined || config.atlas.frameEnd !== undefined)) {
        unsupported.push('atlasFrameRange');
        warn(`后端 ${backend} 不支持图集帧区间 frameStart / frameEnd，按完整图集处理`);
    }
    if (config.billboardMode !== undefined
        && capabilities.billboardModes.indexOf(config.billboardMode) === -1) {
        unsupported.push('billboardMode');
        warn(`后端 ${backend} 不支持 billboardMode=${String(config.billboardMode)}，已忽略`);
    }
    if (!capabilities.cameraSorting
        && config.sortMode !== undefined
        && config.sortMode !== PARTICLE_SORT_MODE.NONE) {
        unsupported.push('sortMode');
        warn(`后端 ${backend} 不支持 sortMode=${String(config.sortMode)}，已忽略`);
    }

    return unsupported;
}
