#include "common/vertex-out/mesh-basic"
#include "common/binding/basic-ubo"
// 裁剪平面判定函数依赖上面的材质 UBO（ubo.clipParams / ubo.*ClipPlanes），必须在之后 include
#include "common/method/clip-planes"
#include "common/method/color"
#include "common/method/tonemap"
#include "common/binding/texture-albedo"
#include "common/binding/texture-sampler"
#ifdef USE_FOG
#include "common/method/fog"
#endif

#{materialExtensionWgsl}

@fragment
fn fragmentMain(input: VertexOutMeshBasic) -> @location(0) vec4f {
#ifdef USE_CLIP_PLANES_WORLD
  if (clippedByWorldPlanes(input.positionWorld)) {
    discard;
  }
#endif
#ifdef USE_CLIP_PLANES_LOCAL
  if (clippedByLocalPlanes(input.positionObject)) {
    discard;
  }
#endif
  let texSample = textureSample(textureAlbedo, textureSampler, input.uv);
  var texColor = texSample.rgb;
#ifdef DECODE_ALBEDO_SRGB
  texColor = srgbToLinear3(texColor);
#endif
  var albedoColor = ubo.albedo;
#ifdef DECODE_ALBEDO_COLOR_SRGB
  albedoColor = srgbToLinear3(albedoColor);
#endif
  var finalColor = texColor * albedoColor;
#ifdef USE_INSTANCE_COLOR
  var instanceColor = input.instanceColor.rgb;
#ifdef DECODE_INSTANCE_COLOR_SRGB
  instanceColor = srgbToLinear3(instanceColor);
#endif
  finalColor *= instanceColor;
#endif
#ifdef USE_VERTEX_COLOR
  finalColor *= input.vertexColor.rgb;
#endif
#ifdef MATERIAL_HOOK_FRAGMENT_ALBEDO
  finalColor = materialHookFragmentAlbedo(finalColor);
#endif
  var finalAlpha = ubo.opacity;
#ifdef USE_INSTANCE_COLOR_ALPHA
  finalAlpha *= input.instanceColor.a;
  if (finalAlpha < 0.001) {
    discard;
  }
#endif
#ifdef USE_VERTEX_COLOR
#ifdef USE_VERTEX_COLOR_ALPHA
  finalAlpha *= input.vertexColor.a;
  if (finalAlpha < 0.001) {
    discard;
  }
#endif
#endif
#ifdef MATERIAL_HOOK_FRAGMENT_AFTER_LIT
  finalColor = materialHookFragmentAfterLit(finalColor);
#endif
#ifdef USE_FOG
  finalColor = applyFog(finalColor, input.positionWorld);
#endif
  finalColor = finalizeColor(finalColor);
  var finalOutput = vec4f(finalColor, finalAlpha);
#ifdef MATERIAL_HOOK_FRAGMENT_BEFORE_OUTPUT
  finalOutput = materialHookFragmentBeforeOutput(finalOutput);
#endif
  return finalOutput;
}