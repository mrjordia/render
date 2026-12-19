[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [effect/ssao-effect](../README.md) / SsaoEffect

# Class: SsaoEffect

Defined in: [src/effect/ssao-effect.ts:145](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L145)

SSAO（SAO 内核 / 双边去噪 / 双边上采样 / MSAA 深度解析）。

流程：

```text
scene.depth（MSAA → resolve / 单采样 → copy，统一成 r32float）
  ──ssao(1/2)──▶ ao ──blurH(1/2)──▶ aoTmp ──blurV(1/2)──▶ aoBlur
scene.color + aoBlur ──apply(全分辨率)──▶ out
```

算法要点（S1 起）：
- 用 `near/far/tanHalfFov/aspect` 在 shader 内重建**视空间位置**（不需要相机矩阵）；
- **从深度 4-tap 重建视空间法线**，半球围绕法线（TBN），不是围绕视线；
- 积分用「实际几何位移与法线夹角余弦 × 距离衰减」（SAO），不是二值命中率；
- 黄金角螺旋半球 + 逐像素 IGN 旋转，采样数来自 `quality` 预设（8/16/32）。

去噪：
- 可分离**双边**（`blurRadius`，0 = 直通），权重
  `exp(-|Δz|·nz / σz) * pow(dot(n0,n1), σn)`；
- `|Δz|·nz` 是**垂直于表面**的距离。这是关键：若直接用绝对深度差，
  掠射面（侧墙/地面）的邻域会被整体判为「异表面」，去噪失效，
  逐像素旋转的 IGN 噪声（结构化条纹）会裸露出来。

上采样（S3）：`apply` 用 4-tap 双边（同样的垂直距离 + 法线权重），
权重全灭时退回最近邻，避免黑边/黑屏。

相机参数（S0）由 `PostChainPass` 经 `io.camera` 自动下发；`this.camera` 仅作 override。
`debugView = 'ao' / 'normal'` 直接输出 AO 灰度 / 视空间法线，用于调参与验收。

限制：
- 法线来自深度重建 → 几何轮廓 1~2px 内不精确（根治需要 MRT 法线）；
- 深度必须可采样：`PostChainPass` 会先做 MSAA 解析，因此主路径（HDR 4x）可用；
  深度完全缺失时（无深度附件）本 effect **不声明任何 Pass**（直通）。

## Implements

- [`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md)

## Constructors

### Constructor

> **new SsaoEffect**(): `SsaoEffect`

Defined in: [src/effect/ssao-effect.ts:196](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L196)

#### Returns

`SsaoEffect`

## Properties

### available

> **available**: `boolean` = `false`

Defined in: [src/effect/ssao-effect.ts:187](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L187)

上次声明时是否可用（深度不可采样时为 false）。

***

### bias

> **bias**: `number` = `0.02`

Defined in: [src/effect/ssao-effect.ts:152](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L152)

深度偏移，抑制自遮蔽。

***

### blurRadius

> **blurRadius**: `number` = `4`

Defined in: [src/effect/ssao-effect.ts:171](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L171)

去噪半径（以 AO 像素为单位，0 = 直通，上限 `MAX_BLUR_RADIUS` = 8）。

S2 起为**可分离双边**模糊（深度 + 法线权重），两趟各 `2r+1` 抽样；
r=4（medium 预设）时每方向 9 tap，与 three.js 的 `kernelRadius=8`
/ Babylon 的 `bilateralSamples=16` 同一量级。

***

### blurSigmaN

> **blurSigmaN**: `number` = `8`

Defined in: [src/effect/ssao-effect.ts:180](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L180)

双边法线相似度指数（越大越严格，只平滑同向表面）。

***

### blurSigmaZ

> **blurSigmaZ**: `number` = `0.05`

Defined in: [src/effect/ssao-effect.ts:178](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L178)

双边「垂直距离」容差（世界单位；越大越「不敏感」）。

权重用的是 `|Δz|·nz`（垂直于表面的距离），不是绝对深度差，
因此**不需要**随 FOV / 分辨率 / 场景尺度重新调参。

***

### camera?

> `optional` **camera?**: [`RGPostCamera`](../../../core/frame-graph/frame-graph-types/interfaces/RGPostCamera.md)

Defined in: [src/effect/ssao-effect.ts:276](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L276)

相机参数 override（可选）。

正常情况下**不需要设置**：`PostChainPass` 每帧从 `viewport.camera` 解析，
经 `RGPassIO.camera` 下发。仅在「手动驱动 / 无相机实体」的场景下显式覆盖。

***

### debugView

> **debugView**: `"normal"` \| `"ao"` \| `"off"` \| [`SSAO_DEBUG_VIEW`](../enumerations/SSAO_DEBUG_VIEW.md) = `SSAO_DEBUG_VIEW.OFF`

Defined in: [src/effect/ssao-effect.ts:184](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L184)

调试视图（`ao` 时 apply 直接输出 AO 灰度）。

***

### enabled

> **enabled**: `boolean` = `true`

Defined in: [src/effect/ssao-effect.ts:147](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L147)

关闭时不产生任何资源与 Pass。

#### Implementation of

[`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md).[`enabled`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md#enabled)

***

### intensity

> **intensity**: `number` = `1.0`

Defined in: [src/effect/ssao-effect.ts:154](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L154)

遮蔽强度。

***

### name

> `readonly` **name**: `"SsaoEffect"` = `'SsaoEffect'`

Defined in: [src/effect/ssao-effect.ts:146](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L146)

#### Implementation of

[`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md).[`name`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md#name)

***

### power

> **power**: `number` = `1.2`

Defined in: [src/effect/ssao-effect.ts:161](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L161)

AO 衰减指数。

`pow(ao, power)` 会把**残差一起放大**：power 从 1.0 提到 2.0 相当于把噪声对比度翻倍。
默认 1.2；需要更强观感时优先调 `intensity`，而不是抬 `power`。

***

### radius

> **radius**: `number` = `0.5`

Defined in: [src/effect/ssao-effect.ts:150](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L150)

采样半径（视空间单位）。

***

### resolutionScale

> **resolutionScale**: `number` = `0.5`

Defined in: [src/effect/ssao-effect.ts:182](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L182)

AO 缓冲相对全屏的缩放；`resourceKey()` 参与，改动会重建链。

***

### samples

> **samples**: `number` = `16`

Defined in: [src/effect/ssao-effect.ts:163](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L163)

每像素采样数（1..32，来自 `quality` 预设，S1 生效）。

## Accessors

### quality

#### Get Signature

> **get** **quality**(): `"low"` \| `"medium"` \| `"high"` \| [`SSAO_QUALITY`](../enumerations/SSAO_QUALITY.md)

Defined in: [src/effect/ssao-effect.ts:201](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L201)

质量档位；赋值时立即套用对应参数。

##### Returns

`"low"` \| `"medium"` \| `"high"` \| [`SSAO_QUALITY`](../enumerations/SSAO_QUALITY.md)

#### Set Signature

> **set** **quality**(`value`): `void`

Defined in: [src/effect/ssao-effect.ts:205](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L205)

##### Parameters

###### value

`"low"` \| `"medium"` \| `"high"` \| [`SSAO_QUALITY`](../enumerations/SSAO_QUALITY.md)

##### Returns

`void`

***

### qualityPreset

#### Get Signature

> **get** **qualityPreset**(): [`SsaoQualityPreset`](../interfaces/SsaoQualityPreset.md)

Defined in: [src/effect/ssao-effect.ts:211](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L211)

当前档位对应的参数（便于诊断）。

##### Returns

[`SsaoQualityPreset`](../interfaces/SsaoQualityPreset.md)

## Methods

### declare()

> **declare**(`ctx`): `void`

Defined in: [src/effect/ssao-effect.ts:228](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L228)

#### Parameters

##### ctx

[`RGPostEffectContext`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffectContext.md)

#### Returns

`void`

#### Implementation of

[`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md).[`declare`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md#declare)

***

### destroy()

> **destroy**(): `void`

Defined in: [src/effect/ssao-effect.ts:399](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L399)

释放 effect 持有的 GPU 资源（可选）。

#### Returns

`void`

#### Implementation of

[`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md).[`destroy`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md#destroy)

***

### resourceKey()

> **resourceKey**(): `string`

Defined in: [src/effect/ssao-effect.ts:216](https://github.com/mrjordia/luli.js/blob/a457dc38e3836a308534ca7f6056eaa990ad6fe3/src/effect/ssao-effect.ts#L216)

影响资源结构的签名：分辨率改变需要重建链。

#### Returns

`string`

#### Implementation of

[`RGPostEffect`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md).[`resourceKey`](../../../core/frame-graph/frame-graph-chain/interfaces/RGPostEffect.md#resourcekey)
