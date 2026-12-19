[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [animation/animation-stats](../README.md) / ANIMATION\_STATS\_TYPE

# Enumeration: ANIMATION\_STATS\_TYPE

Defined in: [src/animation/animation-stats.ts:6](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-stats.ts#L6)

动画子系统统计键。

字符串值保持稳定，便于已有日志/报表继续匹配；新增指标直接在此追加即可。

## Enumeration Members

### ANIMATION\_ACTIVE\_STATES

> **ANIMATION\_ACTIVE\_STATES**: `"animation_active_states"`

Defined in: [src/animation/animation-stats.ts:16](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-stats.ts#L16)

每帧活跃播放状态总数（含跨 Viewport 重复计数）

***

### ANIMATION\_ENTITIES

> **ANIMATION\_ENTITIES**: `"animation_entities"`

Defined in: [src/animation/animation-stats.ts:14](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-stats.ts#L14)

每帧参与动画更新的实体数（Skeleton + Animation 同时启用）

***

### ANIMATION\_LAYER\_BLENDS

> **ANIMATION\_LAYER\_BLENDS**: `"animation_layer_blends"`

Defined in: [src/animation/animation-stats.ts:22](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-stats.ts#L22)

每帧骨骼混合次数（普通层写入 + 加法层叠加）

***

### ANIMATION\_PALETTE\_UPLOAD\_BYTES

> **ANIMATION\_PALETTE\_UPLOAD\_BYTES**: `"animation_palette_upload_bytes"`

Defined in: [src/animation/animation-stats.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-stats.ts#L26)

每帧蒙皮调色板上传字节数

***

### ANIMATION\_PALETTE\_UPLOADS

> **ANIMATION\_PALETTE\_UPLOADS**: `"animation_palette_uploads"`

Defined in: [src/animation/animation-stats.ts:24](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-stats.ts#L24)

每帧蒙皮调色板上传次数；无活跃状态仍上传时会计入

***

### ANIMATION\_TRACK\_LOOKUPS

> **ANIMATION\_TRACK\_LOOKUPS**: `"animation_track_lookups"`

Defined in: [src/animation/animation-stats.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-stats.ts#L18)

每帧轨道查找次数；用于暴露 O(骨骼 × 状态 × 轨道) 的线性查找成本

***

### ANIMATION\_TRACK\_SAMPLES

> **ANIMATION\_TRACK\_SAMPLES**: `"animation_track_samples"`

Defined in: [src/animation/animation-stats.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-stats.ts#L20)

每帧真正执行的关键帧采样次数

***

### ANIMATION\_UPDATE\_MS

> **ANIMATION\_UPDATE\_MS**: `"animation_update_ms"`

Defined in: [src/animation/animation-stats.ts:12](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-stats.ts#L12)

动画系统每帧总耗时（毫秒）。
所有 Viewport 的 AnimationSystem.update 会累加到同一帧；
多 Viewport 共享场景时可据此判断重复驱动成本。

***

### ANIMATION\_UPLOADS\_WITHOUT\_STATE

> **ANIMATION\_UPLOADS\_WITHOUT\_STATE**: `"animation_uploads_without_state"`

Defined in: [src/animation/animation-stats.ts:28](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/animation/animation-stats.ts#L28)

每帧“没有任何活跃播放状态却仍上传调色板”的次数
