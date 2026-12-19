[**@fubojiao/render API文档**](../../../../README.md)

***

[@fubojiao/render API文档](../../../../modules.md) / [core/frame-graph/frame-graph-compiler](../README.md) / compileFrameGraph

# Function: compileFrameGraph()

> **compileFrameGraph**(`input`): [`RGCompileResult`](../../frame-graph-types/interfaces/RGCompileResult.md)

Defined in: [src/core/frame-graph/frame-graph-compiler.ts:343](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/frame-graph/frame-graph-compiler.ts#L343)

编译 Frame Graph。

## Parameters

### input

[`RGCompileInput`](../../frame-graph-types/interfaces/RGCompileInput.md)

编译输入（资源 / Pass 声明、尺寸、输出根等）

## Returns

[`RGCompileResult`](../../frame-graph-types/interfaces/RGCompileResult.md)

排序后的 Pass 计划、资源信息与诊断

## Remarks

纯函数：相同输入必然得到相同输出（顺序、裁剪、ops 全部确定）。
只做「声明 → 计划」，不创建 GPU 资源、不录制命令。
