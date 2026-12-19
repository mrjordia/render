/**
 * 帧调度驱动抽象。
 *
 * @remarks
 * 引擎把「何时推进下一帧」与「一帧内做什么」分离：
 * - `FrameDriver` 只负责调度调用时机，不关心渲染管线；
 * - `Engine.tick()` 负责单帧内的全部工作。
 *
 * 默认使用 {@link RafFrameDriver}（`requestAnimationFrame`），
 * 需要 WebXR、编辑器单步、Worker 或确定性测试时可注入自定义实现。
 * 驱动回调参数 `timeMs` 为毫秒时间戳（与 `DOMHighResTimeStamp` 同口径）。
 * @group 引擎
 */
export interface FrameDriver {
    /** 驱动名称（用于调试 / 日志，可选）。 */
    readonly name?: string;
    /**
     * 开始调度。
     *
     * @remarks
     * 每次帧到达时调用 `onFrame(timeMs)`；实现方负责在 `stop()` 后停止回调。
     * 重复调用应为幂等（已运行时忽略）。
     * @param onFrame 帧回调，参数为毫秒时间戳
     */
    start(onFrame: (timeMs: number) => void): void;
    /**
     * 停止调度。
     *
     * @remarks
     * 幂等；调用后不应再触发 `onFrame`。
     */
    stop(): void;
}

/**
 * 基于 `requestAnimationFrame` 的默认帧驱动。
 *
 * @remarks
 * - 只持有帧回调，不持有 `Engine` 引用；
 * - `start()` / `stop()` 幂等，`stop()` 后不再触发回调；
 * - 回调抛错会记录日志并继续下一帧调度，避免一次异常永久停止渲染循环；
 * - 仅可在支持 `requestAnimationFrame` 的环境（浏览器 / Worker 的对应实现）中使用。
 * @group 引擎
 */
export class RafFrameDriver implements FrameDriver {
    public readonly name = 'raf';

    private _onFrame: ((timeMs: number) => void) | null = null;
    private _requestId = 0;
    private _running = false;
    /** 代际号：防止 stop 后已排队的旧回调继续执行 */
    private _generation = 0;

    /** 当前是否处于调度中。 */
    public get running(): boolean {
        return this._running;
    }

    public start(onFrame: (timeMs: number) => void): void {
        if (this._running) return;
        this._running = true;
        this._onFrame = onFrame;
        const generation = ++this._generation;

        const step = (timeMs: number): void => {
            if (!this._running || generation !== this._generation) return;
            this._requestId = 0;
            try {
                this._onFrame?.(timeMs);
            } catch (error) {
                console.error('[RafFrameDriver] 帧回调异常', error);
            }
            if (!this._running || generation !== this._generation) return;
            this._requestId = requestAnimationFrame(step);
        };

        this._requestId = requestAnimationFrame(step);
    }

    public stop(): void {
        if (!this._running) return;
        this._running = false;
        this._generation++;
        if (this._requestId !== 0) {
            cancelAnimationFrame(this._requestId);
            this._requestId = 0;
        }
        this._onFrame = null;
    }
}
