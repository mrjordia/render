import { CanvasTexture } from '../texture/canvas-texture';

/**
 * 程序化粒子 sprite 类型。
 *
 * @remarks
 * 纯代码生成，不依赖外部图片资源；RGB 为白色 / 灰度，主要形状由 alpha 通道表达，
 * 可直接配合 `ParticleMaterial` 的起止颜色 / `colorStops` 着色。
 * @group 粒子
 */
export enum PARTICLE_SPRITE_KIND {
    /** 软圆：中心不透明、边缘平滑衰减到透明 */
    SOFT_CIRCLE = 'soft-circle',
    /** 火花：亮核 + 十字 / 斜向射线 */
    SPARK = 'spark',
    /** 烟雾：径向遮罩内的多频确定性值噪声 */
    SMOKE = 'smoke',
    /** 圆环：中心透明、固定半径的软边环带 */
    RING = 'ring',
}

/**
 * 程序化粒子 sprite 生成选项。
 * @group 粒子
 */
export interface ParticleSpriteOptions {
    /** 纹理边长（像素，正方形），默认 `64`，钳制到 `[8, 512]` */
    size?: number;
    /** 噪声种子（仅 `SMOKE` 使用），默认 `1` */
    seed?: number;
    /** 纹理名称（`createParticleSpriteTexture` 使用）；省略时为 `particle-sprite-<kind>` */
    name?: string;
}

/**
 * 程序化粒子 sprite 像素数据（RGBA8，行优先）。
 * @group 粒子
 */
export interface ParticleSpritePixels {
    /** 宽度（像素） */
    readonly width: number;
    /** 高度（像素） */
    readonly height: number;
    /** RGBA8 数据（长度 `width * height * 4`） */
    readonly data: Uint8ClampedArray;
}

function clamp01(value: number): number {
    return value < 0 ? 0 : (value > 1 ? 1 : value);
}

function smoothstep01(value: number): number {
    const t = clamp01(value);
    return t * t * (3 - 2 * t);
}

function hash2D(x: number, y: number, seed: number): number {
    let h = (
        Math.imul(x >>> 0, 374761393)
        + Math.imul(y >>> 0, 668265263)
        + Math.imul(seed >>> 0, 747796405)
    ) >>> 0;
    h = (h ^ (h >>> 13)) >>> 0;
    h = Math.imul(h, 1274126177) >>> 0;
    h = (h ^ (h >>> 16)) >>> 0;
    return (h & 0x00FFFFFF) / 16777215;
}

function valueNoise2D(x: number, y: number, seed: number): number {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const c00 = hash2D(ix, iy, seed);
    const c10 = hash2D(ix + 1, iy, seed);
    const c01 = hash2D(ix, iy + 1, seed);
    const c11 = hash2D(ix + 1, iy + 1, seed);
    const x0 = c00 + (c10 - c00) * ux;
    const x1 = c01 + (c11 - c01) * ux;
    return x0 + (x1 - x0) * uy;
}

function resolveSpriteSize(size: number | undefined): number {
    if (size === undefined || !Number.isFinite(size)) return 64;
    return Math.max(8, Math.min(512, Math.floor(size)));
}

/**
 * 生成程序化粒子 sprite 的 RGBA8 像素数据。
 *
 * @remarks
 * 纯函数，不访问 DOM / GPU，适合单元测试与离屏生成。四种形状均在边缘衰减到 alpha 0，
 * 避免透明四边形边界出现硬切边；`SMOKE` 的噪声由 `seed` 完全确定。
 * @param kind 形状类型
 * @param options 生成选项（尺寸 / 种子）
 * @returns RGBA8 像素数据
 * @group 粒子
 */
export function generateParticleSpritePixels(
    kind: PARTICLE_SPRITE_KIND,
    options: ParticleSpriteOptions = {}
): ParticleSpritePixels {
    const size = resolveSpriteSize(options.size);
    const data = new Uint8ClampedArray(size * size * 4);
    const seed = options.seed !== undefined && Number.isFinite(options.seed)
        ? (Math.floor(options.seed) >>> 0) & 0x00FFFFFF
        : 1;
    const invHalf = 2 / Math.max(1, size - 1);

    for (let py = 0; py < size; py++) {
        for (let px = 0; px < size; px++) {
            const x = px * invHalf - 1;
            const y = py * invHalf - 1;
            const d = Math.hypot(x, y);
            let r = 255;
            let g = 255;
            let b = 255;
            let a = 0;

            if (kind === PARTICLE_SPRITE_KIND.SPARK) {
                const rayH = Math.exp(-Math.abs(y) * 15) * clamp01(1 - Math.abs(x));
                const rayV = Math.exp(-Math.abs(x) * 15) * clamp01(1 - Math.abs(y));
                const diag = Math.abs(x - y) < Math.abs(x + y) ? Math.abs(x - y) : Math.abs(x + y);
                const diagRay = Math.exp(-diag * 20) * clamp01(1 - d) * 0.55;
                const core = clamp01(1 - d / 0.42);
                a = clamp01(core * core * 1.25 + (rayH + rayV + diagRay) * 0.85);
            } else if (kind === PARTICLE_SPRITE_KIND.SMOKE) {
                const n1 = valueNoise2D(x * 2.6 + 11.3, y * 2.6 - 7.1, seed);
                const n2 = valueNoise2D(x * 5.4 - 3.2, y * 5.4 + 5.7, seed + 37);
                const noise = clamp01(n1 * 0.68 + n2 * 0.32);
                const mask = smoothstep01(1 - d);
                const shade = 0.55 + 0.45 * noise;
                r = 255 * shade;
                g = 255 * shade;
                b = 255 * shade;
                a = clamp01(mask * (0.28 + 0.72 * noise));
            } else if (kind === PARTICLE_SPRITE_KIND.RING) {
                const band = clamp01(1 - Math.abs(d - 0.7) / 0.16);
                a = smoothstep01(band);
            } else {
                const falloff = clamp01(1 - d);
                const soft = falloff * falloff * (3 - 2 * falloff);
                a = Math.pow(soft, 1.15);
            }

            const index = (py * size + px) * 4;
            data[index] = r;
            data[index + 1] = g;
            data[index + 2] = b;
            data[index + 3] = Math.round(clamp01(a) * 255);
        }
    }

    return { width: size, height: size, data };
}

function createSpriteCanvas(width: number, height: number): HTMLCanvasElement | OffscreenCanvas {
    if (typeof document !== 'undefined') {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        return canvas;
    }
    if (typeof OffscreenCanvas !== 'undefined') {
        return new OffscreenCanvas(width, height);
    }
    throw new Error('[ParticleSprite] 当前环境缺少 Canvas（需要浏览器 document 或 OffscreenCanvas）');
}

/**
 * 创建程序化粒子 sprite 纹理（`CanvasTexture`）。
 *
 * @remarks
 * 将 {@link generateParticleSpritePixels} 写入 2D canvas 后复用引擎的
 * `CanvasTexture.create()` 上传；默认颜色空间为 sRGB、边缘 clamp。返回纹理由调用方持有，
 * 不再使用时调用 `destroy()`；纹理不依赖外部图片资源。
 * @param kind 形状类型
 * @param options 生成选项（尺寸 / 种子 / 名称）
 * @returns 可直接赋给 `ParticleMaterial.albedoTexture` 的 CanvasTexture
 * @group 粒子
 */
export function createParticleSpriteTexture(
    kind: PARTICLE_SPRITE_KIND,
    options: ParticleSpriteOptions = {}
): CanvasTexture {
    const pixels = generateParticleSpritePixels(kind, options);
    const canvas = createSpriteCanvas(pixels.width, pixels.height);
    const context = canvas.getContext('2d') as CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D | null;
    if (!context) {
        throw new Error(`[ParticleSprite] 无法获取 2D 上下文（${kind}）`);
    }
    const imageData = context.createImageData(pixels.width, pixels.height);
    imageData.data.set(pixels.data);
    context.putImageData(imageData, 0, 0);
    const name = options.name ?? `particle-sprite-${kind}`;
    return CanvasTexture.create(name, canvas);
}
