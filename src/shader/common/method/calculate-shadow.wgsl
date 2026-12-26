#include "common/binding/light-in"

// 沿接收面法线偏移阴影查找位置（世界空间），偏移量 = shadowNormalBias × 单纹素世界尺寸。
// 法线未归一化时先归一化；零长度法线回退为不移位。
fn applyShadowNormalOffset(worldPos:vec3f, normal:vec3f, light:LightIn, texelWorldSize:f32) -> vec3f {
    let normalLength = length(normal);
    let safeNormal = select(vec3f(0.0), normal / max(normalLength, 1e-6), normalLength > 1e-6);
    return worldPos + safeNormal * (light.shadowNormalBias * texelWorldSize);
}

fn calculatePointLightShadowWithNormal(worldPos:vec3f, normal:vec3f, light:LightIn, shadowIdx: i32) -> f32 {
    let toLight = worldPos - light.dirOrPosAndW.xyz;
    let distanceToLight = length(toLight);

    let ax = abs(toLight.x);
    let ay = abs(toLight.y);
    let az = abs(toLight.z);
    let useX = ax >= ay && ax >= az;
    let useY = ay >= ax && ay >= az;
    let useZ = !(useX || useY);
    let faceX = i32(!(toLight.x >= 0.0)) * 1;
    let faceY = 2 + i32(!(toLight.y >= 0.0));
    let faceZ = 4 + i32(!(toLight.z >= 0.0));
    let faceOffset = i32(useX) * faceX + i32(useY) * faceY + i32(useZ) * faceZ;

    let pointShadow = shadows[shadowIdx + faceOffset];
    let baseClipPos = pointShadow.viewProj * vec4f(worldPos, 1.0);
    // 点光阴影为 90° 透视，tanHalfFov = 1
    let texelWorldSize = 2.0 * abs(baseClipPos.w) / max(pointShadow.mapSize, 1.0);
    let sampleWorldPos = applyShadowNormalOffset(worldPos, normal, light, texelWorldSize);
    let clipPos = pointShadow.viewProj * vec4f(sampleWorldPos, 1.0);
    let ndc = clipPos.xyz / clipPos.w;

    var uv = ndc.xy * 0.5 + 0.5;
    uv.y = 1.0 - uv.y;
    let safeUv = clamp(uv, vec2f(0.0), vec2f(1.0));
    let safeDepth = clamp(ndc.z - pointShadow.bias, 0.0, 1.0);
    let inRange = distanceToLight <= light.range;
    let inShadowUv = uv.x >= 0.0 && uv.x <= 1.0 && uv.y >= 0.0 && uv.y <= 1.0;
    let inShadowDepth = ndc.z >= -1.0 && ndc.z <= 1.0;
    let visibleMask = inRange && inShadowUv && inShadowDepth;

    var factor = 0.0;
    let texel = 1.0 / pointShadow.mapSize;
    for (var x: i32 = -2; x < 2; x++) {
        for (var y: i32 = -2; y < 2; y++) {
            let offset = vec2f(f32(x), f32(y)) * texel;
            let sample = textureSampleCompare(shadowDepthArray, shadowSampler, safeUv + offset, shadowIdx + faceOffset, safeDepth);
            factor += select(1.0, sample, visibleMask);
        }
    }
    let sample = factor / 16.0;
    return select(1.0, sample, visibleMask);
}

fn calculatePointLightShadow(worldPos:vec3f, light:LightIn, shadowIdx: i32) -> f32 {
    return calculatePointLightShadowWithNormal(worldPos, vec3f(0.0), light, shadowIdx);
}

fn calculateSpotLightShadowWithNormal(worldPos:vec3f, normal:vec3f, light:LightIn, shadowIdx: i32) -> f32 {
    let distanceToLight = distance(worldPos, light.dirOrPosAndW.xyz);
    let inRange = distanceToLight <= light.range;

    let shadow = shadows[shadowIdx];
    let baseClipPos = shadow.viewProj * vec4f(worldPos, 1.0);
    let cosOuter = clamp(light.spotOuterCos, 1e-3, 1.0);
    let sinOuter = sqrt(max(1.0 - cosOuter * cosOuter, 0.0));
    let tanHalfFov = min(sinOuter / cosOuter, 4.0);
    let texelWorldSize = 2.0 * abs(baseClipPos.w) * tanHalfFov / max(shadow.mapSize, 1.0);
    let sampleWorldPos = applyShadowNormalOffset(worldPos, normal, light, texelWorldSize);
    let clipPos = shadow.viewProj * vec4f(sampleWorldPos, 1.0);
    let ndc = clipPos.xyz / clipPos.w;

    var uv = ndc.xy * 0.5 + 0.5;
    uv.y = 1.0 - uv.y;
    let safeUv = clamp(uv, vec2f(0.0), vec2f(1.0));
    let safeDepth = clamp(ndc.z - shadow.bias, 0.0, 1.0);
    let visibleMask = inRange && uv.x >= 0.0 && uv.x <= 1.0 && uv.y >= 0.0 && uv.y <= 1.0 && ndc.z >= 0.0 && ndc.z <= 1.0;

    var factor = 0.0;
    let texel = 1.0 / shadow.mapSize;
    for (var x: i32 = -2; x < 2; x++) {
        for (var y: i32 = -2; y < 2; y++) {
            let offset = vec2f(f32(x), f32(y)) * texel;
            let sample = textureSampleCompare(shadowDepthArray, shadowSampler, safeUv + offset, shadowIdx, safeDepth);
            factor += select(1.0, sample, visibleMask);
        }
    }
    let sample = factor / 16.0;
    return select(1.0, sample, visibleMask);
}

fn calculateSpotLightShadow(worldPos:vec3f, light:LightIn, shadowIdx: i32) -> f32 {
    return calculateSpotLightShadowWithNormal(worldPos, vec3f(0.0), light, shadowIdx);
}

fn calculateDirectionalLightShadowWithNormal(worldPos:vec3f, normal:vec3f, light:LightIn, shadowIdx: i32) -> f32 {
    let cameraViewPosition = camera.view * vec4f(worldPos, 1.0);
    let viewDepth = -cameraViewPosition.z;

    var cascadeIndex = 0;
    if (light.cascadeCount >= 2.0 && viewDepth > light.cascadeSplit1) {
        cascadeIndex = 1;
    }
    if (light.cascadeCount >= 3.0 && viewDepth > light.cascadeSplit2) {
        cascadeIndex = 2;
    }
    if (light.cascadeCount >= 4.0 && viewDepth > light.cascadeSplit3) {
        cascadeIndex = 3;
    }

    let shadow = shadows[shadowIdx + cascadeIndex];
    let sampleWorldPos = applyShadowNormalOffset(worldPos, normal, light, shadow.texelWorldSize);
    let clipPos = shadow.viewProj * vec4f(sampleWorldPos, 1.0);
    let ndc = clipPos.xyz / clipPos.w;

    var uv = ndc.xy * 0.5 + 0.5;
    uv.y = 1.0 - uv.y;
    let safeUv = clamp(uv, vec2f(0.0), vec2f(1.0));
    let safeDepth = clamp(ndc.z - shadow.bias, 0.0, 1.0);
    let visibleMask = uv.x >= 0.0 && uv.x <= 1.0 && uv.y >= 0.0 && uv.y <= 1.0 && ndc.z >= -1.0 && ndc.z <= 1.0;

    var factor = 0.0;
    let texel = 1.0 / shadow.mapSize;
    for (var x: i32 = -2; x < 2; x++) {
        for (var y: i32 = -2; y < 2; y++) {
            let offset = vec2f(f32(x), f32(y)) * texel;
            let sample = textureSampleCompare(shadowDepthArray, shadowSampler, safeUv + offset, shadowIdx + cascadeIndex, safeDepth);
            factor += select(1.0, sample, visibleMask);
        }
    }
    let sample = factor / 16.0;
    return select(1.0, sample, visibleMask);
}

fn calculateDirectionalLightShadow(worldPos:vec3f, light:LightIn, shadowIdx: i32) -> f32 {
    return calculateDirectionalLightShadowWithNormal(worldPos, vec3f(0.0), light, shadowIdx);
}

// 带法线偏移的阴影查询：内置材质传入着色法线；旧版 `calculateShadow(worldPos, light)` 不带法线偏移，保留兼容。
fn calculateShadowWithNormal(worldPos:vec3f, normal:vec3f, light:LightIn) -> f32 {
    if (light.enabled ==0 || light.castShadow ==0) {
        return 1.0;
    }

    let shadowIdxF = light.shadowLightIndex;
    if(shadowIdxF < 0.0){
        return 1.0;
    }
    let shadowIdx = i32(shadowIdxF);
    switch(u32(light.lightType)){
        case LIGHT_TYPE_POINT:{
            return calculatePointLightShadowWithNormal(worldPos, normal, light, shadowIdx);
        }
        case LIGHT_TYPE_DIRECTIONAL:{
            return calculateDirectionalLightShadowWithNormal(worldPos, normal, light, shadowIdx);
        }
        case LIGHT_TYPE_SPOT:{
            return calculateSpotLightShadowWithNormal(worldPos, normal, light, shadowIdx);
        }
        default:{
            return 1.0;
        }
    }
}

fn calculateShadow(worldPos:vec3f, light:LightIn) -> f32 {
    return calculateShadowWithNormal(worldPos, vec3f(0.0), light);
}