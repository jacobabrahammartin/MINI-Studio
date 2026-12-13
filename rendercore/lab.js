import { NativeBackend } from './native.js';
import { QualityGovernor, QUALITY, RevisionRegistry, RenderCoordinator } from './core.js';
const el = (id) => document.getElementById(id);
const canvas = el('canvas'), select = el('asset'), status = el('status'), stats = el('stats'), quality = el('quality'), orbit = el('orbit');
const revisions = new RevisionRegistry();
const governor = new QualityGovernor(1000 / 30);
let backend;
let coordinator;
let entries = [];
let state = 'loading';
let frameId = 0, lastTime = 0, orbitMode = 'still';
let asset;
let loadGeneration = 0;
let pending = null;
const schedule = () => {
    if (frameId === 0)
        frameId = requestAnimationFrame(frame);
};
function frame(time) {
    frameId = 0;
    if (state !== 'ready')
        return;
    const interval = lastTime ? time - lastTime : 0;
    lastTime = time;
    try {
        if (orbitMode === 'orbit') {
            backend.yaw += Math.min(interval, 50) * .00025;
            backend.pitch = .10;
            revisions.bump('camera');
        }
        const q = quality.value === 'auto' ? orbitMode === 'orbit' ? governor.sample(interval) : governor.quality : QUALITY[Number(quality.value)];
        coordinator.tick({ timeMs: time, revisions: revisions.snapshot(), width: canvas.clientWidth, height: canvas.clientHeight, quality: q });
        const m = backend.metrics;
        stats.textContent = `${m.width} × ${m.height} | ${m.draws} GPU draws / ${asset.drawsUnbatched} unbatched | ${m.triangles.toLocaleString()} triangles | ${m.anchors} anchors | ${m.textures} textures | ${(q.scale * 100).toFixed(0)}% resolution`;
        document.body.dataset.ready = 'true';
        if (orbitMode === 'orbit')
            schedule();
    }
    catch (e) {
        fail(e);
    }
}
function fail(e) { state = 'error'; document.body.dataset.ready = 'false'; status.textContent = String(e); select.disabled = false; }
async function load() {
    const id = ++loadGeneration;
    pending?.abort();
    pending = new AbortController();
    state = 'loading';
    document.body.dataset.ready = 'false';
    select.disabled = true;
    status.textContent = 'Loading verified GLB…';
    try {
        asset = entries[Number(select.value)];
        const response = await fetch(`assets/${encodeURIComponent(asset.file)}`, { signal: pending.signal });
        if (!response.ok)
            throw Error(`Asset HTTP ${response.status}`);
        const raw = await response.arrayBuffer();
        if (raw.byteLength !== asset.bytes)
            throw Error('Asset size mismatch');
        if (id !== loadGeneration)
            return;
        await backend.load(raw);
        if (id !== loadGeneration)
            return;
        state = 'ready';
        select.disabled = false;
        governor.reset();
        lastTime = 0;
        revisions.bump('geometry');
        status.textContent = `${asset.file} · ${asset.animations.length} retained source clips (static bind-pose preview)`;
        schedule();
    }
    catch (e) {
        if (id === loadGeneration)
            fail(e);
    }
}
async function init() {
    try {
        backend = new NativeBackend(canvas);
        coordinator = new RenderCoordinator(backend);
        const res = await fetch('assets/manifest.json');
        entries = await res.json();
        entries.forEach((r, i) => select.add(new Option(r.file.replace('.glb', ''), String(i))));
        select.value = '4';
        select.onchange = () => void load();
        quality.onchange = () => { revisions.bump('quality'); schedule(); };
        orbit.onclick = () => { orbitMode = orbitMode === 'still' ? 'orbit' : 'still'; orbit.textContent = orbitMode === 'orbit' ? 'Stop orbit' : 'Auto orbit'; lastTime = 0; governor.reset(); schedule(); };
        el('front').onclick = () => { backend.yaw = backend.pitch = 0; backend.zoom = 1; revisions.bump('camera'); schedule(); };
        el('angle').onclick = () => { backend.yaw = .20; backend.pitch = .12; revisions.bump('camera'); schedule(); };
        new ResizeObserver(() => { revisions.bump('viewport'); schedule(); }).observe(canvas);
        canvas.addEventListener('wheel', e => { e.preventDefault(); backend.zoom = Math.max(.5, Math.min(4, backend.zoom * Math.exp(-e.deltaY * .001))); revisions.bump('camera'); schedule(); }, { passive: false });
        let drag = null;
        canvas.onpointerdown = e => { drag = { id: e.pointerId, x: e.clientX, y: e.clientY }; canvas.setPointerCapture(e.pointerId); };
        canvas.onpointermove = e => {
            if (drag?.id !== e.pointerId)
                return;
            backend.yaw += (e.clientX - drag.x) * .006;
            backend.pitch = Math.max(-1.3, Math.min(1.3, backend.pitch + (e.clientY - drag.y) * .006));
            drag.x = e.clientX;
            drag.y = e.clientY;
            revisions.bump('camera');
            schedule();
        };
        canvas.onlostpointercapture = canvas.onpointercancel = () => { drag = null; };
        canvas.addEventListener('webglcontextlost', () => fail('Graphics context lost. Reload to recreate resources.'));
        Object.assign(window, { renderLab: { get metrics() { return backend.metrics; }, get capabilities() { return backend.capabilities(); }, get state() { return state; } } });
        await load();
    }
    catch (e) {
        fail(e);
    }
}
void init();
