import type { Vector3 } from '../math/vector3';
import { MAX_REFLECTION_PROBES } from './reflection-types';
import type { ReflectionProbeComponent } from './reflection-probe-component';

/**
 * 参与单帧捕获竞争的一枚动态反射探针。
 * @group 反射
 */
export interface ReflectionProbeCandidate {
    /** 探针组件 */
    probe: ReflectionProbeComponent;
    /** 探针世界坐标（用于按距离排序） */
    position: Vector3;
}

/**
 * 探针预算筛选结果。
 * @group 反射
 */
export interface ReflectionProbeSelectionResult {
    /** 保留的探针（已按优先级 / 距离排序） */
    selected: ReflectionProbeCandidate[];
    /** 因超出 {@link MAX_REFLECTION_PROBES} 被丢弃的数量 */
    dropped: number;
}

/**
 * 按预算筛选本帧要捕获的动态反射探针。
 *
 * @remarks
 * 排序规则：`priority` 降序 → 到视口相机距离平方升序 → 原始顺序稳定兜底。
 * 默认最多保留 {@link MAX_REFLECTION_PROBES} 个；`maxProbes = 0` 表示本帧剩余预算为 0，
 * 全部候选计入 `dropped`。超过部分由捕获 Pass 写入 `RENDER_STATS_TYPE.REFLECTION_PROBES_DROPPED`。
 * @param candidates 本帧需要捕获的候选探针
 * @param cameraPosition 主视口相机世界坐标
 * @param maxProbes 本帧剩余可捕获数量（允许 0），默认 {@link MAX_REFLECTION_PROBES}
 * @returns 保留探针与丢弃数量
 * @group 反射
 */
export function selectReflectionProbesForCapture(
    candidates: ReflectionProbeCandidate[],
    cameraPosition: Vector3,
    maxProbes: number = MAX_REFLECTION_PROBES
): ReflectionProbeSelectionResult {
    if (candidates.length === 0) {
        return { selected: [], dropped: 0 };
    }
    const limit = Number.isFinite(maxProbes) && maxProbes >= 0
        ? Math.floor(maxProbes)
        : MAX_REFLECTION_PROBES;
    if (limit <= 0) {
        return { selected: [], dropped: candidates.length };
    }
    const indexed = candidates.map((candidate, index) => ({
        candidate,
        index,
        distanceSq: distanceSquared(candidate.position, cameraPosition),
    }));
    indexed.sort((a, b) => {
        const priorityDiff = b.candidate.probe.priority - a.candidate.probe.priority;
        if (priorityDiff !== 0) return priorityDiff;
        const distanceDiff = a.distanceSq - b.distanceSq;
        if (distanceDiff !== 0) return distanceDiff;
        return a.index - b.index;
    });
    if (indexed.length <= limit) {
        return { selected: indexed.map(item => item.candidate), dropped: 0 };
    }
    return {
        selected: indexed.slice(0, limit).map(item => item.candidate),
        dropped: indexed.length - limit,
    };
}

function distanceSquared(a: Vector3, b: Vector3): number {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const dz = a.z - b.z;
    return dx * dx + dy * dy + dz * dz;
}
