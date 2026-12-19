[**luli.js API文档**](../../../README.md)

***

[luli.js API文档](../../../modules.md) / [core/scene](../README.md) / SceneBackground

# Type Alias: SceneBackground

> **SceneBackground** = \{ `type`: `"environment"`; \} \| \{ `texture`: [`AbstractTexture`](../../../texture/abstract-texture/classes/AbstractTexture.md); `type`: `"cube"`; \}

Defined in: [src/core/scene.ts:37](https://github.com/mrjordia/luli.js/blob/bef0edde8a9bb4a1225ae6f174c6bb5b02fd5c2c/src/core/scene.ts#L37)

- `environment`：用 `scene.config.environment.specularCube`（mip0 = 原始 equirect→cube）；
- `cube`：直接用给定的立方体贴图。

`null`（默认）= 不画天空，保留清屏色。
equirect 需先经 `EnvironmentRegistry` 转成 cube —— 不在渲染期做转换。
