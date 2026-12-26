import { AbstractGeometry } from '../../../geometry/abstract-geometry';
import { MorphTargetData } from '../../../geometry/abstract-mesh-geometry';
import { GltfAccessorReader } from './gltf-accessor';
import {
    GltfMeshGeometry,
    GltfMeshGeometryConfig,
    GltfSkinnedMeshGeometry,
} from './gltf-geometry';
import {
    computeNormals,
    convertToTriangleList,
    normalizeJointWeights,
} from './gltf-geometry-util';
import {
    GLTF_ACCESSOR_TYPE,
    GLTF_COMPONENT_TYPE,
    GLTF_PRIMITIVE_MODE,
    GltfPrimitive,
    GltfRoot,
} from './gltf-types';

/** glTF 蒙皮模式（true / false / 'auto'）。 */
export type GltfSkinnedMode = boolean | 'auto';

/** glTF 几何构建选项。 */
export interface GltfGeometryBuildOptions {
    /**
     * 是否构建蒙皮几何体。
     * auto：同时存在 JOINTS_0 与 WEIGHTS_0 时构建蒙皮几何体，否则静态网格。
     */
    skinned?: GltfSkinnedMode;
    /** 无 TANGENT 属性时是否根据 UV 自动生成切线，默认 true */
    generateTangents?: boolean;
    /**
     * 骨骼索引重映射，由 Skeleton 构建阶段提供。
     * oldJointIndex -> newBoneIndex，-1 表示该骨骼已被裁剪。
     */
    jointRemap?: Int32Array | null;
    /** 为 true 时仅准备 CPU 数据，不创建 GPU Buffer */
    deferWebGPUInit?: boolean;
}

/** glTF 几何构建结果。 */
export interface GltfGeometryBuildResult {
    geometry: AbstractGeometry;
    meshIndex: number;
    primitiveIndex: number;
    skinned: boolean;
    vertexCount: number;
    indexCount: number;
    morphTargetCount: number;
}

interface PreparedPrimitive {
    meshIndex: number;
    primitiveIndex: number;
    name: string;
    positions: Float32Array;
    normals: Float32Array;
    uvs: Float32Array;
    /** 每顶点第二套 UV（TEXCOORD_1）；无属性时为 null */
    uv2s: Float32Array | null;
    indices: Uint16Array | Uint32Array;
    tangents: Float32Array | null;
    /** 每顶点颜色（RGBA，线性）；无 COLOR_0 时为 null */
    colors: Float32Array | null;
    generateTangents: boolean;
    skinned: boolean;
    boneIndices?: Uint8Array | Uint16Array;
    boneWeights?: Float32Array;
    morphTargets: MorphTargetData[];
}

function isUnsignedIntegerComponentType(componentType: GLTF_COMPONENT_TYPE): boolean {
    return componentType === GLTF_COMPONENT_TYPE.UNSIGNED_BYTE
        || componentType === GLTF_COMPONENT_TYPE.UNSIGNED_SHORT
        || componentType === GLTF_COMPONENT_TYPE.UNSIGNED_INT;
}

/**
 * glTF primitive -> 运行时几何体构建器。
 * 一次构建可复用同一个 AccessorReader 解码缓存。
 */
export class GltfGeometryBuilder {
    private readonly _json: GltfRoot;
    private readonly _reader: GltfAccessorReader;
    private readonly _defaultOptions: GltfGeometryBuildOptions;

    constructor(
        json: GltfRoot,
        buffers: ArrayBuffer[],
        options: GltfGeometryBuildOptions = {},
        reader?: GltfAccessorReader
    ) {
        this._json = json;
        this._defaultOptions = options;
        this._reader = reader ?? new GltfAccessorReader(json, buffers);
    }

    public get reader(): GltfAccessorReader {
        return this._reader;
    }

    /** 构建单个 primitive，失败时返回 null 并输出警告 */
    public buildPrimitive(
        meshIndex: number,
        primitiveIndex: number,
        options: GltfGeometryBuildOptions = {}
    ): GltfGeometryBuildResult | null {
        const merged = this._mergeOptions(options);
        const prepared = this._preparePrimitive(meshIndex, primitiveIndex, merged);
        if (!prepared) return null;

        const result = this._createResult(prepared);
        if (!merged.deferWebGPUInit) {
            result.geometry.initWebGPUBuffers();
        }
        return result;
    }

    /** 构建指定 mesh 的全部 primitive */
    public buildMesh(
        meshIndex: number,
        options: GltfGeometryBuildOptions = {}
    ): GltfGeometryBuildResult[] {
        const mesh = this._json.meshes?.[meshIndex];
        if (!mesh) {
            this._warn(`meshes[${meshIndex}] 不存在`);
            return [];
        }

        const merged = this._mergeOptions(options);
        const results: GltfGeometryBuildResult[] = [];

        for (let primitiveIndex = 0; primitiveIndex < mesh.primitives.length; primitiveIndex++) {
            const prepared = this._preparePrimitive(meshIndex, primitiveIndex, merged);
            if (prepared) {
                results.push(this._createResult(prepared));
            }
        }

        if (!merged.deferWebGPUInit) {
            for (const result of results) {
                result.geometry.initWebGPUBuffers();
            }
        }
        return results;
    }

    /** 构建全部 mesh；默认先完成全部 CPU 解码，再统一创建 GPU Buffer */
    public buildAll(options: GltfGeometryBuildOptions = {}): GltfGeometryBuildResult[] {
        const merged = this._mergeOptions(options);
        const preparedList: PreparedPrimitive[] = [];
        const meshes = this._json.meshes ?? [];

        for (let meshIndex = 0; meshIndex < meshes.length; meshIndex++) {
            const mesh = meshes[meshIndex];
            for (let primitiveIndex = 0; primitiveIndex < mesh.primitives.length; primitiveIndex++) {
                const prepared = this._preparePrimitive(meshIndex, primitiveIndex, merged);
                if (prepared) preparedList.push(prepared);
            }
        }

        const results = preparedList.map(prepared => this._createResult(prepared));
        if (!merged.deferWebGPUInit) {
            for (const result of results) {
                result.geometry.initWebGPUBuffers();
            }
        }
        return results;
    }

    private _mergeOptions(options: GltfGeometryBuildOptions): GltfGeometryBuildOptions {
        return { ...this._defaultOptions, ...options };
    }

    private _preparePrimitive(
        meshIndex: number,
        primitiveIndex: number,
        options: GltfGeometryBuildOptions
    ): PreparedPrimitive | null {
        const mesh = this._json.meshes?.[meshIndex];
        if (!mesh) {
            this._warn(`meshes[${meshIndex}] 不存在`);
            return null;
        }
        const primitive = mesh.primitives[primitiveIndex];
        if (!primitive) {
            this._warn(`meshes[${meshIndex}].primitives[${primitiveIndex}] 不存在`);
            return null;
        }

        const label = this._label(meshIndex, primitiveIndex);
        const positionIndex = primitive.attributes['POSITION'];
        if (positionIndex === undefined) {
            this._warn(`${label} 缺少 POSITION 属性，已跳过`);
            return null;
        }

        let positions: Float32Array;
        try {
            positions = this._reader.readVec3(positionIndex);
        } catch (error) {
            this._warn(`${label} 读取 POSITION 失败: ${(error as Error).message}`);
            return null;
        }

        if (positions.length === 0 || positions.length % 3 !== 0) {
            this._warn(`${label} POSITION 数据长度无效: ${positions.length}`);
            return null;
        }
        const vertexCount = positions.length / 3;

        const indices = this._readIndices(primitive, vertexCount, label);
        if (!indices) return null;

        for (let i = 0; i < indices.length; i++) {
            if (indices[i] >= vertexCount) {
                this._warn(
                    `${label} 索引 ${indices[i]} 超出顶点数 ${vertexCount}，已跳过`
                );
                return null;
            }
        }

        const normals = this._readNormals(primitive, positions, indices, vertexCount, label);
        const { uvs, hasUV } = this._readUvs(primitive, vertexCount, label);
        const uv2s = this._readUvs2(primitive, vertexCount, label);
        const tangents = this._readTangents(primitive, vertexCount, label);
        const colors = this._readColors(primitive, vertexCount, label);
        const skin = this._readSkinData(primitive, vertexCount, options, label);
        const morphTargets = this._readMorphTargets(primitive, vertexCount, label);
        const generateTangents = options.generateTangents !== false
            && tangents === null
            && hasUV;

        return {
            meshIndex,
            primitiveIndex,
            name: mesh.name
                ? `${mesh.name}_primitive_${primitiveIndex}`
                : label,
            positions,
            normals,
            uvs,
            uv2s,
            indices,
            tangents,
            colors,
            generateTangents,
            skinned: skin.skinned,
            boneIndices: skin.boneIndices,
            boneWeights: skin.boneWeights,
            morphTargets,
        };
    }

    private _readIndices(
        primitive: GltfPrimitive,
        vertexCount: number,
        label: string
    ): Uint16Array | Uint32Array | null {
        const mode = primitive.mode ?? GLTF_PRIMITIVE_MODE.TRIANGLES;
        let indices: Uint16Array | Uint32Array;

        if (primitive.indices !== undefined) {
            let accessor;
            try {
                accessor = this._reader.getAccessor(primitive.indices);
            } catch (error) {
                this._warn(`${label} 读取索引 accessor 失败: ${(error as Error).message}`);
                return null;
            }
            if (accessor.type !== GLTF_ACCESSOR_TYPE.SCALAR) {
                this._warn(`${label} 索引 accessor 类型为 ${accessor.type}，不是 SCALAR`);
                return null;
            }
            try {
                indices = this._reader.readIndices(primitive.indices);
            } catch (error) {
                this._warn(`${label} 读取索引失败: ${(error as Error).message}`);
                return null;
            }
        } else {
            indices = vertexCount > 65535
                ? new Uint32Array(vertexCount)
                : new Uint16Array(vertexCount);
            for (let i = 0; i < vertexCount; i++) {
                indices[i] = i;
            }
        }

        if (mode === GLTF_PRIMITIVE_MODE.TRIANGLES && indices.length % 3 !== 0) {
            this._warn(
                `${label} 索引数量 ${indices.length} 不是 3 的倍数，` +
                '已截断末尾不完整三角形'
            );
        }

        const converted = convertToTriangleList(indices, mode);
        if (!converted) {
            this._warn(`${label} 不支持的 primitive.mode: ${mode}，已跳过`);
            return null;
        }
        if (converted.length === 0) {
            this._warn(`${label} 未生成有效三角形，已跳过`);
            return null;
        }
        return converted;
    }


    private _readNormals(
        primitive: GltfPrimitive,
        positions: Float32Array,
        indices: Uint16Array | Uint32Array,
        vertexCount: number,
        label: string
    ): Float32Array {
        const normalIndex = primitive.attributes['NORMAL'];
        if (normalIndex !== undefined) {
            try {
                const normals = this._reader.readVec3(normalIndex);
                if (normals.length === vertexCount * 3) {
                    return normals;
                }
                this._warn(`${label} NORMAL 数量与顶点数不匹配，已自动生成法线`);
            } catch (error) {
                this._warn(
                    `${label} 读取 NORMAL 失败，已自动生成法线: ${(error as Error).message}`
                );
            }
        } else {
            this._warn(`${label} 缺少 NORMAL，已自动生成法线`);
        }
        return computeNormals(positions, indices, vertexCount);
    }

    private _readUvs(
        primitive: GltfPrimitive,
        vertexCount: number,
        label: string
    ): { uvs: Float32Array; hasUV: boolean } {
        const zeroUvs = new Float32Array(vertexCount * 2);
        const uvIndex = primitive.attributes['TEXCOORD_0'];
        if (uvIndex === undefined) return { uvs: zeroUvs, hasUV: false };

        try {
            const uvs = this._reader.readAsFloat32(uvIndex);
            if (uvs.length === vertexCount * 2) {
                return { uvs, hasUV: true };
            }
            this._warn(`${label} TEXCOORD_0 数量与顶点数不匹配，已使用零 UV`);
        } catch (error) {
            this._warn(
                `${label} 读取 TEXCOORD_0 失败，已使用零 UV: ${(error as Error).message}`
            );
        }
        return { uvs: zeroUvs, hasUV: false };
    }

    private _readUvs2(
        primitive: GltfPrimitive,
        vertexCount: number,
        label: string
    ): Float32Array | null {
        const uv2Index = primitive.attributes['TEXCOORD_1'];
        if (uv2Index === undefined) return null;

        try {
            const accessor = this._reader.getAccessor(uv2Index);
            if (accessor.type !== GLTF_ACCESSOR_TYPE.VEC2) {
                this._warn(`${label} TEXCOORD_1 类型为 ${accessor.type}，应为 VEC2，已忽略`);
                return null;
            }
            const uv2s = this._reader.readAsFloat32(uv2Index);
            if (uv2s.length === vertexCount * 2) {
                return uv2s;
            }
            this._warn(`${label} TEXCOORD_1 数量与顶点数不匹配，已忽略`);
        } catch (error) {
            this._warn(
                `${label} 读取 TEXCOORD_1 失败，已忽略: ${(error as Error).message}`
            );
        }
        return null;
    }

    private _readTangents(
        primitive: GltfPrimitive,
        vertexCount: number,
        label: string
    ): Float32Array | null {
        const tangentIndex = primitive.attributes['TANGENT'];
        if (tangentIndex === undefined) return null;

        try {
            const tangents = this._reader.readAsFloat32(tangentIndex);
            if (tangents.length === vertexCount * 4) {
                return tangents;
            }
            this._warn(`${label} TANGENT 数量与顶点数不匹配，将忽略切线`);
        } catch (error) {
            this._warn(
                `${label} 读取 TANGENT 失败，将忽略切线: ${(error as Error).message}`
            );
        }
        return null;
    }

    /**
     * COLOR_0：每顶点颜色（glTF 规范为线性值，rgb 与 baseColor 相乘）。
     *
     * - VEC3 自动补 alpha = 1；VEC4 原样保留；
     * - 归一化类型（ubyte/ushort + normalized）由 `readAsFloat32` 统一处理；
     * - float 越界分量钳制到 [0,1] 并告警；
     * - 数量与顶点数不匹配时告警并忽略（避免“有 define 无属性”的错配）。
     */
    private _readColors(
        primitive: GltfPrimitive,
        vertexCount: number,
        label: string
    ): Float32Array | null {
        for (const name of Object.keys(primitive.attributes)) {
            if (/^COLOR_[1-9]\d*$/.test(name)) {
                this._warn(`${label} 存在 ${name}，当前仅支持 COLOR_0，已忽略`);
            }
        }

        const colorIndex = primitive.attributes['COLOR_0'];
        if (colorIndex === undefined) return null;

        try {
            const accessor = this._reader.getAccessor(colorIndex);
            if (accessor.type !== GLTF_ACCESSOR_TYPE.VEC3
                && accessor.type !== GLTF_ACCESSOR_TYPE.VEC4) {
                this._warn(`${label} COLOR_0 类型为 ${accessor.type}，应为 VEC3 或 VEC4，已忽略`);
                return null;
            }
            if (accessor.count !== vertexCount) {
                this._warn(
                    `${label} COLOR_0 数量与顶点数不匹配（${accessor.count} != ${vertexCount}），已忽略`
                );
                return null;
            }

            const components = accessor.type === GLTF_ACCESSOR_TYPE.VEC4 ? 4 : 3;
            const source = this._reader.readAsFloat32(colorIndex);
            if (source.length !== vertexCount * components) {
                this._warn(`${label} COLOR_0 数据长度异常（${source.length}），已忽略`);
                return null;
            }

            const colors = new Float32Array(vertexCount * 4);
            let outOfRange = 0;
            for (let v = 0; v < vertexCount; v++) {
                const src = v * components;
                const dst = v * 4;
                for (let c = 0; c < 3; c++) {
                    const value = source[src + c];
                    if (value < 0 || value > 1) outOfRange++;
                    colors[dst + c] = Math.min(1, Math.max(0, value));
                }
                if (components === 4) {
                    const alpha = source[src + 3];
                    if (alpha < 0 || alpha > 1) outOfRange++;
                    colors[dst + 3] = Math.min(1, Math.max(0, alpha));
                } else {
                    colors[dst + 3] = 1;
                }
            }

            if (outOfRange > 0) {
                this._warn(`${label} COLOR_0 有 ${outOfRange} 个分量超出 [0,1]，已钳制`);
            }
            return colors;
        } catch (error) {
            this._warn(`${label} 读取 COLOR_0 失败，已忽略: ${(error as Error).message}`);
            return null;
        }
    }


    private _readMorphTargets(
        primitive: GltfPrimitive,
        vertexCount: number,
        label: string
    ): MorphTargetData[] {
        const targets = primitive.targets;
        if (!targets || targets.length === 0) return [];

        const result: MorphTargetData[] = [];
        for (let i = 0; i < targets.length; i++) {
            const target = targets[i];
            const positionIndex = target['POSITION'];
            if (positionIndex === undefined) {
                this._warn(`${label} morph target[${i}] 缺少 POSITION，已跳过`);
                continue;
            }

            try {
                const positions = this._reader.readVec3(positionIndex);
                if (positions.length !== vertexCount * 3) {
                    this._warn(
                        `${label} morph target[${i}] POSITION 数量 ` +
                        `${positions.length} != ${vertexCount * 3}，已跳过`
                    );
                    continue;
                }

                let normals: Float32Array | null = null;
                const normalIndex = target['NORMAL'];
                if (normalIndex !== undefined) {
                    const data = this._reader.readVec3(normalIndex);
                    if (data.length === vertexCount * 3) normals = data;
                    else this._warn(`${label} morph target[${i}] NORMAL 数量不匹配，已忽略`);
                }

                let tangents: Float32Array | null = null;
                const tangentIndex = target['TANGENT'];
                if (tangentIndex !== undefined) {
                    const data = this._reader.readVec3(tangentIndex);
                    if (data.length === vertexCount * 3) tangents = data;
                    else this._warn(`${label} morph target[${i}] TANGENT 数量不匹配，已忽略`);
                }

                result.push({ positions, normals, tangents });
            } catch (error) {
                this._warn(
                    `${label} morph target[${i}] 读取失败: ${(error as Error).message}`
                );
            }
        }
        return result;
    }

    private _readSkinData(
        primitive: GltfPrimitive,
        vertexCount: number,
        options: GltfGeometryBuildOptions,
        label: string
    ): {
        skinned: boolean;
        boneIndices?: Uint8Array | Uint16Array;
        boneWeights?: Float32Array;
    } {
        const mode = options.skinned ?? 'auto';
        const jointsIndex = primitive.attributes['JOINTS_0'];
        const weightsIndex = primitive.attributes['WEIGHTS_0'];
        const hasJoints = jointsIndex !== undefined;
        const hasWeights = weightsIndex !== undefined;

        if (mode === false) {
            return { skinned: false };
        }

        if (!hasJoints || !hasWeights) {
            if (mode === true) {
                this._warn(`${label} 请求蒙皮几何体但缺少 JOINTS_0 / WEIGHTS_0，降级为静态网格`);
            } else if (hasJoints || hasWeights) {
                this._warn(`${label} 缺少 JOINTS_0 / WEIGHTS_0 中的一项，降级为静态网格`);
            }
            return { skinned: false };
        }

        try {
            const jointsAccessor = this._reader.getAccessor(jointsIndex);
            const weightsAccessor = this._reader.getAccessor(weightsIndex);

            if (jointsAccessor.type !== GLTF_ACCESSOR_TYPE.VEC4) {
                this._warn(`${label} JOINTS_0 类型为 ${jointsAccessor.type}，应为 VEC4`);
                return { skinned: false };
            }
            if (weightsAccessor.type !== GLTF_ACCESSOR_TYPE.VEC4) {
                this._warn(`${label} WEIGHTS_0 类型为 ${weightsAccessor.type}，应为 VEC4`);
                return { skinned: false };
            }
            if (!isUnsignedIntegerComponentType(jointsAccessor.componentType)) {
                this._warn(
                    `${label} JOINTS_0 componentType 为 ${jointsAccessor.componentType}，` +
                    '应为无符号整数'
                );
                return { skinned: false };
            }
            if (jointsAccessor.count !== vertexCount || weightsAccessor.count !== vertexCount) {
                this._warn(`${label} JOINTS_0 / WEIGHTS_0 数量与顶点数不匹配，降级为静态网格`);
                return { skinned: false };
            }

            const rawJoints = this._reader.readAsUint32(jointsIndex);
            const rawWeights = this._reader.readAsFloat32(weightsIndex);
            const normalized = normalizeJointWeights(
                rawJoints,
                rawWeights,
                vertexCount,
                options.jointRemap ?? null
            );

            if (normalized.fallbackVertexCount > 0) {
                this._warn(
                    `${label} 有 ${normalized.fallbackVertexCount} 个顶点权重全为 0，` +
                    '已回退到单骨骼权重'
                );
            }
            if (normalized.droppedInfluenceCount > 0) {
                this._warn(
                    `${label} 丢弃了 ${normalized.droppedInfluenceCount} 个无效骨骼影响`
                );
            }

            return {
                skinned: true,
                boneIndices: normalized.boneIndices,
                boneWeights: normalized.boneWeights,
            };
        } catch (error) {
            this._warn(`${label} 读取蒙皮数据失败，降级为静态网格: ${(error as Error).message}`);
            return { skinned: false };
        }
    }

    private _createResult(prepared: PreparedPrimitive): GltfGeometryBuildResult {
        const geometry = this._createGeometry(prepared);
        return {
            geometry,
            meshIndex: prepared.meshIndex,
            primitiveIndex: prepared.primitiveIndex,
            skinned: prepared.skinned,
            vertexCount: prepared.positions.length / 3,
            indexCount: prepared.indices.length,
            morphTargetCount: prepared.morphTargets.length,
        };
    }

    private _createGeometry(
        prepared: PreparedPrimitive
    ): GltfMeshGeometry | GltfSkinnedMeshGeometry {
        const baseConfig: GltfMeshGeometryConfig = {
            name: prepared.name,
            deferWebGPUInit: true,
            positions: prepared.positions,
            normals: prepared.normals,
            uvs: prepared.uvs,
            uv2s: prepared.uv2s,
            indices: prepared.indices,
            tangents: prepared.tangents,
            colors: prepared.colors,
            generateTangents: prepared.generateTangents,
            morphTargets: prepared.morphTargets,
        };

        if (prepared.skinned && prepared.boneIndices && prepared.boneWeights) {
            return new GltfSkinnedMeshGeometry({
                ...baseConfig,
                boneIndices: prepared.boneIndices,
                boneWeights: prepared.boneWeights,
            });
        }
        return new GltfMeshGeometry(baseConfig);
    }

    private _label(meshIndex: number, primitiveIndex: number): string {
        return `meshes[${meshIndex}].primitives[${primitiveIndex}]`;
    }

    private _warn(message: string): void {
        console.warn(`[GltfGeometryBuilder] ${message}`);
    }
}

