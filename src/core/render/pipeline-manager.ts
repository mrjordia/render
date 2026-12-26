import { AbstractMaterial } from "../../material/abstract-material";
import { AbstractMeshMaterial } from "../../material/abstract-mesh-material";
import { ViewportDepthOptions } from "../viewport";
import { BLEND_MODE, CULL_MODE, MESH_MATERIAL_SIDE, TEXTURE_FORMAT, TOPOLOGY } from "../../constant";
import { GPURenderPipelineResource } from "../resource/gpu-render-pipeline-resource";
import { ResourceManager } from "../resource/resource-manager";
import { GPUPipelineLayoutResource } from "../resource/gpu-pipeline-layout-resource";
import { getGPUDevice } from '../gpu-device-provider';
import { RenderableGeometry } from "../../geometry/renderable-geometry";
import { resolveStencilState, toGPUStencilFace } from "./stencil-state";
import { DEFAULT_MATERIAL_SHADER_CONTEXT, MaterialShaderContext } from "../../material/material-shader-context";

/**
 * 材质混合模式 → WebGPU blend state。
 * 纯函数暴露给单测，避免为验证混合因子而构造模拟 GPU 管线。
 */
export function resolveBlendState(mode: BLEND_MODE): GPUBlendState {
    switch (mode) {
        case BLEND_MODE.ADDITIVE:
            return {
                color: { srcFactor: 'one', dstFactor: 'one', operation: 'add' },
                alpha: { srcFactor: 'one', dstFactor: 'one', operation: 'add' },
            };
        case BLEND_MODE.PREMULTIPLIED:
            return {
                color: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha', operation: 'add' },
                alpha: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha', operation: 'add' },
            };
        default:
            return {
                color: { srcFactor: 'src-alpha', dstFactor: 'one-minus-src-alpha', operation: 'add' },
                alpha: { srcFactor: 'one', dstFactor: 'one-minus-src-alpha', operation: 'add' },
            };
    }
}

/**
 * 颜色写掩码：`colorWrite = false` 时输出 writeMask 0（只写深度/模板）。
 * 纯函数暴露给单测，避免构造模拟 GPU 管线。
 */
export function resolveColorWriteMask(material: AbstractMaterial): number {
    return material.colorWrite ? 0xF : 0x0;
}

/**
 * 解析材质面剔除模式；`flipWinding = true` 时交换前 / 背面剔除方向。
 *
 * @param material 材质（读取 `side`）
 * @param flipWinding 是否翻转裁剪方向（镜像捕获视图使用）
 * @returns WebGPU 剔除模式
 * @group 渲染管
 */
export function resolveCullMode(material: AbstractMaterial, flipWinding = false): GPUCullMode {
    const mat = material as AbstractMeshMaterial;
    let cullMode: GPUCullMode = mat.side === MESH_MATERIAL_SIDE.FRONT
        ? CULL_MODE.BACK
        : mat.side === MESH_MATERIAL_SIDE.BACK
            ? CULL_MODE.FRONT
            : CULL_MODE.NONE;
    if (flipWinding) {
        if (cullMode === CULL_MODE.BACK) cullMode = CULL_MODE.FRONT;
        else if (cullMode === CULL_MODE.FRONT) cullMode = CULL_MODE.BACK;
    }
    return cullMode;
}

/**
 * 深度/模板状态：把材质级覆盖与视口默认值合成为管线 `depthStencil` 状态。
 *
 * - `depthWriteEnabled` / `depthCompare`：材质覆盖优先，否则沿用视口；
 * - 模板：由 `material.stencilMode` 解析（语义化，变体数量有界）；
 * - 模板参考值是动态状态（`RenderPassEncoder.setStencilReference`），不在管线里。
 * @param material 材质
 * @param depthOpts 深度状态默认值
 * @param depthFormat 深度附件格式，默认同主视口 `depth24plus-stencil8`
 * @returns 管线深度 / 模板状态
 */
export function resolveDepthStencilState(
    material: AbstractMaterial,
    depthOpts: ViewportDepthOptions,
    depthFormat: GPUTextureFormat = TEXTURE_FORMAT.DEPTH_24_PLUS_STENCIL_18
): GPUDepthStencilState {
    const state: GPUDepthStencilState = {
        format: depthFormat,
        depthWriteEnabled: material.depthWriteEnabled ?? depthOpts.depthWriteEnabled,
        depthCompare: (material.depthCompare ?? depthOpts.depthCompare) as unknown as GPUCompareFunction,
    };
    if (depthFormat.includes('stencil')) {
        const stencil = resolveStencilState(material.stencilMode);
        state.stencilFront = toGPUStencilFace(stencil.front);
        state.stencilBack = toGPUStencilFace(stencil.back);
        state.stencilReadMask = stencil.readMask;
        state.stencilWriteMask = stencil.writeMask;
    }
    return state;
}

/**
 * 管线创建失败诊断信息。
 * @group 渲染管
 */
export interface PipelineCreationDiagnostic {
    /** 材质 id */
    materialId: string;
    /** 材质名称 */
    materialName: string;
    /** 材质类名 */
    materialType: string;
    /** 材质版本号（对应 `AbstractMaterial.version`） */
    materialVersion: number;
    /** 材质特征签名 */
    featureKey: string;
    /** `getShaderDefines` 返回的 define 列表 */
    defines: string[];
    /** 渲染目标格式 */
    format: GPUTextureFormat;
    /** 多重采样数 */
    sampleCount: number;
    /** 生效的深度写开关 */
    depthWriteEnabled: boolean;
    /** 生效的深度比较 */
    depthCompare: string;
    /** 是否启用混合 */
    blend: boolean;
    /** 管线缓存键 */
    pipelineKey: string;
    /** 最终生成的 WGSL 源码（用于诊断；可能为空） */
    shaderCode: string;
    /** 捕获到的异常 */
    error: unknown;
}

/**
 * 管线管理器：按描述符缓存并按需创建 `GPURenderPipeline` / `GPUComputePipeline`。
 *
 * @remarks
 * 缓存键包含几何布局签名、材质 id / `featureKey`、混合 / 深度状态（含深度附件格式）、颜色格式、采样数、
 * 颜色管理上下文与各 bind group layout 标识。材质作者契约：任何影响 WGSL 变体、顶点布局需求
 * 或管线状态的变化都必须进入 `featureKey`（或通过材质修订号进入缓存键）并能在变化后重建管线；
 * 仅写入 uniform 的数值不得进入 `featureKey`。
 *
 * 失效与共享约定：
 * - 非共享材质（`sharedPipelineKey === null`）的缓存键包含 `material.version` 与 `featureKey`；
 *   `needsUpdate()` / 特征变化后的下一次绘制会回收该材质旧管线并重建；
 * - 共享管线材质（`sharedPipelineKey !== null`）按共享程序键 + 共享布局签名缓存，
 *   不按 `material.id` / `version` 分桶；
 * - 创建失败会按缓存键记录失败状态并只输出一次可读诊断（可通过 `logShaderCode` 附加最终 WGSL），
 *   同一键在材质失效 / 版本变化前不会重复尝试或刷屏。
 * @group 渲染管
 */
export class PipelineManager {
  private _cache = new Map<string, GPURenderPipelineResource>();
  private _layoutCache = new Map<string, GPUPipelineLayoutResource>();
  /** 已失败的管线缓存键：避免每帧重复创建与重复刷屏 */
  private _failedKeys = new Set<string>();
  /** 记录每个非共享材质上一次的版本 + 特征签名，用于回收旧管线缓存 */
  private _materialSignatures = new WeakMap<AbstractMaterial, string>();
  private _destroyed = false;
  /**
   * 为 GPU 布局对象分配稳定数字 id。
   * 直接把 GPU 对象拼进字符串不可靠（同一份描述可能字符串化相同或带随机 label），
   * 多视口各自持有不同布局对象时容易撞键，导致复用错误的 pipeline layout。
   */
  private _layoutIds = new WeakMap<GPUBindGroupLayout, number>();
  private _nextLayoutId = 1;

  /** 最近一次管线创建失败诊断（成功创建不会清除；仅记录最近一次失败）。 */
  public lastDiagnostic: PipelineCreationDiagnostic | null = null;

  /**
   * 是否在失败诊断日志中附加最终 WGSL 源码（默认 `false`）。
   * 也可通过 `lastDiagnostic.shaderCode` 读取最近一次失败的 WGSL。
   */
  public logShaderCode = false;

  private getLayoutId(layout: GPUBindGroupLayout): number {
    let id = this._layoutIds.get(layout);
    if (id === undefined) {
      id = this._nextLayoutId++;
      this._layoutIds.set(layout, id);
    }
    return id;
  }

  /**
   * 获取缓存的渲染管线，不存在时按材质 shader / 状态创建。
   *
   * @remarks
   * WebGPU 的 WGSL / 管线校验错误通常通过异步 error scope 上报（`createShaderModule` /
   * `createRenderPipeline` 不抛异常）：首次创建返回管线后，若校验失败会移除无效管线、
   * 记录 `lastDiagnostic` 并按缓存键标记失败；之后的请求返回 `null` 且不重复刷屏，
   * 直到材质失效 / 版本变化生成新的缓存键。
   * @returns 可用的渲染管线；创建失败或材质布局为空时返回 `null`
   */
  public getOrCreate(
    geometry: RenderableGeometry,
    material: AbstractMaterial,
    format: GPUTextureFormat,
    sampleCount: number,
    depthOpts: ViewportDepthOptions,
    cameraLayout: GPUBindGroupLayout,
    lightLayout: GPUBindGroupLayout,
    objectLayout: GPUBindGroupLayout,
    shaderContext: MaterialShaderContext = DEFAULT_MATERIAL_SHADER_CONTEXT,
    depthFormat: GPUTextureFormat = TEXTURE_FORMAT.DEPTH_24_PLUS_STENCIL_18,
    flipWinding = false
  ): GPURenderPipeline | null {
    const materialLayout = material.bindGroupLayout;
    if (!materialLayout) {
      return null;
    }

    const featureKey = material.featureKey;
    const sharedPipelineKey = material.sharedPipelineKey;
    const sharedLayoutSignature = material.sharedBindGroupLayoutSignature;
    const depthWriteEnabled = material.depthWriteEnabled ?? depthOpts.depthWriteEnabled;
    const depthCompare = material.depthCompare ?? depthOpts.depthCompare;

    if (sharedPipelineKey === null) {
      const currentSignature = `${material.version}:${featureKey}:${sharedLayoutSignature ?? ''}:${material.blend ? 1 : 0}`;
      const lastSignature = this._materialSignatures.get(material);
      if (lastSignature !== undefined && lastSignature !== currentSignature) {
        this.invalidateMaterial(material.id);
      }
      this._materialSignatures.set(material, currentSignature);
    }

    const cameraLayoutId = this.getLayoutId(cameraLayout);
    const lightLayoutId = this.getLayoutId(lightLayout);
    const objectLayoutId = this.getLayoutId(objectLayout);
    const materialLayoutId = this.getLayoutId(materialLayout);

    // 顶点布局签名与材质特征签名都由对象自身缓存，热路径只剩字符串拼接。
    // 注意：material.blend 决定 fragment 的混合状态（alpha blending），必须进入键，
    // 否则运行期把 opacity 从 1 调到 <1 会继续使用"无混合"的旧管线。
    // 材质级 depthWriteEnabled（null = 视口默认）同样必须进入键。
    const materialKeyPart = sharedPipelineKey !== null
      ? `shared_${sharedPipelineKey}`
      : `mat_${material.id}_v${material.version}`;
    const layoutKeyPart = sharedLayoutSignature !== null
      ? `l_${sharedLayoutSignature}`
      : `lid_${materialLayoutId}`;
    const key = `${geometry.getPipelineSignature()}_${geometry.isSkinned ? 1 : 0}_${geometry.isInstanced ? 1 : 0}_${materialKeyPart}_${featureKey}_${material.blend ? 1 : 0}_${format}_${sampleCount}_${depthWriteEnabled}_${depthCompare}_df_${depthFormat}_fw_${flipWinding ? 1 : 0}_${cameraLayoutId}_${lightLayoutId}_${objectLayoutId}_${layoutKeyPart}_cm_${shaderContext.colorManagement.mode}_enc_${shaderContext.encodeOutput ? 1 : 0}`;
    if (this._failedKeys.has(key)) {
      return null;
    }
    const cached = this._cache.get(key);
    if (cached) {
      return cached.pipeline;
    }

    const mat = material as AbstractMeshMaterial;
    const cullMode = resolveCullMode(mat, flipWinding);

    const layoutKey = `${cameraLayoutId}_${lightLayoutId}_${objectLayoutId}_${materialLayoutId}`;
    let pipelineLayoutRes = this._layoutCache.get(layoutKey);
    if (!pipelineLayoutRes) {
      pipelineLayoutRes = new GPUPipelineLayoutResource({
        bindGroupLayouts: [
          cameraLayout,
          lightLayout,
          objectLayout,
          materialLayout
        ]
      });
      this._layoutCache.set(layoutKey, pipelineLayoutRes);
    }

    const primitive = this.getPrimitive(material.topology, cullMode);
    let defines: string[] = [];
    let shaderCode = '';
    try {
      defines = material.getShaderDefines(geometry, shaderContext);
      shaderCode = material.getShaderCode(geometry, shaderContext);
    } catch (e) {
      this._recordPipelineFailure(
        key, material, featureKey, defines, format, sampleCount,
        depthWriteEnabled, depthCompare, shaderCode, e
      );
      return null;
    }

    const device = getGPUDevice();
    const canScopeErrors = typeof device.pushErrorScope === 'function' && typeof device.popErrorScope === 'function';
    if (canScopeErrors) {
      device.pushErrorScope('validation');
    }
    let pipelineRes: GPURenderPipelineResource;
    try {
      const shader = device.createShaderModule({
        label: `MaterialShader:${material.name}:${material.id}`,
        code: shaderCode,
      });
      const desc: GPURenderPipelineDescriptor = {
        layout: pipelineLayoutRes.layout,
        vertex: {
          module: shader,
          entryPoint: "vertexMain",
          buffers: geometry.getVertexBufferLayouts()
        },
        fragment: {
          module: shader,
          entryPoint: "fragmentMain",
          targets: [{
            format,
            blend: material.blend ? resolveBlendState(material.blendMode) : undefined,
            // colorWrite=false → writeMask 0（模板 mask 趟只写深度/模板）
            writeMask: resolveColorWriteMask(material)
          }]
        },
        depthStencil: resolveDepthStencilState(material, depthOpts, depthFormat),
        primitive: primitive,
        multisample: { count: sampleCount }
      };
      pipelineRes = new GPURenderPipelineResource(desc);
    } catch (e) {
      if (canScopeErrors) {
        // 平衡 error scope；同步异常已在本分支记录，忽略 scope 的结果
        void device.popErrorScope().catch(() => { });
      }
      this._recordPipelineFailure(
        key, material, featureKey, defines, format, sampleCount,
        depthWriteEnabled, depthCompare, shaderCode, e
      );
      return null;
    }
    this._cache.set(key, pipelineRes);

    if (canScopeErrors) {
      // WebGPU 的 WGSL / 管线校验错误通常通过异步 error scope 报告（同步调用不抛异常）；
      // 捕获后移除无效管线并记录诊断，同一键在材质失效前不再重试。
      void device.popErrorScope().then((validationError) => {
        if (this._destroyed) return;
        if (!validationError) return;
        if (this._cache.get(key) === pipelineRes) {
          this._cache.delete(key);
          ResourceManager.instance.release(pipelineRes);
        }
        this._recordPipelineFailure(
          key, material, featureKey, defines, format, sampleCount,
          depthWriteEnabled, depthCompare, shaderCode, validationError
        );
      }).catch((error) => {
        if (this._destroyed) return;
        if (this._cache.get(key) === pipelineRes) {
          this._cache.delete(key);
          ResourceManager.instance.release(pipelineRes);
        }
        this._recordPipelineFailure(
          key, material, featureKey, defines, format, sampleCount,
          depthWriteEnabled, depthCompare, shaderCode, error
        );
      });
    }
    return pipelineRes.pipeline;
  }

  private _recordPipelineFailure(
    key: string,
    material: AbstractMaterial,
    featureKey: string,
    defines: string[],
    format: GPUTextureFormat,
    sampleCount: number,
    depthWriteEnabled: boolean,
    depthCompare: string | null | undefined,
    shaderCode: string,
    error: unknown
  ): void {
    if (this._failedKeys.has(key)) return;
    this._failedKeys.add(key);
    const diagnostic: PipelineCreationDiagnostic = {
      materialId: material.id,
      materialName: material.name,
      materialType: material.constructor?.name || 'UnknownMaterial',
      materialVersion: material.version,
      featureKey,
      defines,
      format,
      sampleCount,
      depthWriteEnabled,
      depthCompare: String(depthCompare),
      blend: material.blend,
      pipelineKey: key,
      shaderCode,
      error,
    };
    this.lastDiagnostic = diagnostic;
    this._reportPipelineCreationFailure(diagnostic);
  }

  private _reportPipelineCreationFailure(diagnostic: PipelineCreationDiagnostic): void {
    const lines = [
      '[PipelineManager] 创建渲染管线失败',
      `材质: ${diagnostic.materialType} name="${diagnostic.materialName}" id=${diagnostic.materialId} version=${diagnostic.materialVersion}`,
      `featureKey: ${diagnostic.featureKey}`,
      `defines: [${diagnostic.defines.join(', ')}]`,
      `状态: format=${diagnostic.format} sampleCount=${diagnostic.sampleCount} depthWrite=${diagnostic.depthWriteEnabled} depthCompare=${diagnostic.depthCompare} blend=${diagnostic.blend}`,
      `key: ${diagnostic.pipelineKey}`,
      `错误: ${PipelineManager._formatError(diagnostic.error)}`,
    ];
    if (this.logShaderCode) {
      lines.push('最终 WGSL:', diagnostic.shaderCode);
    }
    console.error(lines.join('\n'), diagnostic.error);
  }

  private static _formatError(error: unknown): string {
    if (typeof error === 'object' && error !== null && 'message' in error) {
      const message = (error as { message?: unknown }).message;
      if (typeof message === 'string' && message.length > 0) return message;
    }
    if (error instanceof Error) return error.message;
    return String(error);
  }

  private getPrimitive(topology: TOPOLOGY, cullMode: GPUCullMode): GPUPrimitiveState {
    const primitive: GPUPrimitiveState = {
      topology: topology,
      cullMode: cullMode
    };
    switch (topology) {
      case TOPOLOGY.POINT_LIST:
        primitive.cullMode = 'none';
        break;
      case TOPOLOGY.TRIANGLE_LIST:
        break;
    }
    return primitive;
  }

  private _removePipelines(predicate: (key: string) => boolean): void {
    for (const [key, res] of Array.from(this._cache)) {
      if (predicate(key)) {
        ResourceManager.instance.release(res);
        this._cache.delete(key);
      }
    }
    for (const key of Array.from(this._failedKeys)) {
      if (predicate(key)) {
        this._failedKeys.delete(key);
      }
    }
  }

  /**
   * 显式失效某个非共享材质相关的管线，释放对应管线资源并清除失败记录。
   *
   * @remarks
   * 匹配缓存键中的 `mat_<materialId>_` 段；共享管线（`sharedPipelineKey` 非空）
   * 不受单个材质实例的失效影响，需使用 {@link invalidateSharedPipeline}。
   */
  public invalidateMaterial(materialId: string): void {
    const marker = `_mat_${materialId}_`;
    this._removePipelines(key => key.includes(marker));
  }

  /**
   * 显式失效某个共享程序键相关的管线（如共享 shader 源码热更新后调用）。
   * 会释放所有使用该共享键的管线资源并清除对应失败记录。
   */
  public invalidateSharedPipeline(sharedPipelineKey: string): void {
    const marker = `_shared_${sharedPipelineKey}_`;
    this._removePipelines(key => key.includes(marker));
  }

  public destroy(): void {
    this._destroyed = true;
    for (const res of this._cache.values()) {
      ResourceManager.instance.release(res);
    }
    for (const res of this._layoutCache.values()) {
      ResourceManager.instance.release(res);
    }
    this._cache.clear();
    this._layoutCache.clear();
    this._failedKeys.clear();
    this.lastDiagnostic = null;
  }

}