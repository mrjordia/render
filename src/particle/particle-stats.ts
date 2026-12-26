/**
 * 粒子系统统计键。
 *
 * 与 `Stats` 解耦：Stats 只接收字符串键，键的定义属于使用方模块。
 */
export enum PARTICLE_STATS_TYPE {
    /** 每帧参与更新的发射器数量 */
    PARTICLE_EMITTERS = 'particle_emitters',
    /** 每帧存活粒子总数 */
    PARTICLE_ALIVE = 'particle_alive',
    /** 每帧新生成粒子数 */
    PARTICLE_SPAWNED = 'particle_spawned',
    /** 每帧因容量/上限被拒绝的粒子数（CPU billboard / 网格粒子组件累计） */
    PARTICLE_OVERFLOW = 'particle_overflow',
    /** 每帧实例缓冲上传字节数 */
    PARTICLE_UPLOAD_BYTES = 'particle_upload_bytes',
    /** 每帧 `ParticleSystem.update` 耗时（毫秒，含 CPU 模拟与提交前缓冲写入，不含 GPU dispatch 与渲染） */
    PARTICLE_UPDATE_MS = 'particle_update_ms',
    /** 每帧 CPU billboard 透明排序耗时（毫秒；仅 `sortMode: CAMERA` 且相机有效时累加） */
    PARTICLE_SORT_MS = 'particle_sort_ms',
    /** 每帧 GPU 粒子发射器数量 */
    PARTICLE_GPU_EMITTERS = 'particle_gpu_emitters',
    /** 每帧 GPU 粒子活跃实例数（固定池） */
    PARTICLE_GPU_ACTIVE = 'particle_gpu_active',
    /** 每帧 GPU 粒子 compute dispatch 次数 */
    PARTICLE_GPU_DISPATCH = 'particle_gpu_dispatch',
    /** 每帧 CPU 网格粒子发射器数量 */
    PARTICLE_MESH_EMITTERS = 'particle_mesh_emitters',
    /** 每帧 CPU 网格粒子活跃实例数 */
    PARTICLE_MESH_ACTIVE = 'particle_mesh_active',
}
