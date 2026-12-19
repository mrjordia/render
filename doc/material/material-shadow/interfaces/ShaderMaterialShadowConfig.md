[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [material/material-shadow](../README.md) / ShaderMaterialShadowConfig

# Interface: ShaderMaterialShadowConfig

Defined in: [src/material/material-shadow.ts:52](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-shadow.ts#L52)

`ShaderMaterial` 自定义阴影投射配置（用于让顶点位移 / alpha discard 与阴影匹配）。

## Remarks

阴影 Pass 使用独立的绑定组与精简管线状态（group 0 = 阴影矩阵，group 1 = 骨骼，
不使用主渲染的 group 3 材质绑定组），因此自定义阴影 shader 只能访问：
- 阴影矩阵（`#include "common/binding/shadow-matrix"`：`shadowMatrices.mvp` /
  `shadowMatrices.world` / `shadowMatrices.lightViewProjection`）；
- 骨骼（`USE_SKINNING` 时 `#include "common/binding/skeleton-shadow"` 与
  `#include "common/method/skinning"`）；
- 几何体顶点属性（`@location(#{positionLocation})` 等占位符，含法线 / UV / 切线 /
  顶点色 / UV2 / 实例矩阵 / 实例色 / 骨骼索引与权重）。

不能访问主材质的 `uniforms` / `textures`（`materialParams` 与自定义贴图绑定只在 group 3 存在）。
需要根据材质参数驱动位移时，请使用几何属性 / 顶点色或阴影 shader 自身可表达的常量逻辑。

入口约定：
- `vertexShader`（可选）：`@vertex fn vertexMain(...)`；省略时使用引擎标准阴影顶点
  （支持蒙皮 / 实例化几何变换，无位移）；
- `fragmentShader`（可选）：深度专用片元入口，必须无颜色输出（返回 `void`，可 `discard`），
  例如 `@fragment fn fragmentMain() { discard; }`；省略时管线无片元阶段（仅写深度）。
  只提供 `fragmentShader` 而未提供 `vertexShader` 时，标准阴影顶点不输出任何 varying，
  片元入口只能无输入参数或仅使用 `@builtin(position)`。

自动追加的 define 由阴影 Pass 根据几何体能力注入：`USE_SKINNING`（蒙皮且骨骼组件启用）、
`USE_INSTANCING`、`USE_INSTANCE_COLOR`、`USE_VERTEX_COLOR`、`USE_TANGENT`、`USE_UV2`；
另会追加本配置的 `defines`。不要手工重复定义上述几何能力 define。

管线状态固定与引擎标准阴影 Pass 一致（三角形拓扑、`cullMode = FRONT`、
`depthBias = 2` / `depthBiasSlopeScale = 1.2`、`depth32float`）。

示例：
```ts
const material = new ShaderMaterial({
    // ... vertexShader / fragmentShader / ...
    shadow: {
        vertexShader: `
            #include "common/binding/shadow-matrix"
            @vertex fn vertexMain(@location(#{positionLocation}) pos: vec3f) -> @builtin(position) vec4f {
                let displaced = pos + vec3f(0.0, 0.15, 0.0);
                return shadowMatrices.lightViewProjection * shadowMatrices.world * vec4f(displaced, 1.0);
            }`,
        fragmentShader: `
            @fragment fn fragmentMain() {
                // if (命中 alpha 阈值条件) { discard; }
            }`,
    },
});
```

## Properties

### defines?

> `readonly` `optional` **defines?**: readonly `string`[]

Defined in: [src/material/material-shadow.ts:61](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-shadow.ts#L61)

额外阴影 shader define（存在性开关，仅支持 `#ifdef` 集合语义）。

***

### fragmentShader?

> `readonly` `optional` **fragmentShader?**: `string`

Defined in: [src/material/material-shadow.ts:59](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-shadow.ts#L59)

自定义阴影片元 WGSL 源码（必须包含 `@fragment fn fragmentMain`，无颜色输出，可 `discard`）。
省略时管线无片元阶段（仅写深度）。

***

### vertexShader?

> `readonly` `optional` **vertexShader?**: `string`

Defined in: [src/material/material-shadow.ts:54](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/material/material-shadow.ts#L54)

自定义阴影顶点 WGSL 源码（必须包含 `@vertex fn vertexMain`）；省略时使用引擎标准阴影顶点。
