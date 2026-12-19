import { getGPUDevice } from '../core/gpu-device-provider';
import { SAMPLE_TYPE, STORAGE_ACCESS, TEXTURE_FORMAT, VIEW_DIMENSION } from '../constant';

export interface MipComputePipelines {
    linearPipeline: GPUComputePipeline | null;
    linearLayout: GPUBindGroupLayout | null;
    srgbPipeline: GPUComputePipeline | null;
    srgbLayout: GPUBindGroupLayout | null;
}

const mipComputePipelines: MipComputePipelines = {
    linearPipeline: null,
    linearLayout: null,
    srgbPipeline: null,
    srgbLayout: null,
};

const mipShaderCode = `
    @workgroup_size(8, 8)
    @compute fn mipDownsample(@builtin(global_invocation_id) id: vec3<u32>) {
        let base = 2 * id.xy;
        let c0 = textureLoad(srcTex, base + vec2u(0,0), 0);
        let c1 = textureLoad(srcTex, base + vec2u(0,1), 0);
        let c2 = textureLoad(srcTex, base + vec2u(1,0), 0);
        let c3 = textureLoad(srcTex, base + vec2u(1,1), 0);
        let avg = (c0 + c1 + c2 + c3) * 0.25;
        textureStore(dstTex, id.xy, avg);
    }
    @group(0) @binding(0) var srcTex: texture_2d<f32>;
    @group(0) @binding(1) var dstTex: texture_storage_2d<rgba8unorm, write>;
`;

/**
 * sRGB-aware Mip：先在 sRGB 解码后的线性空间平均，再编码回 sRGB。
 */
const mipShaderCodeSrgb = `
    fn srgbToLinear(c: f32) -> f32 {
        let x = clamp(c, 0.0, 1.0);
        return select(x / 12.92, pow((x + 0.055) / 1.055, 2.4), x > 0.04045);
    }
    fn linearToSrgb(c: f32) -> f32 {
        let x = clamp(c, 0.0, 1.0);
        return select(x * 12.92, 1.055 * pow(x, 1.0 / 2.4) - 0.055, x > 0.0031308);
    }
    fn decode4(c: vec4f) -> vec4f {
        return vec4f(srgbToLinear(c.r), srgbToLinear(c.g), srgbToLinear(c.b), c.a);
    }
    fn encode4(c: vec4f) -> vec4f {
        return vec4f(linearToSrgb(c.r), linearToSrgb(c.g), linearToSrgb(c.b), c.a);
    }
    @workgroup_size(8, 8)
    @compute fn mipDownsample(@builtin(global_invocation_id) id: vec3<u32>) {
        let base = 2 * id.xy;
        let c0 = decode4(textureLoad(srcTex, base + vec2u(0,0), 0));
        let c1 = decode4(textureLoad(srcTex, base + vec2u(0,1), 0));
        let c2 = decode4(textureLoad(srcTex, base + vec2u(1,0), 0));
        let c3 = decode4(textureLoad(srcTex, base + vec2u(1,1), 0));
        let avg = (c0 + c1 + c2 + c3) * 0.25;
        textureStore(dstTex, id.xy, encode4(avg));
    }
    @group(0) @binding(0) var srcTex: texture_2d<f32>;
    @group(0) @binding(1) var dstTex: texture_storage_2d<rgba8unorm, write>;
`;

export function getMipComputePipelines(): Readonly<MipComputePipelines> {
    return mipComputePipelines;
}

/** 初始化（惰性创建）mip 降采样计算管线与布局（线性 + sRGB 两套）。 */
export function initMipComputePipelines(): void {
    const device = getGPUDevice();

    const createPipeline = (code: string): {
        layout: GPUBindGroupLayout;
        pipeline: GPUComputePipeline;
    } => {
        const layout = device.createBindGroupLayout({
            entries: [
                {
                    binding: 0,
                    visibility: GPUShaderStage.COMPUTE,
                    texture: { sampleType: SAMPLE_TYPE.FLOAT, viewDimension: VIEW_DIMENSION.TWO_D }
                },
                {
                    binding: 1,
                    visibility: GPUShaderStage.COMPUTE,
                    storageTexture: { format: TEXTURE_FORMAT.RGBA_8_UNORM, access: STORAGE_ACCESS.WRITE_ONLY, viewDimension: VIEW_DIMENSION.TWO_D }
                }
            ]
        });
        const pipeLayout = device.createPipelineLayout({
            bindGroupLayouts: [layout]
        });
        const shaderModule = device.createShaderModule({ code });
        const pipeline = device.createComputePipeline({
            layout: pipeLayout,
            compute: { module: shaderModule, entryPoint: "mipDownsample" }
        });
        return { layout, pipeline };
    };

    if (!mipComputePipelines.linearPipeline || !mipComputePipelines.linearLayout) {
        const linear = createPipeline(mipShaderCode);
        mipComputePipelines.linearLayout = linear.layout;
        mipComputePipelines.linearPipeline = linear.pipeline;
    }
    if (!mipComputePipelines.srgbPipeline || !mipComputePipelines.srgbLayout) {
        const srgb = createPipeline(mipShaderCodeSrgb);
        mipComputePipelines.srgbLayout = srgb.layout;
        mipComputePipelines.srgbPipeline = srgb.pipeline;
    }
}

export function resetMipComputePipelines(): void {
    mipComputePipelines.linearPipeline = null;
    mipComputePipelines.linearLayout = null;
    mipComputePipelines.srgbPipeline = null;
    mipComputePipelines.srgbLayout = null;
}
