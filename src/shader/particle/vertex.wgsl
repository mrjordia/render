#include "common/binding/camera"
#include "common/binding/transform"
#include "common/vertex-out/particle"
#include "common/binding/point-ubo"
#include "common/method/color"

@vertex
fn vertexMain(
    @location(#{positionLocation}) quadPos:vec3f,
    @location(#{uvLocation}) localUv:vec2f,
    @location(#{instancePositionLocation}) instancePos:vec3f,
    @location(#{instanceColorLocation}) instanceColor:vec4f,
    @location(#{instanceSizeLocation}) instanceSize:f32,
    @location(#{instanceUvLocation}) instanceUv:vec4f,
    @location(#{instanceMiscLocation}) instanceMisc:vec4f,
    @location(#{instanceVelocityLocation}) instanceVelocity:vec4f
) -> VertexOutParticle {
    var out:VertexOutParticle;

#ifdef USE_WORLD_SPACE
    // WORLD：位置已在世界空间（发射时由实体世界矩阵生成）
    let worldParticlePos = instancePos;
#else
    // LOCAL：位置是实体本地坐标
    let worldParticlePos = (transform.world * vec4f(instancePos, 1.0)).xyz;
#endif

    let camWorldPos = camera.inverseView[3].xyz;
    let viewDir = normalize(worldParticlePos - camWorldPos);

    let upBase = vec3f(0,1,0);
    var right = cross(upBase, viewDir);
    if (dot(right, right) < 0.000001) {
        right = cross(vec3f(1.0, 0.0, 0.0), viewDir);
    }
    right = normalize(right);
    var up = normalize(cross(viewDir, right));
    var stretch = 1.0;

#ifdef USE_BILLBOARD_VELOCITY_STRETCH
#ifdef USE_WORLD_SPACE
    let worldVelocity = instanceVelocity.xyz;
#else
    let worldVelocity = (transform.world * vec4f(instanceVelocity.xyz, 0.0)).xyz;
#endif
    let projectedVelocity = worldVelocity - viewDir * dot(worldVelocity, viewDir);
    let projectedLength = length(projectedVelocity);
    if (projectedLength > 0.0001) {
        up = projectedVelocity / projectedLength;
        right = normalize(cross(up, viewDir));
        stretch = 1.0 + length(worldVelocity) * ubo.particleParams.x;
    }
#endif

#ifdef USE_BILLBOARD_AXIS
    var axis = ubo.particleAxis.xyz;
#ifndef USE_WORLD_SPACE
    axis = (transform.world * vec4f(axis, 0.0)).xyz;
#endif
    let axisLength = length(axis);
    if (axisLength > 0.0001) {
        let axisUp = axis / axisLength;
        let axisRight = cross(axisUp, viewDir);
        if (dot(axisRight, axisRight) > 0.000001) {
            up = axisUp;
            right = normalize(axisRight);
        }
    }
#endif

    var quad = quadPos.xy;
#ifdef USE_ROTATION
    // instanceMisc.x = 旋转弧度。旋转顶点位置即可让贴图随四边形一起旋转。
    let rot = instanceMisc.x;
    let cosRot = cos(rot);
    let sinRot = sin(rot);
    quad = vec2f(quad.x * cosRot - quad.y * sinRot, quad.x * sinRot + quad.y * cosRot);
#endif

    var particleSize = ubo.baseSize * instanceSize;
    if(ubo.usePerspective > 0.5){
        let dist = length(worldParticlePos - camWorldPos);
        particleSize /= dist;
    }

    let worldOffset = right * quad.x * particleSize + up * quad.y * particleSize * stretch;
    let finalWorldPos = worldParticlePos + worldOffset;

    out.mvpPosition = camera.viewProjection * vec4f(finalWorldPos, 1.0);
    var baseAlbedo = ubo.baseAlbedo;
#ifdef DECODE_ALBEDO_COLOR_SRGB
    baseAlbedo = srgbToLinear3(baseAlbedo);
#endif
    var instanceColorLinear = instanceColor;
#ifdef DECODE_INSTANCE_COLOR_SRGB
    instanceColorLinear.rgb = srgbToLinear3(instanceColorLinear.rgb);
#endif
    out.albedo = vec4f(baseAlbedo, ubo.opacity) * instanceColorLinear;
    out.uv = localUv * instanceUv.xy + instanceUv.zw;
#ifdef USE_FOG
    out.positionWorld = finalWorldPos;
#endif
    return out;
}
