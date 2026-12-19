[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [animation/animation-component](../README.md) / AnimationComponent

# Class: AnimationComponent

Defined in: [src/animation/animation-component.ts:83](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L83)

动画组件：播放 / 混合 / 过渡动画，并驱动 Transform 与骨骼。

## Remarks

支持多层动画（[AnimationLayerConfig](../../animation-layer/interfaces/AnimationLayerConfig.md)）、交叉淡化过渡、事件回调与状态图；
由 `AnimationSystem` 每帧推进。

## Extends

- [`Component`](../../../core/component/classes/Component.md)

## Constructors

### Constructor

> **new AnimationComponent**(`config?`): `AnimationComponent`

Defined in: [src/animation/animation-component.ts:137](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L137)

#### Parameters

##### config?

[`ComponentConfig`](../../../core/component/interfaces/ComponentConfig.md) = `{}`

#### Returns

`AnimationComponent`

#### Overrides

[`Component`](../../../core/component/classes/Component.md).[`constructor`](../../../core/component/classes/Component.md#constructor)

## Properties

### additiveReference

> **additiveReference**: [`AnimationPoseBuffer`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md) \| `null` = `null`

Defined in: [src/animation/animation-component.ts:122](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L122)

加法层参考姿态；null 表示使用骨骼绑定姿态

***

### baseLayer

> `readonly` **baseLayer**: [`AnimationLayer`](../../animation-layer/classes/AnimationLayer.md)

Defined in: [src/animation/animation-component.ts:135](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L135)

基础动作层，所有动画默认位于该层

***

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/core/component.ts:27](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L27)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`enabled`](../../../core/component/classes/Component.md#enabled)

***

### entity

> **entity**: [`Entity`](../../../core/entity/classes/Entity.md) \| `null` = `null`

Defined in: [src/core/component.ts:26](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L26)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`entity`](../../../core/component/classes/Component.md#entity)

***

### id

> `readonly` **id**: `string`

Defined in: [src/core/component.ts:23](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L23)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`id`](../../../core/component/classes/Component.md#id)

***

### name

> `readonly` **name**: `string`

Defined in: [src/core/component.ts:24](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L24)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`name`](../../../core/component/classes/Component.md#name)

***

### poseBlendOptions

> `readonly` **poseBlendOptions**: `Required`\<[`AnimationPoseBlendOptions`](../../animation-pose-buffer/interfaces/AnimationPoseBlendOptions.md)\>

Defined in: [src/animation/animation-component.ts:118](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L118)

层混合 / 缺失通道 / 四元数策略

***

### rootMotionDelta

> `readonly` **rootMotionDelta**: [`Vector3`](../../../math/vector3/classes/Vector3.md)

Defined in: [src/animation/animation-component.ts:128](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L128)

最近一帧提取出的根运动位移

***

### rootMotionOptions

> `readonly` **rootMotionOptions**: `Required`\<[`RootMotionOptions`](../../root-motion/interfaces/RootMotionOptions.md)\>

Defined in: [src/animation/animation-component.ts:124](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L124)

根运动配置

***

### type

> `readonly` **type**: [`COMPONENT_TYPE`](../../../constant/enumerations/COMPONENT_TYPE.md)

Defined in: [src/core/component.ts:25](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L25)

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`type`](../../../core/component/classes/Component.md#type)

## Accessors

### actions

#### Get Signature

> **get** **actions**(): readonly [`AnimationAction`](../../animation-action/classes/AnimationAction.md)[]

Defined in: [src/animation/animation-component.ts:362](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L362)

全部 Action（会分配数组，仅用于调试/编辑）

##### Returns

readonly [`AnimationAction`](../../animation-action/classes/AnimationAction.md)[]

***

### activeStates

#### Get Signature

> **get** **activeStates**(): readonly [`AnimationState`](../../animation-state/classes/AnimationState.md)[]

Defined in: [src/animation/animation-component.ts:1057](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1057)

获取所有活跃动画状态（系统内部使用）

##### Returns

readonly [`AnimationState`](../../animation-state/classes/AnimationState.md)[]

***

### graph

#### Get Signature

> **get** **graph**(): [`AnimationGraph`](../../animation-graph/classes/AnimationGraph.md) \| `null`

Defined in: [src/animation/animation-component.ts:367](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L367)

当前动画状态机

##### Returns

[`AnimationGraph`](../../animation-graph/classes/AnimationGraph.md) \| `null`

***

### hasCrossFades

#### Get Signature

> **get** **hasCrossFades**(): `boolean`

Defined in: [src/animation/animation-component.ts:891](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L891)

是否存在进行中的过渡

##### Returns

`boolean`

***

### hasPoseModifiers

#### Get Signature

> **get** **hasPoseModifiers**(): `boolean`

Defined in: [src/animation/animation-component.ts:452](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L452)

是否存在 IK/约束；存在时系统每帧都会重新求解姿态

##### Returns

`boolean`

***

### layers

#### Get Signature

> **get** **layers**(): readonly [`AnimationLayer`](../../animation-layer/classes/AnimationLayer.md)[]

Defined in: [src/animation/animation-component.ts:1037](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1037)

获取全部动画层（按 order 升序）。
返回内部复用数组，调用方不得修改；仅用于遍历。

##### Returns

readonly [`AnimationLayer`](../../animation-layer/classes/AnimationLayer.md)[]

***

### needsEvaluation

#### Get Signature

> **get** **needsEvaluation**(): `boolean`

Defined in: [src/animation/animation-component.ts:1062](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1062)

是否需要重新求解姿态（无活跃状态时用于早退判断）

##### Returns

`boolean`

***

### transitions

#### Get Signature

> **get** **transitions**(): readonly [`AnimationTransition`](../../animation-transition/classes/AnimationTransition.md)[]

Defined in: [src/animation/animation-component.ts:896](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L896)

进行中的过渡（系统内部读取）

##### Returns

readonly [`AnimationTransition`](../../animation-transition/classes/AnimationTransition.md)[]

***

### updateInterval

#### Get Signature

> **get** **updateInterval**(): `number`

Defined in: [src/animation/animation-component.ts:397](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L397)

##### Returns

`number`

## Methods

### addClip()

> **addClip**(`clip`, `layerName?`): [`AnimationAction`](../../animation-action/classes/AnimationAction.md)

Defined in: [src/animation/animation-component.ts:147](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L147)

添加动画剪辑，返回默认 Action。
与旧 API 兼容：同名 clip 只创建一个默认 Action。

#### Parameters

##### clip

[`AnimationClip`](../../animation-clip/classes/AnimationClip.md)

##### layerName?

`string` = `...`

#### Returns

[`AnimationAction`](../../animation-action/classes/AnimationAction.md)

***

### addConstraint()

> **addConstraint**(`constraint`): `this`

Defined in: [src/animation/animation-component.ts:435](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L435)

#### Parameters

##### constraint

[`AnimationConstraint`](../../animation-ik/interfaces/AnimationConstraint.md)

#### Returns

`this`

***

### addEventListener()

> **addEventListener**(`type`, `listener`): () => `void`

Defined in: [src/animation/animation-component.ts:1245](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1245)

监听动画事件

#### Parameters

##### type

[`ANIMATION_EVENT_TYPE`](../../../constant/enumerations/ANIMATION_EVENT_TYPE.md) \| `"*"`

事件类型，传 '*' 监听全部事件

##### listener

[`AnimationEventListener`](../../animation-event/type-aliases/AnimationEventListener.md)

#### Returns

取消监听函数

() => `void`

***

### addIKSolver()

> **addIKSolver**(`solver`): `this`

Defined in: [src/animation/animation-component.ts:419](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L419)

#### Parameters

##### solver

[`AnimationIKSolver`](../../animation-ik/interfaces/AnimationIKSolver.md)

#### Returns

`this`

***

### addSkippedDelta()

> **addSkippedDelta**(`delta`): `void`

Defined in: [src/animation/animation-component.ts:407](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L407)

#### Parameters

##### delta

`number`

#### Returns

`void`

***

### applyPoseModifiers()

> **applyPoseModifiers**(`context`): `void`

Defined in: [src/animation/animation-component.ts:457](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L457)

在最终姿态上应用 IK 与约束（由 AnimationSystem 调用）

#### Parameters

##### context

[`AnimationIKContext`](../../animation-ik/interfaces/AnimationIKContext.md)

#### Returns

`void`

***

### applyPoseSnapshots()

> **applyPoseSnapshots**(`positions`, `rotations`, `scales`, `boneCount`): `void`

Defined in: [src/animation/animation-component.ts:939](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L939)

在层混合后应用 snapshot 淡入

#### Parameters

##### positions

readonly [`Vector3`](../../../math/vector3/classes/Vector3.md)[]

##### rotations

readonly [`Quaternion`](../../../math/quaternion/classes/Quaternion.md)[]

##### scales

readonly [`Vector3`](../../../math/vector3/classes/Vector3.md)[]

##### boneCount

`number`

#### Returns

`void`

***

### applyPropertyChannels()

> **applyPropertyChannels**(): `void`

Defined in: [src/animation/animation-component.ts:617](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L617)

应用非骨骼属性通道（节点 Transform / morph / 材质 / 自定义）。
多个 Action 命中同一目标时按权重累积；权重不足 1 时与 binding.get 的当前值混合。

#### Returns

`void`

***

### applyPropertySnapshots()

> **applyPropertySnapshots**(): `void`

Defined in: [src/animation/animation-component.ts:771](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L771)

将 snapshot 属性值按过渡进度混合到当前绑定值。
需要 binding.get 才能读回当前值。

#### Returns

`void`

***

### applyRootMotion()

> **applyRootMotion**(`pose`, `skeleton`): `void`

Defined in: [src/animation/animation-component.ts:1136](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1136)

从最终姿态提取根骨骼位移。
- 默认把 delta 写入实体 Transform；
- stripTranslation 时把根骨骼平移还原为 bind，避免重复位移。

#### Parameters

##### pose

[`AnimationPoseBuffer`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md)

##### skeleton

[`Skeleton`](../../skeleton/classes/Skeleton.md)

#### Returns

`void`

***

### bind()

> **bind**(`target`, `valueType`, `components`, `set`, `get?`): [`AnimationBinding`](../../animation-binding/interfaces/AnimationBinding.md)

Defined in: [src/animation/animation-component.ts:481](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L481)

绑定非骨骼属性。

#### Parameters

##### target

[`AnimationTarget`](../../animation-target/interfaces/AnimationTarget.md)

##### valueType

[`ANIMATION_VALUE_TYPE`](../../animation-target/enumerations/ANIMATION_VALUE_TYPE.md)

##### components

`number`

##### set

(`values`, `components`) => `void`

##### get?

(`out`) => `void`

可选，用于权重不足 1 时与当前值混合

#### Returns

[`AnimationBinding`](../../animation-binding/interfaces/AnimationBinding.md)

***

### bindMorph()

> **bindMorph**(`nodeIndex`, `morphComponents`, `components?`): `void`

Defined in: [src/animation/animation-component.ts:576](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L576)

绑定 glTF 节点的 morph weights。
一个节点可能有多个 primitive，每个 primitive 的 target 数量可以不同。

#### Parameters

##### nodeIndex

`number`

##### morphComponents

[`MorphComponent`](../../morph-component/classes/MorphComponent.md)[]

##### components?

`number`

#### Returns

`void`

***

### bindNode()

> **bindNode**(`nodeIndex`, `entity`): `void`

Defined in: [src/animation/animation-component.ts:516](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L516)

把 glTF 节点绑定到实体 Transform。
同一 AnimationComponent 可绑定多个节点（节点动画不一定在骨骼上）。

#### Parameters

##### nodeIndex

`number`

##### entity

[`Entity`](../../../core/entity/classes/Entity.md)

#### Returns

`void`

***

### cancelCrossFade()

> **cancelCrossFade**(`fade`): `void`

Defined in: [src/animation/animation-component.ts:883](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L883)

取消指定过渡，保留当前权重且不触发完成回调

#### Parameters

##### fade

[`AnimationTransition`](../../animation-transition/classes/AnimationTransition.md)

#### Returns

`void`

***

### capturePendingSnapshots()

> **capturePendingSnapshots**(`positions`, `rotations`, `scales`, `boneCount`): `boolean`

Defined in: [src/animation/animation-component.ts:904](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L904)

用当前姿态捕获尚未捕获的 snapshot，并切换到目标权重。
返回 true 时调用方需要重新求值一次姿态（来源 → 目标）。

#### Parameters

##### positions

readonly [`Vector3`](../../../math/vector3/classes/Vector3.md)[]

##### rotations

readonly [`Quaternion`](../../../math/quaternion/classes/Quaternion.md)[]

##### scales

readonly [`Vector3`](../../../math/vector3/classes/Vector3.md)[]

##### boneCount

`number`

#### Returns

`boolean`

***

### clearEvaluationFlag()

> **clearEvaluationFlag**(): `void`

Defined in: [src/animation/animation-component.ts:1196](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1196)

由 AnimationSystem 在完成本帧求解后调用

#### Returns

`void`

***

### copyActiveStatesTo()

> **copyActiveStatesTo**(`out`): `number`

Defined in: [src/animation/animation-component.ts:1201](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1201)

将活跃状态复制到外部数组，避免每帧分配；返回实际数量

#### Parameters

##### out

[`AnimationState`](../../animation-state/classes/AnimationState.md)[]

#### Returns

`number`

***

### copyStatesByLayer()

> **copyStatesByLayer**(`layer`, `out`): `number`

Defined in: [src/animation/animation-component.ts:1214](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1214)

将指定层内参与混合的状态复制到外部数组（weight > 0）。
供 AnimationSystem 复用 scratch 数组，避免每帧 filter 分配。

#### Parameters

##### layer

[`AnimationLayer`](../../animation-layer/classes/AnimationLayer.md)

##### out

[`AnimationState`](../../animation-state/classes/AnimationState.md)[]

#### Returns

`number`

***

### createAction()

> **createAction**(`clip`, `options?`): [`AnimationAction`](../../animation-action/classes/AnimationAction.md)

Defined in: [src/animation/animation-component.ts:159](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L159)

创建一个独立 Action，不要求 clip 名称唯一。
同一 clip 可创建多个 Action（不同层、权重、时间），通过返回的 id 操作。

#### Parameters

##### clip

[`AnimationClip`](../../animation-clip/classes/AnimationClip.md)

##### options?

[`AnimationActionConfig`](../../animation-action/interfaces/AnimationActionConfig.md) = `{}`

#### Returns

[`AnimationAction`](../../animation-action/classes/AnimationAction.md)

***

### createLayer()

> **createLayer**(`name`, `options?`): [`AnimationLayer`](../../animation-layer/classes/AnimationLayer.md)

Defined in: [src/animation/animation-component.ts:975](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L975)

创建动画层，名称已存在时合并传入配置并返回已有层。
合并会打印一次警告，避免“隐式创建的层配置被静默忽略”。

#### Parameters

##### name

`string`

##### options?

[`CreateLayerOptions`](../type-aliases/CreateLayerOptions.md) = `{}`

#### Returns

[`AnimationLayer`](../../animation-layer/classes/AnimationLayer.md)

***

### crossFade()

> **crossFade**(`fromRef`, `toRef`, `duration`, `options?`): [`AnimationTransition`](../../animation-transition/classes/AnimationTransition.md) \| `null`

Defined in: [src/animation/animation-component.ts:804](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L804)

两个 Action 之间的过渡。

#### Parameters

##### fromRef

`string` \| [`AnimationState`](../../animation-state/classes/AnimationState.md) \| `null`

起始 Action / 名称，可传 null 表示从当前姿态淡入

##### toRef

`string` \| [`AnimationState`](../../animation-state/classes/AnimationState.md)

目标 Action / 名称

##### duration

`number`

过渡时间（秒），<=0 立即切换

##### options?

[`CrossFadeOptions`](../../animation-transition/interfaces/CrossFadeOptions.md) = `{}`

#### Returns

[`AnimationTransition`](../../animation-transition/classes/AnimationTransition.md) \| `null`

***

### destroy()

> **destroy**(): `void`

Defined in: [src/animation/animation-component.ts:1280](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1280)

释放组件内部状态

#### Returns

`void`

#### Overrides

[`Component`](../../../core/component/classes/Component.md).[`destroy`](../../../core/component/classes/Component.md#destroy)

***

### getAction()

> **getAction**(`idOrName`): [`AnimationAction`](../../animation-action/classes/AnimationAction.md) \| `null`

Defined in: [src/animation/animation-component.ts:357](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L357)

按 id / 名称获取 Action

#### Parameters

##### idOrName

`string`

#### Returns

[`AnimationAction`](../../animation-action/classes/AnimationAction.md) \| `null`

***

### getBinding()

> **getBinding**(`target`): [`AnimationBinding`](../../animation-binding/interfaces/AnimationBinding.md) \| `null`

Defined in: [src/animation/animation-component.ts:508](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L508)

#### Parameters

##### target

[`AnimationTarget`](../../animation-target/interfaces/AnimationTarget.md)

#### Returns

[`AnimationBinding`](../../animation-binding/interfaces/AnimationBinding.md) \| `null`

***

### getLayer()

> **getLayer**(`name`): [`AnimationLayer`](../../animation-layer/classes/AnimationLayer.md) \| `null`

Defined in: [src/animation/animation-component.ts:998](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L998)

获取动画层

#### Parameters

##### name

`string`

#### Returns

[`AnimationLayer`](../../animation-layer/classes/AnimationLayer.md) \| `null`

***

### getState()

> **getState**(`name`): [`AnimationAction`](../../animation-action/classes/AnimationAction.md) \| `null`

Defined in: [src/animation/animation-component.ts:352](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L352)

兼容旧 API：按名称获取默认 Action

#### Parameters

##### name

`string`

#### Returns

[`AnimationAction`](../../animation-action/classes/AnimationAction.md) \| `null`

***

### getStatesByLayer()

> **getStatesByLayer**(`layer`): [`AnimationState`](../../animation-state/classes/AnimationState.md)[]

Defined in: [src/animation/animation-component.ts:1050](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1050)

获取指定层内参与混合的活跃动画（会分配数组，热路径请用 copyStatesByLayer）

#### Parameters

##### layer

[`AnimationLayer`](../../animation-layer/classes/AnimationLayer.md)

#### Returns

[`AnimationState`](../../animation-state/classes/AnimationState.md)[]

***

### markDirty()

> **markDirty**(): `void`

Defined in: [src/animation/animation-component.ts:1067](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1067)

标记姿态需要重算；用于外部修改骨骼绑定姿态等场景

#### Returns

`void`

***

### onAttach()

> **onAttach**(`entity`): `void`

Defined in: [src/core/component.ts:34](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L34)

#### Parameters

##### entity

[`Entity`](../../../core/entity/classes/Entity.md)

#### Returns

`void`

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`onAttach`](../../../core/component/classes/Component.md#onattach)

***

### onComplete()

> **onComplete**(`listener`): () => `void`

Defined in: [src/animation/animation-component.ts:1265](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1265)

监听动画完成事件

#### Parameters

##### listener

[`AnimationEventListener`](../../animation-event/type-aliases/AnimationEventListener.md)

#### Returns

() => `void`

***

### onDetach()

> **onDetach**(): `void`

Defined in: [src/core/component.ts:38](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/component.ts#L38)

#### Returns

`void`

#### Inherited from

[`Component`](../../../core/component/classes/Component.md).[`onDetach`](../../../core/component/classes/Component.md#ondetach)

***

### onKeyframeEvent()

> **onKeyframeEvent**(`listener`): () => `void`

Defined in: [src/animation/animation-component.ts:1275](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1275)

监听关键帧事件

#### Parameters

##### listener

[`AnimationEventListener`](../../animation-event/type-aliases/AnimationEventListener.md)

#### Returns

() => `void`

***

### onLoop()

> **onLoop**(`listener`): () => `void`

Defined in: [src/animation/animation-component.ts:1270](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1270)

监听动画循环事件

#### Parameters

##### listener

[`AnimationEventListener`](../../animation-event/type-aliases/AnimationEventListener.md)

#### Returns

() => `void`

***

### pause()

> **pause**(`name`): `void`

Defined in: [src/animation/animation-component.ts:264](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L264)

暂停指定动画

#### Parameters

##### name

`string` \| [`AnimationState`](../../animation-state/classes/AnimationState.md)

#### Returns

`void`

***

### pauseAll()

> **pauseAll**(): `void`

Defined in: [src/animation/animation-component.ts:283](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L283)

暂停所有动画

#### Returns

`void`

***

### play()

> **play**(`nameOrAction`, `options?`): [`AnimationState`](../../animation-state/classes/AnimationState.md) \| `null`

Defined in: [src/animation/animation-component.ts:206](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L206)

播放指定动画

#### Parameters

##### nameOrAction

`string` \| [`AnimationState`](../../animation-state/classes/AnimationState.md)

##### options?

[`PlayOptions`](../interfaces/PlayOptions.md) = `{}`

#### Returns

[`AnimationState`](../../animation-state/classes/AnimationState.md) \| `null`

对应状态实例，剪辑不存在时返回 null

***

### playAction()

> **playAction**(`action`, `options?`): [`AnimationState`](../../animation-state/classes/AnimationState.md) \| `null`

Defined in: [src/animation/animation-component.ts:237](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L237)

播放指定 Action（语义与 play 相同，便于表达意图）

#### Parameters

##### action

`string` \| [`AnimationAction`](../../animation-action/classes/AnimationAction.md)

##### options?

[`PlayOptions`](../interfaces/PlayOptions.md) = `{}`

#### Returns

[`AnimationState`](../../animation-state/classes/AnimationState.md) \| `null`

***

### playAdditive()

> **playAdditive**(`name`, `layerName?`): [`AnimationState`](../../animation-state/classes/AnimationState.md) \| `null`

Defined in: [src/animation/animation-component.ts:253](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L253)

以加法方式播放（用于表情、微动作叠加）

#### Parameters

##### name

`string`

##### layerName?

`string` = `'additive'`

叠加层名称，默认 additive，不存在会自动创建

#### Returns

[`AnimationState`](../../animation-state/classes/AnimationState.md) \| `null`

***

### playReverse()

> **playReverse**(`name`): [`AnimationState`](../../animation-state/classes/AnimationState.md) \| `null`

Defined in: [src/animation/animation-component.ts:245](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L245)

倒放指定动画

#### Parameters

##### name

`string` \| [`AnimationState`](../../animation-state/classes/AnimationState.md)

#### Returns

[`AnimationState`](../../animation-state/classes/AnimationState.md) \| `null`

***

### pruneCompletedStates()

> **pruneCompletedStates**(): `void`

Defined in: [src/animation/animation-component.ts:1230](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1230)

清理已完成且 holdLastFrame=false 的状态。
默认 holdLastFrame=true，完成后保留末帧，保持旧行为。

#### Returns

`void`

***

### removeAction()

> **removeAction**(`actionOrName`): `boolean`

Defined in: [src/animation/animation-component.ts:180](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L180)

移除 Action（传 id / 旧名称 / Action 实例）并销毁

#### Parameters

##### actionOrName

`string` \| [`AnimationState`](../../animation-state/classes/AnimationState.md)

#### Returns

`boolean`

***

### removeClip()

> **removeClip**(`name`): `boolean`

Defined in: [src/animation/animation-component.ts:198](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L198)

兼容旧 API：按名称移除 Action

#### Parameters

##### name

`string`

#### Returns

`boolean`

***

### removeConstraint()

> **removeConstraint**(`constraint`): `boolean`

Defined in: [src/animation/animation-component.ts:443](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L443)

#### Parameters

##### constraint

[`AnimationConstraint`](../../animation-ik/interfaces/AnimationConstraint.md)

#### Returns

`boolean`

***

### removeEventListener()

> **removeEventListener**(`type`, `listener`): `void`

Defined in: [src/animation/animation-component.ts:1255](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1255)

#### Parameters

##### type

[`ANIMATION_EVENT_TYPE`](../../../constant/enumerations/ANIMATION_EVENT_TYPE.md) \| `"*"`

##### listener

[`AnimationEventListener`](../../animation-event/type-aliases/AnimationEventListener.md)

#### Returns

`void`

***

### removeIKSolver()

> **removeIKSolver**(`solver`): `boolean`

Defined in: [src/animation/animation-component.ts:427](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L427)

#### Parameters

##### solver

[`AnimationIKSolver`](../../animation-ik/interfaces/AnimationIKSolver.md)

#### Returns

`boolean`

***

### removeLayer()

> **removeLayer**(`name`): `boolean`

Defined in: [src/animation/animation-component.ts:1003](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1003)

删除动画层，层内动画回到基础层；基础层不可删除

#### Parameters

##### name

`string`

#### Returns

`boolean`

***

### resetRootMotion()

> **resetRootMotion**(): `void`

Defined in: [src/animation/animation-component.ts:1124](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1124)

重置根运动差分，避免播放/切动作时产生跳变

#### Returns

`void`

***

### seek()

> **seek**(`name`, `time`): `void`

Defined in: [src/animation/animation-component.ts:347](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L347)

指定时间跳转（setTime 的别名）

#### Parameters

##### name

`string` \| [`AnimationState`](../../animation-state/classes/AnimationState.md)

##### time

`number`

#### Returns

`void`

***

### setAdditive()

> **setAdditive**(`name`, `additive`): `void`

Defined in: [src/animation/animation-component.ts:1026](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1026)

设置是否以加法方式叠加

#### Parameters

##### name

`string` \| [`AnimationState`](../../animation-state/classes/AnimationState.md)

##### additive

`boolean`

#### Returns

`void`

***

### setAdditiveReference()

> **setAdditiveReference**(`reference`): `void`

Defined in: [src/animation/animation-component.ts:1102](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1102)

设置加法层参考姿态；null 表示绑定姿态

#### Parameters

##### reference

[`AnimationPoseBuffer`](../../animation-pose-buffer/classes/AnimationPoseBuffer.md) \| `null`

#### Returns

`void`

***

### setGraph()

> **setGraph**(`graph`): `void`

Defined in: [src/animation/animation-component.ts:375](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L375)

挂载动画状态机。挂载时会自动进入 initial state。
旧状态机的 Action 会被停止。

#### Parameters

##### graph

[`AnimationGraph`](../../animation-graph/classes/AnimationGraph.md) \| `null`

#### Returns

`void`

***

### setHoldLastFrame()

> **setHoldLastFrame**(`name`, `hold`): `void`

Defined in: [src/animation/animation-component.ts:315](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L315)

设置 ONCE 完成后是否保留最后一帧

#### Parameters

##### name

`string` \| [`AnimationState`](../../animation-state/classes/AnimationState.md)

##### hold

`boolean`

#### Returns

`void`

***

### setLayer()

> **setLayer**(`name`, `layerName`): `boolean`

Defined in: [src/animation/animation-component.ts:1017](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1017)

设置动画所在层

#### Parameters

##### name

`string` \| [`AnimationState`](../../animation-state/classes/AnimationState.md)

##### layerName

`string`

#### Returns

`boolean`

***

### setPoseBlendOptions()

> **setPoseBlendOptions**(`options`): `void`

Defined in: [src/animation/animation-component.ts:1072](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1072)

设置层混合策略（缺失通道 / 四元数 / 层权重上限）

#### Parameters

##### options

[`AnimationPoseBlendOptions`](../../animation-pose-buffer/interfaces/AnimationPoseBlendOptions.md)

#### Returns

`void`

***

### setReverse()

> **setReverse**(`name`, `reverse`): `void`

Defined in: [src/animation/animation-component.ts:331](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L331)

设置倒放

#### Parameters

##### name

`string` \| [`AnimationState`](../../animation-state/classes/AnimationState.md)

##### reverse

`boolean`

#### Returns

`void`

***

### setRootMotionOptions()

> **setRootMotionOptions**(`options`): `void`

Defined in: [src/animation/animation-component.ts:1108](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L1108)

设置根运动配置

#### Parameters

##### options

[`RootMotionOptions`](../../root-motion/interfaces/RootMotionOptions.md)

#### Returns

`void`

***

### setSpeed()

> **setSpeed**(`name`, `speed`): `void`

Defined in: [src/animation/animation-component.ts:308](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L308)

设置播放速度（0.5x / 2x 等）

#### Parameters

##### name

`string` \| [`AnimationState`](../../animation-state/classes/AnimationState.md)

##### speed

`number`

#### Returns

`void`

***

### setTime()

> **setTime**(`name`, `time`): `void`

Defined in: [src/animation/animation-component.ts:339](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L339)

指定时间跳转（秒）

#### Parameters

##### name

`string` \| [`AnimationState`](../../animation-state/classes/AnimationState.md)

##### time

`number`

#### Returns

`void`

***

### setUpdateInterval()

> **setUpdateInterval**(`frames`): `void`

Defined in: [src/animation/animation-component.ts:391](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L391)

设置更新间隔（帧）；>1 时跳过若干帧并累计 delta

#### Parameters

##### frames

`number`

#### Returns

`void`

***

### setWeight()

> **setWeight**(`name`, `weight`): `void`

Defined in: [src/animation/animation-component.ts:300](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L300)

设置动画混合权重

#### Parameters

##### name

`string` \| [`AnimationState`](../../animation-state/classes/AnimationState.md)

##### weight

`number`

#### Returns

`void`

***

### setWrapMode()

> **setWrapMode**(`name`, `mode`): `void`

Defined in: [src/animation/animation-component.ts:323](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L323)

设置循环模式

#### Parameters

##### name

`string` \| [`AnimationState`](../../animation-state/classes/AnimationState.md)

##### mode

[`ANIMATION_WRAP`](../../../constant/enumerations/ANIMATION_WRAP.md)

#### Returns

`void`

***

### shouldUpdate()

> **shouldUpdate**(`frameId?`): `boolean`

Defined in: [src/animation/animation-component.ts:402](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L402)

当前帧是否应该更新；frameId 未提供时始终更新

#### Parameters

##### frameId?

`number`

#### Returns

`boolean`

***

### stop()

> **stop**(`name`): `void`

Defined in: [src/animation/animation-component.ts:272](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L272)

停止并重置指定动画

#### Parameters

##### name

`string` \| [`AnimationState`](../../animation-state/classes/AnimationState.md)

#### Returns

`void`

***

### stopAll()

> **stopAll**(): `void`

Defined in: [src/animation/animation-component.ts:289](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L289)

停止所有动画

#### Returns

`void`

***

### takeSkippedDelta()

> **takeSkippedDelta**(): `number`

Defined in: [src/animation/animation-component.ts:413](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L413)

#### Returns

`number`

***

### unbind()

> **unbind**(`targetOrKey`): `boolean`

Defined in: [src/animation/animation-component.ts:500](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L500)

移除属性绑定

#### Parameters

##### targetOrKey

`string` \| [`AnimationTarget`](../../animation-target/interfaces/AnimationTarget.md)

#### Returns

`boolean`

***

### update()

> **update**(`delta`): `void`

Defined in: [src/animation/animation-component.ts:960](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L960)

更新过渡进度（由 AnimationSystem 每帧调用）

#### Parameters

##### delta

`number`

#### Returns

`void`

***

### updateGraph()

> **updateGraph**(`delta`): `void`

Defined in: [src/animation/animation-component.ts:386](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-component.ts#L386)

由 AnimationSystem 在推进 Action 时间前调用

#### Parameters

##### delta

`number`

#### Returns

`void`
