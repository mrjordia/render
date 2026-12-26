#include "common/vertex-out/particle"
#include "common/binding/point-ubo"
#include "common/binding/texture-albedo"
#include "common/binding/texture-sampler"
#include "common/method/uv-transform"
#include "common/method/color"
#include "common/method/tonemap"
#ifdef USE_FOG
#include "common/method/fog"
#endif

@fragment
fn fragmentMain(in:VertexOutParticle) -> @location(0) vec4f {
    let albedoUv = applyUvTransform(in.uv, ubo.uvTransformA[0], ubo.uvTransformB[0]);
    var texCol = textureSample(textureAlbedo, samplerAlbedo, albedoUv);
#ifdef DECODE_ALBEDO_SRGB
    texCol.rgb = srgbToLinear3(texCol.rgb);
#endif
    var finalColor = texCol * in.albedo;
    if(finalColor.a < 0.01){
        discard;
    }
#ifdef USE_FOG
    finalColor = vec4f(applyFog(finalColor.rgb, in.positionWorld), finalColor.a);
#endif
    finalColor.rgb = finalizeColor(finalColor.rgb);
    return finalColor;
}
