import Constants from './common/constants.wgsl';

import VertexOutMeshBasic from './common/vertex-out/mesh-basic.wgsl';
import VertexOutMeshLambert from './common/vertex-out/mesh-lambert.wgsl';
import VertexOutPoint from './common/vertex-out/point.wgsl';
import VertexOutParticle from './common/vertex-out/particle.wgsl';
import VertexOutBasePoint from './common/vertex-out/base-point.wgsl';
import VertexOutBaseLine from './common/vertex-out/base-line.wgsl';
import VertexOutMeshStandard from './common/vertex-out/mesh-standard.wgsl';

import BindingBasicUBO from './common/binding/basic-ubo.wgsl';
import BindingTextureAlbedo from './common/binding/texture-albedo.wgsl';
import BindingTextureSampler from './common/binding/texture-sampler.wgsl';
import BindingLightIn from './common/binding/light-in.wgsl';
import BindingEnvironment from './common/binding/environment.wgsl';
import SkyboxFragment from './skybox/fragment.wgsl';
import BindingTextureLightmap from './common/binding/texture-lightmap.wgsl';
import BindingCamera from './common/binding/camera.wgsl';
import BindingCameraFog from './common/binding/fog.wgsl';
import BindingCameraOutput from './common/binding/output.wgsl';
import BindingTransform from './common/binding/transform.wgsl';
import BindingSkeleton from './common/binding/skeleton.wgsl';
import BindingSkeletonShadow from './common/binding/skeleton-shadow.wgsl';
import BindingShadowMatrix from './common/binding/shadow-matrix.wgsl';
import BindingPointUBO from './common/binding/point-ubo.wgsl';
import BindingStandardUBO from './common/binding/standard-ubo.wgsl';
import BindingTextureNormal from './common/binding/texture-normal.wgsl';
import BindingTextureMetallicRoughness from './common/binding/texture-metallic-roughness.wgsl';
import BindingTextureAO from './common/binding/texture-ao.wgsl';
import BindingTextureReflection from './common/binding/texture_reflection.wgsl';
import BindingTextureEmissive from './common/binding/texture-emissive.wgsl';

import MethodDistributionGGX from './common/method/distribution-ggx.wgsl';
import MethodFresnelSchlick from './common/method/fresnel-schlick.wgsl';
import MethodGeometrySchlickGGX from './common/method/geometry-schlick-ggx.wgsl';
import MethodGeometrySmith from './common/method/geometry-smith.wgsl';
import MethodCalculateShadow from './common/method/calculate-shadow.wgsl';
import MethodSkinning from './common/method/skinning.wgsl';
import MethodInstancing from './common/method/instancing.wgsl';
import MethodFog from './common/method/fog.wgsl';
import MethodClipPlanes from './common/method/clip-planes.wgsl';
import MethodUvTransform from './common/method/uv-transform.wgsl';
import MethodColor from './common/method/color.wgsl';
import MethodTonemap from './common/method/tonemap.wgsl';
import MethodTonemapCore from './common/method/tonemap-core.wgsl';

import PostVertex from './post/vertex.wgsl';
import PostSourceTexture from './post/source-texture.wgsl';
import PostFrameParams from './post/frame-params.wgsl';
import PostCopyToScreen from './post/copy-to-screen.wgsl';
import PostPresent from './post/present.wgsl';
import PostFxaa from './post/fxaa.wgsl';
import PostColorGrading from './post/color-grading.wgsl';

import PostBloomPrefilter from './post/bloom/prefilter.wgsl';
import PostBloomDownsample from './post/bloom/downsample.wgsl';
import PostBloomUpsample from './post/bloom/upsample.wgsl';
import PostBloomComposite from './post/bloom/composite.wgsl';
import PostSsao from './post/ssao/ssao.wgsl';
import PostSsaoBlur from './post/ssao/blur.wgsl';
import PostSsaoApply from './post/ssao/apply.wgsl';
import PostDepthResolve from './post/depth-resolve.wgsl';
import PostDepthCopy from './post/depth-copy.wgsl';

import BasicVert from './basic/vertex.wgsl';
import BasicFrag from './basic/fragment.wgsl';
import LambertVert from './lambert/vertex.wgsl';
import LambertFrag from './lambert/fragment.wgsl';
import PointsVert from './points/vertex.wgsl';
import PointsFrag from './points/fragment.wgsl';
import ParticleVert from './particle/vertex.wgsl';
import ParticleFrag from './particle/fragment.wgsl';
import ParticleCompute from './particle/compute.wgsl';
import BasePointsVert from './base-point/vertex.wgsl';
import BasePointsFrag from './base-point/fragment.wgsl';
import BaseLineVert from './base-line/vertex.wgsl';
import BaseLineFrag from './base-line/fragment.wgsl';
import StandardVert from './standard/vertex.wgsl';
import StandardFrag from './standard/fragment.wgsl';
import ShadowVert from './shadow/vertex.wgsl';
import ShadowFrag from './shadow/fragment.wgsl';
import ReflectionMip from './reflection/mip.wgsl';

/**
 * 着色器库：注册 / 查询命名的 WGSL 着色器源。
 *
 * @remarks
 * 材质作者可依赖的稳定公共 chunk（随 npm 版本保持语义兼容）：
 * - 常量：`common/constants`（`MAX_LIGHTS` / `LIGHT_TYPE_*` 等）；
 * - 绑定：`common/binding/camera`、`common/binding/transform`、`common/binding/light-in`、
 *   `common/binding/environment`、`common/binding/output`、`common/binding/fog`、`common/binding/skeleton`、
 *   `common/binding/shadow-matrix`（自定义阴影 shader 用）、`common/binding/basic-ubo`、
 *   `common/binding/standard-ubo`、`common/binding/texture-*`（内置纹理与对应采样器成对声明，
 *   采样器占用 binding 17..22、24；`common/binding/texture-emissive` 声明 binding 23 贴图 / 24 采样器）、
 *   `common/binding/texture-sampler`（binding 1 默认采样器）；
 * - 方法：`common/method/color`、`common/method/tonemap`、`common/method/fog`、`common/method/clip-planes`、`common/method/uv-transform`、
 *   `common/method/calculate-shadow`、`common/method/instancing`、`common/method/skinning`、
 *   `common/method/distribution-ggx`、`common/method/geometry-smith`、`common/method/fresnel-schlick`；
 * - 顶点输出：`common/vertex-out/mesh-basic`、`common/vertex-out/mesh-lambert`、`common/vertex-out/mesh-standard`。
 *
 * 供 `MaterialExtension` 与 `ShaderMaterial` 使用的注意事项：
 * - 扩展 / 自定义材质的 group 3 布局不含内置贴图槽 2..7，不要 `#include` 声明这些槽位的
 *   `common/binding/texture-*` 或 `common/binding/standard-ubo`；资源请通过材质 schema 声明；
 * - `ShaderMaterial` 已自动 `#include` `common/binding/basic-ubo`、`common/binding/texture-sampler`，
 *   `colorOutput: 'engine'` 时自动 `#include` `common/method/tonemap`，重复 include 会按路径去重；
 * - 灯光 / 接收阴影 / IBL 可直接 `#include` `common/binding/light-in`、`common/method/calculate-shadow`
 *   （`calculateShadowWithNormal(worldPos, normal, light)` 支持法线偏移，旧 `calculateShadow` 保留兼容）、
 *   `common/binding/environment`（后两者依赖 camera / light 组绑定，按需同时 include `common/binding/camera`）；
 *
 * 其余路径（base-line / base-point / particle / skybox / shadow / post 等）属于引擎内部实现，
 * 可能随版本调整。通过 `ShaderManager.registerShader` 注册外部着色器时应使用独立命名空间前缀，
 * 避免与内置名称冲突。
 * @group 着色器
 */
export class ShaderLibrary {
  private static readonly _shaders: Map<string, string> = new Map();

  static initBuiltins() {
    this.registerShaderSource('common/constants', Constants);

    this.registerShaderSource('common/binding/basic-ubo', BindingBasicUBO);
    this.registerShaderSource('common/binding/texture-albedo', BindingTextureAlbedo);
    this.registerShaderSource('common/binding/texture-sampler', BindingTextureSampler);
    this.registerShaderSource('common/binding/light-in', BindingLightIn);
    this.registerShaderSource('common/binding/environment', BindingEnvironment);
    this.registerShaderSource('skybox/fragment', SkyboxFragment);
    this.registerShaderSource('common/binding/texture-lightmap', BindingTextureLightmap);
    this.registerShaderSource('common/binding/camera', BindingCamera);
    this.registerShaderSource('common/binding/fog', BindingCameraFog);
    this.registerShaderSource('common/binding/output', BindingCameraOutput);
    this.registerShaderSource('common/binding/transform', BindingTransform);
    this.registerShaderSource('common/binding/skeleton', BindingSkeleton);
    this.registerShaderSource('common/binding/skeleton-shadow', BindingSkeletonShadow);
    this.registerShaderSource('common/binding/shadow-matrix', BindingShadowMatrix);
    this.registerShaderSource('common/binding/point-ubo', BindingPointUBO);
    this.registerShaderSource('common/binding/standard-ubo', BindingStandardUBO);
    this.registerShaderSource('common/binding/texture-normal', BindingTextureNormal);
    this.registerShaderSource('common/binding/texture-metallic-roughness', BindingTextureMetallicRoughness);
    this.registerShaderSource('common/binding/texture-ao', BindingTextureAO);
    this.registerShaderSource('common/binding/texture-reflection', BindingTextureReflection);
    this.registerShaderSource('common/binding/texture-emissive', BindingTextureEmissive);

    this.registerShaderSource('common/vertex-out/mesh-basic', VertexOutMeshBasic);
    this.registerShaderSource('common/vertex-out/mesh-lambert', VertexOutMeshLambert);
    this.registerShaderSource('common/vertex-out/point', VertexOutPoint);
    this.registerShaderSource('common/vertex-out/particle', VertexOutParticle);
    this.registerShaderSource('common/vertex-out/base-point', VertexOutBasePoint);
    this.registerShaderSource('common/vertex-out/base-line', VertexOutBaseLine);
    this.registerShaderSource('common/vertex-out/mesh-standard', VertexOutMeshStandard);

    this.registerShaderSource('common/method/distribution-ggx', MethodDistributionGGX);
    this.registerShaderSource('common/method/fresnel-schlick', MethodFresnelSchlick);
    this.registerShaderSource('common/method/geometry-schlick-ggx', MethodGeometrySchlickGGX);
    this.registerShaderSource('common/method/geometry-smith', MethodGeometrySmith);
    this.registerShaderSource('common/method/calculate-shadow', MethodCalculateShadow);
    this.registerShaderSource('common/method/skinning', MethodSkinning);
    this.registerShaderSource('common/method/instancing', MethodInstancing);
    this.registerShaderSource('common/method/fog', MethodFog);
    this.registerShaderSource('common/method/clip-planes', MethodClipPlanes);
    this.registerShaderSource('common/method/uv-transform', MethodUvTransform);
    this.registerShaderSource('common/method/color', MethodColor);
    this.registerShaderSource('common/method/tonemap', MethodTonemap);
    this.registerShaderSource('common/method/tonemap-core', MethodTonemapCore);

    this.registerShaderSource('post/vertex', PostVertex);
    this.registerShaderSource('post/source-texture', PostSourceTexture);
    this.registerShaderSource('post/frame-params', PostFrameParams);
    this.registerShaderSource('post/copy-to-screen', PostCopyToScreen);
    this.registerShaderSource('post/present', PostPresent);
    this.registerShaderSource('post/fxaa', PostFxaa);
    this.registerShaderSource('post/color-grading', PostColorGrading);

    this.registerShaderSource('post/bloom/prefilter', PostBloomPrefilter);
    this.registerShaderSource('post/bloom/downsample', PostBloomDownsample);
    this.registerShaderSource('post/bloom/upsample', PostBloomUpsample);
    this.registerShaderSource('post/bloom/composite', PostBloomComposite);
    this.registerShaderSource('post/ssao/ssao', PostSsao);
    this.registerShaderSource('post/ssao/blur', PostSsaoBlur);
    this.registerShaderSource('post/ssao/apply', PostSsaoApply);
    this.registerShaderSource('post/depth-resolve', PostDepthResolve);
    this.registerShaderSource('post/depth-copy', PostDepthCopy);

    this.registerShaderSource('basic/vertex', BasicVert);
    this.registerShaderSource('basic/fragment', BasicFrag);
    this.registerShaderSource('lambert/vertex', LambertVert);
    this.registerShaderSource('lambert/fragment', LambertFrag);
    this.registerShaderSource('points/vertex', PointsVert);
    this.registerShaderSource('points/fragment', PointsFrag);
    this.registerShaderSource('particle/vertex', ParticleVert);
    this.registerShaderSource('particle/fragment', ParticleFrag);
    this.registerShaderSource('particle/compute', ParticleCompute);
    this.registerShaderSource('base-points/vertex', BasePointsVert);
    this.registerShaderSource('base-points/fragment', BasePointsFrag);
    this.registerShaderSource('base-line/vertex', BaseLineVert);
    this.registerShaderSource('base-line/fragment', BaseLineFrag);
    this.registerShaderSource('standard/vertex', StandardVert);
    this.registerShaderSource('standard/fragment', StandardFrag);
    this.registerShaderSource('shadow/vertex', ShadowVert);
    this.registerShaderSource('shadow/fragment', ShadowFrag);
    this.registerShaderSource('reflection/mip', ReflectionMip);
  }

  static registerShaderSource(key: string, code: string) {
    this._shaders.set(key, code);
  }

  static getShaderSource(key: string): string | undefined {
    return this._shaders.get(key);
  }
}