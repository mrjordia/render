[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [core/engine](../README.md) / EngineLifecycleListener

# Interface: EngineLifecycleListener

Defined in: [src/core/engine.ts:141](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L141)

引擎生命周期监听器（设备丢失 / 恢复 / 销毁）。

## Methods

### onDestroy()?

> `optional` **onDestroy**(): `void`

Defined in: [src/core/engine.ts:163](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L163)

引擎销毁时回调。

#### Returns

`void`

***

### onDeviceLost()?

> `optional` **onDeviceLost**(): `void`

Defined in: [src/core/engine.ts:148](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L148)

GPU 设备丢失时回调。

#### Returns

`void`

#### Remarks

回调时自动渲染循环已停止（活动帧驱动已调用 `stop()`）；旧引擎实例随后被重建。

***

### onDeviceRestored()?

> `optional` **onDeviceRestored**(): `void`

Defined in: [src/core/engine.ts:161](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/core/engine.ts#L161)

GPU 设备恢复后回调。

#### Returns

`void`

#### Remarks

新引擎实例已重建视口、帧钩子与视口钩子；若旧引擎在设备丢失前处于自动运行状态，
已按 `EngineConfig.frameDriver`（或默认 RAF）重新 `start()`，否则保持停止
（例如手动 `tick()` 驱动时可直接对新实例继续手动推进）。

通过 `start(driver)` 运行时传入的驱动不会跨设备恢复保留；若驱动绑定一次性资源
（如 WebXR session），请在此回调中按需调用 `engine.stop()` 后重新
`engine.start(newDriver)`。
