[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/render/render-stats](../README.md) / RENDER\_STATS\_TYPE

# Enumeration: RENDER\_STATS\_TYPE

Defined in: [src/core/render/render-stats.ts:7](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-stats.ts#L7)

渲染核心统计键。

统计键按模块就近定义：`Stats`（`util/stats.ts`）只接收字符串键，
不依赖任何具体模块，因此新增指标无需修改 Stats 本体。

## Enumeration Members

### CULLED\_BY\_FRUSTUM

> **CULLED\_BY\_FRUSTUM**: `"culled_by_frustum"`

Defined in: [src/core/render/render-stats.ts:9](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-stats.ts#L9)

被视锥剔除的渲染项数量（每帧累加）

***

### CULLED\_BY\_LAYER

> **CULLED\_BY\_LAYER**: `"culled_by_layer"`

Defined in: [src/core/render/render-stats.ts:11](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-stats.ts#L11)

被相机 `layerMask` 剔除的渲染项数量（每帧累加）

***

### LIGHT\_DROPPED\_COUNT

> **LIGHT\_DROPPED\_COUNT**: `"light_dropped_count"`

Defined in: [src/core/render/render-stats.ts:19](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-stats.ts#L19)

因预算被丢弃的灯数（含视锥 / range 粗筛淘汰与预算溢出）

***

### LIGHT\_SELECTED\_COUNT

> **LIGHT\_SELECTED\_COUNT**: `"light_selected_count"`

Defined in: [src/core/render/render-stats.ts:17](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-stats.ts#L17)

本帧写入 UBO 的灯数（多视口按视口累加）

***

### LOD\_LEVEL\_SAMPLES

> **LOD\_LEVEL\_SAMPLES**: `"lod_level_samples"`

Defined in: [src/core/render/render-stats.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-stats.ts#L15)

LOD 级别选择次数（每帧每物体 1 次，用于确认 LOD 确实在跑）

***

### LOD\_LEVEL\_SWITCHES

> **LOD\_LEVEL\_SWITCHES**: `"lod_level_switches"`

Defined in: [src/core/render/render-stats.ts:13](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-stats.ts#L13)

LOD 级别切换次数（每物体每次切换计 1）

***

### RAYCAST\_CANDIDATES

> **RAYCAST\_CANDIDATES**: `"raycast_candidates"`

Defined in: [src/core/render/render-stats.ts:29](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-stats.ts#L29)

粗相位产出的候选组件数

***

### RAYCAST\_HITS

> **RAYCAST\_HITS**: `"raycast_hits"`

Defined in: [src/core/render/render-stats.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-stats.ts#L33)

窄相位最终命中次数

***

### RAYCAST\_PRIMITIVE\_TESTS

> **RAYCAST\_PRIMITIVE\_TESTS**: `"raycast_primitive_tests"`

Defined in: [src/core/render/render-stats.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-stats.ts#L31)

窄相位图元测试次数（三角形 / 线段 / 点）

***

### RAYCAST\_RAYS

> **RAYCAST\_RAYS**: `"raycast_rays"`

Defined in: [src/core/render/render-stats.ts:27](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-stats.ts#L27)

射线查询次数（每次 `pick` / `pickAll` 计 1）

***

### SHADOW\_LIGHT\_DROPPED

> **SHADOW\_LIGHT\_DROPPED**: `"shadow_light_dropped"`

Defined in: [src/core/render/render-stats.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-stats.ts#L21)

因 `MAX_SHADOW_CAST_LIGHTS` 被丢弃的投影灯

***

### SPATIAL\_QUERY\_CANDIDATES

> **SPATIAL\_QUERY\_CANDIDATES**: `"spatial_query_candidates"`

Defined in: [src/core/render/render-stats.ts:25](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-stats.ts#L25)

空间索引查询返回的候选条目数

***

### SPATIAL\_REBUILD\_COUNT

> **SPATIAL\_REBUILD\_COUNT**: `"spatial_rebuild_count"`

Defined in: [src/core/render/render-stats.ts:23](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/render/render-stats.ts#L23)

空间索引全量重建次数（每帧累加；用于确认没在每帧重建）
