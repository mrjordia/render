import { RGPostEffect, RGPostEffectContext } from '../core/frame-graph/frame-graph-chain';
import { RGPassIO } from '../core/frame-graph/frame-graph-executor';
import type { RGPostCamera } from '../core/frame-graph/frame-graph-types';
import { PostPassUniforms } from './post-pass-uniforms';
import { PostDepthResources } from './post-depth-resources';
import { POST_CHAIN_DEPTH } from '../core/pass/post-chain-pass';

/** SSAO 质量档位。 */
export enum SSAO_QUALITY {
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high',
}

/**
 * 档位 → 参数（S0 阶段只有「分辨率 / 半径 / 去噪」三项生效；
 * `samples` 在 S1（SAO 正确化）接入 shader 后才产生效果）。
 */
export interface SsaoQualityPreset {
    /** AO 缓冲相对全屏的缩放（0.5 = 半分辨率）。 */
    resolutionScale: number;
    /** 采样半径（视空间单位）。 */
    radius: number;
    /** 去噪半径（AO 像素，0 = 关闭）。 */
    blurRadius: number;
    /** 目标采样数（S1 生效）。 */
    samples: number;
}

/**
 * 双边模糊半径上限（与 `shader/post/ssao/blur` 的 `MAX_RADIUS` 保持一致）。
 *
 * three.js 的双边模糊用 `kernelRadius = 8`、Babylon 的 `bilateralSamples = 16`；
 * 半径 2（5 tap）只能把方差降到 1/√5≈0.45，抹不平 8~16 采样的残差。
 */
export const MAX_BLUR_RADIUS = 8;

/** SSAO 质量预设（各质量档的采样数 / 半径 / 强度参数）。 */
export const SSAO_QUALITY_PRESETS: Readonly<Record<SSAO_QUALITY, SsaoQualityPreset>> = {
    [SSAO_QUALITY.LOW]: { resolutionScale: 0.5, radius: 0.4, blurRadius: 2, samples: 12 },
    [SSAO_QUALITY.MEDIUM]: { resolutionScale: 0.5, radius: 0.5, blurRadius: 4, samples: 24 },
    [SSAO_QUALITY.HIGH]: { resolutionScale: 0.5, radius: 0.5, blurRadius: 6, samples: 32 },
};

/**
 * 模糊半径钳制（0..`MAX_BLUR_RADIUS`，非法值回落 4）。
 *
 * 不抛错：宁可少模糊，也不要让单个配置项打断整条后处理链。
 */
export function clampBlurRadius(value: unknown): number {
    const n = Math.round(Number(value));
    if (!Number.isFinite(n)) return 4;
    return Math.min(MAX_BLUR_RADIUS, Math.max(0, n));
}

/**
 * 采样数钳制到着色器的 `MAX_SAMPLES`（32）以内。
 *
 * 超出范围不抛错：宁可少采样，也不要让单个配置项打断整条后处理链。
 */
export function clampSamples(value: unknown): number {
    const n = Math.floor(Number(value));
    if (!Number.isFinite(n)) return 16;
    return Math.min(32, Math.max(1, n));
}

/** 非法 / 未知档位回落到 `medium`（不抛错，避免配置拼写导致渲染中断）。 */
export function normalizeQuality(value: unknown): SSAO_QUALITY {
    switch (value) {
        case SSAO_QUALITY.LOW:
        case 'low':
            return SSAO_QUALITY.LOW;
        case SSAO_QUALITY.HIGH:
        case 'high':
            return SSAO_QUALITY.HIGH;
        default:
            return SSAO_QUALITY.MEDIUM;
    }
}

/**
 * 拿不到相机参数时的兜底值（near/far 与常见场景一致，fov 53°）。
 *
 * 仅用于「视口没有透视相机」的降级路径；命中时会 `console.warn` 一次，
 * 因为此时 AO 结果不可信。
 */
export const FALLBACK_CAMERA: Readonly<RGPostCamera> = {
    near: 0.1,
    far: 100,
    tanHalfFov: Math.tan((53 * Math.PI) / 360),
    aspect: 1,
};

/** 调试视图（S0 / S1）。 */
export enum SSAO_DEBUG_VIEW {
    OFF = 'off',
    /** 只显示 AO 灰度。 */
    AO = 'ao',
    /** 只显示重建的视空间法线（*0.5+0.5）。 */
    NORMAL = 'normal',
}

/** `debugView` → apply 着色器的 mode 数值（0/1/2）。 */
export function debugViewMode(value: SSAO_DEBUG_VIEW | `${SSAO_DEBUG_VIEW}`): number {
    if (value === SSAO_DEBUG_VIEW.AO) return 1;
    if (value === SSAO_DEBUG_VIEW.NORMAL) return 2;
    return 0;
}

/**
 * SSAO（SAO 内核 / 双边去噪 / 双边上采样 / MSAA 深度解析）。
 *
 * 流程：
 *
 * ```text
 * scene.depth（MSAA → resolve / 单采样 → copy，统一成 r32float）
 *   ──ssao(1/2)──▶ ao ──blurH(1/2)──▶ aoTmp ──blurV(1/2)──▶ aoBlur
 * scene.color + aoBlur ──apply(全分辨率)──▶ out
 * ```
 *
 * 算法要点（S1 起）：
 * - 用 `near/far/tanHalfFov/aspect` 在 shader 内重建**视空间位置**（不需要相机矩阵）；
 * - **从深度 4-tap 重建视空间法线**，半球围绕法线（TBN），不是围绕视线；
 * - 积分用「实际几何位移与法线夹角余弦 × 距离衰减」（SAO），不是二值命中率；
 * - 黄金角螺旋半球 + 逐像素 IGN 旋转，采样数来自 `quality` 预设（8/16/32）。
 *
 * 去噪：
 * - 可分离**双边**（`blurRadius`，0 = 直通），权重
 *   `exp(-|Δz|·nz / σz) * pow(dot(n0,n1), σn)`；
 * - `|Δz|·nz` 是**垂直于表面**的距离。这是关键：若直接用绝对深度差，
 *   掠射面（侧墙/地面）的邻域会被整体判为「异表面」，去噪失效，
 *   逐像素旋转的 IGN 噪声（结构化条纹）会裸露出来。
 *
 * 上采样（S3）：`apply` 用 4-tap 双边（同样的垂直距离 + 法线权重），
 * 权重全灭时退回最近邻，避免黑边/黑屏。
 *
 * 相机参数（S0）由 `PostChainPass` 经 `io.camera` 自动下发；`this.camera` 仅作 override。
 * `debugView = 'ao' / 'normal'` 直接输出 AO 灰度 / 视空间法线，用于调参与验收。
 *
 * 限制：
 * - 法线来自深度重建 → 几何轮廓 1~2px 内不精确（根治需要 MRT 法线）；
 * - 深度必须可采样：`PostChainPass` 会先做 MSAA 解析，因此主路径（HDR 4x）可用；
 *   深度完全缺失时（无深度附件）本 effect **不声明任何 Pass**（直通）。
 */
export class SsaoEffect implements RGPostEffect {
    public readonly name = 'SsaoEffect';
    public enabled = true;

    /** 采样半径（视空间单位）。 */
    public radius = 0.5;
    /** 深度偏移，抑制自遮蔽。 */
    public bias = 0.02;
    /** 遮蔽强度。 */
    public intensity = 1.0;
    /**
     * AO 衰减指数。
     *
     * `pow(ao, power)` 会把**残差一起放大**：power 从 1.0 提到 2.0 相当于把噪声对比度翻倍。
     * 默认 1.2；需要更强观感时优先调 `intensity`，而不是抬 `power`。
     */
    public power = 1.2;
    /** 每像素采样数（1..32，来自 `quality` 预设，S1 生效）。 */
    public samples = 16;
    /**
     * 去噪半径（以 AO 像素为单位，0 = 直通，上限 `MAX_BLUR_RADIUS` = 8）。
     *
     * S2 起为**可分离双边**模糊（深度 + 法线权重），两趟各 `2r+1` 抽样；
     * r=4（medium 预设）时每方向 9 tap，与 three.js 的 `kernelRadius=8`
     * / Babylon 的 `bilateralSamples=16` 同一量级。
     */
    public blurRadius = 4;
    /**
     * 双边「垂直距离」容差（世界单位；越大越「不敏感」）。
     *
     * 权重用的是 `|Δz|·nz`（垂直于表面的距离），不是绝对深度差，
     * 因此**不需要**随 FOV / 分辨率 / 场景尺度重新调参。
     */
    public blurSigmaZ = 0.05;
    /** 双边法线相似度指数（越大越严格，只平滑同向表面）。 */
    public blurSigmaN = 8;
    /** AO 缓冲相对全屏的缩放；`resourceKey()` 参与，改动会重建链。 */
    public resolutionScale = 0.5;
    /** 调试视图（`ao` 时 apply 直接输出 AO 灰度）。 */
    public debugView: SSAO_DEBUG_VIEW | `${SSAO_DEBUG_VIEW}` = SSAO_DEBUG_VIEW.OFF;

    /** 上次声明时是否可用（深度不可采样时为 false）。 */
    public available = false;

    private _quality: SSAO_QUALITY | `${SSAO_QUALITY}` = SSAO_QUALITY.MEDIUM;

    private readonly _apply = new PostDepthResources('post/ssao/apply', 2, { floatDepth: true });
    /** 两趟双边模糊共用（参数走 arena 槽位，不存在 S2 之前「共用 UBO」的问题）。 */
    private readonly _blur = new PostDepthResources('post/ssao/blur', 1, { floatDepth: true });
    private readonly _depth = new PostDepthResources('post/ssao/ssao', 0, { floatDepth: true });

    constructor() {
        this._applyQualityPreset(SSAO_QUALITY.MEDIUM);
    }

    /** 质量档位；赋值时立即套用对应参数。 */
    public get quality(): SSAO_QUALITY | `${SSAO_QUALITY}` {
        return this._quality;
    }

    public set quality(value: SSAO_QUALITY | `${SSAO_QUALITY}`) {
        this._quality = value;
        this._applyQualityPreset(value);
    }

    /** 当前档位对应的参数（便于诊断）。 */
    public get qualityPreset(): SsaoQualityPreset {
        return SSAO_QUALITY_PRESETS[normalizeQuality(this._quality)];
    }

    /** 影响资源结构的签名：分辨率改变需要重建链。 */
    public resourceKey(): string {
        return `scale:${this.resolutionScale}`;
    }

    private _applyQualityPreset(value: SSAO_QUALITY | `${SSAO_QUALITY}`): void {
        const preset = SSAO_QUALITY_PRESETS[normalizeQuality(value)];
        this.resolutionScale = preset.resolutionScale;
        this.radius = preset.radius;
        this.blurRadius = preset.blurRadius;
        this.samples = preset.samples;
    }

    declare(ctx: RGPostEffectContext): void {
        this.available = ctx.hasInput(POST_CHAIN_DEPTH);
        if (!this.available) return;

        const ao = ctx.resource('ao', { scale: this.resolutionScale });
        ctx.pass({
            name: ctx.name('ssao'),
            reads: [POST_CHAIN_DEPTH],
            writes: [ao],
            execute: io => this._runSsao(io, ao),
        });

        // 去噪（S2）：两趟可分离双边，各用独立 transient。
        // 别名规划只看区间是否重叠：`ao` 与 `aoBlur` 可复用同一物理纹理，
        // 但 `ao`/`aoTmp`（blurH 处）与 `aoTmp`/`aoBlur`（blurV 处）首尾相接，
        // 一定会分到不同槽位 —— 不会出现「同 Pass 读写同一纹理」。
        const aoTmp = ctx.resource('aoTmp', { scale: this.resolutionScale });
        ctx.pass({
            name: ctx.name('blurH'),
            reads: [POST_CHAIN_DEPTH, ao],
            writes: [aoTmp],
            execute: io => this._runBlur(io, ao, aoTmp, true),
        });

        const aoBlur = ctx.resource('aoBlur', { scale: this.resolutionScale });
        ctx.pass({
            name: ctx.name('blurV'),
            reads: [POST_CHAIN_DEPTH, aoTmp],
            writes: [aoBlur],
            execute: io => this._runBlur(io, aoTmp, aoBlur, false),
        });

        const out = ctx.output({ scale: 1 });
        ctx.pass({
            name: ctx.name('apply'),
            // S3：升采样需要深度做双边加权，故把 `scene.depth` 一并声明为读
            reads: [POST_CHAIN_DEPTH, ctx.input, aoBlur],
            writes: [out],
            execute: io => this._runApply(io, ctx.input, aoBlur, out),
        });
    }

    /**
     * 相机参数 override（可选）。
     *
     * 正常情况下**不需要设置**：`PostChainPass` 每帧从 `viewport.camera` 解析，
     * 经 `RGPassIO.camera` 下发。仅在「手动驱动 / 无相机实体」的场景下显式覆盖。
     */
    public camera?: RGPostCamera;

    /** 缺少相机参数时只告警一次，避免每帧刷屏。 */
    private _cameraWarned = false;

    private _resolveCamera(io: RGPassIO): RGPostCamera {
        const camera = io.camera ?? this.camera;
        if (camera) return camera;
        if (!this._cameraWarned) {
            this._cameraWarned = true;
            console.warn(
                '[SsaoEffect] 未能从视口解析相机参数（vp.camera 需为透视相机）；' +
                '将使用 fallback（near=0.1/far=100/fov=53°），AO 可能不正确。'
            );
        }
        return FALLBACK_CAMERA;
    }

    private _runSsao(io: RGPassIO, target: string): void {
        const format = io.format(target);
        const dst = io.size(target);
        this._depth.prepare(format);

        const camera = this._resolveCamera(io);

        const slot = io.uniforms();
        // p0 = (near, far, tanHalfFov, aspect)
        slot.data[0] = dst.width;
        slot.data[1] = dst.height;
        // extra.x = 采样数（S1：SAO 内核按它迭代）
        slot.data[2] = clampSamples(this.samples);
        // extra.y = resolutionScale（保留；shader 直接按深度纹理实际尺寸推导 texel 映射，
        // 不再假设全分辨率恰好是 AO 尺寸的整数倍）
        slot.data[3] = this.resolutionScale;
        slot.data[4] = camera.near;
        slot.data[5] = camera.far;
        slot.data[6] = camera.tanHalfFov;
        slot.data[7] = camera.aspect;
        // p1 = (radius, bias, intensity, power)
        slot.data[8] = this.radius;
        slot.data[9] = this.bias;
        slot.data[10] = this.intensity;
        slot.data[11] = this.power;

        const bound = this._depth.bind(io.view(POST_CHAIN_DEPTH), [], io.uniformBuffer, slot);
        io.draw(target, this._depth.pipeline(format), bound.bindGroup, {
            source: POST_CHAIN_DEPTH,
            dynamicOffsets: bound.dynamicOffsets,
        });
    }

    /** 单趟双边模糊：`horizontal` 决定步进方向。 */
    private _runBlur(io: RGPassIO, source: string, target: string, horizontal: boolean): void {
        const format = io.format(target);
        const dst = io.size(target);
        this._blur.prepare(format);

        const camera = this._resolveCamera(io);

        const slot = io.uniforms();
        slot.data[0] = dst.width;
        slot.data[1] = dst.height;
        // p0.xy = 一个 texel 的步进方向；p0.z = 半径
        slot.data[4] = horizontal ? 1 / Math.max(dst.width, 1) : 0;
        slot.data[5] = horizontal ? 0 : 1 / Math.max(dst.height, 1);
        slot.data[6] = clampBlurRadius(this.blurRadius);
        // p1 = (sigmaZ, sigmaN, near, far)
        slot.data[8] = this.blurSigmaZ;
        slot.data[9] = this.blurSigmaN;
        slot.data[10] = camera.near;
        slot.data[11] = camera.far;

        const bound = this._blur.bind(
            io.view(POST_CHAIN_DEPTH),
            [io.view(source)],
            io.uniformBuffer,
            slot
        );
        io.draw(target, this._blur.pipeline(format), bound.bindGroup, {
            source,
            dynamicOffsets: bound.dynamicOffsets,
        });
    }

    /**
     * 合成 + 深度感知升采样（S3）。
     *
     * AO 在 `resolutionScale` 尺度上，`apply` 在全分辨率：用 4 个最近 AO 像素做
     * **双边**双线性加权（`exp(-|Δz|/σz)`），避免半分辨率上采样在轮廓处渗出。
     */
    private _runApply(io: RGPassIO, scene: string, ao: string, target: string): void {
        const format = io.format(target);
        const dst = io.size(target);
        const aoSize = io.size(ao);
        this._apply.prepare(format);

        const camera = this._resolveCamera(io);

        const slot = io.uniforms();
        slot.data[0] = dst.width;
        slot.data[1] = dst.height;
        // extra = AO texel 尺寸（4-tap 上采样用）
        slot.data[2] = 1 / Math.max(aoSize.width, 1);
        slot.data[3] = 1 / Math.max(aoSize.height, 1);
        // p0.z = 调试视图 mode（0 = 正常，1 = AO，2 = 法线）
        slot.data[6] = debugViewMode(this.debugView);
        // p1 = (sigmaZ, sigmaN, near, far)
        slot.data[8] = this.blurSigmaZ;
        slot.data[9] = this.blurSigmaN;
        slot.data[10] = camera.near;
        slot.data[11] = camera.far;

        const bound = this._apply.bind(
            io.view(POST_CHAIN_DEPTH),
            [io.view(scene), io.view(ao)],
            io.uniformBuffer,
            slot
        );
        io.draw(target, this._apply.pipeline(format), bound.bindGroup, {
            source: scene,
            dynamicOffsets: bound.dynamicOffsets,
        });
    }

    public destroy(): void {
        this._apply.destroy();
        this._blur.destroy();
        this._depth.destroy();
    }
}
