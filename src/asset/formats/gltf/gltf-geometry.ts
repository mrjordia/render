import * as Algebra from '../../../math/algebra';
import {
    AbstractMeshGeometry,
    AbstractMeshGeometryConfig,
    MorphTargetData,
} from '../../../geometry/abstract-mesh-geometry';
import { SkinnedMeshGeometry } from '../../../geometry/skinned-mesh-geometry';

/** glTF 网格几何体配置。 */
export interface GltfMeshGeometryConfig extends AbstractMeshGeometryConfig {
    positions: Float32Array;
    normals: Float32Array;
    uvs: Float32Array;
    /** 每顶点第二套 UV（TEXCOORD_1）；无属性时为 null */
    uv2s?: Float32Array | null;
    indices: Uint16Array | Uint32Array;
    tangents?: Float32Array | null;
    morphTargets?: MorphTargetData[];
}

/** glTF 蒙皮网格几何体配置。 */
export interface GltfSkinnedMeshGeometryConfig extends GltfMeshGeometryConfig {
    boneIndices: Uint8Array | Uint16Array;
    boneWeights: Float32Array;
}

function updateGeometryBounds(
    geometry: AbstractMeshGeometry,
    positions: Float32Array
): void {
    if (positions.length === 0) {
        Algebra.Set6(geometry.aabb, 0, 0, 0, 0, 0, 0);
        Algebra.Set4(geometry.boundingSphere, 0, 0, 0, 0);
        return;
    }

    let minX = Number.POSITIVE_INFINITY;
    let minY = Number.POSITIVE_INFINITY;
    let minZ = Number.POSITIVE_INFINITY;
    let maxX = Number.NEGATIVE_INFINITY;
    let maxY = Number.NEGATIVE_INFINITY;
    let maxZ = Number.NEGATIVE_INFINITY;

    for (let i = 0; i < positions.length; i += 3) {
        const x = positions[i];
        const y = positions[i + 1];
        const z = positions[i + 2];

        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (z < minZ) minZ = z;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
        if (z > maxZ) maxZ = z;
    }

    const centerX = (minX + maxX) * 0.5;
    const centerY = (minY + maxY) * 0.5;
    const centerZ = (minZ + maxZ) * 0.5;
    const radius = Math.hypot(
        maxX - centerX,
        maxY - centerY,
        maxZ - centerZ
    );

    Algebra.Set6(geometry.aabb, minX, minY, minZ, maxX, maxY, maxZ);
    Algebra.Set4(geometry.boundingSphere, centerX, centerY, centerZ, radius);
}

function resolveGenerateTangents(config: GltfMeshGeometryConfig): boolean {
    if (config.generateTangents !== undefined) {
        return config.generateTangents;
    }
    return config.tangents == null;
}

function copyMorphTargets(targets: MorphTargetData[] | undefined): MorphTargetData[] {
    if (!targets || targets.length === 0) return [];
    return targets.map(target => ({
        positions: target.positions.slice(),
        normals: target.normals ? target.normals.slice() : null,
        tangents: target.tangents ? target.tangents.slice() : null,
    }));
}

/** 由 glTF primitive 构建的静态网格几何体 */
export class GltfMeshGeometry extends AbstractMeshGeometry {
    constructor(config: GltfMeshGeometryConfig) {
        super({
            ...config,
            generateTangents: resolveGenerateTangents(config),
        } as GltfMeshGeometryConfig);
    }

    protected generateMeshData(): void {
        const config = this.config as GltfMeshGeometryConfig;
        this._positions = config.positions;
        this._normals = config.normals;
        this._uvs = config.uvs;
        this._indices = config.indices;
        if (config.uv2s) {
            this.commitUv2Attribute(config.uv2s);
        }
        if (config.tangents) {
            this._tangents = config.tangents;
        }
        // 顶点色（glTF COLOR_0）：长度已由构建器校验为 顶点数 × 4
        if (config.colors) {
            this._colors = config.colors;
        }
        if (config.morphTargets && config.morphTargets.length > 0) {
            this.setMorphTargets(config.morphTargets);
        }
    }

    public clone(): GltfMeshGeometry {
        const config = this.config as GltfMeshGeometryConfig;
        return new GltfMeshGeometry({
            ...config,
            positions: config.positions.slice(),
            normals: config.normals.slice(),
            uvs: config.uvs.slice(),
            uv2s: config.uv2s ? config.uv2s.slice() : null,
            indices: config.indices.slice() as Uint16Array | Uint32Array,
            tangents: config.tangents ? config.tangents.slice() : null,
            colors: config.colors ? config.colors.slice() : null,
            morphTargets: copyMorphTargets(config.morphTargets),
        });
    }

    protected updateSize(): void {
        updateGeometryBounds(this, this._positions);
    }
}

/** 由 glTF primitive 构建的蒙皮网格几何体 */
export class GltfSkinnedMeshGeometry extends SkinnedMeshGeometry {
    constructor(config: GltfSkinnedMeshGeometryConfig) {
        super({
            ...config,
            generateTangents: resolveGenerateTangents(config),
        } as GltfSkinnedMeshGeometryConfig);
    }

    protected generateMeshData(): void {
        const config = this.config as GltfSkinnedMeshGeometryConfig;
        this._positions = config.positions;
        this._normals = config.normals;
        this._uvs = config.uvs;
        this._indices = config.indices;
        if (config.uv2s) {
            this.commitUv2Attribute(config.uv2s);
        }
        if (config.tangents) {
            this._tangents = config.tangents;
        }
        // 顶点色（glTF COLOR_0）：长度已由构建器校验为 顶点数 × 4
        if (config.colors) {
            this._colors = config.colors;
        }
        if (config.morphTargets && config.morphTargets.length > 0) {
            this.setMorphTargets(config.morphTargets);
        }
    }

    protected generateBoneData(): void {
        const config = this.config as GltfSkinnedMeshGeometryConfig;
        this._boneIndices = config.boneIndices;
        this._boneWeights = config.boneWeights;
    }

    public clone(): GltfSkinnedMeshGeometry {
        const config = this.config as GltfSkinnedMeshGeometryConfig;
        return new GltfSkinnedMeshGeometry({
            ...config,
            positions: config.positions.slice(),
            normals: config.normals.slice(),
            uvs: config.uvs.slice(),
            uv2s: config.uv2s ? config.uv2s.slice() : null,
            indices: config.indices.slice() as Uint16Array | Uint32Array,
            tangents: config.tangents ? config.tangents.slice() : null,
            colors: config.colors ? config.colors.slice() : null,
            morphTargets: copyMorphTargets(config.morphTargets),
            boneIndices: config.boneIndices.slice() as Uint8Array | Uint16Array,
            boneWeights: config.boneWeights.slice(),
        });
    }

    protected updateSize(): void {
        updateGeometryBounds(this, this._positions);
    }
}
