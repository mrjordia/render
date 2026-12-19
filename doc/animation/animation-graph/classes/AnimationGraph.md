[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [animation/animation-graph](../README.md) / AnimationGraph

# Class: AnimationGraph

Defined in: [src/animation/animation-graph.ts:94](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-graph.ts#L94)

动画状态机 + 混合树。

- 每个状态对应一个或多个 Action（混合树时多个）；
- 过渡期间同时应用 from/to 状态权重；
- 参数驱动状态切换；trigger 在每个 update 末尾自动复位；
- 1D/2D 混合树每帧重新计算 Action 权重。

## Constructors

### Constructor

> **new AnimationGraph**(`config?`): `AnimationGraph`

Defined in: [src/animation/animation-graph.ts:103](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-graph.ts#L103)

#### Parameters

##### config?

[`AnimationGraphConfig`](../interfaces/AnimationGraphConfig.md) = `{}`

#### Returns

`AnimationGraph`

## Accessors

### currentState

#### Get Signature

> **get** **currentState**(): `string` \| `null`

Defined in: [src/animation/animation-graph.ts:191](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-graph.ts#L191)

##### Returns

`string` \| `null`

***

### isTransitioning

#### Get Signature

> **get** **isTransitioning**(): `boolean`

Defined in: [src/animation/animation-graph.ts:199](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-graph.ts#L199)

##### Returns

`boolean`

***

### targetState

#### Get Signature

> **get** **targetState**(): `string` \| `null`

Defined in: [src/animation/animation-graph.ts:195](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-graph.ts#L195)

##### Returns

`string` \| `null`

## Methods

### addParameter()

> **addParameter**(`name`, `config`): `this`

Defined in: [src/animation/animation-graph.ts:121](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-graph.ts#L121)

#### Parameters

##### name

`string`

##### config

[`AnimationGraphParameterConfig`](../interfaces/AnimationGraphParameterConfig.md)

#### Returns

`this`

***

### addState()

> **addState**(`config`): `this`

Defined in: [src/animation/animation-graph.ts:131](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-graph.ts#L131)

#### Parameters

##### config

[`AnimationStateNodeConfig`](../../animation-state-node/interfaces/AnimationStateNodeConfig.md)

#### Returns

`this`

***

### addTransition()

> **addTransition**(`config`): `this`

Defined in: [src/animation/animation-graph.ts:141](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-graph.ts#L141)

#### Parameters

##### config

[`AnimationTransitionRuleConfig`](../interfaces/AnimationTransitionRuleConfig.md)

#### Returns

`this`

***

### attach()

> **attach**(`component`): `void`

Defined in: [src/animation/animation-graph.ts:203](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-graph.ts#L203)

#### Parameters

##### component

[`AnimationComponent`](../../animation-component/classes/AnimationComponent.md)

#### Returns

`void`

***

### destroy()

> **destroy**(): `void`

Defined in: [src/animation/animation-graph.ts:431](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-graph.ts#L431)

#### Returns

`void`

***

### detach()

> **detach**(): `void`

Defined in: [src/animation/animation-graph.ts:218](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-graph.ts#L218)

#### Returns

`void`

***

### getBool()

> **getBool**(`name`): `boolean`

Defined in: [src/animation/animation-graph.ts:185](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-graph.ts#L185)

#### Parameters

##### name

`string`

#### Returns

`boolean`

***

### getDebugInfo()

> **getDebugInfo**(): `object`

Defined in: [src/animation/animation-graph.ts:383](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-graph.ts#L383)

#### Returns

`object`

##### currentState

> **currentState**: `string` \| `null`

##### parameters

> **parameters**: `Record`\<`string`, `number` \| `boolean`\>

##### targetState

> **targetState**: `string` \| `null`

##### transitioning

> **transitioning**: `boolean`

##### transitionProgress

> **transitionProgress**: `number`

##### weights

> **weights**: `Record`\<`string`, `number`\>

***

### getFloat()

> **getFloat**(`name`): `number`

Defined in: [src/animation/animation-graph.ts:176](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-graph.ts#L176)

#### Parameters

##### name

`string`

#### Returns

`number`

***

### getState()

> **getState**(`name`): [`AnimationStateNode`](../../animation-state-node/classes/AnimationStateNode.md) \| `null`

Defined in: [src/animation/animation-graph.ts:427](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-graph.ts#L427)

#### Parameters

##### name

`string`

#### Returns

[`AnimationStateNode`](../../animation-state-node/classes/AnimationStateNode.md) \| `null`

***

### setBool()

> **setBool**(`name`, `value`): `void`

Defined in: [src/animation/animation-graph.ts:164](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-graph.ts#L164)

#### Parameters

##### name

`string`

##### value

`boolean`

#### Returns

`void`

***

### setFloat()

> **setFloat**(`name`, `value`): `void`

Defined in: [src/animation/animation-graph.ts:158](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-graph.ts#L158)

#### Parameters

##### name

`string`

##### value

`number`

#### Returns

`void`

***

### setInitialState()

> **setInitialState**(`name`): `this`

Defined in: [src/animation/animation-graph.ts:149](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-graph.ts#L149)

#### Parameters

##### name

`string`

#### Returns

`this`

***

### setTrigger()

> **setTrigger**(`name`): `void`

Defined in: [src/animation/animation-graph.ts:170](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-graph.ts#L170)

#### Parameters

##### name

`string`

#### Returns

`void`

***

### update()

> **update**(`delta`): `void`

Defined in: [src/animation/animation-graph.ts:233](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/animation/animation-graph.ts#L233)

#### Parameters

##### delta

`number`

#### Returns

`void`
