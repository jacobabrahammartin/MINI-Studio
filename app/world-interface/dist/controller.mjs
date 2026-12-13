export const CATEGORIES = ['World', 'Route', 'Terrain', 'Traffic', 'Visuals', 'Presets'];
const EDGES = [
    { from: 'Compact', to: 'PrimaryOpen', clips: ['PrimaryDrawer_Deploy'] }, { from: 'PrimaryOpen', to: 'LayeredOpen', clips: ['SecondaryDrawer_Deploy'] }, { from: 'LayeredOpen', to: 'PrimaryOpen', clips: ['SecondaryDrawer_Retract'] }, { from: 'PrimaryOpen', to: 'Compact', clips: ['PrimaryDrawer_Retract'] }, { from: 'Compact', to: 'SecondaryOpen', clips: ['SecondaryDrawer_Deploy'] }, { from: 'SecondaryOpen', to: 'Compact', clips: ['SecondaryDrawer_Retract'] }, { from: 'SecondaryOpen', to: 'LayeredOpen', clips: ['PrimaryDrawer_Deploy'] }, { from: 'LayeredOpen', to: 'SecondaryOpen', clips: ['PrimaryDrawer_Retract'] }, { from: 'Compact', to: 'MapFocus', clips: ['MiniMap_Focus'] }, { from: 'MapFocus', to: 'Compact', clips: ['MiniMap_Compact'] }, { from: 'Compact', to: 'Cinema', clips: ['ToolRail_Retract', 'CategoryDock_Retract', 'HeaderDock_Retract'] }, { from: 'Cinema', to: 'Compact', clips: ['HeaderDock_Deploy', 'CategoryDock_Deploy', 'ToolRail_Deploy'] }
];
function route(from, to) { const q = [{ at: from, path: [] }]; const seen = new Set([from]); for (const item of q) {
    if (item.at === to)
        return item.path;
    for (const e of EDGES) {
        if (e.from === item.at && !seen.has(e.to)) {
            seen.add(e.to);
            q.push({ at: e.to, path: [...item.path, e] });
        }
    }
} throw Error('No state path'); }
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export class WorldController {
    host;
    view;
    state = 'Compact';
    category = 'World';
    zoom = 1;
    desired = 'Compact';
    desiredCategory = 'World';
    clock = 0;
    initialized = false;
    revision = -1;
    presetIndex = 0;
    presetId;
    presetSignature = '';
    active;
    constructor(host, view) {
        this.host = host;
        this.view = view;
        view.mount('World');
        view.stateChanged('Compact');
        view.setMapZoom(1);
        this.refresh();
    }
    get busy() { return !!this.active; }
    refresh() { this.revision = this.host.revision(); this.view.sync(this.host, this.category); if (this.category === 'Presets') {
        const p = this.host.presets();
        const sig = JSON.stringify(p.map(x => [x.id, x.label, x.previewUrl]));
        if (sig !== this.presetSignature) {
            this.presetSignature = sig;
            this.presetIndex = Math.max(0, p.findIndex(x => x.id === this.presetId));
            this.presetId = p[this.presetIndex]?.id;
            this.view.showPresets(p[this.presetIndex], p[(this.presetIndex + 1) % p.length]);
        }
    } }
    // #region Host-clock reversible clip sequences
    start(clips, to, carouselId) {
        const durations = clips.map(c => { const d = this.view.clipDuration(c); if (!Number.isFinite(d) || d <= 0)
            throw Error('Missing or invalid clip ' + c); return d; });
        const forward = clips.map((_, i) => i), reverse = forward.slice().reverse();
        this.active = { clips, durations, forward, reverse, elapsed: 0, last: this.clock, total: durations.reduce((a, b) => a + b, 0), from: this.state, to, carouselId, direction: 1 };
        this.view.setBusy(true);
        this.view.sampleClip(clips[0], 0);
    }
    retarget() { const a = this.active; if (!a?.to)
        return; const goal = this.category === this.desiredCategory ? this.desired : 'Compact'; const forward = route(a.to, goal).length; const backward = route(a.from, goal).length; a.direction = backward < forward ? -1 : forward < backward ? 1 : a.direction; }
    // #endregion
    plan() { if (this.active)
        return; if (this.category !== this.desiredCategory) {
        if (this.state !== 'Compact') {
            const e = route(this.state, 'Compact')[0];
            this.start(this.view.transitionClips?.(this.state, e.to, e.clips) ?? e.clips, e.to);
            return;
        }
        this.category = this.desiredCategory;
        this.view.mount(this.category);
        this.presetSignature = '';
        this.refresh();
    } if (this.state !== this.desired) {
        const e = route(this.state, this.desired)[0];
        this.start(this.view.transitionClips?.(this.state, e.to, e.clips) ?? e.clips, e.to);
    } }
    /** Call exactly once from the existing host scheduler, time in monotonic seconds. */
    tick(now) {
        if (!Number.isFinite(now) || now < 0 || this.initialized && now < this.clock)
            throw Error('Non-monotonic host clock');
        this.clock = now;
        this.initialized = true;
        const a = this.active;
        if (a) {
            const previous = a.elapsed;
            a.elapsed = clamp(previous + (now - a.last) * a.direction, 0, a.total);
            a.last = now;
            // Sample the traversed interval in clip order (reverse order when rewinding). No independent clock.
            let offset = a.direction === 1 ? 0 : a.total;
            const indices = a.direction === 1 ? a.forward : a.reverse;
            for (const i of indices) {
                const d = a.durations[i];
                const start = a.direction === 1 ? offset : offset - d;
                const end = start + d;
                offset = a.direction === 1 ? end : start;
                if (Math.max(previous, a.elapsed) >= start && Math.min(previous, a.elapsed) <= end)
                    this.view.sampleClip(a.clips[i], clamp(a.elapsed - start, 0, d));
            }
            if (a.elapsed === (a.direction === 1 ? a.total : 0)) {
                this.active = undefined;
                const destination = a.direction === 1 ? a.to : a.from;
                if (a.to && destination) {
                    this.state = destination;
                    this.view.stateChanged(this.state);
                }
                if (a.carouselId) {
                    const p = this.host.presets();
                    this.presetIndex = Math.max(0, p.findIndex(x => x.id === a.carouselId));
                    this.presetId = p[this.presetIndex]?.id;
                    if (p.length)
                        this.view.finishCarousel(p[this.presetIndex], p[(this.presetIndex + 1) % p.length]);
                    else
                        this.view.showPresets(undefined, undefined);
                }
                this.view.setBusy(false);
                this.refresh();
            }
        }
        if (!this.active && this.revision !== this.host.revision())
            this.refresh();
        this.plan();
        this.view.syncMap();
    }
    dispatch(c) { if (!this.initialized)
        throw Error('Tick host clock before dispatch'); switch (c.type) {
        case 'state':
            this.desired = c.state;
            break;
        case 'category':
            this.desiredCategory = c.category;
            this.desired = 'PrimaryOpen';
            break;
        case 'togglePrimary':
            this.desired = { Compact: 'PrimaryOpen', PrimaryOpen: 'Compact', SecondaryOpen: 'LayeredOpen', LayeredOpen: 'SecondaryOpen', MapFocus: 'PrimaryOpen', Cinema: 'PrimaryOpen' }[this.desired];
            break;
        case 'toggleSecondary':
            this.desired = { Compact: 'SecondaryOpen', PrimaryOpen: 'LayeredOpen', SecondaryOpen: 'Compact', LayeredOpen: 'PrimaryOpen', MapFocus: 'SecondaryOpen', Cinema: 'SecondaryOpen' }[this.desired];
            break;
        case 'toggleMap':
            this.desired = this.desired === 'MapFocus' ? 'Compact' : 'MapFocus';
            break;
        case 'toggleCinema':
            this.desired = this.desired === 'Cinema' ? 'Compact' : 'Cinema';
            break;
        case 'mapZoom':
            if (!Number.isFinite(c.delta))
                return false;
            this.zoom = clamp(this.zoom * Math.pow(1.3, c.delta), .5, 8);
            this.view.setMapZoom(this.zoom);
            return true;
        case 'workspace':
        case 'tool':
            if (this.busy)
                return false;
            if (this.host.dispatch({ type: c.type === 'workspace' ? 'workspace.open' : 'tool.select', id: c.id }) === false)
                return false;
            this.view.feedback(c.id);
            return true;
        case 'control':
            if (this.busy || !['PrimaryOpen', 'SecondaryOpen', 'LayeredOpen'].includes(this.state))
                return false;
            return this.control(c);
        case 'carousel': {
            if (this.busy || this.category !== 'Presets' || !['PrimaryOpen', 'SecondaryOpen', 'LayeredOpen'].includes(this.state))
                return false;
            const p = this.host.presets();
            if (p.length < 2)
                return false;
            const next = p[(this.presetIndex + c.direction + p.length) % p.length];
            this.view.prepareCarousel(next, c.direction);
            this.start([c.direction === 1 ? 'PresetCarousel_Next' : 'PresetCarousel_Previous'], undefined, next.id);
            return true;
        }
        case 'presetSlot': {
            if (this.busy || this.category !== 'Presets' || !['PrimaryOpen', 'SecondaryOpen', 'LayeredOpen'].includes(this.state))
                return false;
            const p = this.host.presets(), item = p[(this.presetIndex + c.slot) % p.length];
            if (!item)
                return false;
            return this.host.dispatch({ type: 'preset.select', id: item.id }) !== false;
        }
    } this.retarget(); this.plan(); return true; }
    control(c) { if (c.id === 'visual.cinematic' && c.operation === 'activate') {
        this.desired = 'Cinema';
        this.plan();
        return true;
    } const d = this.host.domain(c.id), v = this.host.value(c.id); if (!d)
        return false; let next; switch (d.kind) {
        case 'action':
            if (c.operation !== 'activate')
                return false;
            if (this.host.dispatch({ type: 'parameter.activate', id: c.id }) === false)
                return false;
            this.view.feedback(c.id);
            this.refresh();
            return true;
        case 'boolean':
            if (c.operation === 'toggle' && typeof v === 'boolean')
                next = !v;
            else if (c.operation === 'set' && typeof c.value === 'boolean')
                next = c.value;
            break;
        case 'enum': {
            const i = d.options.findIndex(o => o.value === v);
            if (c.operation === 'set' && d.options.some(o => o.value === c.value))
                next = c.value;
            else if (c.operation === 'increment' || c.operation === 'decrement') {
                if (d.options.length)
                    next = d.options[(Math.max(0, i) + (c.operation === 'increment' ? 1 : -1) + d.options.length) % d.options.length].value;
            }
            break;
        }
        case 'number': {
            if (!Number.isFinite(d.min) || !Number.isFinite(d.max) || !Number.isFinite(d.step) || d.step <= 0 || d.max < d.min)
                return false;
            let x;
            if (c.operation === 'normalized' && typeof c.value === 'number')
                x = d.min + clamp(c.value, 0, 1) * (d.max - d.min);
            else if (c.operation === 'set' && typeof c.value === 'number')
                x = c.value;
            else if (typeof v === 'number' && (c.operation === 'increment' || c.operation === 'decrement'))
                x = v + (c.operation === 'increment' ? d.step : -d.step);
            if (x !== undefined && Number.isFinite(x))
                next = clamp(Number((d.min + Math.round((x - d.min) / d.step) * d.step).toPrecision(14)), d.min, d.max);
            break;
        }
    } if (next === undefined)
        return false; if (this.host.dispatch({ type: 'parameter.set', id: c.id, value: next }) === false)
        return false; this.view.feedback(c.id); this.refresh(); return true; }
}
