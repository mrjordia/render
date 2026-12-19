[**luli.js API文档**](../../../../README.md)

***

[luli.js API文档](../../../../modules.md) / [core/render/render-command](../README.md) / RenderCommand

# Type Alias: RenderCommand

> **RenderCommand** = [`DrawCommand`](../interfaces/DrawCommand.md) \| [`RenderPassControlCommand`](../interfaces/RenderPassControlCommand.md) \| [`BlitCommand`](../interfaces/BlitCommand.md) \| [`FullscreenDrawCommand`](../interfaces/FullscreenDrawCommand.md) \| [`BindPipelineCommand`](../interfaces/BindPipelineCommand.md) \| [`BindGroupCommand`](../interfaces/BindGroupCommand.md) \| [`SetVertexBufferCommand`](../interfaces/SetVertexBufferCommand.md) \| [`SetIndexBufferCommand`](../interfaces/SetIndexBufferCommand.md) \| [`DrawRawCommand`](../interfaces/DrawRawCommand.md) \| [`DrawIndexedRawCommand`](../interfaces/DrawIndexedRawCommand.md) \| [`ShadowDrawCommand`](../interfaces/ShadowDrawCommand.md) \| [`ComputeDispatchCommand`](../interfaces/ComputeDispatchCommand.md) \| [`BufferCopyCommand`](../interfaces/BufferCopyCommand.md)

Defined in: [src/core/render/render-command.ts:283](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/render/render-command.ts#L283)

渲染命令的联合类型（命令队列可混合装填的各类命令）。
