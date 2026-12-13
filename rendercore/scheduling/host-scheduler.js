import { DOMAINS } from '../core.js';
import { compileTasks } from './task-registry.js';
import { SchedulerDiagnostics } from './diagnostics.js';
export class HostScheduler {
    constructor(tasks, options) {
        this.phaseValue = 'ready';
        this.lastSequence = -1;
        this.lastTime = -1;
        if (!Number.isSafeInteger(options.maintenanceCredits) || options.maintenanceCredits < 0)
            throw new RangeError('Maintenance credits');
        this.credits = options.maintenanceCredits;
        this.diagnostics = new SchedulerDiagnostics(options.diagnosticsCapacity);
        this.slots = compileTasks(tasks, options.maxTasks).map(task => ({ task, seen: null, requested: 0, consumed: 0, outcome: 'idle', age: 0 }));
        if (this.slots.some(s => s.task.work === 'maintenance' && s.task.cost > this.credits))
            throw new RangeError('Maintenance task exceeds frame budget');
        this.byId = new Map(this.slots.map(s => [s.task.id, s]));
        // Reject chains which could never execute within a single maintenance window.
        this.slots.filter(s => s.task.work === 'maintenance').forEach(s => {
            const visited = new Set();
            const cost = (slot) => {
                if (visited.has(slot.task.id) || slot.task.work === 'required')
                    return 0;
                visited.add(slot.task.id);
                return slot.task.cost + slot.task.after.reduce((sum, id) => sum + cost(this.byId.get(id)), 0);
            };
            if (cost(s) > this.credits)
                throw new RangeError(`Maintenance dependency chain exceeds budget: ${s.task.id}`);
        });
    }
    executionOrder() {
        // Use the compiled plan on ordinary frames. Age deferred maintenance work on contention.
        if (!this.slots.some(s => s.age > 0))
            return this.slots;
        const ordered = [], visited = new Set();
        const visit = (s) => { if (visited.has(s.task.id))
            return; s.task.after.forEach(id => visit(this.byId.get(id))); visited.add(s.task.id); ordered.push(s); };
        this.slots.filter(s => s.task.work === 'required').forEach(visit);
        this.slots.filter(s => s.task.work === 'maintenance').sort((a, b) => b.age - a.age).forEach(visit);
        return ordered;
    }
    get phase() { return this.phaseValue; }
    request(id) {
        const s = this.byId.get(id);
        if (!s || this.phaseValue === 'disposed')
            throw new Error(`Unavailable task ${id}`);
        if (s.requested === Number.MAX_SAFE_INTEGER)
            throw new RangeError('Request counter exhausted');
        s.requested++;
    }
    tick(stamp, readRevisions, invalidate, admit = () => true) {
        if (this.phaseValue !== 'ready')
            throw new Error(`Scheduler ${this.phaseValue}`);
        if (!Number.isSafeInteger(stamp.sequence) || stamp.sequence < 0 || stamp.sequence <= this.lastSequence || !Number.isFinite(stamp.timeMs) || stamp.timeMs < 0 || stamp.timeMs < this.lastTime)
            throw new RangeError('Non-monotonic scheduler stamp');
        this.lastSequence = stamp.sequence;
        this.lastTime = stamp.timeMs;
        this.phaseValue = 'running';
        const fixedStamp = Object.freeze({ ...stamp });
        let remaining = this.credits, executed = 0, deferred = 0;
        let status = 'complete';
        try {
            this.slots.forEach(s => { s.outcome = 'idle'; });
            // Stop subsequent work when host rendering readiness changes during a task.
            this.executionOrder().some(s => {
                if (!admit()) {
                    status = 'interrupted';
                    return true;
                }
                const { task } = s;
                const revisions = readRevisions();
                if (!DOMAINS.every(d => Number.isSafeInteger(revisions[d]) && revisions[d] >= 0))
                    throw new RangeError('Invalid revisions');
                const trigger = task.trigger;
                const requested = s.requested;
                const due = requested !== s.consumed || trigger.kind === 'frame' || (trigger.kind === 'revision' && (s.seen === null || trigger.domains.some(d => revisions[d] !== s.seen?.[d])));
                // A deferred predecessor blocks dependents, including otherwise idle tasks, transitively.
                const blocked = task.after.some(id => this.byId.get(id)?.outcome === 'deferred');
                if (blocked || (due && task.work === 'maintenance' && task.cost > remaining)) {
                    s.outcome = 'deferred';
                    s.age = due ? Math.min(Number.MAX_SAFE_INTEGER, s.age + 1) : 0;
                    deferred += Number(due);
                    return;
                }
                if (!due) {
                    s.age = 0;
                    return;
                }
                const captured = Object.freeze({ ...revisions });
                const value = task.run({ ...fixedStamp, revisions: captured, invalidate });
                if (value !== undefined)
                    throw new TypeError(`Task ${task.id} must return void synchronously`);
                if (task.work === 'maintenance')
                    remaining -= task.cost;
                s.seen = captured;
                s.consumed = requested;
                s.outcome = 'done';
                s.age = 0;
                executed++;
            });
            if (!admit())
                status = 'interrupted';
            this.phaseValue = 'ready';
            const summary = { status, sequence: fixedStamp.sequence, executed, deferred, creditsUsed: this.credits - remaining };
            this.diagnostics.record(summary);
            return summary;
        }
        catch (error) {
            this.phaseValue = 'faulted';
            throw error;
        }
    }
    /** Host must reconcile partial task effects before recovery. No automatic replay. */
    recover() { if (this.phaseValue === 'faulted')
        this.phaseValue = 'ready'; }
    dispose() { if (this.phaseValue === 'running')
        throw new Error('Cannot dispose during tick'); this.phaseValue = 'disposed'; }
}
//#endregion
