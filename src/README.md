# luli.js（WebGPU 渲染库）

`luli.js` 是一个基于 **原生 WebGPU** 的实时渲染引擎，采用 **ECS（Entity / Component / System）** 架构，覆盖几何、PBR 材质、光照与阴影、动画、粒子、GPGPU、后处理与资产管理，并内置 HDR 颜色管理与帧图（Frame Graph）调度。

> 运行环境需支持 WebGPU（`navigator.gpu`）。
> 本引擎尚处于早期阶段，请谨慎用于正式项目。

## 特性概览

- **ECS 架构**：`Scene` → `Entity` → `Component`，系统（System）按优先级驱动更新与渲染。
- **渲染管线**：多视口（Viewport）、HDR 场景目标、MSAA、深度/模板、多视口共享场景目标。
- **相机层**：32 位 `layerMask` 按相机过滤几何、阴影与拾取；支持 `Entity.layer` 快捷设置、Entity 继承与组件级覆盖，并提供 `CULLED_BY_LAYER` 统计。
- **颜色管理**：sRGB / 线性空间、HDR（`rgba16float`）、色调映射、`OutputPass` 统一输出。
- **PBR 材质**：metalness-roughness、法线 / AO / 金属粗糙度 / emissive / lightmap，支持 alpha cutout（`alphaTest`）、`normalScale`、`occlusionStrength`、IBL、`ShaderMaterial` 与 `MaterialExtension`。
- **纹理采样与 UV 变换**：纹理按 filter / wrap / mip / anisotropy 共享采样器，支持任意尺寸（NPOT / 奇数尺寸）完整 mip 生成；内置材质支持按贴图槽配置 UV 变换与 UV0/UV1 选择，glTF 支持 sampler、`TEXCOORD_1` 与 `KHR_texture_transform`。
- **IBL 环境**：等距柱状 HDR → cube、PMREM 预过滤、SH9 漫反射、BRDF LUT。
- **动态反射**：`ReflectionProbeComponent` 动态立方体反射探针，6 面离线捕获 + 完整 mip 链，可捕获天空 / 环境；支持 `manual` / `interval` / `every-frame` 更新、帧级探针预算与多视口去重、设备恢复自动重捕；`MeshStandardMaterial.reflectionTexture` 借用探针纹理并自动同步绑定与 mip。
- **光照与阴影**：环境光 / 平行光 / 点光 / 聚光；支持级联阴影（CSM）、点光 cube 阴影与聚光单层透视阴影，支持阴影法线偏移（`shadowNormalBias`）；点光 / 聚光位置取实体世界坐标。
- **几何体**：基础体（Box/Sphere/Plane/Cylinder/Cone/Torus/Capsule/Circle）、线、点、glTF 网格、蒙皮网格、实例化、LOD。
- **动画**：骨骼/蒙皮、动画通道、混合树、状态图、过渡（cross-fade）、IK、morph。
- **粒子**：billboard（CPU）、网格粒子（实例化）、GPU 粒子（compute 固定池）。
- **GPGPU**：compute 分发、ping-pong 双缓冲、间接 dispatch、回读与计时。
- **后处理 / 帧图**：Frame Graph 编译（裁剪 / 排序 / 别名 / 生命周期），Bloom、SSAO、FXAA、颜色分级等可组合效果链。
- **资产系统**：`AssetStore`（引用计数 / 空闲回收 / 重试 / 取消）、`AssetScope`、各类 Loader（glTF / HDR / 图片 / 视频 / 音频 / JSON / 文本 / 二进制）；glTF 支持可选的 Meshopt 解码器注入（`EXT_meshopt_compression`），核心不内置 WASM 依赖。
- **音频**：`AudioSystem` 统一管理 `AudioContext` 生命周期 / 解锁策略与 `Engine` 启停 / 页面隐藏联动；支持主总线 + 命名 `AudioBus` 混音、解码 / 流式播放状态机、程序化音频合成（波形 / 扫频 / 白噪声 / ADSR）、ECS `AudioSourceComponent` / `AudioListenerComponent` 3D 空间音频、voice 并发预算 / 抢占与统计、`when` 定时 / 循环区间 / 交叉淡变、可选 `AudioAnalyser` 频谱查询。
- **其他**：雾、裁剪平面 / 封口、空间索引（八叉树）、射线检测（`core/raycast`）、统计（`Stats`）。
- **扩展点**：生命周期钩子（`Viewport.addHook` / `Engine.addHook`）；`UPDATE` 相位与系统同轴合并派发，另提供帧首 / 帧尾与绘制录制前后等相位。

## 安装

```bash
npm install luli.js
```

源码目录与开发说明见仓库 `docs/_media/CONTRIBUTING.md`。

## 架构概览

```text
Engine ── 管理 GPU 设备 / 适配器与多视口
  └─ Viewport ── 「场景 + 相机 + 渲染区域」的渲染单元
       ├─ Scene ── 实体树 + 全局配置（雾 / 环境 / 天空盒）
       │    └─ Entity ── TransformComponent + 若干 Component
       ├─ Systems（Transform / Camera / Light / Animation / Attachment / Particle / Gpgpu / AudioSource / Render…）
       └─ Passes（Clear → Gpgpu → ParticleCompute → Shadow → Skybox → Reflection → Geometry → PostProcess → Output）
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
} from 'luli.js';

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

> 渲染循环由引擎通过 `requestAnimationFrame` 驱动；`engine.stop()` 暂停，`engine.destroy()` 释放全部 GPU 资源。设备丢失会自动重建并恢复视口。

## 测试

```bash
npm test
```

测试脚本位于 `test/`，基于 `node:assert`，由 `test/run-tests.cjs` 逐个在独立进程中运行 `*.spec.ts`。

## 文档导航

| 文档（`docs/_media/`） | 内容 |
|---|---|
| `camera-layers.md` | `layerMask` 语义、Entity / 组件覆盖、阴影与拾取 |
| `raycast.md` | 拾取门面、命中记录、空间索引、自定义相交器 |
| `hooks.md` | 相位、去重、统计、失败策略、设备恢复 |
| `audio.md` | 音频系统：上下文 / 解锁、总线混音、播放句柄、3D 空间音频、voice 预算、程序化音频、调度与可选分析器 |
| `dynamic-reflection.md` | 动态立方体反射探针：组件、更新策略、预算与统计、颜色语义、设备恢复 |
| `gltf-extensions.md` | NPOT mip、glTF TEXCOORD_1 / 材质 UV set、Meshopt 可选注入 |
| `MIGRATION.md` | 破坏性 API 迁移 |
| `CHANGELOG.md` | 版本历史与新功能 |
| `CONTRIBUTING.md` | 目录结构、开发命令、TypeDoc 约定 |

## 说明

- 本库为框架内部渲染实现，通过根 `index.ts` 聚合导出；请优先使用高层入口（`Engine` / `Scene` / 组件 / 材质 / 几何 / `AssetStore`），避免直接依赖底层私有模块。
- WGSL 着色器源码位于 `shader/**`，不参与 TypeDoc 文档生成。
- 测试脚本统一放在 `custom-lib/render/__tests__`，通过 `npm run test:render` 自动发现并运行 `*.spec.ts`。
