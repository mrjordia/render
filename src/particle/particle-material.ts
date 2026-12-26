import { RenderableGeometry } from '../geometry/renderable-geometry';
import { PointsMaterial, PointsMaterialConfig } from '../material/points-material';
import { ShaderManager } from '../shader/shader-manager';
import { PARTICLE_ATTRIBUTE_LOCATION, PARTICLE_SHADER_KEYS } from './particle-buffer';
import type { MaterialShaderContext } from '../material/material-shader-context';
import { COLOR_SPACE } from '../color/color-space';
import { PARTICLE_BILLBOARD_MODE } from './particle-config';
import { Vector3 } from '../math/vector3';

/** PointUBO 中粒子扩展字段的 float 偏移（与 `common/binding/point-ubo.wgsl` 对齐）。 */
const POINT_UBO_VELOCITY_STRETCH_FLOAT = 12;
const POINT_UBO_BILLBOARD_AXIS_FLOAT = 8;

function normalizeBillboardAxis(value: Vector3 | undefined): Vector3 {
    const axis = new Vector3(value?.x ?? 0, value?.y ?? 1, value?.z ?? 0);
    const lengthSq = axis.x * axis.x + axis.y * axis.y + axis.z * axis.z;
    if (lengthSq < 1e-9) {
        axis.x = 0;
        axis.y = 1;
        axis.z = 0;
        return axis;
    }
    const inv = 1 / Math.sqrt(lengthSq);
    axis.x *= inv;
    axis.y *= inv;
    axis.z *= inv;
    return axis;
}

function normalizeBillboardMode(mode: PARTICLE_BILLBOARD_MODE | undefined): PARTICLE_BILLBOARD_MODE {
    if (mode === PARTICLE_BILLBOARD_MODE.VELOCITY_STRETCH
        || mode === PARTICLE_BILLBOARD_MODE.AXIS
        || mode === PARTICLE_BILLBOARD_MODE.SCREEN) {
        return mode;
    }
    return PARTICLE_BILLBOARD_MODE.SCREEN;
}

function normalizeVelocityStretch(value: number | undefined): number {
    return value !== undefined && Number.isFinite(value) ? Math.max(0, value) : 1;
}

/** 粒子材质配置。 */
export interface ParticleMaterialConfig extends PointsMaterialConfig {
    /** 是否启用逐粒子旋转（决定 USE_ROTATION，并进入管线特征签名） */
    rotationEnabled?: boolean;
    /** 粒子位置是否已是世界空间（决定 USE_WORLD_SPACE，并进入管线特征签名） */
    worldSpace?: boolean;
    /** Billboard 朝向模式（默认 `SCREEN`，进入管线特征签名） */
    billboardMode?: PARTICLE_BILLBOARD_MODE;
    /** `AXIS` 模式的固定轴（默认 `(0, 1, 0)`，解析时归一化） */
    billboardAxis?: Vector3;
    /** `VELOCITY_STRETCH` 模式的速度拉伸系数（默认 `1`，>= 0） */
    velocityStretch?: number;
}

/**
 * 粒子材质（P2）：使用专用 `particle/vertex|fragment` 着色器。
 *
 * 与 PointsMaterial 的关系：复用其 UBO / 采样器 / 贴图绑定（含 `albedoUvTransform`）与
 * `pointSize` / `sizeMode`，仅把着色器入口换成 `particle/*`，并新增编译开关：
 *  - `USE_ROTATION`：读取 `instanceMisc.x` 旋转 billboard；
 *  - `USE_WORLD_SPACE`：跳过 `transform.world`（位置已在世界空间）；
 *  - `USE_BILLBOARD_VELOCITY_STRETCH`：沿速度投影方向拉伸 billboard；
 *  - `USE_BILLBOARD_AXIS`：固定轴 billboard（`ubo.particleAxis.xyz`）。
 *
 * `billboardMode` 变化会失效 `featureKey`；`billboardAxis` / `velocityStretch` 只写
 * PointUBO 保留字段，不重建管线。默认 `transparent = true`，粒子进入透明队列。
 * @remarks 当前未实现依赖场景深度采样的软粒子（需要跨 Pass 深度拷贝与透明 Pass 拆分）；
 * 可通过 `blendMode`、`depthWriteEnabled` 与 `sortMode` 控制透明观感。
 */
export class ParticleMaterial extends PointsMaterial {

    protected _rotationEnabled: boolean;
    protected _worldSpace: boolean;
    protected _billboardMode: PARTICLE_BILLBOARD_MODE;
    protected _billboardAxis: Vector3;
    protected _velocityStretch: number;

    constructor(config: Partial<ParticleMaterialConfig> = {}) {
        super({ ...config, transparent: config.transparent ?? true });
        this._rotationEnabled = config.rotationEnabled ?? false;
        this._worldSpace = config.worldSpace ?? false;
        this._billboardMode = normalizeBillboardMode(config.billboardMode);
        this._billboardAxis = normalizeBillboardAxis(config.billboardAxis);
        this._velocityStretch = normalizeVelocityStretch(config.velocityStretch);
    }

    public get rotationEnabled(): boolean {
        return this._rotationEnabled;
    }

    public set rotationEnabled(value: boolean) {
        if (this._rotationEnabled === value) return;
        this._rotationEnabled = value;
        this.invalidateFeatureKey();
    }

    public get worldSpace(): boolean {
        return this._worldSpace;
    }

    public set worldSpace(value: boolean) {
        if (this._worldSpace === value) return;
        this._worldSpace = value;
        this.invalidateFeatureKey();
    }

    /** Billboard 朝向模式；变化会失效 `featureKey` 并按需切换编译定义。 */
    public get billboardMode(): PARTICLE_BILLBOARD_MODE {
        return this._billboardMode;
    }

    public set billboardMode(value: PARTICLE_BILLBOARD_MODE) {
        const next = normalizeBillboardMode(value);
        if (this._billboardMode === next) return;
        this._billboardMode = next;
        this.invalidateFeatureKey();
    }

    /** `AXIS` 模式固定轴（归一化）；写入 PointUBO，不失效 `featureKey`。 */
    public get billboardAxis(): Vector3 {
        return this._billboardAxis;
    }

    public set billboardAxis(value: Vector3) {
        const next = normalizeBillboardAxis(value);
        this._billboardAxis.x = next.x;
        this._billboardAxis.y = next.y;
        this._billboardAxis.z = next.z;
        this.queueUpdateParams();
    }

    /** `VELOCITY_STRETCH` 模式速度拉伸系数（>= 0）；写入 PointUBO，不失效 `featureKey`。 */
    public get velocityStretch(): number {
        return this._velocityStretch;
    }

    public set velocityStretch(value: number) {
        const next = normalizeVelocityStretch(value);
        if (this._velocityStretch === next) return;
        this._velocityStretch = next;
        this.queueUpdateParams();
    }

    protected computeFeatureKey(): string {
        return `${super.computeFeatureKey()}:rot:${this._rotationEnabled ? 1 : 0}`
            + `:world:${this._worldSpace ? 1 : 0}`
            + `:bb:${this._billboardMode}`;
    }

    protected extendPointUboData(data: Float32Array): void {
        data[POINT_UBO_BILLBOARD_AXIS_FLOAT] = this._billboardAxis.x;
        data[POINT_UBO_BILLBOARD_AXIS_FLOAT + 1] = this._billboardAxis.y;
        data[POINT_UBO_BILLBOARD_AXIS_FLOAT + 2] = this._billboardAxis.z;
        data[POINT_UBO_BILLBOARD_AXIS_FLOAT + 3] = 0;
        data[POINT_UBO_VELOCITY_STRETCH_FLOAT] = this._velocityStretch;
        data[POINT_UBO_VELOCITY_STRETCH_FLOAT + 1] = 0;
        data[POINT_UBO_VELOCITY_STRETCH_FLOAT + 2] = 0;
        data[POINT_UBO_VELOCITY_STRETCH_FLOAT + 3] = 0;
    }

    public getShaderCode(_geometry: RenderableGeometry, context?: MaterialShaderContext): string {
        this._shaderPublic.set(PARTICLE_SHADER_KEYS.UV, PARTICLE_ATTRIBUTE_LOCATION.QUAD_UV);
        this._shaderPublic.set(PARTICLE_SHADER_KEYS.INSTANCE_POSITION, PARTICLE_ATTRIBUTE_LOCATION.INSTANCE_POSITION);
        this._shaderPublic.set(PARTICLE_SHADER_KEYS.INSTANCE_COLOR, PARTICLE_ATTRIBUTE_LOCATION.INSTANCE_COLOR);
        this._shaderPublic.set(PARTICLE_SHADER_KEYS.INSTANCE_SIZE, PARTICLE_ATTRIBUTE_LOCATION.INSTANCE_SIZE);
        this._shaderPublic.set(PARTICLE_SHADER_KEYS.INSTANCE_UV, PARTICLE_ATTRIBUTE_LOCATION.INSTANCE_UV);
        this._shaderPublic.set(PARTICLE_SHADER_KEYS.INSTANCE_MISC, PARTICLE_ATTRIBUTE_LOCATION.INSTANCE_MISC);
        this._shaderPublic.set(PARTICLE_SHADER_KEYS.INSTANCE_VELOCITY, PARTICLE_ATTRIBUTE_LOCATION.INSTANCE_VELOCITY);
        this._shaderPublic.set(
            PointsMaterial.BINDING_TEXTURE_ALBEDO_KEY,
            PointsMaterial.BINDING_TEXTURE_ALBEDO
        );

        const def: string[] = [];
        if (this.fogEnabled) def.push('USE_FOG');
        if (this._rotationEnabled) def.push('USE_ROTATION');
        if (this._worldSpace) def.push('USE_WORLD_SPACE');
        if (this._billboardMode === PARTICLE_BILLBOARD_MODE.VELOCITY_STRETCH) {
            def.push('USE_BILLBOARD_VELOCITY_STRETCH');
        } else if (this._billboardMode === PARTICLE_BILLBOARD_MODE.AXIS) {
            def.push('USE_BILLBOARD_AXIS');
        }
        this.collectAlbedoSrgbDefines(def, context, this.pointTexture?.colorSpace ?? null, true);
        this.collectInstanceColorSrgbDefines(def, context, true, COLOR_SPACE.SRGB);
        this.collectOutputDefines(def, context);
        return ShaderManager.get(['particle/vertex', 'particle/fragment'], def, this._shaderPublic);
    }
}

