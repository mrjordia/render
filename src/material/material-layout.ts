import {
    BUFFER_TYPE,
    MATERIAL_BINDING_SLOT,
    MATERIAL_BIND_RESOURCE_KIND,
    MAX_CUSTOM_MATERIAL_SAMPLERS,
    MAX_CUSTOM_MATERIAL_TEXTURES,
    SAMPLE_TYPE,
    VIEW_DIMENSION,
} from '../constant';
import { getGPUDevice } from '../core/gpu-device-provider';
import { GPUBindGroupLayoutResource } from '../core/resource/gpu-bind-group-layout-resource';
import { GPUSamplerResource } from '../core/resource/gpu-sampler-resource';
import { ResourceManager } from '../core/resource/resource-manager';
import { DefaultValue } from '../default-value';
import type { AbstractTexture } from '../texture/abstract-texture';
import type {
    CompiledMaterialResourceSchema,
    MaterialTextureDecl,
} from './material-schema';

/**
 * 材质绑定布局项（显式 binding 编号）。
 * @group 材质
 */
export interface MaterialBindingLayoutItem {
    /** group 3 内的 binding 编号（须符合冻结槽位契约） */
    readonly binding: number;
    /** 资源类型 */
    readonly kind: MATERIAL_BIND_RESOURCE_KIND;
    /** 可见阶段 */
    readonly visibility: GPUShaderStageFlags;
    /** 贴图纹理视图维度（仅贴图类型有效；2D 默认 `TWO_D`，cube 默认 `CUBE`） */
    readonly viewDimension?: VIEW_DIMENSION;
    /** 贴图采样类型（仅贴图类型有效；省略时布局不显式声明） */
    readonly sampleType?: GPUTextureSampleType;
    /** 采样器类型（仅采样器类型有效；省略时与旧内置材质一致使用默认 `{}`） */
    readonly samplerType?: GPUSamplerBindingType;
}

function expectedKindForSlot(binding: number): MATERIAL_BIND_RESOURCE_KIND | readonly MATERIAL_BIND_RESOURCE_KIND[] {
    if (binding === MATERIAL_BINDING_SLOT.MATERIAL_UBO || binding === MATERIAL_BINDING_SLOT.EXTENSION_UBO) {
        return MATERIAL_BIND_RESOURCE_KIND.UBO;
    }
    if (binding === MATERIAL_BINDING_SLOT.DEFAULT_SAMPLER) {
        return MATERIAL_BIND_RESOURCE_KIND.SAMPLER;
    }
    if (binding >= MATERIAL_BINDING_SLOT.BUILTIN_TEXTURE_START && binding <= MATERIAL_BINDING_SLOT.BUILTIN_TEXTURE_END) {
        return [MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D, MATERIAL_BIND_RESOURCE_KIND.TEXTURE_CUBE];
    }
    const customTextureEnd = MATERIAL_BINDING_SLOT.CUSTOM_TEXTURE_START + MAX_CUSTOM_MATERIAL_TEXTURES - 1;
    if (binding >= MATERIAL_BINDING_SLOT.CUSTOM_TEXTURE_START && binding <= customTextureEnd) {
        return [MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D, MATERIAL_BIND_RESOURCE_KIND.TEXTURE_CUBE];
    }
    const customSamplerEnd = MATERIAL_BINDING_SLOT.CUSTOM_SAMPLER_START + MAX_CUSTOM_MATERIAL_SAMPLERS - 1;
    if (binding >= MATERIAL_BINDING_SLOT.CUSTOM_SAMPLER_START && binding <= customSamplerEnd) {
        return MATERIAL_BIND_RESOURCE_KIND.SAMPLER;
    }
    if (binding >= MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_START && binding <= MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_END) {
        return MATERIAL_BIND_RESOURCE_KIND.SAMPLER;
    }
    if (binding === MATERIAL_BINDING_SLOT.BUILTIN_TEXTURE_EMISSIVE) {
        return MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D;
    }
    if (binding === MATERIAL_BINDING_SLOT.BUILTIN_SAMPLER_EMISSIVE) {
        return MATERIAL_BIND_RESOURCE_KIND.SAMPLER;
    }
    throw new Error(`[MaterialLayout] binding ${binding} 不在冻结槽位契约范围内（允许 0..${MATERIAL_BINDING_SLOT.RESERVED_START - 1}）`);
}

function assertValidMaterialBindingItem(item: MaterialBindingLayoutItem): void {
    if (!Number.isInteger(item.binding) || item.binding < 0 || item.binding >= MATERIAL_BINDING_SLOT.RESERVED_START) {
        throw new Error(`[MaterialLayout] 非法 binding 槽位: ${item.binding}`);
    }
    const expected = expectedKindForSlot(item.binding);
    const expectedList = Array.isArray(expected) ? expected : [expected];
    if (expectedList.indexOf(item.kind) === -1) {
        throw new Error(
            `[MaterialLayout] binding ${item.binding} 需要 ${expectedList.join(' / ')}，实际为 ${item.kind}`
        );
    }
    if (!item.visibility || !Number.isInteger(item.visibility)) {
        throw new Error(`[MaterialLayout] binding ${item.binding} 的 visibility 非法: ${String(item.visibility)}`);
    }
    if (item.kind === MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D || item.kind === MATERIAL_BIND_RESOURCE_KIND.TEXTURE_CUBE) {
        const expectedDimension = item.kind === MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D
            ? VIEW_DIMENSION.TWO_D
            : VIEW_DIMENSION.CUBE;
        if (item.viewDimension !== undefined && item.viewDimension !== expectedDimension) {
            throw new Error(
                `[MaterialLayout] binding ${item.binding} 的贴图类型 ${item.kind} 与 viewDimension ${item.viewDimension} 不一致`
            );
        }
    }
}

function createBindGroupLayoutEntry(item: MaterialBindingLayoutItem): GPUBindGroupLayoutEntry {
    switch (item.kind) {
        case MATERIAL_BIND_RESOURCE_KIND.UBO:
            return {
                binding: item.binding,
                visibility: item.visibility,
                buffer: { type: BUFFER_TYPE.UNIFORM },
            };
        case MATERIAL_BIND_RESOURCE_KIND.SAMPLER:
            return {
                binding: item.binding,
                visibility: item.visibility,
                sampler: item.samplerType ? { type: item.samplerType } : {},
            };
        case MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D:
        case MATERIAL_BIND_RESOURCE_KIND.TEXTURE_CUBE: {
            const textureLayout: GPUTextureBindingLayout = {
                viewDimension: item.kind === MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D
                    ? VIEW_DIMENSION.TWO_D
                    : VIEW_DIMENSION.CUBE,
            };
            if (item.sampleType !== undefined) {
                textureLayout.sampleType = item.sampleType;
            }
            return {
                binding: item.binding,
                visibility: item.visibility,
                texture: textureLayout,
            };
        }
    }
}

function createItemSignature(item: MaterialBindingLayoutItem): string {
    switch (item.kind) {
        case MATERIAL_BIND_RESOURCE_KIND.UBO:
            return `${item.binding}:ubo:${item.visibility}`;
        case MATERIAL_BIND_RESOURCE_KIND.SAMPLER:
            return `${item.binding}:sampler:${item.visibility}:${item.samplerType ?? 'default'}`;
        case MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D:
        case MATERIAL_BIND_RESOURCE_KIND.TEXTURE_CUBE:
            return `${item.binding}:tex:${item.kind}:${item.visibility}:${item.sampleType ?? 'default'}`;
    }
}

/**
 * 编译后的材质绑定布局：包含确定的 layout descriptor、布局签名和绑定项校验。
 * @group 材质
 */
export class MaterialBindGroupLayout {
    /** 按 binding 升序排列的绑定项 */
    public readonly items: ReadonlyArray<MaterialBindingLayoutItem>;
    /** 可直接用于创建 `GPUBindGroupLayoutResource` 的描述符 */
    public readonly descriptor: GPUBindGroupLayoutDescriptor;
    /** 确定性布局签名（用于管线 / 布局共享缓存键；不含 label） */
    public readonly signature: string;
    /** 自定义贴图槽数量 */
    public readonly textureCount: number;
    /** 采样器槽数量（含默认共享采样器） */
    public readonly samplerCount: number;

    constructor(items: ReadonlyArray<MaterialBindingLayoutItem>, label = 'MaterialBindGroupLayout') {
        const sorted = Array.from(items).sort((a, b) => a.binding - b.binding);
        const seen = new Set<number>();
        let textureCount = 0;
        let samplerCount = 0;
        for (const item of sorted) {
            assertValidMaterialBindingItem(item);
            if (seen.has(item.binding)) {
                throw new Error(`[MaterialLayout] binding ${item.binding} 重复声明`);
            }
            seen.add(item.binding);
            if (item.kind === MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D || item.kind === MATERIAL_BIND_RESOURCE_KIND.TEXTURE_CUBE) {
                textureCount++;
            } else if (item.kind === MATERIAL_BIND_RESOURCE_KIND.SAMPLER) {
                samplerCount++;
            }
        }
        this.items = sorted.map(item => ({ ...item }));
        this.descriptor = {
            label,
            entries: this.items.map(createBindGroupLayoutEntry),
        };
        this.signature = `mbl:${this.items.map(createItemSignature).join(';')}`;
        this.textureCount = textureCount;
        this.samplerCount = samplerCount;
    }

    /**
     * 按布局项顺序解析绑定资源，生成 `GPUBindGroupEntry` 数组。
     * @param resources binding 编号到 GPU 资源的映射；缺少任一槽位时抛错
     */
    public createEntries(resources: ReadonlyMap<number, GPUBindingResource>): GPUBindGroupEntry[] {
        return this.items.map(item => {
            const resource = resources.get(item.binding);
            if (resource === undefined || resource === null) {
                throw new Error(`[MaterialLayout] 缺少 binding ${item.binding}（${item.kind}）的绑定资源`);
            }
            return { binding: item.binding, resource };
        });
    }

    /** 使用现有 GPU 设备创建 `GPUBindGroup`（调用方负责确保资源与设备状态一致） */
    public createBindGroup(
        layout: GPUBindGroupLayout,
        resources: ReadonlyMap<number, GPUBindingResource>,
        label = 'MaterialBindGroup'
    ): GPUBindGroup {
        return getGPUDevice().createBindGroup({
            label,
            layout,
            entries: this.createEntries(resources),
        });
    }
}

interface SharedMaterialLayoutEntry {
    readonly layout: MaterialBindGroupLayout;
    readonly resource: GPUBindGroupLayoutResource;
    refCount: number;
}

/**
 * 共享材质绑定布局缓存：按 {@link MaterialBindGroupLayout}.signature 复用
 * `GPUBindGroupLayoutResource`，避免同 schema 多材质实例重复创建布局与管线。
 *
 * @remarks
 * - 通过引用计数管理生命周期：材质首次使用共享布局时 `acquire`，失效 / 销毁时 `release`；
 *   引用计数归零才释放 GPU 资源；
 * - 注册到 {@link ResourceManager}，设备丢失恢复时由资源管理器统一 `recreate()`；
 * - 共享布局要求所有使用相同签名的材质在 `setBindGroupEntries` 中按相同 binding 槽位提供资源；
 * - 引擎销毁时应调用 {@link clear} 释放缓存（旧资源由 ResourceManager 同步销毁）。
 * @group 材质
 */
export class SharedMaterialLayoutCache {
    private static _instance: SharedMaterialLayoutCache | null = null;

    /** 全局单例（懒创建）。 */
    public static get instance(): SharedMaterialLayoutCache {
        if (!this._instance) this._instance = new SharedMaterialLayoutCache();
        return this._instance;
    }

    private readonly _entries = new Map<string, SharedMaterialLayoutEntry>();

    private constructor() { }

    /** 当前缓存的共享布局数量（诊断用）。 */
    public get size(): number {
        return this._entries.size;
    }

    /** 查询某布局签名当前的引用计数（不存在返回 0）。 */
    public getRefCount(signature: string): number {
        return this._entries.get(signature)?.refCount ?? 0;
    }

    /**
     * 获取或创建共享布局资源并增加引用计数。
     * @param layout 编译后的材质绑定布局
     * @returns 共享的 `GPUBindGroupLayoutResource`
     */
    public acquire(layout: MaterialBindGroupLayout): GPUBindGroupLayoutResource {
        const existing = this._entries.get(layout.signature);
        if (existing && !existing.resource.destroyed) {
            existing.refCount++;
            return existing.resource;
        }
        if (existing) {
            ResourceManager.instance.unregister(existing.resource);
            this._entries.delete(layout.signature);
        }
        const resource = new GPUBindGroupLayoutResource(layout.descriptor);
        this._entries.set(layout.signature, { layout, resource, refCount: 1 });
        return resource;
    }

    /**
     * 减少引用计数；归零时释放并移除共享布局资源。
     * @param signature 布局签名（{@link MaterialBindGroupLayout}.signature）
     */
    public release(signature: string): void {
        const entry = this._entries.get(signature);
        if (!entry) return;
        entry.refCount--;
        if (entry.refCount <= 0) {
            this._entries.delete(signature);
            ResourceManager.instance.release(entry.resource);
        }
    }

    /** 释放全部共享布局资源并清空缓存（引擎销毁时调用）。 */
    public clear(): void {
        for (const entry of this._entries.values()) {
            ResourceManager.instance.release(entry.resource);
        }
        this._entries.clear();
    }
}

/**
 * 材质绑定布局构造器：支持显式 binding 编号、冻结槽位校验与重复检测。
 *
 * @remarks
 * 每个 binding 槽位只能声明一次；槽位类型必须匹配冻结契约：
 * `0`/`8` 为 UBO，`1`/`13..16`/`17..22`/`24` 为采样器，`2..7`/`9..12`/`23` 为贴图。
 * 构建结果按 binding 升序排列并生成确定性签名。
 *
 * 该构造器与 {@link buildMaterialResourceBindGroupLayout}、{@link addMaterialResourceLayoutItems}、
 * {@link resolveMaterialTextureView}、{@link resolveMaterialDefaultSampler}、{@link createMaterialSamplerResource}
 * 一起作为低层材质子类（`AbstractMaterial` / `AbstractMeshMaterial`）的稳定扩展辅助，
 * 避免在自定义材质中复制 binding 编号与资源回退逻辑。
 * @group 材质
 */
export class MaterialBindGroupLayoutBuilder {
    private readonly _items: MaterialBindingLayoutItem[] = [];
    private readonly _bindings = new Set<number>();
    private readonly _label: string;

    constructor(label = 'MaterialBindGroupLayout') {
        this._label = label;
    }

    /** 当前已添加的绑定项（副本） */
    public get items(): ReadonlyArray<MaterialBindingLayoutItem> {
        return this._items.map(item => ({ ...item }));
    }

    /** 添加一个绑定项。 */
    public add(item: MaterialBindingLayoutItem): this {
        assertValidMaterialBindingItem(item);
        if (this._bindings.has(item.binding)) {
            throw new Error(`[MaterialLayout] binding ${item.binding} 重复声明`);
        }
        this._bindings.add(item.binding);
        this._items.push({ ...item });
        return this;
    }

    /** 添加 uniform buffer 槽位。 */
    public addUniformBuffer(binding: number, visibility: GPUShaderStageFlags): this {
        return this.add({
            binding,
            kind: MATERIAL_BIND_RESOURCE_KIND.UBO,
            visibility,
        });
    }

    /** 添加采样器槽位。 */
    public addSampler(binding: number, visibility: GPUShaderStageFlags, samplerType?: GPUSamplerBindingType): this {
        return this.add({
            binding,
            kind: MATERIAL_BIND_RESOURCE_KIND.SAMPLER,
            visibility,
            samplerType,
        });
    }

    /** 添加贴图槽位。 */
    public addTexture(
        binding: number,
        visibility: GPUShaderStageFlags,
        options: {
            viewDimension?: VIEW_DIMENSION;
            sampleType?: GPUTextureSampleType;
        } = {}
    ): this {
        const viewDimension = options.viewDimension ?? VIEW_DIMENSION.TWO_D;
        const kind = viewDimension === VIEW_DIMENSION.CUBE
            ? MATERIAL_BIND_RESOURCE_KIND.TEXTURE_CUBE
            : MATERIAL_BIND_RESOURCE_KIND.TEXTURE_2D;
        return this.add({
            binding,
            kind,
            visibility,
            viewDimension,
            sampleType: options.sampleType,
        });
    }

    /** 编译为不可变布局对象。 */
    public build(): MaterialBindGroupLayout {
        return new MaterialBindGroupLayout(this._items, this._label);
    }
}

/**
 * 将编译后的扩展 / 自定义资源 schema 追加到材质绑定布局构造器。
 *
 * @param builder 目标构造器（可先加入内置材质槽位，再追加扩展资源）
 * @param compiled 编译后的资源 schema
 * @param options 可见性与是否包含默认采样器控制
 * @returns 传入的构造器（便于链式调用）
 * @group 材质
 */
export function addMaterialResourceLayoutItems(
    builder: MaterialBindGroupLayoutBuilder,
    compiled: CompiledMaterialResourceSchema,
    options: MaterialResourceLayoutOptions = {}
): MaterialBindGroupLayoutBuilder {
    const uniformVisibility = options.uniformVisibility ?? (GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT);
    const textureVisibility = options.textureVisibility ?? GPUShaderStage.FRAGMENT;
    const samplerVisibility = options.samplerVisibility ?? GPUShaderStage.FRAGMENT;

    if (options.includeDefaultSampler) {
        builder.addSampler(
            MATERIAL_BINDING_SLOT.DEFAULT_SAMPLER,
            options.defaultSamplerVisibility ?? samplerVisibility
        );
    }
    if (compiled.uniforms.fields.length > 0) {
        builder.addUniformBuffer(MATERIAL_BINDING_SLOT.EXTENSION_UBO, uniformVisibility);
    }
    for (const slot of compiled.textures) {
        builder.addTexture(slot.binding, textureVisibility, {
            viewDimension: slot.kind === 'cube' ? VIEW_DIMENSION.CUBE : VIEW_DIMENSION.TWO_D,
            sampleType: SAMPLE_TYPE.FLOAT,
        });
        if (slot.hasCustomSampler) {
            builder.addSampler(slot.samplerBinding, samplerVisibility, slot.samplerType);
        }
    }
    return builder;
}

/**
 * 编译扩展 / 自定义资源 schema 对应的独立绑定布局（不包含内置材质槽位 0..7）。
 *
 * @remarks
 * 仅当 `includeDefaultSampler` 为 true 时声明 binding 1 默认采样器；
 * 内置材质已存在 binding 1，扩展场景追加时请使用 {@link addMaterialResourceLayoutItems}。
 * @group 材质
 */
export function buildMaterialResourceBindGroupLayout(
    compiled: CompiledMaterialResourceSchema,
    options: MaterialResourceLayoutOptions = {}
): MaterialBindGroupLayout {
    const builder = new MaterialBindGroupLayoutBuilder(options.label);
    addMaterialResourceLayoutItems(builder, compiled, options);
    return builder.build();
}

/**
 * 扩展 / 自定义资源布局的可见性选项。
 * @group 材质
 */
export interface MaterialResourceLayoutOptions {
    /** binding 8 参数 UBO 可见阶段，默认 VERTEX | FRAGMENT。 */
    uniformVisibility?: GPUShaderStageFlags;
    /** 自定义贴图槽可见阶段，默认 FRAGMENT。 */
    textureVisibility?: GPUShaderStageFlags;
    /** 自定义采样器槽可见阶段，默认 FRAGMENT。 */
    samplerVisibility?: GPUShaderStageFlags;
    /** 是否声明 binding 1 默认共享采样器，默认 false。 */
    includeDefaultSampler?: boolean;
    /** binding 1 默认采样器可见阶段；省略时与 `samplerVisibility` 一致。 */
    defaultSamplerVisibility?: GPUShaderStageFlags;
    /** layout label（不参与签名） */
    label?: string;
}

/**
 * 解析贴图槽位对应的 GPU 纹理视图；贴图缺失时回退默认空纹理。
 *
 * @param decl 贴图声明（仅读取 `kind` / `texture`）
 * @returns 可直接放入 `GPUBindGroupEntry` 的纹理视图
 * @group 材质
 */
export function resolveMaterialTextureView(decl: Pick<MaterialTextureDecl, 'kind' | 'texture'>): GPUTextureView {
    const texture = decl.texture ?? null;
    if (texture) {
        return texture.getView();
    }
    return decl.kind === 'cube'
        ? DefaultValue.emptyCubeTexture.getView()
        : DefaultValue.emptyTexture.getView();
}

/**
 * 获取材质默认共享采样器（group 3 binding 1，回退资源）。
 * @group 材质
 */
export function resolveMaterialDefaultSampler(): GPUSampler {
    return DefaultValue.sampler;
}

/**
 * 解析贴图槽对应的采样器：有贴图时使用贴图自身采样参数对应的共享 `GPUSampler`，
 * 贴图缺失时回退到 {@link resolveMaterialDefaultSampler}。
 *
 * @param texture 贴图引用（可为空）
 * @returns 可用于材质 bind group 的 `GPUSampler`
 * @group 材质
 */
export function resolveMaterialTextureSampler(texture: AbstractTexture | null | undefined): GPUSampler {
    return texture ? texture.getSampler() : resolveMaterialDefaultSampler();
}

/**
 * 创建材质自定义采样器 GPU 资源（按描述符创建，自动注册到 ResourceManager 以支持设备丢失恢复）。
 *
 * @remarks
 * 资源所有权归调用方：不再使用时需调用 `ResourceManager.instance.release(resource)`。
 * @group 材质
 */
export function createMaterialSamplerResource(descriptor: GPUSamplerDescriptor): GPUSamplerResource {
    return new GPUSamplerResource({ ...descriptor });
}
