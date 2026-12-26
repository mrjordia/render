/**
 * 测试用 HTMLAudioElement 替身。
 *
 * 只实现 `AudioLoader` / `AudioAssetImpl` / `MediaElementPlayback` 使用的媒体元素成员：
 * 属性、事件监听、`play` / `pause` / `load`、`cloneNode` 与手动触发 `ended`。
 */
export class FakeAudioElement {
    public src = '';
    public crossOrigin: string | null = null;
    public preload = 'auto';
    public loop = false;
    public volume = 1;
    public playbackRate = 1;
    public currentTime = 0;
    public duration = Number.NaN;
    public paused = true;
    public ended = false;
    public playCalls = 0;
    public pauseCalls = 0;
    public loadCalls = 0;
    public cloneCalls = 0;
    public playError: unknown = null;
    public readonly clones: FakeAudioElement[] = [];

    private readonly _listeners = new Map<string, Set<() => void>>();

    public addEventListener(type: string, listener: () => void): void {
        let set = this._listeners.get(type);
        if (!set) {
            set = new Set<() => void>();
            this._listeners.set(type, set);
        }
        set.add(listener);
    }

    public removeEventListener(type: string, listener: () => void): void {
        this._listeners.get(type)?.delete(listener);
    }

    public dispatchEvent(type: string): void {
        const listeners = this._listeners.get(type);
        if (!listeners) return;
        for (const listener of Array.from(listeners)) {
            listener();
        }
    }

    public play(): Promise<void> {
        this.playCalls++;
        if (this.playError !== null && this.playError !== undefined) {
            return Promise.reject(this.playError);
        }
        this.paused = false;
        this.ended = false;
        return Promise.resolve();
    }

    public pause(): void {
        this.pauseCalls++;
        this.paused = true;
    }

    public load(): void {
        this.loadCalls++;
    }

    public removeAttribute(_name: string): void {
        if (_name === 'src') this.src = '';
    }

    public cloneNode(_deep?: boolean): FakeAudioElement {
        this.cloneCalls++;
        const clone = new FakeAudioElement();
        clone.src = this.src;
        clone.crossOrigin = this.crossOrigin;
        clone.preload = this.preload;
        clone.loop = this.loop;
        clone.duration = this.duration;
        this.clones.push(clone);
        return clone;
    }

    public triggerEnded(): void {
        if (this.ended) return;
        this.ended = true;
        this.paused = true;
        this.dispatchEvent('ended');
    }
}
