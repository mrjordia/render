[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [camera/abstract-camera-component](../README.md) / AbstractCameraComponent

# Abstract Class: AbstractCameraComponent

Defined in: [src/camera/abstract-camera-component.ts:37](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/camera/abstract-camera-component.ts#L37)

相机组件抽象基类。

## Remarks

负责维护视图矩阵、投影矩阵及其逆与乘积（View-Projection），
以及由 View-Projection 推导出的视锥 [Frustum](../../../math/frustum/classes/Frustum.md)（用于视锥剔除）。
具体相机（透视 / 正交）通过实现受保护的 `updateProjectionMatrix()` 决定投影方式；
视图矩阵来自实体 `TransformComponent` 的世界矩阵求逆。
矩阵重算入口为 [AbstractCameraComponent.updateMatrices](#updatematrices)，由 `CameraSystem` 每帧按需调用。

## Extends

- [`Component`](../../../core/component/classes/Component.md)

## Extended by

- [`AbstractFrustumCameraComponent`](../../abstract-frustum-camera-component/classes/AbstractFrustumCameraComponent.md)

## Constructors

### Constructor

> **new AbstractCameraComponent**(`config?`): `AbstractCameraComponent`

Defined in: [src/camera/abstract-camera-component.ts:67](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/camera/abstract-camera-component.ts#L67)

#### Parameters

##### config?

[`AbstractCameraComponentConfig`](../interfaces/AbstractCameraComponentConfig.md) = `{}`

#### Returns

`AbstractCameraComponent`

#### Overrides

[`Component`](../../../core/component/classes/Component.md).[`constructor`](../../../core/component/classes/Component.md#constructor)

## Properties

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/core/component.ts:27](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/component.ts#L27)

#### Inherited from

[`ParticleGpuEmitterComponent`](../../../particle/particle-gpu-emitter-component/classes/ParticleGpuEmitterComponent.md).[`enabled`](../../../particle/particle-gpu-emitter-component/classes/ParticleGpuEmitterComponent.md#enabled)

***

### entity

> **entity**: [`Entity`](../../../core/entity/classes/Entity.md) \| `null` = `null`

Defined in: [src/core/component.ts:26](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/component.ts#L26)

#### Inherited from

[`ParticleMeshEmitterComponent`](../../../particle/particle-mesh-emitter-component/classes/ParticleMeshEmitterComponent.md).[`entity`](../../../particle/particle-mesh-emitter-component/classes/ParticleMeshEmitterComponent.md#entity)

***

### frustum

> `readonly` **frustum**: [`Frustum`](../../../math/frustum/classes/Frustum.md)

Defined in: [src/camera/abstract-camera-component.ts:50](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/camera/abstract-camera-component.ts#L50)

当前视锥（由 View-Projection 推导，用于剔除）。

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/component.ts:23](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/component.ts#L23)

#### Inherited from

[`ParticleGpuEmitterComponent`](../../../particle/particle-gpu-emitter-component/classes/ParticleGpuEmitterComponent.md).[`id`](../../../particle/particle-gpu-emitter-component/classes/ParticleGpuEmitterComponent.md#id)

***

### inverseProjectionMatrix

> `readonly` **inverseProjectionMatrix**: [`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

Defined in: [src/camera/abstract-camera-component.ts:45](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/camera/abstract-camera-component.ts#L45)

投影矩阵的逆（用于反投影重建射线）。

***

### inverseViewMatrix

> `readonly` **inverseViewMatrix**: [`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

Defined in: [src/camera/abstract-camera-component.ts:41](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/camera/abstract-camera-component.ts#L41)

视图矩阵的逆（相机 → 世界空间）。

***

### name

> `readonly` **name**: `string`

Defined in: [src/core/component.ts:24](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/component.ts#L24)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`name`](../../../core/component/classes/Component.md#name)

***

### needUpdate

> **needUpdate**: `boolean` = `true`

Defined in: [src/camera/abstract-camera-component.ts:53](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/camera/abstract-camera-component.ts#L53)

是否需要重算相机矩阵（投影参数或变换变化时置 true）。

***

### projectionMatrix

> `readonly` **projectionMatrix**: [`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

Defined in: [src/camera/abstract-camera-component.ts:43](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/camera/abstract-camera-component.ts#L43)

投影矩阵（相机 → 裁剪空间）。

***

### type

> `readonly` **type**: [`COMPONENT_TYPE`](../../../constant/enumerations/COMPONENT_TYPE.md)

Defined in: [src/core/component.ts:25](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/component.ts#L25)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`type`](../../../core/component/classes/Component.md#type)

***

### viewMatrix

> `readonly` **viewMatrix**: [`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

Defined in: [src/camera/abstract-camera-component.ts:39](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/camera/abstract-camera-component.ts#L39)

视图矩阵（世界 → 相机空间）。

***

### viewProjectionMatrix

> `readonly` **viewProjectionMatrix**: [`Matrix44`](../../../math/matrix44/classes/Matrix44.md)

Defined in: [src/camera/abstract-camera-component.ts:47](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/camera/abstract-camera-component.ts#L47)

视图-投影矩阵（`projection * view`，世界 → 裁剪空间）。

## Accessors

### layerMask

#### Get Signature

> **get** **layerMask**(): `number`

Defined in: [src/camera/abstract-camera-component.ts:79](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/camera/abstract-camera-component.ts#L79)

相机可见层掩码（32 位）。

##### Remarks

默认 [LAYER\_ALL](../../../layer/variables/LAYER_ALL.md)；`0` 表示该相机不渲染任何层。
修改只影响后续渲染 / 阴影 / 拾取，不影响相机矩阵，因此不会置 `needUpdate`。

##### Returns

`number`

#### Set Signature

> **set** **layerMask**(`value`): `void`

Defined in: [src/camera/abstract-camera-component.ts:83](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/camera/abstract-camera-component.ts#L83)

##### Parameters

###### value

`number`

##### Returns

`void`

## Methods

### destroy()

> **destroy**(): `void`

Defined in: [src/core/component.ts:46](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/component.ts#L46)

释放组件资源；由 Entity.destroy() 级联调用。
共享资源（geometry/material）默认不由组件销毁，由资产所有者负责。

#### Returns

`void`

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`destroy`](../../../core/component/classes/Component.md#destroy)

***

### onAttach()

> **onAttach**(`entity`): `void`

Defined in: [src/core/component.ts:34](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/component.ts#L34)

#### Parameters

##### entity

[`Entity`](../../../core/entity/classes/Entity.md)

#### Returns

`void`

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`onAttach`](../../../core/component/classes/Component.md#onattach)

***

### onDetach()

> **onDetach**(): `void`

Defined in: [src/core/component.ts:38](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/core/component.ts#L38)

#### Returns

`void`

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`onDetach`](../../../core/component/classes/Component.md#ondetach)

***

### updateMatrices()

> **updateMatrices**(): `void`

Defined in: [src/camera/abstract-camera-component.ts:103](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/camera/abstract-camera-component.ts#L103)

按需重算视图矩阵、投影矩阵及其派生矩阵与视锥。

#### Returns

`void`

#### Remarks

同时考虑 `needUpdate` 与实体世界矩阵版本号（`worldVersion`）变化，
因此"仅移动相机"也能触发视图矩阵刷新。

## 相机

### createRay()

> **createRay**(`ndcX`, `ndcY`, `out`): [`Ray`](../../../math/ray/classes/Ray.md)

Defined in: [src/camera/abstract-camera-component.ts:139](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/camera/abstract-camera-component.ts#L139)

由 NDC 构造世界空间射线并写入 `out`（不分配对象）。

#### Parameters

##### ndcX

`number`

NDC 横坐标（-1 = 视口左边缘，+1 = 右边缘）

##### ndcY

`number`

NDC 纵坐标（-1 = 视口下边缘，+1 = 上边缘）

##### out

[`Ray`](../../../math/ray/classes/Ray.md)

输出射线

#### Returns

[`Ray`](../../../math/ray/classes/Ray.md)

写入结果后的 `out`

#### Remarks

NDC 约定：`x/y ∈ [-1, 1]`，原点在视口中心，**+y 向上**（与 three.js 一致）；
深度域 `[0, 1]`（WebGPU）。近 / 远平面点分别经 `inverseProjectionMatrix` 与
`inverseViewMatrix` 变换得到世界坐标——`Algebra.TransformVecByMat44` 内含透视除法，
正好用于 NDC → 视图空间的反投影。

内部先调用 [updateMatrices](#updatematrices)（幂等），保证"取射线那一刻"矩阵已可用。
射线 `direction` 已归一化；`out.tMin / out.tMax` **不被修改**，由调用方按需设置。

***

### worldPerPixelAt()

> `abstract` **worldPerPixelAt**(`distance`, `pixelHeight`): `number`

Defined in: [src/camera/abstract-camera-component.ts:178](https://github.com/mrjordia/luli.js/blob/581751f82c59a824583ed9a5b7c0890a989756fd/src/camera/abstract-camera-component.ts#L178)

指定深度处 **1 个像素** 对应的世界长度。

#### Parameters

##### distance

`number`

距相机的视图空间深度（内部取绝对值，允许传负值）

##### pixelHeight

`number`

画布像素高度

#### Returns

`number`

该深度处单像素对应的世界长度

#### Remarks

用于射线拾取的屏幕空间容差换算（WebGPU 线与点固定 1px，"所见即所得"的命中半径
必须由像素换算）；透视相机随距离线性变化，正交相机为常量，口径由子类实现。
`pixelHeight <= 0` 时返回 0，调用方应回退到世界单位阈值。
