//#region Absolute host-clock turntable; no owned timer or render loop
export class PreviewTurntable {
    constructor() {
        this.state = { kind: 'held', angle: 0 };
        this.last = 0;
    }
    get mode() { return this.state.kind; }
    normalize(a) { return ((a + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI; }
    sample(timeMs) { if (!Number.isFinite(timeMs) || timeMs < this.last)
        throw Error('Nonmonotonic turntable time'); this.last = timeMs; const s = this.state; return s.kind === 'held' ? s.angle : this.normalize(s.angle + (timeMs - s.start) * s.speed / 1000); }
    seek(angle, timeMs) { if (!Number.isFinite(angle))
        throw Error('Invalid turntable angle'); this.sample(timeMs); this.state = { kind: 'held', angle: this.normalize(angle) }; }
    start(timeMs, speed) { if (!Number.isFinite(speed) || Math.abs(speed) > Math.PI * 4 || speed === 0)
        throw Error('Invalid turntable speed'); const angle = this.sample(timeMs); this.state = { kind: 'rotating', angle, start: timeMs, speed }; }
    hold(timeMs) { this.state = { kind: 'held', angle: this.sample(timeMs) }; }
}
//#endregion
