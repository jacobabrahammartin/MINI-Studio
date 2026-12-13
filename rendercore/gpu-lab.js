import { NativeBackend } from './native.js';
import { NativeWebGpu, openDevice, selectBackend, verifyComputeVisibility, verifyComposite } from './gpu/index.js';
import { ProductionCoordinator } from './production/index.js';
import { RevisionRegistry, QUALITY } from './core.js';
//#region Standalone diagnostic host (event-driven; no animation loop)
const el = (id) => document.getElementById(id);
const status = el('status'), stats = el('stats'), mount = el('mount'), asset = el('asset'), mode = el('backend'), world = el('world'), ui = el('ui');
const revisions = new RevisionRegistry();
let sequence = 0;
let current = null;
let phase = 'idle';
let catalog;
let studio;
let studioRaw;
const load = async (url) => { const r = await fetch(url); if (!r.ok)
    throw Error(`HTTP ${r.status}: ${url}`); return r.arrayBuffer(); };
const json = async (url) => JSON.parse(new TextDecoder().decode(await load(url)));
const frame = (canvas) => ({ sequence: ++sequence, timeMs: performance.now(), revisions: revisions.snapshot(), viewport: { width: Math.max(1, canvas.clientWidth || mount.clientWidth), height: Math.max(1, canvas.clientHeight || mount.clientHeight) }, drawingBuffer: { width: canvas.width, height: canvas.height }, devicePixelRatio: devicePixelRatio, quality: QUALITY[3] });
const dimensions = () => { const w = Math.max(1, mount.clientWidth), h = Math.max(1, mount.clientHeight), ratio = Math.min(devicePixelRatio, 2, Math.sqrt(4194304 / (w * h * Number(ui.value) ** 2))); return { width: Math.max(1, Math.floor(w * ratio)), height: Math.max(1, Math.floor(h * ratio)) }; };
function showStats(a) { const m = a.backend.metrics; stats.textContent = `${a.kind} · ${m.draws} draw records · ${m.triangles.toLocaleString()} triangles · ${m.anchors} anchors${a.backend instanceof NativeWebGpu ? ` · ${(a.backend.estimatedBytes / 1048576).toFixed(2)} MiB estimated owned storage · ${a.backend.metrics.interfacePasses} interface passes` : ''}`; }
async function prepare(kind, raw) {
    const canvas = document.createElement('canvas');
    canvas.className = 'render-canvas';
    const size = dimensions();
    canvas.width = size.width;
    canvas.height = size.height;
    if (kind === 'native-webgpu') {
        const gpu = navigator.gpu;
        const session = await openDevice(gpu);
        let backend = null;
        try {
            await verifyComposite(session);
            const context = canvas.getContext('webgpu');
            if (!context)
                throw Error('WebGPU canvas unavailable');
            backend = new NativeWebGpu(session, canvas, context);
            await backend.initialize({ file: asset.value, raw, catalog, studio, studioRaw, fetchImage: name => load(`textures/${encodeURIComponent(name)}`) });
            await backend.configure(size.width, size.height, Number(world.value), Number(ui.value));
            const native = backend, coordinator = new ProductionCoordinator(native, 'continuous');
            await session.checked(async () => { coordinator.submit(frame(canvas)); await session.device.queue.onSubmittedWorkDone(); });
            session.device.lost.then(info => { if (current?.backend === native) {
                coordinator.contextLost();
                status.textContent = `WebGPU device lost: ${info.message}. Select compatibility backend and Apply to recover.`;
            } });
            return { kind, canvas, backend: native, coordinator, async dispose() { try {
                    await session.device.queue.onSubmittedWorkDone();
                }
                finally {
                    coordinator.dispose();
                } } };
        }
        catch (e) {
            if (backend)
                backend.dispose();
            else
                session.dispose();
            throw e;
        }
    }
    const backend = new NativeBackend(canvas, { manifest: studio, raw: studioRaw });
    try {
        await backend.load(raw);
        const adapter = { submit: f => backend.render({ timeMs: f.timeMs, revisions: f.revisions, width: f.viewport.width, height: f.viewport.height, quality: f.quality }), dispose: () => backend.dispose() };
        const coordinator = new ProductionCoordinator(adapter, 'continuous');
        coordinator.submit(frame(canvas));
        return { kind, canvas, backend, coordinator, async dispose() { coordinator.dispose(); } };
    }
    catch (e) {
        backend.dispose();
        throw e;
    }
}
async function action(work) { if (phase === 'busy')
    return; phase = 'busy'; document.querySelectorAll('button,select').forEach(e => e.disabled = true); try {
    await work();
}
catch (e) {
    status.textContent = String(e);
}
finally {
    phase = 'idle';
    document.querySelectorAll('button,select').forEach(e => e.disabled = false);
} }
async function apply() { await action(async () => { status.textContent = 'Preparing candidate backend…'; const raw = await load(`../assets/${encodeURIComponent(asset.value)}`); const choices = mode.value === 'gl' ? ['native-webgl2'] : ['native-webgpu', 'native-webgl2']; const candidate = await selectBackend(choices.map(kind => ({ kind, prepare: () => prepare(kind, raw) }))); const previous = current, next = candidate.value; mount.replaceChildren(next.canvas); revisions.bump('geometry'); try {
    const native = next.backend;
    if (native instanceof NativeWebGpu) {
        await native.session.checked(async () => { next.coordinator.submit(frame(next.canvas)); await native.session.device.queue.onSubmittedWorkDone(); });
    }
    else
        next.coordinator.submit(frame(next.canvas));
}
catch (error) {
    mount.replaceChildren(...(previous ? [previous.canvas] : []));
    await next.dispose();
    throw error;
} current = next; status.textContent = `${asset.value} — ${candidate.kind === 'native-webgpu' ? 'Experimental native WebGPU subset' : 'Existing premium WebGL2 reference'}${candidate.rejected.length ? ' | Fallback: ' + candidate.rejected.join(' | ') : ''}`; showStats(current); await previous?.dispose(); }); }
async function redraw(camera) { await action(async () => { const a = current; if (!a)
    throw Error('Select an asset and Apply'); if (camera !== 'same') {
    a.backend.yaw = camera === 'front' ? 0 : .38;
    a.backend.pitch = camera === 'front' ? 0 : .18;
    revisions.bump('camera');
} if (a.backend instanceof NativeWebGpu) {
    const gpuBackend = a.backend;
    const size = dimensions();
    if (camera === 'same') {
        await a.backend.configure(size.width, size.height, Number(world.value), Number(ui.value));
        revisions.bump('viewport');
    }
    await gpuBackend.session.checked(async () => { a.coordinator.submit(frame(a.canvas)); await gpuBackend.session.device.queue.onSubmittedWorkDone(); });
}
else
    a.coordinator.submit(frame(a.canvas)); showStats(a); }); }
async function compute() { await action(async () => { const b = current?.backend; if (!(b instanceof NativeWebGpu))
    throw Error('Compute diagnostics require a successfully admitted WebGPU device'); const bounds = new Float32Array([-1, -1, -1, 0, 1, 1, 1, 0, 4, 4, 4, 0, 5, 5, 5, 0, 0, 0, 0, 0, .5, .5, .5, 0]), planes = new Float32Array([1, 0, 0, 2, -1, 0, 0, 2, 0, 1, 0, 2, 0, -1, 0, 2, 0, 0, 1, 2, 0, 0, -1, 2]); const r = await verifyComputeVisibility(b.session, bounds, planes, 36); status.textContent = `GPU diagnostic ${r.matches ? 'matches CPU oracle' : 'MISMATCH'} · IDs ${Array.from(r.visible).join(', ')} · indirect ${Array.from(r.indirect).join(', ')}`; }); }
async function init() { try {
    [catalog, studio, studioRaw] = await Promise.all([json('texture-catalog.json'), json('../premium/studio-hdr.json'), load('../premium/studio-hdr.bin')]);
    Object.keys(catalog.assets).forEach(name => asset.add(new Option(`${name}${catalog.assets[name].reasons.length ? ' (compatibility only)' : ''}`, name)));
    asset.value = 'Home_Landscape_P05.glb';
    el('apply').onclick = () => void apply();
    el('front').onclick = () => void redraw('front');
    el('oblique').onclick = () => void redraw('oblique');
    el('resize').onclick = () => void redraw('same');
    el('compute').onclick = () => void compute();
    await apply();
}
catch (e) {
    status.textContent = String(e);
} }
void init();
//#endregion
