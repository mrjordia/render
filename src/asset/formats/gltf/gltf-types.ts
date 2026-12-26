/**
 * glTF 2.0 JSON 类型定义。
 * 仅描述解析所需字段，未列出的扩展统一放在 extensions 中。
 */

export type GltfExtensions = Record<string, unknown>;
/** glTF 扩展 / 自定义附加数据（任意）。 */
export type GltfExtras = unknown;

/** glTF accessor.componentType */
export enum GLTF_COMPONENT_TYPE {
    BYTE = 5120,
    UNSIGNED_BYTE = 5121,
    SHORT = 5122,
    UNSIGNED_SHORT = 5123,
    UNSIGNED_INT = 5125,
    FLOAT = 5126,
}

/** glTF accessor.type */
export enum GLTF_ACCESSOR_TYPE {
    SCALAR = 'SCALAR',
    VEC2 = 'VEC2',
    VEC3 = 'VEC3',
    VEC4 = 'VEC4',
    MAT2 = 'MAT2',
    MAT3 = 'MAT3',
    MAT4 = 'MAT4',
}

/** glTF primitive.mode */
export enum GLTF_PRIMITIVE_MODE {
    POINTS = 0,
    LINES = 1,
    LINE_LOOP = 2,
    LINE_STRIP = 3,
    TRIANGLES = 4,
    TRIANGLE_STRIP = 5,
    TRIANGLE_FAN = 6,
}

/** glTF animation sampler.interpolation */
export enum GLTF_INTERPOLATION {
    LINEAR = 'LINEAR',
    STEP = 'STEP',
    CUBICSPLINE = 'CUBICSPLINE',
}

/** glTF sampler 过滤模式 */
export enum GLTF_TEXTURE_FILTER {
    NEAREST = 9728,
    LINEAR = 9729,
    NEAREST_MIPMAP_NEAREST = 9984,
    LINEAR_MIPMAP_NEAREST = 9985,
    NEAREST_MIPMAP_LINEAR = 9986,
    LINEAR_MIPMAP_LINEAR = 9987,
}

/** glTF sampler 环绕模式 */
export enum GLTF_TEXTURE_WRAP {
    CLAMP_TO_EDGE = 33071,
    MIRRORED_REPEAT = 33648,
    REPEAT = 10497,
}

/** glTF bufferView.target */
export enum GLTF_BUFFER_VIEW_TARGET {
    ARRAY_BUFFER = 34962,
    ELEMENT_ARRAY_BUFFER = 34963,
}

/** glTF 属性基类（可携带 extras / extensions）。 */
export interface GltfProperty {
    extensions?: GltfExtensions;
    extras?: GltfExtras;
}

/** glTF asset 元信息（版本 / 生成器等）。 */
export interface GltfAsset extends GltfProperty {
    version: string;
    generator?: string;
    copyright?: string;
    minVersion?: string;
}

/** glTF 根对象（asset / scenes / nodes / meshes 等全部资源数组）。 */
export interface GltfRoot extends GltfProperty {
    asset: GltfAsset;
    scene?: number;
    scenes?: GltfScene[];
    nodes?: GltfNode[];
    meshes?: GltfMesh[];
    skins?: GltfSkin[];
    animations?: GltfAnimation[];
    accessors?: GltfAccessor[];
    bufferViews?: GltfBufferView[];
    buffers?: GltfBuffer[];
    materials?: GltfMaterial[];
    textures?: GltfTexture[];
    images?: GltfImage[];
    samplers?: GltfSampler[];
    cameras?: GltfCamera[];
    extensionsUsed?: string[];
    extensionsRequired?: string[];
}

/** glTF 场景（根节点索引集合）。 */
export interface GltfScene extends GltfProperty {
    name?: string;
    nodes?: number[];
}

/** glTF 节点（局部变换 + 子节点 + 关联 mesh / skin / camera）。 */
export interface GltfNode extends GltfProperty {
    name?: string;
    camera?: number;
    children?: number[];
    skin?: number;
    mesh?: number;
    matrix?: number[];
    rotation?: number[];
    scale?: number[];
    translation?: number[];
    weights?: number[];
}

/** glTF 缓冲（外部 / 内嵌二进制数据）。 */
export interface GltfBuffer extends GltfProperty {
    name?: string;
    uri?: string;
    byteLength: number;
}

/** `EXT_meshopt_compression` 的 buffer 级 fallback 标记。 */
export interface GltfMeshoptFallbackBufferExtension {
    fallback?: boolean;
}

/** `EXT_meshopt_compression` 的 bufferView 扩展参数。 */
export interface GltfMeshoptCompressionExtension {
    /** 压缩数据所在 buffer 索引。 */
    buffer: number;
    /** 压缩数据在 buffer 内的字节偏移，缺省 0。 */
    byteOffset?: number;
    /** 压缩数据字节长度。 */
    byteLength: number;
    /** 单元素字节步长（解压后布局）。 */
    byteStride: number;
    /** 元素数量。 */
    count: number;
    /** 压缩模式。 */
    mode: 'ATTRIBUTES' | 'TRIANGLES' | 'INDICES';
    /** 解压后的重建 filter，缺省 `NONE`。 */
    filter?: 'NONE' | 'OCTAHEDRAL' | 'QUATERNION' | 'EXPONENTIAL';
}

/** glTF 缓冲视图（buffer 中的一段连续数据）。 */
export interface GltfBufferView extends GltfProperty {
    name?: string;
    buffer: number;
    byteOffset?: number;
    byteLength: number;
    byteStride?: number;
    target?: GLTF_BUFFER_VIEW_TARGET;
}

/** 稀疏访问器的索引定义。 */
export interface GltfAccessorSparseIndices extends GltfProperty {
    bufferView: number;
    byteOffset?: number;
    componentType: GLTF_COMPONENT_TYPE;
}

/** 稀疏访问器的替换值。 */
export interface GltfAccessorSparseValues extends GltfProperty {
    bufferView: number;
    byteOffset?: number;
}

/** 稀疏访问器数据（索引 + 替换值）。 */
export interface GltfAccessorSparse extends GltfProperty {
    count: number;
    indices: GltfAccessorSparseIndices;
    values: GltfAccessorSparseValues;
}

/** glTF 访问器（类型化视图，指向 bufferView）。 */
export interface GltfAccessor extends GltfProperty {
    name?: string;
    bufferView?: number;
    byteOffset?: number;
    componentType: GLTF_COMPONENT_TYPE;
    normalized?: boolean;
    count: number;
    type: GLTF_ACCESSOR_TYPE;
    max?: number[];
    min?: number[];
    sparse?: GltfAccessorSparse;
}

/** glTF 图元（属性 + 索引 + 材质 + 拓扑）。 */
export interface GltfPrimitive extends GltfProperty {
    /** 属性名 -> accessor 索引，例如 POSITION / NORMAL / TEXCOORD_0 / JOINTS_0 / WEIGHTS_0 */
    attributes: Record<string, number>;
    indices?: number;
    material?: number;
    mode?: GLTF_PRIMITIVE_MODE;
    targets?: Array<Record<string, number>>;
}

/** glTF 网格（多个图元）。 */
export interface GltfMesh extends GltfProperty {
    name?: string;
    primitives: GltfPrimitive[];
    weights?: number[];
}

/** glTF 蒙皮（关节 + 逆绑定矩阵）。 */
export interface GltfSkin extends GltfProperty {
    name?: string;
    inverseBindMatrices?: number;
    skeleton?: number;
    joints: number[];
}

/** glTF 动画目标路径（translation / rotation / scale / weights）。 */
export type GltfAnimationPath = 'translation' | 'rotation' | 'scale' | 'weights';

/** glTF 动画通道目标（节点 + 路径）。 */
export interface GltfAnimationChannelTarget extends GltfProperty {
    node?: number;
    path: GltfAnimationPath;
}

/** glTF 动画通道（目标 + 采样器索引）。 */
export interface GltfAnimationChannel extends GltfProperty {
    sampler: number;
    target: GltfAnimationChannelTarget;
}

/** glTF 动画采样器（输入时间 + 输出值 + 插值）。 */
export interface GltfAnimationSampler extends GltfProperty {
    input: number;
    output: number;
    interpolation?: GLTF_INTERPOLATION;
}

/** glTF 动画（通道 + 采样器集合）。 */
export interface GltfAnimation extends GltfProperty {
    name?: string;
    channels: GltfAnimationChannel[];
    samplers: GltfAnimationSampler[];
}

/**
 * `KHR_texture_transform` 扩展参数。
 * `offset` / `rotation` / `scale` 语义与扩展规范一致（先缩放、再旋转、最后平移）。
 */
export interface GltfTextureTransform {
    offset?: number[];
    rotation?: number;
    scale?: number[];
    texCoord?: number;
}

/** `textureInfo.extensions`（含 KHR_texture_transform）。 */
export interface GltfTextureInfoExtensions extends GltfExtensions {
    KHR_texture_transform?: GltfTextureTransform;
}

/** glTF 纹理引用（texture 索引 + texCoord）。 */
export interface GltfTextureInfo extends GltfProperty {
    index: number;
    texCoord?: number;
    extensions?: GltfTextureInfoExtensions;
}

/** glTF 法线纹理引用（带 scale）。 */
export interface GltfNormalTextureInfo extends GltfTextureInfo {
    scale?: number;
}

/** glTF 遮蔽纹理引用（带 strength）。 */
export interface GltfOcclusionTextureInfo extends GltfTextureInfo {
    strength?: number;
}

/** glTF PBR 金属度-粗糙度材质参数。 */
export interface GltfPbrMetallicRoughness extends GltfProperty {
    baseColorFactor?: number[];
    baseColorTexture?: GltfTextureInfo;
    metallicFactor?: number;
    roughnessFactor?: number;
    metallicRoughnessTexture?: GltfTextureInfo;
}

/** glTF 材质（PBR + 各类纹理引用）。 */
export interface GltfMaterial extends GltfProperty {
    name?: string;
    pbrMetallicRoughness?: GltfPbrMetallicRoughness;
    normalTexture?: GltfNormalTextureInfo;
    occlusionTexture?: GltfOcclusionTextureInfo;
    emissiveTexture?: GltfTextureInfo;
    emissiveFactor?: number[];
    alphaMode?: 'OPAQUE' | 'MASK' | 'BLEND';
    alphaCutoff?: number;
    doubleSided?: boolean;
}

/** glTF 纹理（源图片 + 采样器）。 */
export interface GltfTexture extends GltfProperty {
    name?: string;
    sampler?: number;
    source?: number;
}

/** glTF 图片（URI / bufferView 源）。 */
export interface GltfImage extends GltfProperty {
    name?: string;
    uri?: string;
    mimeType?: string;
    bufferView?: number;
}

/** glTF 采样器（过滤 / 环绕模式）。 */
export interface GltfSampler extends GltfProperty {
    name?: string;
    magFilter?: GLTF_TEXTURE_FILTER;
    minFilter?: GLTF_TEXTURE_FILTER;
    wrapS?: GLTF_TEXTURE_WRAP;
    wrapT?: GLTF_TEXTURE_WRAP;
}

/** glTF 透视相机参数。 */
export interface GltfCameraPerspective extends GltfProperty {
    aspectRatio?: number;
    yfov: number;
    zfar?: number;
    znear: number;
}

/** glTF 正交相机参数。 */
export interface GltfCameraOrthographic extends GltfProperty {
    xmag: number;
    ymag: number;
    zfar: number;
    znear: number;
}

/** glTF 相机（透视 / 正交二选一）。 */
export interface GltfCamera extends GltfProperty {
    name?: string;
    type: 'perspective' | 'orthographic';
    perspective?: GltfCameraPerspective;
    orthographic?: GltfCameraOrthographic;
}

