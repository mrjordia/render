import type { AudioContextFactory } from './audio-types';

let audioContextFactory: AudioContextFactory | null = null;

/**
 * 注入自定义 AudioContext 创建工厂。
 *
 * @remarks
 * 主要用于 Node 测试、自定义音频宿主或复用已有 AudioContext；传入 `null` 恢复使用
 * 全局 `AudioContext` / `webkitAudioContext` 构造。该 provider 是进程级单例，
 * 测试结束后应恢复为 `null`。
 * @param factory 音频上下文工厂；`null` 表示使用默认浏览器实现
 * @group 音频
 */
export function setAudioContextFactory(factory: AudioContextFactory | null): void {
    audioContextFactory = factory;
}

/**
 * 获取当前注入的 AudioContext 工厂。
 * @returns 已注入的工厂；未注入时返回 `null`
 * @group 音频
 */
export function getAudioContextFactory(): AudioContextFactory | null {
    return audioContextFactory;
}
