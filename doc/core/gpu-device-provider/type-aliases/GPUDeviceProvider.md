[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [core/gpu-device-provider](../README.md) / GPUDeviceProvider

# Type Alias: GPUDeviceProvider

> **GPUDeviceProvider** = () => `GPUDevice`

Defined in: [src/core/gpu-device-provider.ts:13](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/core/gpu-device-provider.ts#L13)

GPU 设备访问边界。

资源 / 材质 / Pass / 系统等下层模块统一通过这里取 device，
不再 import `Engine`，从而打断循环依赖：

  Engine → Pass(ShadowPass) → Geometry → VertexInputBundle
         → GPUBufferResource → Engine   ← 原有环

只有 `Engine` 自己持有并注册 provider（在设备创建后 / 释放前），
下层模块对设备的依赖变成"运行时注入"，模块图保持无环。

## Returns

`GPUDevice`
