// 反射探针 mip 降采样：全屏三角形 + 线性采样源 mip，写入目标 mip。
// 目标面由 RenderPass 的 colorView 指定，无需 uniform。

struct ReflectionMipOut {
    @builtin(position) position: vec4f,
    @location(0) uv: vec2f,
}

@group(0) @binding(0) var srcTexture: texture_2d<f32>;
@group(0) @binding(1) var srcSampler: sampler;

@vertex fn vertexMain(@builtin(vertex_index) i: u32) -> ReflectionMipOut {
    let positions = array<vec2f, 3>(
        vec2f(-1.0, -1.0),
        vec2f(3.0, -1.0),
        vec2f(-1.0, 3.0)
    );
    let p = positions[i];
    var out: ReflectionMipOut;
    out.position = vec4f(p, 0.0, 1.0);
    // 纹理坐标原点在左上：clip.y = +1 对应 uv.y = 0，保证降采样不翻转方向
    out.uv = vec2f((p.x + 1.0) * 0.5, (1.0 - p.y) * 0.5);
    return out;
}

@fragment fn fragmentMain(input: ReflectionMipOut) -> @location(0) vec4f {
    let color = textureSampleLevel(srcTexture, srcSampler, input.uv, 0.0);
    return vec4f(color.rgb, 1.0);
}
