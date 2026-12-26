import { DEFAULT_AUDIO_MAX_VOICES } from './audio-types';
import { normalizeAudioMaxVoices } from './audio-math';

/**
 * 参与音频并发预算筛选的 voice 候选。
 *
 * @remarks
 * 候选通常由“当前活跃 voice + 本次请求的新 voice”组合而成；
 * 调用方据此决定保留 / 抢占 / 拒绝。
 * @group 音频
 */
export interface AudioVoiceCandidate {
    /** 调用方提供的唯一标识（通常为 playback 或声源 id）。 */
    id: string;
    /** 并发优先级，数值越大越优先保留；非有限值按 `0` 处理。 */
    priority: number;
    /**
     * 是否循环播放。
     * @remarks 同优先级下循环 voice 优先保留（通常承担背景音乐 / 环境音）。
     */
    loop: boolean;
    /** 已播放时长（秒）；同优先级下优先保留较新的 voice（更旧者先被抢占）。 */
    age: number;
}

/**
 * 音频 voice 预算筛选结果。
 * @group 音频
 */
export interface AudioVoiceSelectionResult {
    /** 保留的 voice（按筛选优先级排序）。 */
    selected: AudioVoiceCandidate[];
    /** 超出预算被丢弃的 voice（按筛选优先级排序）。 */
    dropped: AudioVoiceCandidate[];
}

/**
 * 按并发预算筛选音频 voice。
 *
 * @remarks
 * 排序规则：`priority` 降序 → 循环优先 → `age` 升序（较新的优先保留）→ 原始顺序稳定兜底。
 * `maxVoices = 0` 时全部候选进入 `dropped`；输入数组不会被修改。
 * 被丢弃的 voice 的后续处理（拒绝播放或抢占旧 voice）由调用方决定，
 * 本函数只负责给出确定性的保留集合。
 * @param candidates 候选 voice 列表
 * @param maxVoices 保留上限，默认 {@link DEFAULT_AUDIO_MAX_VOICES}；非有限值回退默认，负数按 `0`
 * @returns 保留与丢弃的候选集合
 * @group 音频
 */
export function selectAudioVoices(
    candidates: readonly AudioVoiceCandidate[],
    maxVoices: number = DEFAULT_AUDIO_MAX_VOICES
): AudioVoiceSelectionResult {
    const limit = normalizeAudioMaxVoices(maxVoices, DEFAULT_AUDIO_MAX_VOICES);
    if (candidates.length === 0) {
        return { selected: [], dropped: [] };
    }
    const indexed = candidates.map((candidate, index) => ({
        candidate,
        index,
        priority: Number.isFinite(candidate.priority) ? candidate.priority : 0,
        loop: candidate.loop === true,
        age: Number.isFinite(candidate.age) ? candidate.age : 0,
    }));
    indexed.sort((a, b) => {
        const priorityDiff = b.priority - a.priority;
        if (priorityDiff !== 0) return priorityDiff;
        if (a.loop !== b.loop) return a.loop ? -1 : 1;
        const ageDiff = a.age - b.age;
        if (ageDiff !== 0) return ageDiff;
        return a.index - b.index;
    });
    const ordered = indexed.map(item => item.candidate);
    if (limit <= 0) {
        return { selected: [], dropped: ordered };
    }
    if (ordered.length <= limit) {
        return { selected: ordered, dropped: [] };
    }
    return {
        selected: ordered.slice(0, limit),
        dropped: ordered.slice(limit),
    };
}
