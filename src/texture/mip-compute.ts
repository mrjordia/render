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

/**
 * sRGB-aware Mip：先在 sRGB 解码后的线性空间平均，再编码回 sRGB。
 */
const SRGB_HELPERS = `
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
`;

/**
 * 构造支持任意尺寸（含 NPOT / 奇数尺寸）的 mip 降采样 compute shader。
 * 按目标像素在源纹理中的实际覆盖范围做加权盒式采样，并在边界处 clamp，
 * 避免奇数尺寸最后一行/列越界或丢失。
 */
function buildMipShaderCode(srgb: boolean): string {
    const helpers = srgb ? SRGB_HELPERS : '';
    const decodeExpr = srgb ? 'decode4(texel)' : 'texel';
    const encodeExpr = srgb ? 'encode4(avg)' : 'avg';

    return `
${helpers}
    @group(0) @binding(0) var srcTex: texture_2d<f32>;
    @group(0) @binding(1) var dstTex: texture_storage_2d<rgba8unorm, write>;

    @workgroup_size(8, 8)
    @compute fn mipDownsample(@builtin(global_invocation_id) id: vec3<u32>) {
        let srcSize = textureDimensions(srcTex);
        let dstSize = vec2<u32>(
            max(srcSize.x / 2u, 1u),
            max(srcSize.y / 2u, 1u)
        );
        if (id.x >= dstSize.x || id.y >= dstSize.y) {
            return;
        }

        let scale = vec2f(
            f32(srcSize.x) / f32(dstSize.x),
            f32(srcSize.y) / f32(dstSize.y)
        );
        let start = vec2f(f32(id.x) * scale.x, f32(id.y) * scale.y);
        let end = vec2f(
            min(f32(srcSize.x), start.x + scale.x),
            min(f32(srcSize.y), start.y + scale.y)
        );

        let x0 = u32(floor(start.x));
        let y0 = u32(floor(start.y));
        let x1 = min(u32(ceil(end.x)), srcSize.x);
        let y1 = min(u32(ceil(end.y)), srcSize.y);

        var sum = vec4f(0.0);
        var weightSum = 0.0;
        for (var y: u32 = y0; y < y1; y = y + 1u) {
            let rowStart = max(f32(y), start.y);
            let rowEnd = min(f32(y + 1u), end.y);
            let wy = max(rowEnd - rowStart, 0.0);
            for (var x: u32 = x0; x < x1; x = x + 1u) {
                let colStart = max(f32(x), start.x);
                let colEnd = min(f32(x + 1u), end.x);
                let wx = max(colEnd - colStart, 0.0);
                let weight = wx * wy;
                let texel = textureLoad(srcTex, vec2<u32>(x, y), 0);
                sum = sum + ${decodeExpr} * weight;
                weightSum = weightSum + weight;
            }
        }

        let avg = sum / max(weightSum, 1e-6);
        textureStore(dstTex, id.xy, ${encodeExpr});
    }
`;
}

const mipShaderCode = buildMipShaderCode(false);
const mipShaderCodeSrgb = buildMipShaderCode(true);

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
