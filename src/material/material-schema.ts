import { COLOR_SPACE, isColorSpace } from '../color/color-space';
import {
    MATERIAL_BINDING_SLOT,
    MATERIAL_BIND_GROUP_INDEX,
    MATERIAL_CUSTOM_UBO_MAX_BYTES,
    MAX_CUSTOM_MATERIAL_TEXTURES,
} from '../constant';
import type { AbstractTexture } from '../texture/abstract-texture';
import type { Nullable } from '../util/nullable';

/**
 * 材质 uniform 字段支持的 WGSL 类型（v1 不支持数组）。
 * @group 材质
 */
export type MaterialUniformType =
    | 'f32' | 'i32' | 'u32'
    | 'vec2' | 'vec3' | 'vec4'
    | 'mat3' | 'mat4';

/**
 * 写入材质 uniform 字段的输入值。
 *
 * @remarks
 * - 标量字段使用 `number`；
 * - 向量 / 矩阵字段使用 `ArrayLike<number>` 或带 `elements` 的数学类型（`Vector3` / `Matrix33` / `Matrix44` 等）；
 * - 矩阵按列主序读取，与 WGSL `mat3x3<f32>` / `mat4x4<f32>` 的列布局一致；
 * - 分量数量必须与字段类型严格匹配，浮点值必须有限，整数类型必须为对应范围整数。
 * @group 材质
 */
export type MaterialUniformInput =
    | number
    | ArrayLike<number>
    | { readonly elements: ArrayLike<number> };

/**
 * 单个材质 uniform 字段声明。
 * @group 材质
 */
export interface MaterialUniformFieldDecl {
    /** 字段类型（决定 WGSL 类型、对齐与大小）。 */
    type: MaterialUniformType;
    /** 可选默认值；省略时按 0 初始化。 */
    value?: MaterialUniformInput;
}

/**
 * 材质 uniform schema：字段名到声明的映射；键的声明顺序决定 UBO 内布局顺序。
 * @group 材质
 */
export type MaterialUniformSchema = Readonly<Record<string, MaterialUniformFieldDecl>>;

/**
 * 编译后的材质 uniform 字段布局（WGSL uniform 地址空间规则）。
 * @group 材质
 */
export interface MaterialUniformFieldLayout {
    /** 字段名（WGSL 标识符） */
    readonly name: string;
    /** 字段类型 */
    readonly type: MaterialUniformType;
    /** 字段相对 UBO 起点的字节偏移 */
    readonly offset: number;
    /** 字段占用字节数（不含后续对齐填充） */
    readonly size: number;
    /** 字段对齐字节数 */
    readonly alignment: number;
    /** 分量数量（标量 1 / 向量 2..4 / mat3 9 / mat4 16） */
    readonly componentCount: number;
    /** 编译后的默认值（标量为 number，向量 / 矩阵为分量数组）；未提供默认值时为 undefined */
    readonly defaultValue?: number | ReadonlyArray<number>;
}

/**
 * 编译后的材质 uniform 布局。
 * @group 材质
 */
export interface MaterialUniformLayout {
    /** 按声明顺序排列的字段布局 */
    readonly fields: ReadonlyArray<MaterialUniformFieldLayout>;
    /** 字段名到布局的映射 */
    readonly fieldMap: ReadonlyMap<string, MaterialUniformFieldLayout>;
    /**
     * UBO 缓冲大小（字节），按 16 字节向上取整；空 schema 为 0。
     * WGSL 结构体本身大小由字段自然布局决定，缓冲可大于结构体。
     */
    readonly size: number;
    /** WGSL 结构体对齐（字段最大对齐；空 schema 为 0） */
    readonly alignment: number;
    /** 确定性布局签名，可参与材质 featureKey / 管线缓存标识 */
    readonly signature: string;
}

/**
 * 自定义贴图维度。
 * @group 材质
 */
export type MaterialTextureKind = '2d' | 'cube';

/**
 * 单个自定义贴图槽声明。
 * @group 材质
 */
export interface MaterialTextureDecl {
    /** 贴图维度，默认 `'2d'`。 */
    kind?: MaterialTextureKind;
    /** 贴图资源；缺失时回退引擎默认空纹理。材质不拥有该贴图。 */
    texture?: Nullable<AbstractTexture>;
    /**
     * 可选自定义采样器描述；省略 / null 时使用 group 3 binding 1 的默认共享采样器。
     *
     * @remarks
     * 提供该字段时会占用绑定 {@link MATERIAL_BINDING_SLOT}.CUSTOM_SAMPLER_START + 槽位下标；
     * 含 `compare` 的采样器按 comparison 采样器布局创建。
     * 当前未声明采样器时不会自动读取 `texture.getSampler()`，始终回退 binding 1 默认采样器
     *（自动使用纹理自身采样器为后续可选增强，保持现有冻结契约）。
     */
    sampler?: Nullable<GPUSamplerDescriptor>;
    /**
     * 输入颜色空间元数据（默认 undefined）。
     *
     * @remarks
     * 仅进入布局签名 / featureKey 供上层生成 define 与文档说明；
     * 引擎不会自动对自定义贴图做 sRGB 解码，shader 需自行调用颜色转换函数。
     */
    colorSpace?: COLOR_SPACE;
}

/**
 * 材质自定义贴图 schema：贴图名到声明的映射；键顺序决定固定槽位分配。
 * @group 材质
 */
export type MaterialTextureSchema = Readonly<Record<string, MaterialTextureDecl>>;

/**
 * 材质扩展 / 自定义材质资源 schema。
 * @group 材质
 */
export interface MaterialResourceSchema {
    /** 扩展 / 自定义参数 uniform 声明（写入 binding 8 的独立 UBO） */
    uniforms?: MaterialUniformSchema;
    /** 自定义贴图声明（最多 4 个，写入 binding 9..12） */
    textures?: MaterialTextureSchema;
}

/**
 * 编译后的自定义贴图槽布局。
 * @group 材质
 */
export interface MaterialTextureSlotLayout {
    /** 贴图名（WGSL 标识符） */
    readonly name: string;
    /** 贴图维度 */
    readonly kind: MaterialTextureKind;
    /** 贴图绑定槽位（9..12） */
    readonly binding: number;
    /** 采样器绑定槽位（默认共享采样器 1，或自定义采样器 13..16） */
    readonly samplerBinding: number;
    /** 是否声明了自定义采样器 */
    readonly hasCustomSampler: boolean;
    /** 自定义采样器布局类型（无自定义采样器时为 undefined） */
    readonly samplerType?: GPUSamplerBindingType;
    /** 贴图资源（只读引用，材质不拥有） */
    readonly texture: Nullable<AbstractTexture>;
    /** 自定义采样器描述（归一化副本；无自定义采样器时为 null） */
    readonly samplerDescriptor: Nullable<GPUSamplerDescriptor>;
    /** 颜色空间元数据 */
    readonly colorSpace?: COLOR_SPACE;
}

/**
 * 编译后的材质资源 schema。
 * @group 材质
 */
export interface CompiledMaterialResourceSchema {
    /** 编译后的 uniform 布局 */
    readonly uniforms: MaterialUniformLayout;
    /** 按槽位下标排列的贴图布局 */
    readonly textures: ReadonlyArray<MaterialTextureSlotLayout>;
    /** 贴图名到槽位的映射 */
    readonly textureMap: ReadonlyMap<string, MaterialTextureSlotLayout>;
    /** 确定性资源布局签名（不含贴图资源身份，仅包含 schema 与状态元数据） */
    readonly signature: string;
}

/**
 * 生成材质 uniform WGSL 声明的选项。
 * @group 材质
 */
export interface MaterialUniformWgslOptions {
    /** 生成的 WGSL 结构体名，默认 `MaterialParams`。 */
    structName?: string;
    /** 生成的 uniform 变量名，默认 `materialParams`。 */
    variableName?: string;
    /** 绑定组索引，默认 `MATERIAL_BIND_GROUP_INDEX.MATERIAL`（3）。 */
    bindGroup?: number;
    /** 参数 UBO 绑定槽位，默认 `MATERIAL_BINDING_SLOT.EXTENSION_UBO`（8）。 */
    binding?: number;
}

/**
 * 生成材质资源 WGSL 声明的选项。
 * @group 材质
 */
export interface MaterialResourceWgslOptions extends MaterialUniformWgslOptions {
    /** 是否生成 uniform 声明，默认 true。 */
    includeUniforms?: boolean;
    /** 贴图变量名前缀（默认空字符串）；生成变量名为 `前缀 + 贴图名`。 */
    textureVariablePrefix?: string;
    /** 采样器变量名前缀（默认空字符串）；生成变量名为 `前缀 + 贴图名 + Sampler`。 */
    samplerVariablePrefix?: string;
    /**
     * 非空时在 binding 1 生成默认采样器声明（变量名为该值）。
     *
     * @remarks
     * 内置材质已通过 `common/binding/texture-sampler`（变量名 `textureSampler`）声明 binding 1，
     * 扩展场景应保持默认不生成，避免重复声明。
     */
    defaultSamplerVariableName?: string;
}

interface UniformTypeInfo {
    readonly wgsl: string;
    readonly components: number;
    readonly alignment: number;
    readonly size: number;
    readonly numericKind: 'float' | 'int' | 'uint';
}

const UNIFORM_TYPE_INFO: Record<MaterialUniformType, UniformTypeInfo> = {
    f32: { wgsl: 'f32', components: 1, alignment: 4, size: 4, numericKind: 'float' },
    i32: { wgsl: 'i32', components: 1, alignment: 4, size: 4, numericKind: 'int' },
    u32: { wgsl: 'u32', components: 1, alignment: 4, size: 4, numericKind: 'uint' },
    vec2: { wgsl: 'vec2f', components: 2, alignment: 8, size: 8, numericKind: 'float' },
    vec3: { wgsl: 'vec3f', components: 3, alignment: 16, size: 12, numericKind: 'float' },
    vec4: { wgsl: 'vec4f', components: 4, alignment: 16, size: 16, numericKind: 'float' },
    mat3: { wgsl: 'mat3x3f', components: 9, alignment: 16, size: 48, numericKind: 'float' },
    mat4: { wgsl: 'mat4x4f', components: 16, alignment: 16, size: 64, numericKind: 'float' },
};

const WGSL_IDENTIFIER_RE = /^[A-Za-z_][A-Za-z0-9_]*$/;

const WGSL_RESERVED_WORDS = new Set([
    'alias', 'break', 'case', 'const', 'const_assert', 'continue', 'continuing', 'default',
    'diagnostic', 'discard', 'else', 'enable', 'false', 'fn', 'for', 'if', 'let', 'loop',
    'override', 'requires', 'return', 'struct', 'switch', 'true', 'var', 'while',
    'private', 'read', 'read_write', 'storage', 'uniform', 'workgroup', 'write',
]);

function assertValidWgslIdentifier(name: string, role: string): void {
    if (!WGSL_IDENTIFIER_RE.test(name)) {
        throw new Error(`[MaterialSchema] ${role} "${name}" 不是合法的 WGSL 标识符`);
    }
    if (WGSL_RESERVED_WORDS.has(name)) {
        throw new Error(`[MaterialSchema] ${role} "${name}" 与 WGSL 保留字冲突`);
    }
}

function assertPlainObject(value: unknown, role: string): asserts value is Record<string, unknown> {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        throw new Error(`[MaterialSchema] ${role} 必须是对象`);
    }
}

/**
 * 判断值是否为支持的材质 uniform 类型。
 * @group 材质
 */
export function isMaterialUniformType(value: unknown): value is MaterialUniformType {
    return typeof value === 'string' && Object.prototype.hasOwnProperty.call(UNIFORM_TYPE_INFO, value);
}

/**
 * 获取材质 uniform 类型对应的 WGSL 类型名。
 * @group 材质
 */
export function getMaterialUniformWgslType(type: MaterialUniformType): string {
    return UNIFORM_TYPE_INFO[type].wgsl;
}

/**
 * 获取材质 uniform 类型的分量数量。
 * @group 材质
 */
export function getMaterialUniformComponentCount(type: MaterialUniformType): number {
    return UNIFORM_TYPE_INFO[type].components;
}

function alignUp(value: number, alignment: number): number {
    if (alignment <= 1) return value;
    return Math.ceil(value / alignment) * alignment;
}

function extractComponents(
    input: MaterialUniformInput,
    expected: number,
    fieldName: string,
    type: MaterialUniformType
): number[] {
    let source: ArrayLike<number>;
    if (typeof input === 'number') {
        source = [input];
    } else if (Array.isArray(input) || ArrayBuffer.isView(input)) {
        source = input as ArrayLike<number>;
    } else if (typeof input === 'object' && input !== null && 'elements' in input) {
        source = input.elements;
    } else {
        throw new Error(`[MaterialSchema] 字段 "${fieldName}" 的值格式不支持（应为 number / ArrayLike<number> / { elements }）`);
    }
    if (!source || typeof source.length !== 'number') {
        throw new Error(`[MaterialSchema] 字段 "${fieldName}" 的值缺少可读取的 elements / length`);
    }
    if (source.length !== expected) {
        throw new Error(
            `[MaterialSchema] 字段 "${fieldName}"（${type}）需要 ${expected} 个分量，实际为 ${source.length}`
        );
    }
    const result = new Array<number>(expected);
    for (let i = 0; i < expected; i++) {
        const value = Number(source[i]);
        if (!Number.isFinite(value)) {
            throw new Error(`[MaterialSchema] 字段 "${fieldName}" 第 ${i} 个分量不是有限数字`);
        }
        result[i] = value;
    }
    return result;
}

function normalizeUniformValue(
    input: MaterialUniformInput,
    fieldName: string,
    type: MaterialUniformType
): number | number[] {
    const info = UNIFORM_TYPE_INFO[type];
    if (info.components === 1) {
        if (typeof input !== 'number') {
            throw new Error(`[MaterialSchema] 标量字段 "${fieldName}"（${type}）需要 number 值`);
        }
        if (!Number.isFinite(input)) {
            throw new Error(`[MaterialSchema] 标量字段 "${fieldName}" 不是有限数字`);
        }
        if (info.numericKind === 'int') {
            if (!Number.isInteger(input) || input < -2147483648 || input > 2147483647) {
                throw new Error(`[MaterialSchema] 字段 "${fieldName}"（i32）必须是 [-2147483648, 2147483647] 内的整数`);
            }
        } else if (info.numericKind === 'uint') {
            if (!Number.isInteger(input) || input < 0 || input > 4294967295) {
                throw new Error(`[MaterialSchema] 字段 "${fieldName}"（u32）必须是 [0, 4294967295] 内的整数`);
            }
        }
        return input;
    }
    return extractComponents(input, info.components, fieldName, type);
}

/**
 * 编译材质 uniform schema。
 *
 * @remarks
 * 字段按声明顺序、遵循 WGSL uniform 地址空间对齐规则计算偏移：
 * `f32/i32/u32` 对齐 4；`vec2` 对齐 8；`vec3`/`vec4`/`mat3`/`mat4` 对齐 16；
 * `vec3` 大小 12、`mat3` 大小 48、`mat4` 大小 64。
 * UBO 缓冲大小按 16 字节向上取整；非空 schema 超过 {@link MATERIAL_CUSTOM_UBO_MAX_BYTES} 时抛错。
 *
 * @param schema uniform schema（可省略）
 * @returns 编译后的布局
 * @group 材质
 */
export function compileMaterialUniformSchema(schema: MaterialUniformSchema = {}): MaterialUniformLayout {
    assertPlainObject(schema, 'uniform schema');
    const names = Object.keys(schema);
    const fields: MaterialUniformFieldLayout[] = [];
    const fieldMap = new Map<string, MaterialUniformFieldLayout>();
    let offset = 0;
    let maxAlignment = 0;

    for (const name of names) {
        assertValidWgslIdentifier(name, 'uniform 字段名');
        const decl = (schema as Record<string, unknown>)[name];
        assertPlainObject(decl, `uniform 字段 "${name}" 声明`);
        const type = decl.type;
        if (!isMaterialUniformType(type)) {
            throw new Error(`[MaterialSchema] 字段 "${name}" 使用了不支持的 uniform 类型: ${String(type)}`);
        }
        const info = UNIFORM_TYPE_INFO[type];
        offset = alignUp(offset, info.alignment);
        let defaultValue: number | ReadonlyArray<number> | undefined;
        if (decl.value !== undefined) {
            defaultValue = normalizeUniformValue(decl.value as MaterialUniformInput, name, type);
        }
        const field: MaterialUniformFieldLayout = {
            name,
            type,
            offset,
            size: info.size,
            alignment: info.alignment,
            componentCount: info.components,
            defaultValue,
        };
        fields.push(field);
        fieldMap.set(name, field);
        offset += info.size;
        if (info.alignment > maxAlignment) maxAlignment = info.alignment;
    }

    const size = fields.length === 0 ? 0 : alignUp(offset, 16);
    if (size > MATERIAL_CUSTOM_UBO_MAX_BYTES) {
        throw new Error(
            `[MaterialSchema] uniform 布局大小 ${size}B 超过上限 ${MATERIAL_CUSTOM_UBO_MAX_BYTES}B`
        );
    }

    const signature = fields.length === 0
        ? 'uniform:empty'
        : `uniform:${fields.map(f => `${f.name}:${f.type}@${f.offset}/${f.size}`).join(',')}`;

    return {
        fields,
        fieldMap,
        size,
        alignment: maxAlignment,
        signature,
    };
}

/**
 * 材质 uniform CPU 写入器：按编译后的 WGSL 布局打包字段并生成可写入 `GPUBufferResource` 的字节数据。
 *
 * @remarks
 * 矩阵输入按列主序；`mat3` 每列占 16 字节（第 4 个分量保留填充）。
 * 内部保存完整 CPU 字节数据，材质克隆可直接复制，设备丢失恢复时可整块回放。
 * 未提供默认值的字段初始为 0。
 *
 * 低层 `AbstractMaterial` 子类可组合使用本写入器与 `MaterialBindGroupLayoutBuilder` /
 * `buildMaterialResourceBindGroupLayout` 声明绑定布局，并通过 `initUniformBufferResource()` /
 * `writeUniformBufferData()` 管理对应 UBO 生命周期与设备丢失回放。
 * @group 材质
 */
export class MaterialUniformWriter {
    public readonly layout: MaterialUniformLayout;
    private readonly _data: Uint8Array;
    private readonly _view: DataView;

    /**
     * @param layout 编译后的 uniform 布局
     * @param data 可选初始字节数据（长度必须等于 `layout.size`）；提供时不再应用默认值
     */
    constructor(layout: MaterialUniformLayout, data?: Uint8Array) {
        if (data) {
            if (data.byteLength !== layout.size) {
                throw new Error(
                    `[MaterialSchema] uniform 数据长度 ${data.byteLength}B 与布局大小 ${layout.size}B 不一致`
                );
            }
            this._data = data;
        } else {
            this._data = new Uint8Array(layout.size);
        }
        this.layout = layout;
        this._view = new DataView(this._data.buffer, this._data.byteOffset, this._data.byteLength);
        if (!data) {
            for (const field of layout.fields) {
                if (field.defaultValue !== undefined) {
                    this._writeValue(field, field.defaultValue);
                }
            }
        }
    }

    /** 完整 CPU 字节数据（长度 = `layout.size`），可直接传给 `GPUBufferResource.write`。 */
    public get data(): Uint8Array {
        return this._data;
    }

    /** 字段数量 */
    public get fieldCount(): number {
        return this.layout.fields.length;
    }

    /**
     * 设置字段值。
     * @throws 字段不存在、值格式/分量数量错误、非法数值时抛错
     */
    public set(name: string, value: MaterialUniformInput): this {
        const field = this.layout.fieldMap.get(name);
        if (!field) {
            throw new Error(`[MaterialSchema] uniform 字段 "${name}" 不存在`);
        }
        this._writeValue(field, normalizeUniformValue(value, name, field.type));
        return this;
    }

    /** 批量设置字段值（对每个字段调用 {@link set}）。 */
    public setMany(values: Readonly<Record<string, MaterialUniformInput>>): this {
        for (const name of Object.keys(values)) {
            this.set(name, values[name]);
        }
        return this;
    }

    /**
     * 读取字段当前值。
     * @returns 标量返回 number；向量 / 矩阵返回分量数组（列主序，mat3 返回 9 个分量）
     */
    public get(name: string): number | number[] {
        const field = this.layout.fieldMap.get(name);
        if (!field) {
            throw new Error(`[MaterialSchema] uniform 字段 "${name}" 不存在`);
        }
        return this._readValue(field);
    }

    /** 清零全部字节（不重新应用默认值）。 */
    public clear(): this {
        this._data.fill(0);
        return this;
    }

    /** 复制一份独立写入器（含当前字节数据）。 */
    public clone(): MaterialUniformWriter {
        return new MaterialUniformWriter(this.layout, this._data.slice());
    }

    private _writeValue(field: MaterialUniformFieldLayout, value: number | ReadonlyArray<number>): void {
        const info = UNIFORM_TYPE_INFO[field.type];
        const base = field.offset;
        if (info.components === 1) {
            const scalar = value as number;
            if (info.numericKind === 'float') this._view.setFloat32(base, scalar, true);
            else if (info.numericKind === 'int') this._view.setInt32(base, scalar, true);
            else this._view.setUint32(base, scalar, true);
            return;
        }
        const components = value as ReadonlyArray<number>;
        if (field.type === 'mat3') {
            for (let c = 0; c < 3; c++) {
                for (let r = 0; r < 3; r++) {
                    this._view.setFloat32(base + c * 16 + r * 4, components[c * 3 + r], true);
                }
            }
            return;
        }
        if (field.type === 'mat4') {
            for (let i = 0; i < 16; i++) {
                this._view.setFloat32(base + i * 4, components[i], true);
            }
            return;
        }
        for (let i = 0; i < info.components; i++) {
            this._view.setFloat32(base + i * 4, components[i], true);
        }
    }

    private _readValue(field: MaterialUniformFieldLayout): number | number[] {
        const info = UNIFORM_TYPE_INFO[field.type];
        const base = field.offset;
        if (info.components === 1) {
            if (info.numericKind === 'float') return this._view.getFloat32(base, true);
            if (info.numericKind === 'int') return this._view.getInt32(base, true);
            return this._view.getUint32(base, true);
        }
        if (field.type === 'mat3') {
            const out = new Array<number>(9);
            for (let c = 0; c < 3; c++) {
                for (let r = 0; r < 3; r++) {
                    out[c * 3 + r] = this._view.getFloat32(base + c * 16 + r * 4, true);
                }
            }
            return out;
        }
        const out = new Array<number>(info.components);
        for (let i = 0; i < info.components; i++) {
            out[i] = this._view.getFloat32(base + i * 4, true);
        }
        return out;
    }
}

/**
 * 根据 schema 创建 uniform 写入器（自动按默认值初始化）。
 * @group 材质
 */
export function createMaterialUniformWriter(schema: MaterialUniformSchema = {}): MaterialUniformWriter {
    return new MaterialUniformWriter(compileMaterialUniformSchema(schema));
}

/**
 * 生成材质 uniform 的 WGSL 结构体与 binding 声明。
 *
 * @remarks
 * 空布局返回空字符串。生成声明使用固定 group 3 binding 8（可通过选项覆盖），
 * 结构体字段顺序与偏移遵循 WGSL uniform 布局，与 {@link MaterialUniformWriter} 字节布局一致。
 * @group 材质
 */
export function generateMaterialUniformWgsl(
    layout: MaterialUniformLayout,
    options: MaterialUniformWgslOptions = {}
): string {
    if (layout.fields.length === 0) return '';
    const structName = options.structName ?? 'MaterialParams';
    const variableName = options.variableName ?? 'materialParams';
    const bindGroup = options.bindGroup ?? MATERIAL_BIND_GROUP_INDEX.MATERIAL;
    const binding = options.binding ?? MATERIAL_BINDING_SLOT.EXTENSION_UBO;
    assertValidWgslIdentifier(structName, 'uniform 结构体名');
    assertValidWgslIdentifier(variableName, 'uniform 变量名');
    if (!Number.isInteger(bindGroup) || bindGroup < 0) {
        throw new Error(`[MaterialSchema] 非法 bindGroup: ${bindGroup}`);
    }
    if (!Number.isInteger(binding) || binding < 0) {
        throw new Error(`[MaterialSchema] 非法 uniform binding: ${binding}`);
    }
    const lines = [`struct ${structName} {`];
    for (const field of layout.fields) {
        lines.push(`    ${field.name}: ${getMaterialUniformWgslType(field.type)},`);
    }
    lines.push('};');
    lines.push(`@group(${bindGroup}) @binding(${binding}) var<uniform> ${variableName}: ${structName};`);
    return lines.join('\n');
}

function compileMaterialTextures(textures: MaterialTextureSchema = {}): MaterialTextureSlotLayout[] {
    assertPlainObject(textures, 'texture schema');
    const names = Object.keys(textures);
    if (names.length > MAX_CUSTOM_MATERIAL_TEXTURES) {
        throw new Error(
            `[MaterialSchema] 自定义贴图数量 ${names.length} 超过上限 ${MAX_CUSTOM_MATERIAL_TEXTURES}`
        );
    }
    const slots: MaterialTextureSlotLayout[] = [];
    for (let i = 0; i < names.length; i++) {
        const name = names[i];
        assertValidWgslIdentifier(name, '贴图名');
        const decl = (textures as Record<string, unknown>)[name];
        assertPlainObject(decl, `贴图 "${name}" 声明`);
        const kind = (decl.kind ?? '2d') as MaterialTextureKind;
        if (kind !== '2d' && kind !== 'cube') {
            throw new Error(`[MaterialSchema] 贴图 "${name}" 使用了不支持的维度: ${String(kind)}`);
        }
        const texture = (decl.texture ?? null) as Nullable<AbstractTexture>;
        if (texture !== null && (typeof texture !== 'object' || typeof texture.getView !== 'function')) {
            throw new Error(`[MaterialSchema] 贴图 "${name}" 的 texture 不是可用的 AbstractTexture`);
        }
        const rawSampler = decl.sampler ?? null;
        if (rawSampler !== null) {
            assertPlainObject(rawSampler, `贴图 "${name}" 的 sampler 描述`);
        }
        const samplerDescriptor = rawSampler === null
            ? null
            : { ...(rawSampler as GPUSamplerDescriptor) };
        const samplerType: GPUSamplerBindingType | undefined = samplerDescriptor === null
            ? undefined
            : (samplerDescriptor.compare ? 'comparison' : 'filtering');
        const colorSpace = decl.colorSpace as COLOR_SPACE | undefined;
        if (colorSpace !== undefined && !isColorSpace(colorSpace)) {
            throw new Error(`[MaterialSchema] 贴图 "${name}" 使用了不支持的颜色空间: ${String(colorSpace)}`);
        }
        const hasCustomSampler = samplerDescriptor !== null;
        slots.push({
            name,
            kind,
            binding: MATERIAL_BINDING_SLOT.CUSTOM_TEXTURE_START + i,
            samplerBinding: hasCustomSampler
                ? MATERIAL_BINDING_SLOT.CUSTOM_SAMPLER_START + i
                : MATERIAL_BINDING_SLOT.DEFAULT_SAMPLER,
            hasCustomSampler,
            samplerType,
            texture,
            samplerDescriptor,
            colorSpace,
        });
    }
    return slots;
}

/**
 * 编译材质扩展 / 自定义材质的资源 schema（uniform 布局 + 贴图 / 采样器槽位）。
 *
 * @remarks
 * - uniform 布局按 WGSL uniform 地址空间规则计算；
 * - 贴图按声明顺序占据 group 3 binding 9..12；声明自定义采样器的贴图占据对应位
 *   binding 13..16，否则使用默认共享采样器 binding 1；
 * - 贴图颜色空间 / 采样器类型进入返回的 `signature`，可用于 featureKey；
 * - 贴图对象本身只作为资源引用保存，不拥有其生命周期。
 * @group 材质
 */
export function compileMaterialResourceSchema(
    schema: MaterialResourceSchema = {}
): CompiledMaterialResourceSchema {
    const uniformsInput = (schema as MaterialResourceSchema).uniforms;
    const texturesInput = (schema as MaterialResourceSchema).textures;
    assertPlainObject(schema, 'material resource schema');
    const uniforms = compileMaterialUniformSchema(uniformsInput);
    const textures = compileMaterialTextures(texturesInput);
    const textureMap = new Map<string, MaterialTextureSlotLayout>();
    for (const slot of textures) {
        textureMap.set(slot.name, slot);
    }
    const textureSignature = textures.length === 0
        ? 'textures:none'
        : `textures:${textures.map(slot =>
            `${slot.name}:${slot.kind}:${slot.binding}:${slot.samplerBinding}:${slot.hasCustomSampler ? slot.samplerType : '-'}:${slot.colorSpace ?? '-'}`
        ).join(',')}`;
    return {
        uniforms,
        textures,
        textureMap,
        signature: `${uniforms.signature}|${textureSignature}`,
    };
}

/**
 * 生成材质扩展 / 自定义材质资源的 WGSL 声明（uniform + 自定义贴图 / 采样器）。
 *
 * @remarks
 * - uniform 声明见 {@link generateMaterialUniformWgsl}（无字段时不生成）；
 * - 每个贴图生成变量 `prefix + 贴图名`，自定义采样器生成变量 `prefix + 贴图名 + Sampler`；
 * - 未声明自定义采样器的贴图使用 group 3 binding 1 默认采样器：内置材质可通过
 *   `common/binding/texture-sampler` 使用 `textureSampler`；自定义材质可设置
 *   `defaultSamplerVariableName` 生成 binding 1 声明，或自行 include 同名 chunk；
 * - 生成的变量名冲突时抛错。
 * @group 材质
 */
export function generateMaterialResourceWgsl(
    compiled: CompiledMaterialResourceSchema,
    options: MaterialResourceWgslOptions = {}
): string {
    const bindGroup = options.bindGroup ?? MATERIAL_BIND_GROUP_INDEX.MATERIAL;
    const blocks: string[] = [];
    const usedVariables = new Set<string>();

    if (options.includeUniforms !== false && compiled.uniforms.fields.length > 0) {
        const uniformWgsl = generateMaterialUniformWgsl(compiled.uniforms, options);
        blocks.push(uniformWgsl);
        const uniformName = options.variableName ?? 'materialParams';
        usedVariables.add(uniformName);
    }

    if (options.defaultSamplerVariableName) {
        const samplerName = options.defaultSamplerVariableName;
        assertValidWgslIdentifier(samplerName, '默认采样器变量名');
        if (usedVariables.has(samplerName)) {
            throw new Error(`[MaterialSchema] 默认采样器变量名 "${samplerName}" 与其它绑定变量冲突`);
        }
        usedVariables.add(samplerName);
        blocks.push(
            `@group(${bindGroup}) @binding(${MATERIAL_BINDING_SLOT.DEFAULT_SAMPLER}) var ${samplerName}: sampler;`
        );
    }

    const texturePrefix = options.textureVariablePrefix ?? '';
    const samplerPrefix = options.samplerVariablePrefix ?? '';
    const textureBlocks: string[] = [];
    const samplerBlocks: string[] = [];

    for (const slot of compiled.textures) {
        const textureVar = `${texturePrefix}${slot.name}`;
        assertValidWgslIdentifier(textureVar, '贴图变量名');
        if (usedVariables.has(textureVar)) {
            throw new Error(`[MaterialSchema] 贴图变量名 "${textureVar}" 冲突`);
        }
        usedVariables.add(textureVar);
        const wgslTextureType = slot.kind === 'cube' ? 'texture_cube<f32>' : 'texture_2d<f32>';
        textureBlocks.push(
            `@group(${bindGroup}) @binding(${slot.binding}) var ${textureVar}: ${wgslTextureType};`
        );
        if (slot.hasCustomSampler) {
            const samplerVar = `${samplerPrefix}${slot.name}Sampler`;
            assertValidWgslIdentifier(samplerVar, '采样器变量名');
            if (usedVariables.has(samplerVar)) {
                throw new Error(`[MaterialSchema] 采样器变量名 "${samplerVar}" 冲突`);
            }
            usedVariables.add(samplerVar);
            samplerBlocks.push(
                `@group(${bindGroup}) @binding(${slot.samplerBinding}) var ${samplerVar}: sampler;`
            );
        }
    }

    if (textureBlocks.length > 0) blocks.push(textureBlocks.join('\n'));
    if (samplerBlocks.length > 0) blocks.push(samplerBlocks.join('\n'));
    return blocks.join('\n\n');
}
