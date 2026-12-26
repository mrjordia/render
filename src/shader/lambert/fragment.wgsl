#include "common/vertex-out/mesh-lambert"
#include "common/binding/light-in"
#include "common/binding/basic-ubo"
// 裁剪平面判定函数依赖上面的材质 UBO（ubo.clipParams / ubo.*ClipPlanes），必须在之后 include
#include "common/method/clip-planes"
#include "common/method/uv-transform"
#include "common/method/color"
#include "common/method/tonemap"
#include "common/binding/texture-albedo"
#include "common/binding/texture-sampler"
#include "common/method/calculate-shadow"
#include "common/binding/transform"
#ifdef USE_FOG
#include "common/method/fog"
#endif

#{materialExtensionWgsl}

@fragment
fn fragmentMain(
  input: VertexOutMeshLambert,
  @builtin(front_facing) frontFacing: bool
) -> @location(0) vec4f {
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
#ifdef USE_UV2
  let albedoBaseUv = selectUvSet(input.uv, input.uv2, ubo.uvSetMask, 0u);
#else
  let albedoBaseUv = input.uv;
#endif
  let albedoUv = applyUvTransform(albedoBaseUv, ubo.uvTransformA[0], ubo.uvTransformB[0]);
  let texSample = textureSample(textureAlbedo, samplerAlbedo, albedoUv);
  var texColor = texSample.rgb;
#ifdef DECODE_ALBEDO_SRGB
  texColor = srgbToLinear3(texColor);
#endif
  var albedoColor = ubo.albedo;
#ifdef DECODE_ALBEDO_COLOR_SRGB
  albedoColor = srgbToLinear3(albedoColor);
#endif
  var albedo = texColor * albedoColor;
#ifdef USE_INSTANCE_COLOR
  var instanceColor = input.instanceColor.rgb;
#ifdef DECODE_INSTANCE_COLOR_SRGB
  instanceColor = srgbToLinear3(instanceColor);
#endif
  albedo *= instanceColor;
#endif
#ifdef USE_VERTEX_COLOR
  albedo *= input.vertexColor.rgb;
#endif
#ifdef MATERIAL_HOOK_FRAGMENT_ALBEDO
  albedo = materialHookFragmentAlbedo(albedo);
#endif
  var finalAlpha = ubo.opacity;
#ifdef USE_ALBEDO_ALPHA
  finalAlpha *= texSample.a;
#endif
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
#ifdef USE_ALPHA_TEST
  if (finalAlpha < ubo.alphaTest) {
    discard;
  }
#ifdef ALPHA_TEST_OPAQUE_OUTPUT
  finalAlpha = 1.0;
#endif
#endif

  // 双面材质：背面片元翻转法线（cullMode=none 只关闭剔除，不改变法线方向）
  var normalWorld = input.normalWorld;
  if (!frontFacing) {
    normalWorld = -normalWorld;
  }
#ifdef MATERIAL_HOOK_FRAGMENT_NORMAL
  normalWorld = normalize(materialHookFragmentNormal(normalWorld));
#endif
  let positionWorld = input.positionWorld;
  var diffuse = vec3f(0.0);
  for (var i = 0; i < MAX_LIGHTS; i++) {
    // 本帧实际灯数：保留静态上界以利于驱动展开，用 break 提前退出
    if (f32(i) >= lightParams.count) { break; }
    let light = lights[i];
    let lightType = u32(light.lightType);

    if (lightType == LIGHT_TYPE_AMBIENT) {
      diffuse += light.colorAndIntensity.rgb * light.colorAndIntensity.a;
    }
    else if (lightType == LIGHT_TYPE_DIRECTIONAL) {
      let L = normalize(-light.dirOrPosAndW.xyz);
      let ndl = max(dot(normalWorld, L), 0.0);
      var contribution = light.colorAndIntensity.rgb * light.colorAndIntensity.a * ndl/3.14159;

      if(u32(transform.receiveShadow)==1){
        let shadow = calculateShadowWithNormal(positionWorld, normalWorld, light);
        contribution *= shadow;
      }
      diffuse += contribution;
    }
    else if (lightType == LIGHT_TYPE_POINT) {
      let lightPosWS = light.dirOrPosAndW.xyz;
      let lightRange = light.range;

      let L = normalize(lightPosWS - positionWorld);
      let ndl = max(dot(normalWorld, L), 0.0);

      let dist = distance(lightPosWS, positionWorld);
      let decay = 1.0 - smoothstep(0.0, lightRange, dist);

      var contribution = light.colorAndIntensity.rgb * light.colorAndIntensity.a * ndl * decay / 3.14159;
      if(u32(transform.receiveShadow)==1){
        contribution *= calculateShadowWithNormal(positionWorld, normalWorld, light);
      }
      diffuse += contribution;
    }
    else if (lightType == LIGHT_TYPE_SPOT) {
      // 聚光灯：位置 dirOrPosAndW.xyz / 方向 spotDirAndCos.xyz
      let lightPosWS = light.dirOrPosAndW.xyz;
      let lightRange = light.range;

      let L = normalize(lightPosWS - positionWorld);
      let ndl = max(dot(normalWorld, L), 0.0);

      let dist = distance(lightPosWS, positionWorld);
      let decay = 1.0 - smoothstep(0.0, lightRange, dist);

      var cone = 1.0;
      let spotLen = length(light.spotDirAndCos.xyz);
      if (spotLen > 0.0) {
        let cosAngle = dot(-L, light.spotDirAndCos.xyz / spotLen);
        cone = smoothstep(light.spotOuterCos, light.spotDirAndCos.w, cosAngle);
      }

      var contribution = light.colorAndIntensity.rgb * light.colorAndIntensity.a * ndl * decay * cone / 3.14159;
      if(u32(transform.receiveShadow)==1){
        contribution *= calculateShadowWithNormal(positionWorld, normalWorld, light);
      }
      diffuse += contribution;
    }
  }

  var finalColor = albedo * diffuse;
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