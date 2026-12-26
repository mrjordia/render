import { UNIFORM_BUFFER_SIZE } from './constant';
import { GPUBufferResource } from './core/resource/gpu-buffer-resource';
import { GPUSamplerResource } from './core/resource/gpu-sampler-resource';
import { ResourceManager } from './core/resource/resource-manager';
import { AbstractTexture } from './texture/abstract-texture';
import { SolidCubeTexture } from './texture/solid-cube-texture';
import { TextureManager } from './texture/texture-manager';

/**
 * 全局默认资源提供者（静态单例）。
 *
 * @remarks
 * 提供渲染所需的安全兜底资源：默认采样器、空 Uniform 缓冲、白色纹理、空 cube 纹理。
 * 当材质/几何缺少某张贴图或某个绑定时，引擎回退到这里的占位对象，避免空绑定导致管线校验失败。
 * 资源惰性创建并复用；{@link DefaultValue.destroy} 会释放内部持有的 GPU 资源。
 * @group 工具
 */
export class DefaultValue {

    private constructor() {
        console.warn('[DefaultValue]:请使用静态属性和方法,无需实例化!');
    }

    private static _samplerRes?: GPUSamplerResource;
    /**
     * 默认线性采样器（LINEAR + CLAMP_TO_EDGE），用于缺失纹理或未声明自定义采样器的旧材质回退。
     * 纹理自身的采样参数应通过 `AbstractTexture.getSampler()` 获取。
     */
    public static get sampler(): GPUSampler {
        if (this._samplerRes) return this._samplerRes.sampler;
        this._samplerRes = new GPUSamplerResource({
            minFilter: "linear",
            magFilter: "linear",
            addressModeU: "clamp-to-edge",
            addressModeV: "clamp-to-edge",
        });
        return this._samplerRes.sampler;
    }

    private static _emptyUniformBufferRes?: GPUBufferResource;
    /** 默认尺寸（{@link UNIFORM_BUFFER_SIZE}）的全零 Uniform 缓冲，用于缺省 UBO 绑定。 */
    public static get emptyUniformBuffer(): GPUBuffer {
        if (this._emptyUniformBufferRes) return this._emptyUniformBufferRes.buffer;
        const bufSz = UNIFORM_BUFFER_SIZE;
        this._emptyUniformBufferRes = new GPUBufferResource({
            size: bufSz,
            usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
        });
        const ed = new Uint8Array(bufSz);
        this._emptyUniformBufferRes.write(ed, 0);
        return this._emptyUniformBufferRes.buffer;
    }

    /** 白色 1×1 纹理，用于缺省颜色/反照率贴图绑定。 */
    public static get emptyTexture(): AbstractTexture {
        return TextureManager.instance.getWhiteTexture();
    }

    /** 纯色（空）cube 纹理，用于缺省环境 cube 绑定。 */
    public static get emptyCubeTexture(): SolidCubeTexture {
        return TextureManager.instance.getEmptyCubeTexture();
    }

    /** 释放内部持有的默认资源；通常在引擎销毁或 GPU 设备丢失时调用。 */
    public static destroy(): void {
        if (this._samplerRes) ResourceManager.instance.release(this._samplerRes);
        if (this._emptyUniformBufferRes) ResourceManager.instance.release(this._emptyUniformBufferRes);
        (this._samplerRes as any) = undefined;
        (this._emptyUniformBufferRes as any) = undefined;
    }

}