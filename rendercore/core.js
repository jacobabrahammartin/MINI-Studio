export const QUALITY = Object.freeze([.65, .75, .85, 1].map(scale => Object.freeze({ scale, maxDpr: 2 })));
export const DOMAINS = ['geometry', 'pose', 'camera', 'lighting', 'materials', 'viewport', 'quality'];
export class RevisionRegistry {
    constructor() {
        this.state = { geometry: 0, pose: 0, camera: 0, lighting: 0, materials: 0, viewport: 0, quality: 0 };
        this.published = Object.freeze({ ...this.state });
    }
    bump(domain) { this.state[domain]++; this.published = Object.freeze({ ...this.state }); }
    snapshot() { return this.published; }
}
//#endregion
//#region Deterministic quality policy (only presentation, never simulation)
export class QualityGovernor {
    constructor(targetMs = 1000 / 30) {
        this.targetMs = targetMs;
        this.samples = new Float64Array(60);
        this.cursor = 0;
        this.high = 0;
        this.low = 0;
        this.level = 3;
        this.cooldown = 0;
        if (!Number.isFinite(targetMs) || targetMs <= 0)
            throw new RangeError('targetMs');
    }
    get quality() { return QUALITY[this.level]; }
    get tier() { return this.level; }
    reset() { this.cursor = 0; this.high = 0; this.low = 0; this.cooldown = 0; }
    sample(intervalMs) {
        // Host calls sample only during active rendering; cap slow samples rather than silently ignore them.
        if (!Number.isFinite(intervalMs) || intervalMs <= 0)
            return this.quality;
        this.samples[this.cursor++] = Math.min(intervalMs, 250);
        if (this.cursor !== this.samples.length)
            return this.quality;
        this.cursor = 0;
        this.cooldown = Math.max(0, this.cooldown - 1);
        const sorted = this.samples.slice().sort();
        const p90 = sorted[53];
        this.high = p90 > this.targetMs * 1.15 ? this.high + 1 : 0;
        this.low = p90 < this.targetMs * .78 ? this.low + 1 : 0;
        const delta = this.cooldown > 0 ? 0 : this.high >= 2 ? -1 : this.low >= 4 ? 1 : 0;
        const next = Math.max(0, Math.min(QUALITY.length - 1, this.level + delta));
        if (next !== this.level) {
            this.level = next;
            this.cooldown = 3;
            this.high = 0;
            this.low = 0;
        }
        return this.quality;
    }
}
//#endregion
//#region Single-clock rendering coordinator
export class RenderCoordinator {
    constructor(backend) {
        this.backend = backend;
        this.previous = null;
        this.phase = 'ready';
        this.lastTime = -Infinity;
    }
    tick(frame) {
        if (this.phase !== 'ready')
            return;
        if (!Number.isFinite(frame.timeMs) || frame.timeMs < this.lastTime)
            throw new RangeError('Non-monotonic host clock');
        this.lastTime = frame.timeMs;
        const previous = this.previous;
        // Host publishes immutable frame snapshots. Compare numeric revisions without building string keys.
        if (previous !== null && previous.width === frame.width && previous.height === frame.height &&
            previous.quality.scale === frame.quality.scale && previous.quality.maxDpr === frame.quality.maxDpr &&
            DOMAINS.every(domain => previous.revisions[domain] === frame.revisions[domain]))
            return;
        this.backend.render(frame);
        this.previous = frame;
    }
    invalidate() { this.previous = null; }
    dispose() {
        if (this.phase === 'disposed')
            return;
        this.phase = 'disposed';
        this.backend.dispose();
    }
}
export class ExistingThreeBackend {
    constructor(renderer, scene, camera, dpr) {
        this.renderer = renderer;
        this.scene = scene;
        this.camera = camera;
        this.dpr = dpr;
        this.dimensions = '';
    }
    render(f) {
        const ratio = Math.min(this.dpr(), f.quality.maxDpr) * f.quality.scale;
        const key = `${f.width}/${f.height}/${ratio}`;
        if (key !== this.dimensions) {
            this.renderer.setPixelRatio(ratio);
            this.renderer.setSize(f.width, f.height, false);
            this.dimensions = key;
        }
        this.renderer.render(this.scene, this.camera);
    }
    dispose() { }
}
//#endregion
