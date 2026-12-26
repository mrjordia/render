#include "common/vertex-out/mesh-standard"
#include "common/binding/light-in"
#include "common/binding/environment"
#include "common/binding/standard-ubo"
// 裁剪平面判定函数依赖上面的材质 UBO（ubo.clipParams / ubo.*ClipPlanes），必须在之后 include
#include "common/method/clip-planes"
#include "common/method/uv-transform"
#include "common/method/color"
#include "common/method/tonemap"
#include "common/binding/texture-albedo"
#include "common/binding/texture-normal"
#include "common/binding/texture-sampler"
#include "common/binding/camera"
#include "common/binding/texture-metallic-roughness"
#include "common/binding/texture-ao"
#include "common/binding/texture-lightmap"
#include "common/binding/texture-emissive"
#include "common/method/distribution-ggx"
#include "common/method/geometry-smith"
#include "common/method/fresnel-schlick"
#include "common/binding/texture-reflection"
#include "common/method/calculate-shadow"
#include "common/binding/transform"
#ifdef USE_FOG
#include "common/method/fog"
#endif

#{materialExtensionWgsl}

@fragment
fn fragmentMain(
    input: VertexOutMeshStandard,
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
    let albedoTexSample = textureSample(textureAlbedo, samplerAlbedo, albedoUv);
    var albedoTexColor = albedoTexSample.rgb;
#ifdef DECODE_ALBEDO_SRGB
    albedoTexColor = srgbToLinear3(albedoTexColor);
#endif
    var albedoColor = ubo.albedo;
#ifdef DECODE_ALBEDO_COLOR_SRGB
    albedoColor = srgbToLinear3(albedoColor);
#endif
    var albedo = albedoTexColor * albedoColor;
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
    finalAlpha *= albedoTexSample.a;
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
    var metallic = ubo.metallic;
    var roughness = ubo.roughness;
    var ao = 1.0;

#ifdef HAS_METALROUGH_MAP
#ifdef USE_UV2
    let mrBaseUv = selectUvSet(input.uv, input.uv2, ubo.uvSetMask, 2u);
#else
    let mrBaseUv = input.uv;
#endif
    let mrUv = applyUvTransform(mrBaseUv, ubo.uvTransformA[2], ubo.uvTransformB[2]);
    let mrTex = textureSample(textureMetallicRoughness, samplerMetallicRoughness, mrUv);
    metallic = mrTex.b;
    roughness = mrTex.g;
#endif

#ifdef HAS_AO_MAP
#ifdef USE_UV2
    let aoBaseUv = selectUvSet(input.uv, input.uv2, ubo.uvSetMask, 3u);
#else
    let aoBaseUv = input.uv;
#endif
    let aoUv = applyUvTransform(aoBaseUv, ubo.uvTransformA[3], ubo.uvTransformB[3]);
    let aoSample = textureSample(textureAO, samplerAO, aoUv).r;
    ao = mix(1.0, aoSample, ubo.occlusionStrength);
#endif
#ifdef MATERIAL_HOOK_FRAGMENT_SURFACE
    let surface = materialHookFragmentSurface(vec3f(metallic, roughness, ao));
    metallic = surface.x;
    roughness = surface.y;
    ao = surface.z;
#endif

    var lightmapTerm = vec3f(0.0);
#ifdef HAS_LIGHTMAP
#ifdef USE_UV2
    let lightmapBaseUv = selectUvSet(input.uv, input.uv2, ubo.uvSetMask, 4u);
#else
    let lightmapBaseUv = input.uv;
#endif
    let lightmapUv = applyUvTransform(lightmapBaseUv, ubo.uvTransformA[4], ubo.uvTransformB[4]);
    var lightmapSample = textureSample(textureLightmap, samplerLightmap, lightmapUv).rgb;
#ifdef DECODE_LIGHTMAP_SRGB
    lightmapSample = srgbToLinear3(lightmapSample);
#endif
    lightmapTerm = lightmapSample * ubo.lightmapIntensity;
#endif

    var N = normalize(input.normalWorld);
#ifdef USE_TANGENT
#ifdef HAS_NORMAL_MAP
#ifdef USE_UV2
    let normalBaseUv = selectUvSet(input.uv, input.uv2, ubo.uvSetMask, 1u);
#else
    let normalBaseUv = input.uv;
#endif
    let normalUv = applyUvTransform(normalBaseUv, ubo.uvTransformA[1], ubo.uvTransformB[1]);
    var normalTexSample = textureSample(textureNormal, samplerNormal, normalUv).rgb;
    var tangentNormal = normalTexSample * 2.0 - 1.0;
    tangentNormal = vec3f(tangentNormal.xy * ubo.normalScale, tangentNormal.z);

    let T = normalize(input.tangentWorld);
    let B = normalize(input.bitangentWorld);
    let TBN = mat3x3f(T, B, N);
    N = normalize(TBN * tangentNormal);
#endif
#endif

    // 双面材质：背面片元翻转法线（cullMode=none 只关闭剔除，不改变法线方向）
    if (!frontFacing) {
        N = -N;
    }
#ifdef MATERIAL_HOOK_FRAGMENT_NORMAL
    N = normalize(materialHookFragmentNormal(N));
#endif

    let camPos = camera.inverseView[3].xyz;
    let V = normalize(camPos - input.positionWorld);
    let F0 = mix(vec3f(0.04), albedo, metallic);

    var Lo = vec3f(0.0);
    var ambientTerm = vec3f(0.0);
    for(var i=0; i<MAX_LIGHTS; i++){
        // 本帧实际灯数：保留静态上界以利于驱动展开，用 break 提前退出
        if(f32(i) >= lightParams.count){ break; }
        let light = lights[i];
        let lightType = u32(light.lightType);
        if(lightType == LIGHT_TYPE_AMBIENT){
            ambientTerm += albedo * light.colorAndIntensity.rgb * light.colorAndIntensity.a;
        }
        else if(lightType == LIGHT_TYPE_DIRECTIONAL){
            let L = normalize(-light.dirOrPosAndW.xyz);

            var shadowFactor = 1.0;
            if(u32(transform.receiveShadow) == 1){
                shadowFactor = calculateShadowWithNormal(input.positionWorld, N, light);
            }

            let H = normalize(V + L);
            let radiance = light.colorAndIntensity.rgb * light.colorAndIntensity.a;

            let NDF = DistributionGGX(N, H, roughness);
            let G = GeometrySmith(N, V, L, roughness);
            let F = fresnelSchlick(max(dot(H, V),0.0), F0);

            let numerator = NDF * G * F;
            let denominator = 4.0 * max(dot(N,V),0.0) * max(dot(N,L),0.0) + 0.0001;
            let specular = numerator / denominator;

            let kS = F;
            var kD = vec3f(1.0) - kS;
            kD *= 1.0 - metallic;

            let NdotL = max(dot(N, L), 0.0);
            Lo += (kD * albedo / 3.141592 + specular) * radiance * NdotL * shadowFactor;
        }
        else if(lightType == LIGHT_TYPE_POINT){
            let lightPosWS = light.dirOrPosAndW.xyz;
            let lightRange = light.range;
            let L = normalize(lightPosWS - input.positionWorld);
            let dist = distance(lightPosWS, input.positionWorld);
            let decay = 1.0 - smoothstep(0.0, lightRange, dist);
            let radiance = light.colorAndIntensity.rgb * light.colorAndIntensity.a * decay;

            let H = normalize(V + L);
            let NDF = DistributionGGX(N, H, roughness);
            let G = GeometrySmith(N, V, L, roughness);
            let F = fresnelSchlick(max(dot(H, V),0.0), F0);

            let numerator = NDF * G * F;
            let denominator = 4.0 * max(dot(N,V),0.0) * max(dot(N,L),0.0)+0.0001;
            let specular = numerator / denominator;

            let kS = F;
            var kD = vec3f(1.0) - kS;
            kD *= 1.0 - metallic;

            let NdotL = max(dot(N, L),0.0);
            var shadowFactor = 1.0;
            if(u32(transform.receiveShadow)==1){
                shadowFactor = calculateShadowWithNormal(input.positionWorld, N, light);
            }
            Lo += (kD * albedo / 3.141592 + specular) * radiance * NdotL * shadowFactor;
        }
        else if(lightType == LIGHT_TYPE_SPOT){
            // 聚光灯：位置在 dirOrPosAndW.xyz，方向在 spotDirAndCos.xyz，
            // 内锥 cos 在 spotDirAndCos.w，外锥 cos 在 spotOuterCos。
            let lightPosWS = light.dirOrPosAndW.xyz;
            let lightRange = light.range;
            let L = normalize(lightPosWS - input.positionWorld);
            let dist = distance(lightPosWS, input.positionWorld);
            let decay = 1.0 - smoothstep(0.0, lightRange, dist);

            var cone = 1.0;
            let spotLen = length(light.spotDirAndCos.xyz);
            if(spotLen > 0.0){
                let cosAngle = dot(-L, light.spotDirAndCos.xyz / spotLen);
                cone = smoothstep(light.spotOuterCos, light.spotDirAndCos.w, cosAngle);
            }

            let radiance = light.colorAndIntensity.rgb * light.colorAndIntensity.a * decay * cone;

            let H = normalize(V + L);
            let NDF = DistributionGGX(N, H, roughness);
            let G = GeometrySmith(N, V, L, roughness);
            let F = fresnelSchlick(max(dot(H, V),0.0), F0);

            let numerator = NDF * G * F;
            let denominator = 4.0 * max(dot(N,V),0.0) * max(dot(N,L),0.0)+0.0001;
            let specular = numerator / denominator;

            let kS = F;
            var kD = vec3f(1.0) - kS;
            kD *= 1.0 - metallic;

            let NdotL = max(dot(N, L),0.0);
            var shadowFactor = 1.0;
            if(u32(transform.receiveShadow)==1){
                shadowFactor = calculateShadowWithNormal(input.positionWorld, N, light);
            }
            Lo += (kD * albedo / 3.141592 + specular) * radiance * NdotL * shadowFactor;
        }
    }

#ifdef HAS_MATERIAL_REFLECTION
    let reflectDir = reflect(-V, N);
    let maxReflectionMip = max(ubo.reflectionMipLevelCount - 1.0, 0.0);
    let mipLevel = clamp( sqrt(roughness) * maxReflectionMip, 0.0, maxReflectionMip);
    let envSpecColor = textureSampleLevel(textureReflection, samplerReflection, reflectDir, mipLevel).rgb;

    let F_env = fresnelSchlick(max(dot(N, V), 0.0), F0);
    let envSpec = envSpecColor * F_env * ubo.reflectionIntensity;

    Lo += envSpec;
#endif

#ifdef USE_IBL
    // AO 只乘**间接光**（环境 + 常量 ambient）；直接光不再被 AO 压暗。
    // `environment.params.z`（flags）= 0 表示场景没有环境 → 整项贡献为 0。
    let envIntensity = ubo.envMapIntensity;
    let envOn = (u32(environment.params.z) & 1u) != 0u;
    let envSpecColor = environmentSpecular(N, V, roughness, F0);
    let envDiffColor = shIrradiance(N) * albedo * (1.0 - metallic);
    let envColor = (envSpecColor + envDiffColor) * envIntensity;

    var color = Lo + (ambientTerm + select(vec3f(0.0), envColor, envOn) + lightmapTerm) * ao;
#else
    var color = (Lo + ambientTerm + lightmapTerm) * ao;
#endif
    var emissive = ubo.emissive.rgb * ubo.emissive.a;
#ifdef HAS_EMISSIVE_MAP
#ifdef USE_UV2
    let emissiveBaseUv = selectUvSet(input.uv, input.uv2, ubo.uvSetMask, 5u);
#else
    let emissiveBaseUv = input.uv;
#endif
    let emissiveUv = applyUvTransform(emissiveBaseUv, ubo.emissiveUvTransformA, ubo.emissiveUvTransformB);
    var emissiveTex = textureSample(textureEmissive, samplerEmissive, emissiveUv).rgb;
#ifdef DECODE_EMISSIVE_SRGB
    emissiveTex = srgbToLinear3(emissiveTex);
#endif
    emissive *= emissiveTex;
#endif
    color += emissive;
#ifdef MATERIAL_HOOK_FRAGMENT_AFTER_LIT
    color = materialHookFragmentAfterLit(color);
#endif
#ifdef USE_FOG
    color = applyFog(color, input.positionWorld);
#endif
    color = finalizeColor(color);
    var finalOutput = vec4f(color, finalAlpha);
#ifdef MATERIAL_HOOK_FRAGMENT_BEFORE_OUTPUT
    finalOutput = materialHookFragmentBeforeOutput(finalOutput);
#endif
    return finalOutput;
}