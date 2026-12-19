import { UUIDGenerator } from '../util/uuid';
import { Component } from './component';
import { TransformComponent } from './transform-component';
import { COMPONENT_TYPE } from '../constant';
import { GraphicComponent } from '../graphic/graphic-component';
import {
    LAYER_DEFAULT,
    MAX_CAMERA_LAYERS,
    isValidLayerIndex,
    layerBit,
    layerIndexOf,
    normalizeLayerMask,
} from '../layer';
// 仅类型引用：`scene.ts` 以值方式依赖 `Entity`，这里若用值导入会形成运行时循环依赖。
import type { Scene } from './scene';

/**
 * 实体查询条件。
 * @group 场景实体
 */
export interface EntityQueryOptions {
    /** 按名称精确匹配（可选） */
    name?: string;
    /** 需同时具备的组件类型集合（可选） */
    componentTypes?: COMPONENT_TYPE[];
    /** 是否递归查询子实体，默认 true */
    recursive?: boolean;
}

/**
 * 场景实体（Ecs 中的节点 / 对象）。
 *
 * @remarks
 * 每个实体自带一个 {@link TransformComponent}，并可挂载多种 {@link Component}（每种类型最多一个）；
 * 但每种图形子类共享同一个图形槽位，**最多承载一个 {@link GraphicComponent}**，多图形组合请使用父子实体。
 * 支持父子层级（{@link Entity.add}/{@link Entity.remove}），世界矩阵由 `TransformSystem` 每帧计算。
 * 组件增删 / 子树增删会触发所属场景的结构版本号自增（`Scene.revision`）。
 * @group 场景实体
 */
export class Entity {

    public readonly id = UUIDGenerator.generate();
    public name: string = 'Entity';
    public parent: Entity | null = null;
    public children: Entity[] = [];
    public enabled = true;

    /**
     * 是否参与射线 / 交互查询（默认 `true`，按祖先链 AND 级联）。
     *
     * @remarks
     * 与 {@link enabled} 正交：`enabled = false` 时整棵子树既不渲染也不可拾取；
     * `pickable = false` 只让整棵子树"看得见但点不到"（一整棵 gizmo 树只需在根节点关闭）。
     * 由 `core/raycast` 读取：线性遍历时直接剪枝子树，索引路径上逐候选检查祖先链。
     */
    public pickable = true;

    /**
     * 渲染层掩码（32 位），作为本实体上图形组件的默认层。
     *
     * @remarks
     * - `GraphicComponent` 未显式指定 `layerMask` 时继承该值；
     * - 默认 {@link LAYER_DEFAULT}（第 0 层）；
     * - 与 {@link enabled} / {@link pickable} 正交，不改变更新、渲染开关或拾取开关；
     * - 修改不会触发场景结构版本号、空间索引重建或管线重建。
     */
    private _layerMask: number = LAYER_DEFAULT;

    /**
     * 渲染层掩码（32 位）。
     *
     * @remarks
     * 可组合多位表达"同时属于多个层"；`0` 表示该实体的非显式图形组件对所有相机都不可见。
     * 读取时始终返回归一化后的 32 位无符号值。
     */
    public get layerMask(): number {
        return this._layerMask;
    }

    public set layerMask(value: number) {
        this._layerMask = normalizeLayerMask(value);
    }

    /**
     * 渲染层索引快捷方式（`0 ~ 31`）。
     *
     * @remarks
     * - 读取：掩码为单层时返回该层索引，多层或空掩码返回 `-1`；
     * - 写入：等价于 `layerMask = 1 << index`，非法索引告警并保持原值；
     * - 仅影响本实体上**未显式指定** `layerMask` 的图形组件。
     */
    public get layer(): number {
        return layerIndexOf(this._layerMask);
    }

    public set layer(index: number) {
        if (!isValidLayerIndex(index)) {
            console.warn(`[Entity] 非法 layer 索引: ${index}，应为 0..${MAX_CAMERA_LAYERS - 1}`);
            return;
        }
        this._layerMask = layerBit(index);
    }

    /**
     * 递归设置本实体与整棵子树的层索引。
     *
     * @remarks
     * 只修改各实体的 `layerMask`，不会覆盖图形组件显式指定的 `layerMask`；
     * 不触发场景结构版本号、空间索引重建或管线重建。
     * @param layer 层索引（`0 ~ 31`）
     * @returns 当前实体，便于链式调用
     */
    public setLayerRecursive(layer: number): this {
        if (!isValidLayerIndex(layer)) {
            console.warn(`[Entity] 非法 layer 索引: ${layer}，应为 0..${MAX_CAMERA_LAYERS - 1}`);
            return this;
        }
        const mask = layerBit(layer);
        const apply = (entity: Entity): void => {
            entity._layerMask = mask;
            for (let i = 0; i < entity.children.length; i++) {
                apply(entity.children[i]);
            }
        };
        apply(this);
        return this;
    }

    private _components: Map<COMPONENT_TYPE, Component> = new Map();
    private _transformComponent: TransformComponent;

    /**
     * 所属场景（由 `Scene.add` / `Entity.add` 绑定到整棵子树）。
     *
     * 唯一用途：结构变化（组件增删、子树增删）时通知场景自增 `Scene.revision`，
     * 供"按结构建缓存"的消费者（如空间索引）判断是否需要重建。
     *
     * 可见性 / 变换变化**不会**触发通知 —— 那两类变化由每帧求值覆盖，不属于结构变化。
     */
    private _ownerScene: Scene | null = null;

    get position() {
        return this._transformComponent.position;
    }
    get rotation() {
        return this._transformComponent.rotation;
    }
    get scale() {
        return this._transformComponent.scale;
    }
    get worldMatrix() {
        return this._transformComponent.worldMatrix;
    }

    public get transformComponent(): TransformComponent {
        return this._transformComponent;
    }

    /** 所属场景；未加入任何场景时为 null */
    public get ownerScene(): Scene | null {
        return this._ownerScene;
    }

    /**
     * 绑定 / 解绑所属场景，并递归覆盖整棵子树。
     *
     * **内部 API**：由 `Scene.add` / `Scene.remove` / `Entity.add` / `Entity.remove` 调用，
     * 调用方负责随后触发一次 `Scene.invalidate()`（避免逐节点重复自增版本号）。
     * 递归是必要的：子树可能来自另一个场景（跨场景移动实体），必须整体改绑。
     */
    public bindOwnerScene(scene: Scene | null): void {
        this._ownerScene = scene;
        for (let i = 0; i < this.children.length; i++) {
            this.children[i].bindOwnerScene(scene);
        }
    }

    constructor(name: string) {
        this.name = name;
        this._transformComponent = new TransformComponent();
        this.addComponent(this._transformComponent);
    }

    /**
     * 挂载组件。
     *
     * @remarks
     * 每种 {@link COMPONENT_TYPE} 最多一个组件；此外每个实体最多挂载一个
     * {@link GraphicComponent}（Mesh / Points / LOD / 实例化 / 粒子等所有图形子类共享该槽位）。
     * 重复类型或再次添加图形组件会被忽略并输出警告；多图形组合请使用父子实体。
     * @param component 待挂载组件
     * @returns 当前实体，便于链式调用
     */
    public addComponent(component: Component): this {
        if (this._components.has(component.type)) {
            console.warn(`Entity ${this.name} 已存在 ${COMPONENT_TYPE[component.type]} 组件`);
            return this;
        }
        if (component instanceof GraphicComponent) {
            let existingGraphic: GraphicComponent | null = null;
            for (const existing of this._components.values()) {
                if (existing instanceof GraphicComponent) {
                    existingGraphic = existing;
                    break;
                }
            }
            if (existingGraphic) {
                console.warn(
                    `Entity ${this.name} 已存在图形组件 ${COMPONENT_TYPE[existingGraphic.type]}，`
                    + `无法再添加 ${COMPONENT_TYPE[component.type]}：一个 Entity 最多挂载一个 GraphicComponent，多图形请使用父子 Entity`
                );
                return this;
            }
        }
        this._components.set(component.type, component);
        component.onAttach(this);
        this._ownerScene?.invalidate();
        return this;
    }

    public getComponent<T extends Component>(type: COMPONENT_TYPE): T | null {
        return this._components.get(type) as T | null;
    }

    /**
     * 沿当前实体到父链查找组件。
     * 用于 glTF 多 primitive：Skeleton/Animation 挂在节点实体上，Mesh 挂在 primitive 子实体上。
     */
    public getComponentInHierarchy<T extends Component>(type: COMPONENT_TYPE): T | null {
        let current: Entity | null = this;
        while (current) {
            const component = current.getComponent<T>(type);
            if (component) return component;
            current = current.parent;
        }
        return null;
    }

    /**
     * 遍历本实体挂载的全部组件（不复制、不分配数组）。
     *
     * @remarks
     * 供需要"枚举所有组件"的通用查询使用（如射线粗相位的线性遍历路径）；
     * 业务代码通常应按 {@link COMPONENT_TYPE} 用 {@link getComponent} 精确取用。
     * 遍历期间不得增删组件（`Map` 的迭代语义不保证此时的行为）。
     * @param visitor 访问回调，按 `Map` 的插入顺序调用
     */
    public forEachComponent(visitor: (component: Component) => void): void {
        this._components.forEach(visitor);
    }

    public removeComponent(type: COMPONENT_TYPE): this {
        const component = this._components.get(type);
        if (component) {
            component.onDetach();
            this._components.delete(type);
            this._ownerScene?.invalidate();
        }
        return this;
    }

    public add(child: Entity): this {
        if (child.parent) {
            child.parent.remove(child);
        }
        child.parent = this;
        this.children.push(child);
        // 子树改绑到本实体所属场景（跨场景移动实体时整体切换）
        child.bindOwnerScene(this._ownerScene);
        this._ownerScene?.invalidate();
        return this;
    }

    public remove(child: Entity): this {
        const index = this.children.indexOf(child);
        if (index > -1) {
            this.children.splice(index, 1);
            child.parent = null;
            // 离开场景树 → 解绑，避免后续组件变更通知到已不包含它的场景
            child.bindOwnerScene(null);
            this._ownerScene?.invalidate();
        }
        return this;
    }

    public update(delta: number): void { }

    /**
     * 递归销毁实体：子实体 → 组件资源 → 从父实体移除。
     */
    public destroy(): void {
        const children = this.children.slice();
        this.children.length = 0;
        for (const child of children) {
            child.destroy();
        }

        const components = Array.from(this._components.values());
        this._components.clear();
        for (const component of components) {
            try {
                component.onDetach();
                component.destroy();
            } catch (error) {
                console.warn(`[Entity] 销毁组件 ${component.type} 失败`, error);
            }
        }

        this.enabled = false;
        // 结构已变化（组件全部清空），且实体即将离开所属场景
        this._ownerScene?.invalidate();
        this._ownerScene = null;
        if (this.parent) {
            this.parent.remove(this);
        }
        this.parent = null;
    }
    
}