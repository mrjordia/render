/**
 * 渲染核心统计键。
 *
 * 统计键按模块就近定义：`Stats`（`util/stats.ts`）只接收字符串键，
 * 不依赖任何具体模块，因此新增指标无需修改 Stats 本体。
 */
export enum RENDER_STATS_TYPE {
    /** 被视锥剔除的渲染项数量（每帧累加） */
    CULLED_BY_FRUSTUM = 'culled_by_frustum',
    /** 被相机 `layerMask` 剔除的渲染项数量（每帧累加） */
    CULLED_BY_LAYER = 'culled_by_layer',
    /** LOD 级别切换次数（每物体每次切换计 1） */
    LOD_LEVEL_SWITCHES = 'lod_level_switches',
    /** LOD 级别选择次数（每帧每物体 1 次，用于确认 LOD 确实在跑） */
    LOD_LEVEL_SAMPLES = 'lod_level_samples',
    /** 本帧写入 UBO 的灯数（多视口按视口累加） */
    LIGHT_SELECTED_COUNT = 'light_selected_count',
    /** 因预算被丢弃的灯数（含视锥 / range 粗筛淘汰与预算溢出） */
    LIGHT_DROPPED_COUNT = 'light_dropped_count',
    /** 因 `MAX_SHADOW_CAST_LIGHTS` 被丢弃的投影灯 */
    SHADOW_LIGHT_DROPPED = 'shadow_light_dropped',
    /** 空间索引全量重建次数（每帧累加；用于确认没在每帧重建） */
    SPATIAL_REBUILD_COUNT = 'spatial_rebuild_count',
    /** 空间索引查询返回的候选条目数 */
    SPATIAL_QUERY_CANDIDATES = 'spatial_query_candidates',
    /** 射线查询次数（每次 `pick` / `pickAll` 计 1） */
    RAYCAST_RAYS = 'raycast_rays',
    /** 粗相位产出的候选组件数 */
    RAYCAST_CANDIDATES = 'raycast_candidates',
    /** 窄相位图元测试次数（三角形 / 线段 / 点） */
    RAYCAST_PRIMITIVE_TESTS = 'raycast_primitive_tests',
    /** 窄相位最终命中次数 */
    RAYCAST_HITS = 'raycast_hits',
    /** 动态反射探针完成捕获的次数（每完成一个探针的 6 面 + mip 链计 1） */
    REFLECTION_PROBES_CAPTURED = 'reflection_probes_captured',
    /** 因探针预算 / 筛选被丢弃的动态反射探针数量 */
    REFLECTION_PROBES_DROPPED = 'reflection_probes_dropped',
    /** 动态反射探针提交的面渲染离线 pass 数量（每探针每次捕获最多 6） */
    REFLECTION_FACE_DRAWS = 'reflection_face_draws',
    /** 动态反射探针提交的 mip 降采样离线 pass 数量 */
    REFLECTION_MIP_DRAWS = 'reflection_mip_draws',
}
