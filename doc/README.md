**@fubojiao/render API文档**

***

**@fubojiao/render API文档**

# @fubojiao/render（WebGPU 渲染库）

`@fubojiao/render` 是一个基于 **原生 WebGPU** 的实时渲染引擎，采用
**ECS（Entity / Component / System）** 架构，覆盖几何、PBR 材质、光照与阴影、动画、
粒子、GPGPU、后处理与资产管理，并内置 HDR 颜色管理与帧图（Frame Graph）调度。

> 运行环境需支持 WebGPU（`navigator.gpu`）。
> 本引擎尚处于早期阶段，请谨慎用于正式项目。

> **变更说明**：本项目原名 `luli.js`（npm 包名 `@mrjordia/luli.js`），现已更名为 `@fubojiao/render`。
> 旧包名、全局变量 `luli` 及 GitHub 仓库地址均已变更，请将导入路径更新为 `@fubojiao/render`
> （CDN 全局变量为 `window.render`，仓库地址为 `https://github.com/mrjordia/render`）。

## 特性概览

- **ECS 架构**：`Scene` → `Entity` → `Component`，系统（System）按优先级驱动更新与渲染。
- **渲染管线**：多视口（Viewport）、HDR 场景目标、MSAA、深度/模板、多视口共享场景目标。
- **相机层**：32 位 `layerMask` 按相机过滤几何、阴影与拾取；支持 `Entity.layer` 快捷设置、
  Entity 继承与组件级覆盖，并提供 `CULLED_BY_LAYER` 统计。
- **颜色管理**：sRGB / 线性空间、HDR（`rgba16float`）、色调映射、`OutputPass` 统一输出。
- **PBR 材质**：metalness-roughness、法线 / AO / 金属粗糙度 / lightmap，支持 IBL。
- **IBL 环境**：等距柱状 HDR → cube、PMREM 预过滤、SH9 漫反射、BRDF LUT。
- **光照与阴影**：环境光 / 平行光 / 点光 / 聚光；级联阴影（CSM）与点光 cube 阴影。
- **几何体**：基础体（Box/Sphere/Plane/Cylinder/Cone/Torus/Capsule/Circle）、线、点、
  glTF 网格、蒙皮网格、实例化、LOD。
- **单网格多材质**：索引几何体通过 `GeometrySubMesh` 声明子网格区间，组件材质数组按 `materialIndex`
  映射；主渲染、阴影、拾取以及实例化 / LOD / `passMaterials` 全链路兼容。
- **动画**：骨骼/蒙皮、动画通道、混合树、状态图、过渡（cross-fade）、IK、morph。
- **粒子**：billboard（CPU）、网格粒子（实例化）、GPU 粒子（compute 固定池）。
- **GPGPU**：compute 分发、ping-pong 双缓冲、间接 dispatch、回读与计时。
- **后处理 / 帧图**：Frame Graph 编译（裁剪 / 排序 / 别名 / 生命周期），Bloom、SSAO、
  FXAA、颜色分级等可组合效果链。
- **资产系统**：`AssetStore`（引用计数 / 空闲回收 / 重试 / 取消）、`AssetScope`、
  各类 Loader（glTF / HDR / 图片 / 视频 / 音频 / JSON / 文本 / 二进制）。
- **其他**：雾、裁剪平面 / 封口、空间索引（八叉树）、射线检测（`core/raycast`）、统计（`Stats`）、音频播放。
- **扩展点**：生命周期钩子（`Viewport.addHook` / `Engine.addHook`）；`UPDATE` 相位与系统同轴合并派发，
  另提供帧首 / 帧尾与绘制录制前后等相位。

## 安装

```bash
npm i @fubojiao/render
```

### 导入方式

```ts
// 根入口（支持 tree-shaking）
import { Engine, Scene } from '@fubojiao/render';

// 按需子路径导入
import { Vector3, Matrix44 } from '@fubojiao/render/modules/math';
import { Component } from '@fubojiao/render/modules/core';

// 单文件 bundle（ESM / CJS）
import { Engine } from '@fubojiao/render/bundle';
const { Engine } = require('@fubojiao/render/bundle');
```

### CDN

`dist/bundle/render.global.js` 提供全局变量 `render`：

```html
<script src="https://unpkg.com/@fubojiao/render"></script>
<script type="module">
  const { Engine } = window.render;
  // ...
</script>
```

## 架构概览

```
Engine ── 管理 GPU 设备 / 适配器与多视口
  └─ Viewport ── 「场景 + 相机 + 渲染区域」的渲染单元
       ├─ Scene ── 实体树 + 全局配置（雾 / 环境 / 天空盒）
       │    └─ Entity ── TransformComponent + 若干 Component（最多一个 GraphicComponent）
       ├─ Systems（Transform / Camera / Light / Animation / Attachment / Particle / Gpgpu / Render…）
       └─ Passes（Clear → Gpgpu → ParticleCompute → Shadow → Skybox → Geometry → PostProcess → Output）
            └─ Frame Graph（声明 → 编译：裁剪 / 排序 / 别名 / 生命周期 → 执行）
```

- **数据与渲染分离**：组件保存状态，系统每帧读取并生成绘制，Pass 依据优先级录制命令。
- **声明式帧图**：后处理链以「资源 + Pass 声明」构建，自动裁剪不可达节点、复用瞬态纹理。
- **颜色流水线自洽**：材质解码 → 线性光照 → 可选 tone map → 输出编码由 `OutputPass` 统一完成。

## 快速开始

```ts
import {
  Engine, Scene, Entity,
  PerspectiveCameraComponent,
  BoxGeometry, MeshBasicMaterial, MeshComponent,
  Color3,
} from '@fubojiao/render';

const canvas = document.querySelector('canvas')!;

// 1) 创建引擎（WebGPU）
const engine = await Engine.Create({ renderer: { canvas } });

// 2) 场景与相机
const scene = new Scene();
const cameraEntity = new Entity('main-camera');
cameraEntity.addComponent(new PerspectiveCameraComponent({ fovInRadian: Math.PI / 3 }));
cameraEntity.transformComponent.position.set(0, 1, 4);
scene.add(cameraEntity);

// 3) 一个立方体实体（几何 + 材质 + 网格组件）
const box = new Entity('box');
box.addComponent(new MeshComponent(
  new BoxGeometry({ width: 1, height: 1, depth: 1 }),
  new MeshBasicMaterial({ albedoColor: new Color3(0.3, 0.7, 1.0) }),
));
scene.add(box);

// 4) 添加视口并开始渲染循环
engine.addViewport({
  x: 0, y: 0,
  width: canvas.clientWidth,
  height: canvas.clientHeight,
  scene,
  camera: cameraEntity,
});
engine.start();
```

> 渲染循环由引擎通过 `requestAnimationFrame` 驱动；`engine.stop()` 暂停，`engine.destroy()`
> 释放全部 GPU 资源。设备丢失会自动重建并恢复视口。

## 核心概念

- **Engine**：单例入口，负责 `GPUAdapter/GPUDevice`、颜色管理解析、视口管理与每帧驱动。
- **Scene / Entity / Component**：`Entity` 自带 `TransformComponent`，可挂载多种组件（每种类型一个）；
  每个实体最多承载一个 `GraphicComponent`，多图形通过父子实体组合；组件按 `COMPONENT_TYPE` 检索，
  系统按优先级更新。
- **Viewport**：一个「场景 + 相机 + 渲染区域」，拥有独立系统集合与 Pass 列表，可离屏渲染、后处理、
  射线拾取（门面转发到 `scene.raycaster`），并支持多视口共享 HDR 场景目标。
- **相机层**：`GraphicComponent.layerMask` / `Entity.layerMask` 描述对象层，
  `AbstractCameraComponent.layerMask` 描述相机可见层；主几何、阴影与拾取共用同一套位掩码语义。
- **生命周期钩子**：`Viewport.addHook` / `Engine.addHook` 在帧首、更新、渲染前后等相位插入逻辑。
- **材质 / 几何**：材质声明管线状态与贴图；几何提供顶点/索引与包围体，并可通过 `subMeshes` 划分材质区间；
  `MeshComponent` 组合两者，第二参数支持单材质或材质数组。
- **资产**：通过 `AssetStore` 加载与缓存（引用计数 / 空闲回收 / 重试 / 取消），glTF/HDR/图片/视频/
  音频等由对应 Loader 处理。
- **动画**：`AnimationComponent` 播放 / 混合 / 过渡，驱动 `TransformComponent` 与骨骼；`AnimationScheduler`
  统一时间缩放、暂停与按场景去重。
- **粒子与 GPGPU**：粒子模拟产出实例数据；GPGPU 以 compute 驱动通用并行计算并可回读结果。
- **颜色管理与后处理**：材质按颜色空间解码，`OutputPass` 统一 tone map / 编

## 测试

```bash
npm test
```

测试脚本位于 `test/`，基于 `node:assert`，由 `test/run-tests.cjs` 逐个在独立进程中运行 `*.spec.ts`。

## 文档导航

| 文档 | 内容 |
|---|---|
| [API 文档](https://github.com/mrjordia/render/blob/main/doc/modules.md) | TypeDoc 生成的类 / 接口 / 函数参考 |

## 说明

- 本库为框架内部渲染实现，通过根 `index.ts` 聚合导出；请优先使用高层入口（`Engine` / `Scene` /
  组件 / 材质 / 几何 / `AssetStore`），避免直接依赖底层私有模块。
- WGSL 着色器源码位于 `shader/**`，不参与 TypeDoc 文档生成。

***
