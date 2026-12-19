#include "common/vertex-out/mesh-standard"
#include "common/binding/camera"
#include "common/binding/transform"

#ifdef USE_SKINNING
#include "common/binding/skeleton"
#include "common/method/skinning"
#endif
#ifdef USE_INSTANCING
#include "common/method/instancing"
#endif

@vertex
fn vertexMain(
  @location(#{positionLocation}) pos: vec3f,
  @location(#{uvLocation}) uv: vec2f,
  @location(#{normalLocation}) normal: vec3f
#ifdef USE_TANGENT
  , @location(#{tangentLocation}) tangent: vec4f
#endif
#ifdef USE_VERTEX_COLOR
  , @location(#{vertexColorLocation}) vertexColor: vec4f
#endif
#ifdef USE_SKINNING
  , @location(#{jointsLocation}) joints: vec4<u32>
  , @location(#{weightsLocation}) weights: vec4f
#endif
#ifdef USE_INSTANCING
  , @location(#{instanceMatrix0}) instanceMat0: vec4f
  , @location(#{instanceMatrix1}) instanceMat1: vec4f
  , @location(#{instanceMatrix2}) instanceMat2: vec4f
  , @location(#{instanceMatrix3}) instanceMat3: vec4f
#ifdef USE_INSTANCE_COLOR
  , @location(#{instanceColor}) instanceColor: vec4f
#endif
#endif
#ifdef USE_UV2
  , @location(#{uv2Location}) uv2: vec2f
#endif
) -> VertexOutMeshStandard {
  var out: VertexOutMeshStandard;

#ifdef USE_SKINNING
  let skinMatrix = getSkinMatrix(joints, weights);
  var skinnedPos = (skinMatrix * vec4f(pos, 1.0)).xyz;
  var skinnedNormal = (skinMatrix * vec4f(normal, 0.0)).xyz;
#else
  var skinnedPos = pos;
  var skinnedNormal = normal;
#endif
#ifdef MATERIAL_HOOK_VERTEX_POSITION
  skinnedPos = materialHookVertexPosition(skinnedPos);
#endif
#ifdef MATERIAL_HOOK_VERTEX_NORMAL
  skinnedNormal = materialHookVertexNormal(skinnedNormal);
#endif

#ifdef USE_INSTANCING
  let instanceMat = instanceMatrixFromColumns(instanceMat0, instanceMat1, instanceMat2, instanceMat3);
  let world = transform.world * instanceMat;
  let normalMat = transform.normal * instanceNormalMatrix(instanceMat);
#else
  let world = transform.world;
  let normalMat = transform.normal;
#endif

  var worldPos = world * vec4f(skinnedPos, 1.0);
#ifdef MATERIAL_HOOK_VERTEX_WORLD_POSITION
  worldPos = vec4f(materialHookVertexWorldPosition(worldPos.xyz), 1.0);
#endif
  out.mvpPosition = camera.viewProjection * worldPos;
  out.positionWorld = worldPos.xyz;
  out.normalWorld = normalize((normalMat * vec4f(skinnedNormal, 0.0)).xyz);

#ifdef USE_TANGENT
#ifdef USE_SKINNING
  let skinnedTangent = (skinMatrix * vec4f(tangent.xyz, 0.0)).xyz;
#else
  let skinnedTangent = tangent.xyz;
#endif
  var tanWorld = normalize((normalMat * vec4f(skinnedTangent, 0.0)).xyz);
  tanWorld = normalize(tanWorld - out.normalWorld * dot(tanWorld, out.normalWorld));
  let bitanSign = tangent.w;
  out.tangentWorld = tanWorld;
  out.bitangentWorld = cross(tanWorld,out.normalWorld) * bitanSign;
#endif

  out.uv = uv;
#ifdef USE_UV2
  out.uv2 = uv2;
#endif
#ifdef USE_VERTEX_COLOR
  out.vertexColor = vertexColor;
#endif

#ifdef USE_INSTANCE_COLOR
  out.instanceColor = instanceColor;
#endif
#ifdef USE_CLIP_PLANES_LOCAL
#ifdef USE_INSTANCING
  // 实例批：本地空间为"批内本地空间"（已乘实例矩阵，未乘实体世界矩阵）
  out.positionObject = (instanceMat * vec4f(skinnedPos, 1.0)).xyz;
#else
  out.positionObject = skinnedPos;
#endif
#endif
  return out;
}