[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/hook/hook-order](../README.md) / HOOK\_ORDER

# Variable: HOOK\_ORDER

> `const` **HOOK\_ORDER**: `object`

Defined in: [src/core/hook/hook-order.ts:15](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/hook/hook-order.ts#L15)

`UPDATE` 相位内与系统优先级同轴的建议锚点。

## Type Declaration

### AFTER\_ATTACHMENT

> `readonly` **AFTER\_ATTACHMENT**: `number`

骨骼挂点之后、相机之前。

### AFTER\_CAMERA

> `readonly` **AFTER\_CAMERA**: `number`

相机之后、灯光之前。适合依赖本帧相机结果、又需要影响灯光选择之前的逻辑。

### AFTER\_LIGHT

> `readonly` **AFTER\_LIGHT**: `number`

灯光之后、粒子之前。

### AFTER\_TRANSFORM

> `readonly` **AFTER\_TRANSFORM**: `number`

变换之后、挂点之前。适合物理步进、程序化姿态等需要写回局部变换的逻辑。

### BEFORE\_RENDER\_SYSTEM

> `readonly` **BEFORE\_RENDER\_SYSTEM**: `number`

GPGPU 之后、渲染系统之前。

### BEFORE\_TRANSFORM

> `readonly` **BEFORE\_TRANSFORM**: `number`

动画之后、变换之前。

## Remarks

取值由 [SYSTEM\_PRIORITY](../../../../constant/enumerations/SYSTEM_PRIORITY.md) 在运行时推导，始终严格落在成对的系统之间；
传入 `HookOptions.order` 可避免直接书写优先级数字，
也不会因为系统优先级的语义调整而失效。
