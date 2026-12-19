[**@fubojiao/render API文档**](../../../README.md)

***

[@fubojiao/render API文档](../../../modules.md) / [environment/rotation](../README.md) / rotateEnvironmentDirection

# Function: rotateEnvironmentDirection()

> **rotateEnvironmentDirection**(`x`, `y`, `z`, `rotation`, `out?`): \[`number`, `number`, `number`\]

Defined in: [src/environment/rotation.ts:21](https://github.com/mrjordia/render/blob/fec31852b850bac61df84d3981f2fbdf5421952c/src/environment/rotation.ts#L21)

语义：`rotation` 表示**环境绕 +Y 旋转的角度**（右手系，+Y 向上）。
渲染时需要把「世界方向」转到「环境空间」再采样，即应用 `R_y(-rotation)`：

```text
x' = cos(θ)·x − sin(θ)·z
z' = sin(θ)·x + cos(θ)·z
y' = y
```

这样同一份环境数据可以被多个场景以不同朝向使用（不必重新预过滤）。
`shader/common/binding/environment.wgsl` 里的 `rotateEnvDir()` 与本函数**逐字对应**。

## Parameters

### x

`number`

方向 X

### y

`number`

方向 Y

### z

`number`

方向 Z

### rotation

`number`

环境绕 +Y 的旋转角度（弧度）

### out?

\[`number`, `number`, `number`\]

可选输出三元组；提供时原地写入并返回

## Returns

\[`number`, `number`, `number`\]

旋转后的方向 `[x, y, z]`
