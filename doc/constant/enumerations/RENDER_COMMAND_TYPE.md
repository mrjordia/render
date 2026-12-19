[**luli.js API文档**](../../README.md)

***

[luli.js API文档](../../modules.md) / [constant](../README.md) / RENDER\_COMMAND\_TYPE

# Enumeration: RENDER\_COMMAND\_TYPE

Defined in: [src/constant.ts:526](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/constant.ts#L526)

渲染命令类型（命令队列中的操作码）。

## Enumeration Members

### BEGIN\_RENDER\_PASS

> **BEGIN\_RENDER\_PASS**: `1`

Defined in: [src/constant.ts:527](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/constant.ts#L527)

***

### BIND\_GROUP

> **BIND\_GROUP**: `9`

Defined in: [src/constant.ts:535](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/constant.ts#L535)

***

### BIND\_PIPELINE

> **BIND\_PIPELINE**: `8`

Defined in: [src/constant.ts:534](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/constant.ts#L534)

***

### BUFFER\_COPY

> **BUFFER\_COPY**: `16`

Defined in: [src/constant.ts:544](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/constant.ts#L544)

缓冲拷贝（回读暂存等；与 compute 一同先于渲染编码）

***

### CLEAR\_DEPTH

> **CLEAR\_DEPTH**: `3`

Defined in: [src/constant.ts:529](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/constant.ts#L529)

***

### COMPUTE\_DISPATCH

> **COMPUTE\_DISPATCH**: `15`

Defined in: [src/constant.ts:542](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/constant.ts#L542)

GPU 计算分发（在所有 RenderPass 之前提交）

***

### COPY\_SCREEN

> **COPY\_SCREEN**: `7`

Defined in: [src/constant.ts:533](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/constant.ts#L533)

***

### DRAW

> **DRAW**: `4`

Defined in: [src/constant.ts:530](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/constant.ts#L530)

***

### DRAW\_INDEXED

> **DRAW\_INDEXED**: `5`

Defined in: [src/constant.ts:531](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/constant.ts#L531)

***

### DRAW\_INDEXED\_RAW

> **DRAW\_INDEXED\_RAW**: `13`

Defined in: [src/constant.ts:539](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/constant.ts#L539)

***

### DRAW\_RAW

> **DRAW\_RAW**: `12`

Defined in: [src/constant.ts:538](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/constant.ts#L538)

***

### END\_RENDER\_PASS

> **END\_RENDER\_PASS**: `2`

Defined in: [src/constant.ts:528](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/constant.ts#L528)

***

### FULLSCREEN\_DRAW

> **FULLSCREEN\_DRAW**: `17`

Defined in: [src/constant.ts:551](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/constant.ts#L551)

在当前 RenderPass **内部**画一个全屏三角形。

与 `POST_BLIT` 的区别：不 begin/end RenderPass，只 setPipeline/bindGroup/draw(3)，
因此可以安全地插在「ClearPass 开 pass」与「GeometryPass 加 draw」之间（天空盒）。

***

### POST\_BLIT

> **POST\_BLIT**: `6`

Defined in: [src/constant.ts:532](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/constant.ts#L532)

***

### SET\_INDEX\_BUFFER

> **SET\_INDEX\_BUFFER**: `11`

Defined in: [src/constant.ts:537](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/constant.ts#L537)

***

### SET\_VERTEX\_BUFFER

> **SET\_VERTEX\_BUFFER**: `10`

Defined in: [src/constant.ts:536](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/constant.ts#L536)

***

### SHADOW\_DRAW

> **SHADOW\_DRAW**: `14`

Defined in: [src/constant.ts:540](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/constant.ts#L540)
