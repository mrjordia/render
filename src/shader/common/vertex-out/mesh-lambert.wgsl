struct VertexOutMeshLambert {
    @builtin(position) mvpPosition: vec4f,
    @location(0) uv: vec2f,
    @location(1) normalWorld: vec3f,
    @location(2) positionWorld: vec3f,
#ifdef USE_INSTANCE_COLOR
    @location(3) instanceColor: vec4f,
#endif
#ifdef USE_CLIP_PLANES_LOCAL
    @location(4) positionObject: vec3f,
#endif
#ifdef USE_VERTEX_COLOR
    @location(5) vertexColor: vec4f,
#endif
#ifdef USE_UV2
    @location(6) uv2: vec2f,
#endif
}