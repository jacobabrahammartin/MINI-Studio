import { NativeBackend } from './native.js';
import { RevisionRegistry } from './core.js';
import { ProductionCoordinator } from './production/index.js';
import { HostScheduler, RenderScheduleBridge } from './scheduling/index.js';
import { ResourceRegistry } from './resources/index.js';
import { profileDevice, planDomains } from './quality/index.js';
import { verifyStudio } from './materials/index.js';
import { premiumGraph, nativeTargetFactory, NativeComposite } from './composition/index.js';
import { GraphExecutor } from './graph/index.js';
//#region Independent native reference laboratory host
const el = (id) => document.getElementById(id);
const canvas = el('canvas'), asset = el('asset'), world = el('world'), supersample = el('supersample'), status = el('status'), stats = el('stats');
const rev = new RevisionRegistry();
let native, registry, comp, caps;
let coordinator = null, bridge = null, graph = null;
let state = 'loading', sequence = 0, request = 0, loadGeneration = 0, key = '', frame;
let records = [];
const scheduler = new HostScheduler([], { maintenanceCredits: 0 });
const fetchChecked = async (url) => { const res = await fetch(url); if (!res.ok)
    throw Error(`HTTP ${res.status}: ${url}`); return res; };
const fail = (e) => { state = 'error'; status.textContent = String(e); asset.disabled = false; };
const schedule = () => { if (request === 0)
    request = requestAnimationFrame(render); };
function render(timeMs) {
    request = 0;
    if (state !== 'ready')
        return;
    try {
        const viewport = { width: Math.max(1, Math.floor(canvas.clientWidth)), height: Math.max(1, Math.floor(canvas.clientHeight)) }, ratio = Math.min(devicePixelRatio, 2), scale = Number(world.value);
        const sizes = planDomains({ viewport, interfaceRatio: ratio * Number(supersample.value), worldRatio: ratio, worldScale: scale, interfacePixels: 4194304, worldPixels: 4194304 }, caps);
        if (sizes.kind === 'blocked')
            throw Error(`Protected resolution unavailable: ${sizes.reason}`);
        const next = JSON.stringify(sizes);
        if (next !== key) {
            const plan = premiumGraph(sizes.world, sizes.interface, 'overlay');
            const g = native.gl;
            const handlers = new Map([
                ['world', ctx => { const t = ctx.write('world'); g.bindFramebuffer(g.FRAMEBUFFER, t.framebuffer); g.viewport(0, 0, t.spec.width, t.spec.height); g.colorMask(true, true, true, true); g.depthMask(true); g.disable(g.SCISSOR_TEST); g.clearColor(.045, .13, .19, 1); g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT | g.STENCIL_BUFFER_BIT); g.enable(g.SCISSOR_TEST); g.scissor(0, 0, t.spec.width, Math.floor(t.spec.height * .39)); g.clearColor(.13, .15, .12, 1); g.clear(g.COLOR_BUFFER_BIT); g.disable(g.SCISSOR_TEST); }],
                ['interface', ctx => native.renderLayer(ctx.write('interface'))],
                ['composite', ctx => { ctx.write('screen'); comp.present(ctx.read('world'), ctx.read('interface'), canvas.width, canvas.height); }]
            ]);
            const replacement = new GraphExecutor(plan, registry, nativeTargetFactory(g), handlers, () => null);
            coordinator?.dispose();
            graph = replacement;
            coordinator = new ProductionCoordinator(replacement, 'continuous');
            bridge = new RenderScheduleBridge(scheduler, coordinator, { readRevisions: () => rev.snapshot(), readFrame: () => frame });
            canvas.width = Math.max(1, Math.floor(viewport.width * ratio));
            canvas.height = Math.max(1, Math.floor(viewport.height * ratio));
            key = next;
            rev.bump('viewport');
        }
        frame = { sequence: ++sequence, timeMs, revisions: rev.snapshot(), viewport, drawingBuffer: { width: canvas.width, height: canvas.height }, devicePixelRatio: ratio, quality: { scale, maxDpr: 2 } };
        bridge.tick({ sequence, timeMs });
        const m = graph.metrics;
        stats.textContent = `World ${sizes.world.width}×${sizes.world.height} | UI ${sizes.interface.width}×${sizes.interface.height} | ${m.executed} passes executed, ${m.skipped} cached | ${native.metrics.draws} interface draw groups | ${Math.round(registry.stats.bytes / 1048576 * 10) / 10} MiB estimated target residency`;
    }
    catch (e) {
        status.textContent = String(e);
    }
}
async function load() { const id = ++loadGeneration; state = 'loading'; asset.disabled = true; status.textContent = 'Loading original geometry with HDR studio lighting…'; try {
    const item = records[Number(asset.value)], raw = await (await fetchChecked(`../compiled/assets/${encodeURIComponent(item.file)}`)).arrayBuffer();
    if (raw.byteLength !== item.bytes)
        throw Error('Asset size mismatch');
    if (id !== loadGeneration)
        return;
    await native.load(raw);
    if (id !== loadGeneration)
        return;
    rev.bump('geometry');
    state = 'ready';
    asset.disabled = false;
    status.textContent = `${item.file} · static overlay reference (not simulation)`;
    schedule();
}
catch (e) {
    if (id === loadGeneration)
        fail(e);
} }
async function init() { try {
    const manifest = await (await fetchChecked('studio-hdr.json')).json(), raw = await (await fetchChecked('studio-hdr.bin')).arrayBuffer();
    await verifyStudio(manifest, raw);
    native = new NativeBackend(canvas, { manifest, raw });
    caps = profileDevice(native.gl);
    if (caps.floatColor === 'unavailable')
        throw Error('HDR target unavailable. Use the preserved original lab.');
    registry = new ResourceRegistry({ maxBytes: 160 * 1048576, maxEntries: 16, maxLeases: 16 });
    comp = new NativeComposite(native.gl);
    records = await (await fetchChecked('../compiled/assets/manifest.json')).json();
    records.forEach((r, i) => asset.add(new Option(r.file, String(i))));
    asset.value = String(Math.max(0, records.findIndex(r => r.file.startsWith('Home_'))));
    asset.onchange = () => void load();
    world.onchange = supersample.onchange = () => { rev.bump('quality'); if (state === 'error' && graph)
        state = 'ready'; schedule(); };
    el('front').onclick = () => { native.yaw = native.pitch = 0; rev.bump('camera'); schedule(); };
    el('angle').onclick = () => { native.yaw = .2; native.pitch = .12; rev.bump('camera'); schedule(); };
    el('refresh').onclick = schedule;
    new ResizeObserver(schedule).observe(canvas);
    canvas.addEventListener('webglcontextlost', () => { state = 'lost'; coordinator?.contextLost(); registry.contextLost(); status.textContent = 'Graphics context lost — reload laboratory.'; });
    await load();
}
catch (e) {
    fail(e);
} }
void init();
//#endregion
