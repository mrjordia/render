[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/hook/hook-registry](../README.md) / HookRegistry

# Class: HookRegistry

Defined in: [src/core/hook/hook-registry.ts:250](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L250)

视口级钩子注册表。

## Remarks

- 按相位分桶；桶内按 `order` 升序、`order` 相同按注册先后执行，保证顺序稳定；
- 派发期间新增的钩子延迟到本次派发结束后生效，避免遍历过程中修改集合；
- 派发期间注销的钩子立即跳过，并在派发结束时从桶中移除；
- 单个钩子抛错只记录日志，连续失败达到阈值后自动禁用，不影响其余钩子与整帧渲染；
- 支持按注册项或按「场景 + 名称」去重，避免同一逻辑在多视口下重复执行；
- 始终维护执行 / 抛错 / 跳过计数，可通过 [HookRegistry.snapshot](#snapshot) 读取。

应用层通过 `Engine.addHook` / `Viewport.addHook` 使用；注册表本身不依赖 GPU，可独立测试。

## Constructors

### Constructor

> **new HookRegistry**(): `HookRegistry`

#### Returns

`HookRegistry`

## Accessors

### revision

#### Get Signature

> **get** **revision**(): `number`

Defined in: [src/core/hook/hook-registry.ts:265](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L265)

结构版本号：注册、注销与销毁时自增。

宿主可据此判断缓存的有序派发序列是否需要重建；`enabled` 等运行时状态变化不会改变该值。

##### Returns

`number`

## Methods

### add()

> **add**(`options`): [`HookHandle`](../interfaces/HookHandle.md)

Defined in: [src/core/hook/hook-registry.ts:284](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L284)

注册钩子。

#### Parameters

##### options

[`HookOptions`](../interfaces/HookOptions.md)

相位、相位内顺序、名称、启用状态、去重与失败策略、回调

#### Returns

[`HookHandle`](../interfaces/HookHandle.md)

钩子句柄

#### Throws

相位不在 [HOOK\_PHASES](../../hook-phase/variables/HOOK_PHASES.md) 内、去重模式非法，或 `update` 不是函数时抛出

***

### definitions()

> **definitions**(): [`HookDefinition`](../interfaces/HookDefinition.md)[]

Defined in: [src/core/hook/hook-registry.ts:347](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L347)

导出全部仍有效的注册项定义（按相位分桶顺序、桶内按执行顺序）。

#### Returns

[`HookDefinition`](../interfaces/HookDefinition.md)[]

钩子定义列表

#### Remarks

已注销的注册项不会导出；`enabled` 状态与各项策略原样保留。
导出结果可直接传给 `add` 重放到另一个注册表。

***

### destroy()

> **destroy**(): `void`

Defined in: [src/core/hook/hook-registry.ts:467](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L467)

注销全部钩子并清空注册表。

#### Returns

`void`

***

### dispatch()

> **dispatch**(`phase`, `createContext`): `void`

Defined in: [src/core/hook/hook-registry.ts:395](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L395)

派发指定相位的全部钩子。

相位内没有钩子时不会调用 `createContext`，因此不会产生上下文分配。

#### Parameters

##### phase

[`HOOK_PHASE`](../../hook-phase/enumerations/HOOK_PHASE.md)

相位

##### createContext

() => [`HookContext`](../../hook-context/interfaces/HookContext.md)

上下文工厂；同一次派发只调用一次

#### Returns

`void`

***

### entries()

> **entries**(`phase`): readonly [`HookEntryView`](../interfaces/HookEntryView.md)[]

Defined in: [src/core/hook/hook-registry.ts:274](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L274)

取得指定相位的注册项视图（按执行顺序的只读数组）。

#### Parameters

##### phase

[`HOOK_PHASE`](../../hook-phase/enumerations/HOOK_PHASE.md)

相位

#### Returns

readonly [`HookEntryView`](../interfaces/HookEntryView.md)[]

该相位的注册项；没有时返回空数组

***

### invoke()

> **invoke**(`entry`, `context`): `void`

Defined in: [src/core/hook/hook-registry.ts:420](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L420)

执行单个注册项。

#### Parameters

##### entry

[`HookEntryView`](../interfaces/HookEntryView.md)

注册项视图

##### context

[`HookContext`](../../hook-context/interfaces/HookContext.md)

执行上下文

#### Returns

`void`

#### Remarks

与 [HookRegistry.dispatch](#dispatch) 使用同一套语义：跳过已注销与未启用的项，
回调抛错只记录日志。供宿主在自己的有序派发序列中调用。

***

### remove()

> **remove**(`handle`): `void`

Defined in: [src/core/hook/hook-registry.ts:375](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L375)

注销钩子。

重复注销同一句柄、或注销已销毁注册表中的句柄都不会产生副作用。

#### Parameters

##### handle

[`HookHandle`](../interfaces/HookHandle.md)

钩子句柄

#### Returns

`void`

***

### snapshot()

> **snapshot**(): [`HookStatsSnapshot`](../../hook-stats/interfaces/HookStatsSnapshot.md)

Defined in: [src/core/hook/hook-registry.ts:431](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-registry.ts#L431)

读取注册表运行统计快照。

#### Returns

[`HookStatsSnapshot`](../../hook-stats/interfaces/HookStatsSnapshot.md)

注册项总数、启用数、累计执行 / 抛错 / 跳过次数与逐项明细

#### Remarks

计数始终维护；`lastMs` / `totalMs` 仅在 `Stats` 开启或该钩子设置了慢钩子阈值时更新。
