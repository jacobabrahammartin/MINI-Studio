export class RenderScheduleBridge {
    constructor(scheduler, coordinator, host) {
        this.scheduler = scheduler;
        this.coordinator = coordinator;
        this.host = host;
        this.phase = 'idle';
    }
    tick(stamp) {
        if (this.phase !== 'idle')
            throw new Error('Reentrant render schedule');
        if (this.coordinator.phase !== 'ready')
            return { kind: 'suspended' };
        this.phase = 'active';
        try {
            const fixedStamp = Object.freeze({ ...stamp });
            const tasks = this.scheduler.tick(fixedStamp, () => this.host.readRevisions(), () => this.coordinator.invalidate(), () => this.coordinator.phase === 'ready');
            if (tasks.status === 'interrupted' || this.coordinator.phase !== 'ready')
                return { kind: 'frame', tasks, submission: 'suspended' };
            const frame = this.host.readFrame(fixedStamp);
            if (frame.sequence !== fixedStamp.sequence || frame.timeMs !== fixedStamp.timeMs)
                throw new Error('Host frame stamp mismatch');
            return { kind: 'frame', tasks, submission: this.coordinator.submit(frame) };
        }
        finally {
            this.phase = 'idle';
        }
    }
}
//#endregion
