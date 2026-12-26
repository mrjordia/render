import { GPUSamplerResource } from '../core/resource/gpu-sampler-resource';
import { ResourceManager } from '../core/resource/resource-manager';
import {
    normalizeTextureSamplerOptions,
} from './texture-sampler';
import type { TextureSamplerOptions } from './texture-sampler';

/**
 * 纹理采样器缓存获取结果。
 * @group 纹理
 */
export interface AcquiredTextureSampler {
    /** 规范化缓存键（用于 {@link TextureSamplerCache.release}） */
    readonly key: string;
    /** 规范化后的采样器描述符 */
    readonly descriptor: GPUSamplerDescriptor;
    /** 共享采样器资源（已注册到 ResourceManager，支持设备丢失重建） */
    readonly resource: GPUSamplerResource;
    /** 实际生效的各向异性等级 */
    readonly anisotropy: number;
    /** 规范化过程中的告警 */
    readonly warnings: readonly string[];
}

interface TextureSamplerCacheEntry {
    readonly key: string;
    readonly descriptor: GPUSamplerDescriptor;
    readonly resource: GPUSamplerResource;
    refCount: number;
}

/**
 * 纹理采样器共享缓存（单例）。
 *
 * @remarks
 * - 按 {@link normalizeTextureSamplerOptions} 生成的规范化缓存键复用 `GPUSamplerResource`，
 *   等价采样参数（忽略 `label`）只创建一个 GPU 采样器；
 * - 引用计数生命周期：{@link acquire} 增加引用，{@link release} 减少引用，归零时释放资源；
 * - 资源由 `GPUSamplerResource` 创建并自动注册到 {@link ResourceManager}，设备丢失恢复时由
 *   `ResourceManager.recreateAll()` 统一重建；
 * - 引擎销毁时应调用 {@link clear} 释放全部缓存项并清空映射；
 * - `DefaultValue.sampler` 仍作为缺失纹理 / 旧自定义材质的兜底采样器，不进入本缓存。
 * @group 纹理
 */
export class TextureSamplerCache {
    private static _instance: TextureSamplerCache | null = null;

    /** 全局单例（懒创建）。 */
    public static get instance(): TextureSamplerCache {
        if (!TextureSamplerCache._instance) {
            TextureSamplerCache._instance = new TextureSamplerCache();
        }
        return TextureSamplerCache._instance;
    }

    private readonly _entries = new Map<string, TextureSamplerCacheEntry>();

    private constructor() { }

    /** 当前缓存的采样器数量（诊断用）。 */
    public get size(): number {
        return this._entries.size;
    }

    /**
     * 查询指定缓存键当前的引用计数（不存在返回 0）。
     * @param key 规范化采样器缓存键
     */
    public getRefCount(key: string): number {
        return this._entries.get(key)?.refCount ?? 0;
    }

    /**
     * 获取或创建共享采样器并增加引用。
     *
     * @param options 纹理采样参数（filter / wrap / mip / anisotropy）
     * @returns 缓存键、描述符、共享资源、生效 anisotropy 与告警
     */
    public acquire(options: TextureSamplerOptions): AcquiredTextureSampler {
        const normalized = normalizeTextureSamplerOptions(options);
        let entry = this._entries.get(normalized.cacheKey);
        if (entry && entry.resource.destroyed) {
            // 资源被外部释放（例如绕过缓存的 ResourceManager.releaseAll）后重新创建。
            this._entries.delete(normalized.cacheKey);
            entry = undefined;
        }
        if (!entry) {
            for (const warning of normalized.warnings) {
                console.warn(warning);
            }
            const resource = new GPUSamplerResource(normalized.descriptor);
            entry = {
                key: normalized.cacheKey,
                descriptor: normalized.descriptor,
                resource,
                refCount: 0,
            };
            this._entries.set(normalized.cacheKey, entry);
        }
        entry.refCount++;
        return {
            key: entry.key,
            descriptor: entry.descriptor,
            resource: entry.resource,
            anisotropy: normalized.anisotropy,
            warnings: normalized.warnings,
        };
    }

    /**
     * 减少指定缓存键的引用；引用归零时释放采样器资源并移除缓存项。
     * @param key 由 {@link acquire} 返回的规范化缓存键
     */
    public release(key: string): void {
        const entry = this._entries.get(key);
        if (!entry) return;
        entry.refCount--;
        if (entry.refCount <= 0) {
            this._entries.delete(key);
            if (!entry.resource.destroyed) {
                ResourceManager.instance.release(entry.resource);
            }
        }
    }

    /**
     * 释放全部缓存采样器并清空映射（引擎销毁时调用）。
     *
     * @remarks
     * 忽略各缓存项的引用计数；调用后纹理若继续使用旧的采样器引用，需要重新调用
     * `getSampler()` 获取新资源。
     */
    public clear(): void {
        const entries = Array.from(this._entries.values());
        this._entries.clear();
        for (const entry of entries) {
            if (!entry.resource.destroyed) {
                ResourceManager.instance.release(entry.resource);
            }
        }
    }
}
