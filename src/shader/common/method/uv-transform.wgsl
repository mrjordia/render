// 材质贴图槽 UV 变换：transformA 为行优先 2x2 矩阵 (a00, a01, a10, a11)，transformB.xy 为 offset。
fn applyUvTransform(uv: vec2f, transformA: vec4f, transformB: vec4f) -> vec2f {
    return vec2f(
        dot(transformA.xy, uv),
        dot(transformA.zw, uv)
    ) + transformB.xy;
}

// 按材质 UBO 的 uvSetMask 位选择 UV 集；slot 对应 TEXTURE_UV_SLOT。
fn selectUvSet(uv0: vec2f, uv1: vec2f, uvSetMask: f32, slot: u32) -> vec2f {
    return select(uv0, uv1, ((u32(uvSetMask) >> slot) & 1u) != 0u);
}
