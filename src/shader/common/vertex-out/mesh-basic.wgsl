struct VertexOutMeshBasic {
    @builtin(position) mvpPosition: vec4f,
    @location(0) uv: vec2f,
#ifdef USE_INSTANCE_COLOR
    @location(1) instanceColor: vec4f,
#endif
#ifdef USE_WORLD_POSITION
    @location(2) positionWorld: vec3f,
#endif
#ifdef USE_CLIP_PLANES_LOCAL
    @location(3) positionObject: vec3f,
#endif
#ifdef USE_VERTEX_COLOR
    @location(4) vertexColor: vec4f,
#endif
#ifdef USE_UV2
    @location(5) uv2: vec2f,
#endif
};