import { DOMAINS } from '../core.js';
import { validateExtent } from './resolution.js';
import { SubmissionTelemetry } from './telemetry.js';
//#region Scalar revision fingerprint; no retained mutable host objects
const scalarDomains = DOMAINS.slice();
const validate = (f) => {
    validateExtent(f.viewport);
    validateExtent(f.drawingBuffer);
    if (!Number.isSafeInteger(f.sequence) || f.sequence < 0 || !Number.isFinite(f.timeMs) || f.timeMs < 0 ||
        !Number.isFinite(f.devicePixelRatio) || f.devicePixelRatio <= 0 ||
        !Number.isFinite(f.quality.scale) || f.quality.scale <= 0 ||
        !Number.isFinite(f.quality.maxDpr) || f.quality.maxDpr <= 0 ||
        !scalarDomains.every(d => Number.isSafeInteger(f.revisions[d]) && f.revisions[d] >= 0))
        throw new RangeError('Invalid host frame');
};
const fingerprint = (f, target) => {
    target[0] = f.viewport.width;
    target[1] = f.viewport.height;
    target[2] = f.drawingBuffer.width;
    target[3] = f.drawingBuffer.height;
    target[4] = f.devicePixelRatio;
    target[5] = f.quality.scale;
    target[6] = f.quality.maxDpr;
    scalarDomains.forEach((d, i) => { target[7 + i] = f.revisions[d]; });
};
//#endregion
//#region Single host submission authority
export class ProductionCoordinator {
    constructor(backend, policy = 'continuous', options = {}) {
        this.backend = backend;
        this.policy = policy;
        this.state = 'ready';
        this.submission = 'idle';
        this.lastSequence = -1;
        this.lastTime = -1;
        this.invalidation = 1;
        this.submittedInvalidation = 0;
        this.current = new Float64Array(7 + scalarDomains.length);
        this.previous = new Float64Array(7 + scalarDomains.length);
        this.telemetry = new SubmissionTelemetry(options.telemetryCapacity);
        this.clock = options.clock ?? (() => performance.now());
    }
    get phase() { return this.state; }
    submit(frame) {
        // Re-entry is a programming error; do not submit a second frame or mutate scheduling state.
        if (this.submission === 'active')
            throw new Error('Reentrant host submission');
        if (this.state !== 'ready')
            return 'suspended';
        validate(frame);
        if (frame.sequence < this.lastSequence || frame.timeMs < this.lastTime)
            throw new RangeError('Non-monotonic host frame');
        if (frame.sequence === this.lastSequence)
            return 'duplicate';
        this.lastSequence = frame.sequence;
        this.lastTime = frame.timeMs;
        fingerprint(frame, this.current);
        const generation = this.invalidation;
        if (this.policy === 'revision-driven' && generation === this.submittedInvalidation && this.current.every((v, i) => v === this.previous[i]))
            return 'unchanged';
        this.state = 'submitting';
        this.submission = 'active';
        try {
            const start = this.clock();
            const result = this.backend.submit(frame);
            if (result !== undefined)
                throw new TypeError('Host submission must return void synchronously');
            // An event raised synchronously during submission may have changed lifecycle.
            if (this.state !== 'submitting')
                return 'interrupted';
            this.telemetry.record(frame.sequence, this.clock() - start);
            this.previous.set(this.current);
            this.submittedInvalidation = generation;
            this.state = 'ready';
            return 'submitted';
        }
        catch (error) {
            if (this.state === 'submitting')
                this.state = 'faulted';
            throw error;
        }
        finally {
            this.submission = 'idle';
        }
    }
    invalidate() { this.invalidation++; }
    pause() { if (this.state === 'ready' || this.state === 'submitting')
        this.state = 'paused'; }
    resume() { if (this.state === 'paused') {
        this.state = 'ready';
        this.invalidate();
    } }
    contextLost() { if (this.state !== 'disposed') {
        this.state = 'lost';
        this.invalidate();
    } }
    /** Invoke after host has rebuilt its resources; does not rebuild them itself. */
    contextRestored() { if (this.state === 'lost') {
        this.state = 'ready';
        this.invalidate();
    } }
    /** Explicit recovery following investigation of a host submission error. */
    recoverFault() { if (this.state === 'faulted') {
        this.state = 'ready';
        this.invalidate();
    } }
    dispose() {
        if (this.state === 'disposed')
            return;
        this.state = 'disposed';
        this.backend.dispose();
    }
}
//#endregion
