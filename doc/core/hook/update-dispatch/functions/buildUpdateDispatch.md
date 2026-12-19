[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/hook/update-dispatch](../README.md) / buildUpdateDispatch

# Function: buildUpdateDispatch()

> **buildUpdateDispatch**(`systems`, `hooks`): [`UpdateDispatchUnit`](../interfaces/UpdateDispatchUnit.md)[]

Defined in: [src/core/hook/update-dispatch.ts:31](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/update-dispatch.ts#L31)

把系统与 `UPDATE` 相位钩子合并为一个有序派发序列。

## Parameters

### systems

readonly [`AbstractSystem`](../../../system/abstract-system/classes/AbstractSystem.md)[]

视口系统列表

### hooks

readonly [`HookEntryView`](../../hook-registry/interfaces/HookEntryView.md)[]

`UPDATE` 相位钩子（按 `order` 排好序的只读视图）

## Returns

[`UpdateDispatchUnit`](../interfaces/UpdateDispatchUnit.md)[]

有序派发序列；调用方按顺序执行系统或钩子

## Remarks

排序规则：优先级升序 → 同优先级系统先于钩子 → 同类型按注册序号。
没有 `update` 方法的系统会被跳过。
