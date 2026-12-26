import { Entity } from '../entity';
import { SYSTEM_TYPE } from '../../constant';
import { Viewport } from '../viewport';
import { UUIDGenerator } from '../../util/uuid';
import { DestroyableResource } from '../../util/destroyable';

/**
 * 系统抽象基类（实现 {@link DestroyableResource}）：按 `priority` 每帧执行 update / render。
 * @group 系统
 */
export abstract class AbstractSystem implements DestroyableResource {
    public readonly id = UUIDGenerator.generate();
    public abstract readonly type: SYSTEM_TYPE;
    public abstract readonly priority: number;

    protected initialize(): void {
        this.initResource?.();
    }

    protected initResource?(): void;

    /**
     * @param delta 帧间隔（秒）
     * @param entities 场景根实体
     * @param frameId 引擎帧号；用于跨 Viewport 去重，可省略
     * @param viewport 当前驱动更新的视口（可选；供粒子排序等读取当前相机）
     */
    public update?(delta: number, entities: Entity[], frameId?: number, viewport?: Viewport): void;

    public render?(entities: Entity[], viewport?: Viewport): void;

    public destroy(): void { }

}