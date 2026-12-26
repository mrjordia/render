import { LIGHT_TYPE } from '../constant';
import { AbstractLightComponent, AbstractLightComponentConfig } from './abstract-light-component';
import { Vector3 } from '../math/vector3';

/**
 * 聚光灯配置。
 * @group 灯光
 */
export interface SpotLightComponentConfig extends AbstractLightComponentConfig {
    /** 光照范围（与点光一致，世界单位） */
    range: number;
    /** 内锥半角（弧度，0 < inner < outer） */
    innerAngle: number;
    /** 外锥半角（弧度，inner < outer ≤ π/2） */
    outerAngle: number;
}

/**
 * 聚光灯。
 *
 * 数据布局复用 `LightIn` 的前 23 个 float（`light-in.wgsl` 顶部有完整偏移表）：
 *  - `dirOrPosAndW` 存**世界位置**；
 *  - `spotDirAndCos` 存**世界方向 xyz + 内锥 cos**；
 *  - `spotOuterCos` 存外锥 cos。
 *
 * 方向取实体世界矩阵的 **-Z 轴**（与相机 forward 约定一致），
 * 因此旋转实体即可改变照射方向，无需额外配置项。
 *
 * 支持 `castShadow`（继承基类配置）；聚光灯阴影使用单层透视深度图，由 `ShadowPass` 生成。
 * @group 灯光
 */
export class SpotLightComponent extends AbstractLightComponent {
    public lightType: LIGHT_TYPE = LIGHT_TYPE.SPOT;

    private readonly _direction = new Vector3(0, -1, 0);
    private readonly _worldPosition = new Vector3();

    constructor(config: Partial<SpotLightComponentConfig> = {}) {
        super({
            range: 12,
            innerAngle: Math.PI / 8,
            outerAngle: Math.PI / 4,
            ...config,
        } as SpotLightComponentConfig);
        this._intensityInternal = this._config.intensity * 3.14159;

        const initial = this._config as SpotLightComponentConfig;
        initial.innerAngle = clampAngle(initial.innerAngle, 1e-3);
        initial.outerAngle = clampAngle(initial.outerAngle, 2e-3);
    }

    /** 光照范围（世界单位） */
    public get range(): number {
        return (this._config as SpotLightComponentConfig).range;
    }

    public set range(range: number) {
        (this._config as SpotLightComponentConfig).range = range;
    }

    /** 内锥半角（弧度） */
    public get innerAngle(): number {
        return (this._config as SpotLightComponentConfig).innerAngle;
    }

    public set innerAngle(angle: number) {
        (this._config as SpotLightComponentConfig).innerAngle = clampAngle(angle, 1e-3);
    }

    /** 外锥半角（弧度） */
    public get outerAngle(): number {
        return (this._config as SpotLightComponentConfig).outerAngle;
    }

    public set outerAngle(angle: number) {
        (this._config as SpotLightComponentConfig).outerAngle = clampAngle(angle, 2e-3);
    }

    /**
     * 有效内锥半角（弧度）。
     *
     * @remarks
     * 保证严格小于有效外锥角，避免 `smoothstep` 两个边界反向导致锥形衰减失真。
     */
    public get effectiveInnerAngle(): number {
        const outer = this.effectiveOuterAngle;
        const inner = clampAngle(this.innerAngle, 1e-3);
        return Math.min(inner, outer - 1e-3);
    }

    /** 有效外锥半角（弧度），钳制到 `(0, π/2]`。 */
    public get effectiveOuterAngle(): number {
        return clampAngle(this.outerAngle, 2e-3);
    }

    /**
     * 世界空间照射方向（实体世界矩阵 `-Z` 轴，已归一化）。
     *
     * @param out 可选输出向量；省略时创建新向量
     * @returns 归一化后的世界方向
     * @remarks 实体未挂载或世界矩阵退化时回落到 `(0, -1, 0)`。
     */
    public getWorldDirection(out?: Vector3): Vector3 {
        const direction = out ?? new Vector3(0, -1, 0);
        const entity = this.entity;
        if (!entity) {
            direction.x = 0; direction.y = -1; direction.z = 0;
            return direction;
        }
        const m = entity.transformComponent.worldMatrix.elements;
        const x = -m[8];
        const y = -m[9];
        const z = -m[10];
        const length = Math.hypot(x, y, z);
        if (length < 1e-6) {
            direction.x = 0; direction.y = -1; direction.z = 0;
            return direction;
        }
        direction.x = x / length;
        direction.y = y / length;
        direction.z = z / length;
        return direction;
    }

    public getLightData(out: Float32Array, offset: number, linearizeColor = false): void {
        this.writeColor(out, offset, linearizeColor);
        out[offset + 3] = this._intensityInternal;

        const pos = this.getWorldPosition(this._worldPosition);
        out[offset + 4] = pos.x;
        out[offset + 5] = pos.y;
        out[offset + 6] = pos.z;
        out[offset + 7] = 1.0;

        const inner = this.effectiveInnerAngle;
        const outer = this.effectiveOuterAngle;
        const dir = this.getWorldDirection(this._direction);
        out[offset + 8] = dir.x;
        out[offset + 9] = dir.y;
        out[offset + 10] = dir.z;
        out[offset + 11] = Math.cos(inner);   // 内锥 cos（较大）

        out[offset + 12] = this.lightType;
        out[offset + 13] = this.range;
        out[offset + 14] = this.castShadow ? 1 : 0;
        out[offset + 15] = this.enabled ? 1 : 0;

        out[offset + 22] = Math.cos(outer);   // 外锥 cos（较小）
    }
}

/** 角度钳制到 (min, π/2] —— 超过 π/2 的"锥"已无意义（会照到背后） */
function clampAngle(angle: number, min: number): number {
    if (!Number.isFinite(angle)) return min;
    return Math.max(min, Math.min(Math.PI / 2, angle));
}
