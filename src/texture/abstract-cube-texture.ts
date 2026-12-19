import { AbstractTexture } from "./abstract-texture";
import { GPUTextureResource } from "../core/resource/gpu-texture-resource";
import { CUBE_FACE, CUBE_FACE_COUNT, VIEW_DIMENSION } from "../constant";
import { TextureCreateOptions } from "./texture-options";
import { getMipComputePipelines, initMipComputePipelines } from "./mip-compute";
import { getGPUDevice } from '../core/gpu-device-provider';

/**
 * 立方体贴图选项基类（6 面）。
 * @group 纹理
 */
export interface AbstractCubeTextureOptions extends TextureCreateOptions {
    faceSize: number;
}

/**
 * 立方体贴图抽象基类（6 面纹理）。
 * @group 纹理
 */
export abstract class AbstractCubeTexture<T extends AbstractCubeTextureOptions> extends AbstractTexture<T> {

    protected constructor(name: string, url: string, opt: Partial<T>) {
        super(name, url, {
            faceSize: opt.faceSize ?? Math.max(opt.width || 1, opt.height || 1),
            ...opt
        } as T);
    }

    protected setDescriptor(options: T): GPUTextureDescriptor {
        const usage: GPUTextureUsageFlags = GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.STORAGE_BINDING;
        if (!this._mipLevelCount) {
            this._mipLevelCount = options.generateMipmap ? this._calcMaxMipLevel(options.faceSize) : 1;
        }

        return {
            size: [options.faceSize || 1, options.faceSize || 1, CUBE_FACE_COUNT],
            format: options.format,
            dimension: VIEW_DIMENSION.TWO_D,
            mipLevelCount: this._mipLevelCount,
            sampleCount: options.sampleCount ?? 1,
            usage
        };
    }

    protected _calcMaxMipLevel(size: number): number {
        let levels = 1;
        let s = size;
        while (s > 1) {
            s = Math.floor(s / 2);
            levels++;
        }
        return levels;
    }

    protected _directionToEquirectUV(dir: [number, number, number]): { x: number; y: number } {
        let [x, y, z] = dir;
        const len = Math.hypot(x, y, z);
        x /= len;
        y /= len;
        z /= len;
        const phi = Math.atan2(z, x);
        const theta = Math.asin(-y);
        const u = (phi + Math.PI) / (Math.PI * 2);
        const v = (theta + Math.PI / 2) / Math.PI;
        return { x: u, y: v };
    }

    protected _cubeFaceToDirection(face: CUBE_FACE, u: number, v: number): [number, number, number] {
        switch (face) {
            case CUBE_FACE.POSITIVE_X: return [1.0, v, -u];
            case CUBE_FACE.NEGATIVE_X: return [-1.0, v, u];
            case CUBE_FACE.POSITIVE_Y: return [u, 1.0, -v];
            case CUBE_FACE.NEGATIVE_Y: return [u, -1.0, v];
            case CUBE_FACE.POSITIVE_Z: return [u, v, 1.0];
            case CUBE_FACE.NEGATIVE_Z: return [-u, v, -1.0];
            default: return [0, 0, 0];
        }
    }

    public override getView(descriptor?: GPUTextureViewDescriptor): GPUTextureView {
        const viewDesc: GPUTextureViewDescriptor = {
            dimension: VIEW_DIMENSION.CUBE,
            arrayLayerCount: CUBE_FACE_COUNT,
            ...descriptor
        };
        return super.getView(viewDesc);
    }

    public resize(_width: number, _height: number): void {
        console.warn("CubeTexture 不支持resize，请新建纹理实例");
    }

    public abstract generateTextureResource(options: T): GPUTextureResource;

    public generateMipmap(): void {
        // 确保mip compute管线初始化完成
        initMipComputePipelines();
        const { linearPipeline, linearLayout } = getMipComputePipelines();
        if (!linearPipeline || !linearLayout) {
            console.warn("mip compute pipeline not ready");
            return;
        }

        const faceSize = this.options.faceSize;
        const maxMipLevels = this._calcMaxMipLevel(faceSize);
        const gpuTex = this.texRes.texture;
        const device = getGPUDevice();

        // 遍历6个cube面
        for (let faceIdx = 0; faceIdx < CUBE_FACE_COUNT; faceIdx++) {
            // 逐层downsample：level N → level N+1
            for (let lvl = 0; lvl < maxMipLevels - 1; lvl++) {
                const srcSize = Math.max(faceSize >> lvl, 1);
                const dstSize = Math.max(srcSize >> 1, 1);
                if (dstSize < 1) break;

                // 源视图：当前mip层级，当前cube面，单层2D视图
                const srcView = gpuTex.createView({
                    dimension: VIEW_DIMENSION.TWO_D,
                    baseMipLevel: lvl,
                    mipLevelCount: 1,
                    baseArrayLayer: faceIdx,
                    arrayLayerCount: 1,
                });
                // 目标视图：下一级mip
                const dstView = gpuTex.createView({
                    dimension: VIEW_DIMENSION.TWO_D,
                    baseMipLevel: lvl + 1,
                    mipLevelCount: 1,
                    baseArrayLayer: faceIdx,
                    arrayLayerCount: 1,
                });

                // 创建bindGroup，复用原有mipBindGroupLayout
                const bg = device.createBindGroup({
                    layout: linearLayout,
                    entries: [
                        { binding: 0, resource: srcView },
                        { binding: 1, resource: dstView },
                    ],
                });

                // 编码compute pass
                const cmdEncoder = device.createCommandEncoder();
                const pass = cmdEncoder.beginComputePass();
                pass.setPipeline(linearPipeline);
                pass.setBindGroup(0, bg);
                // workgroup 8x8
                const workX = Math.ceil(dstSize / 8);
                const workY = Math.ceil(dstSize / 8);
                pass.dispatchWorkgroups(workX, workY);
                pass.end();
                device.queue.submit([cmdEncoder.finish()]);

            }
        }
    }

}