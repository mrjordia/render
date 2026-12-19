[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/hook/hook-phase](../README.md) / HOOK\_PHASE

# Enumeration: HOOK\_PHASE

Defined in: [src/core/hook/hook-phase.ts:18](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-phase.ts#L18)

生命周期钩子相位。

## Remarks

相位决定钩子在每帧固定阶段被派发的位置，是钩子顺序的唯一结构约束：
同一相位内的钩子按 `order` 升序执行，不同相位之间不可比较、也不会互相穿插。

相位分为两级作用域：
- **引擎级**（[HOOK\_PHASE.FRAME\_BEGIN](#frame_begin) / [HOOK\_PHASE.FRAME\_END](#frame_end)）：每帧一次，由 `Engine.addHook` 注册；
- **视口级**（其余相位）：每个视口各派发一次，由 `Viewport.addHook` 注册。

唯一例外是 [HOOK\_PHASE.UPDATE](#update)：它与视口内的系统共用同一优先级轴，
由 `Viewport.update` 合并成一个有序序列派发，因此可以精确落在两个系统之间。

相位只提供插入点，不提供替换系统或 Pass 的能力。

## Enumeration Members

### AFTER\_RECORD

> **AFTER\_RECORD**: `"after-record"`

Defined in: [src/core/hook/hook-phase.ts:52](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-phase.ts#L52)

视口级：所有 Pass 录制完成、命令排序与提交之前。

此时仍可向命令队列追加命令，追加的绘制会参与本帧的排序与提交。

***

### AFTER\_SUBMIT

> **AFTER\_SUBMIT**: `"after-submit"`

Defined in: [src/core/hook/hook-phase.ts:54](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-phase.ts#L54)

视口级：命令缓冲已提交、组级最终输出之前。

***

### AFTER\_UPDATE

> **AFTER\_UPDATE**: `"after-update"`

Defined in: [src/core/hook/hook-phase.ts:40](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-phase.ts#L40)

视口级：系统更新、灯光预算选择与空间索引刷新完成后。

此时世界矩阵、动画姿态、灯光选择结果与空间索引均为当前帧结果，
但仍然早于任何 Pass 的资源准备。

***

### BEFORE\_RENDER

> **BEFORE\_RENDER**: `"before-render"`

Defined in: [src/core/hook/hook-phase.ts:46](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-phase.ts#L46)

视口级：所有 Pass 的资源准备完成、开始录制绘制之前。

此时命令队列已按视口重置、阴影任务已编译完成，可安全追加绘制命令。

***

### BEFORE\_UPDATE

> **BEFORE\_UPDATE**: `"before-update"`

Defined in: [src/core/hook/hook-phase.ts:26](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-phase.ts#L26)

视口级：场景目标同步完成后、系统更新之前。

此时像素矩形与 HDR 场景目标已就绪，而实体的世界矩阵尚未刷新。

***

### FRAME\_BEGIN

> **FRAME\_BEGIN**: `"frame-begin"`

Defined in: [src/core/hook/hook-phase.ts:20](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-phase.ts#L20)

引擎级：每帧开始，在 `Renderer.beginFrame` 之后、任何视口更新之前。

***

### FRAME\_END

> **FRAME\_END**: `"frame-end"`

Defined in: [src/core/hook/hook-phase.ts:56](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-phase.ts#L56)

引擎级：每帧结束，在纹理池回收之后、请求下一帧之前。

***

### UPDATE

> **UPDATE**: `"update"`

Defined in: [src/core/hook/hook-phase.ts:33](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-phase.ts#L33)

视口级：与系统合并派发。

`order` 与 `SYSTEM_PRIORITY` 同轴，可使用 `HOOK_ORDER` 中的锚点落在指定系统之间；
与某个系统优先级相同时，该系统先执行、钩子后执行。
