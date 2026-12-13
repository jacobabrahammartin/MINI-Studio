import { RevisionRegistry } from './core.js';
import { NativeBackend } from './native.js';
import { ResourceRegistry } from './resources/resource-registry.js';
import { ProductionCoordinator } from './production/index.js';
import { HostScheduler, RenderScheduleBridge } from './scheduling/index.js';
import { GraphExecutor } from './graph/index.js';
import { nativeTargetFactory } from './composition/webgl-target.js';
import { verifyStudio } from './materials/studio-environment.js';
import { profileDevice } from './quality/device-profiler.js';
import { ChunkCatalog, WorldStreaming, TopologyProjection, DistrictPayload, NativeWorld } from './world/index.js';
import { MarkerPool, instrumentGraph, layout, InstrumentPresenter, PreviewTurntable } from './instruments/index.js';
//#region Standalone host; one RAF source, not a simulation
const el = (id) => document.getElementById(id);
const canvas = el('canvas'), status = el('status'), stats = el('stats'), asset = el('asset'), location = el('position'), quality = el('quality'), turn = el('turn');
const rev = new RevisionRegistry(), turntable = new PreviewTurntable();
let hostTime = 0;
let phase = 'loading', request = 0, sequence = 0, markerRevision = 0;
const fetchChecked = async (url) => { const r = await fetch(url); if (!r.ok)
    throw Error(`HTTP ${r.status}: ${url}`); return r; };
const schedule = () => { if (!request && phase === 'ready')
    request = requestAnimationFrame(render); };
let native, world, stream, registry, presenter, catalog, topology, markers, caps, frame;
let graph = null, coordinator = null, bridge = null, key = '', desired = [], eye = [0, 85, 100], center = [0, 0, 0], pending = 0, blocked = 0;
let entries = [];
const scheduler = new HostScheduler([{ id: 'district.stream', after: [], work: 'required', cost: 1, trigger: { kind: 'frame' }, run: ctx => { const r = stream.reconcile(desired, 4, 4); pending = r.pending; blocked = r.blocked; if (r.loaded || r.retired)
            ctx.invalidate(); } }, { id: 'preview.turntable', after: [], work: 'required', cost: 1, trigger: { kind: 'frame' }, run: ctx => { const yaw = turntable.sample(ctx.timeMs); if (yaw !== native.yaw) {
            native.yaw = yaw;
            rev.bump('materials');
            ctx.invalidate();
        } } }], { maintenanceCredits: 0 });
const fail = (e) => { phase = 'error'; status.textContent = String(e); asset.disabled = false; };
function position() { const t = Number(location.value); center = [t, 0, 0]; eye = [t + 72, 120, 104]; markers.publish([{ id: 'inspection-marker', position: [t, 0, 0], heading: Math.PI / 2, kind: 'vehicle' }, { id: 'waypoint', position: [128, 0, 64], heading: 0, kind: 'waypoint' }], ++markerRevision); rev.bump('camera'); rev.bump('pose'); schedule(); }
function render(timeMs) {
    request = 0;
    if (phase !== 'ready')
        return;
    hostTime = timeMs;
    try {
        const ratio = Math.min(devicePixelRatio, 1.5), maxW = Math.min(caps.maxViewportWidth, caps.maxTextureSize, caps.maxRenderbufferSize, 1920), maxH = Math.min(caps.maxViewportHeight, caps.maxTextureSize, caps.maxRenderbufferSize, 1920);
        const scale = Math.min(ratio, maxW / Math.max(4, canvas.clientWidth), maxH / Math.max(4, canvas.clientHeight));
        const width = Math.max(4, Math.floor(canvas.clientWidth * scale)), height = Math.max(4, Math.floor(canvas.clientHeight * scale));
        const rects = layout(width, height), worldScale = Number(quality.value);
        const extent = (r, s = 1) => ({ width: Math.max(1, Math.floor(r[2] * s)), height: Math.max(1, Math.floor(r[3] * s)) });
        const w = extent(rects.world, worldScale), m = extent(rects.map), p = extent(rects.preview);
        const next = JSON.stringify([width, height, worldScale]);
        if (next !== key) {
            const plan = instrumentGraph(w, m, p);
            const handlers = new Map([
                ['world', ctx => world.world(ctx.write('world'), stream, topology.snapshot, eye, center)], ['map', ctx => world.navigation(ctx.write('map'), topology.snapshot, markers)], ['preview', ctx => native.renderLayer(ctx.write('preview'))], ['present', ctx => { ctx.write('screen'); presenter.present([{ target: ctx.read('world'), rect: rects.world }, { target: ctx.read('map'), rect: rects.map }, { target: ctx.read('preview'), rect: rects.preview }], width, height); }]
            ]);
            const replacement = new GraphExecutor(plan, registry, nativeTargetFactory(native.gl), handlers, () => null);
            coordinator?.dispose();
            graph = replacement;
            coordinator = new ProductionCoordinator(replacement, 'continuous');
            bridge = new RenderScheduleBridge(scheduler, coordinator, { readRevisions: () => rev.snapshot(), readFrame: () => ({ ...frame, revisions: rev.snapshot() }) });
            canvas.width = width;
            canvas.height = height;
            key = next;
            rev.bump('viewport');
        }
        desired = catalog.select({ position: eye, heightPixels: w.height, fovY: .85, radius: 260, pixelError: 2, maxChunks: 30 }, stream.levels());
        frame = { sequence: ++sequence, timeMs, revisions: rev.snapshot(), viewport: { width: Math.max(1, canvas.clientWidth), height: Math.max(1, canvas.clientHeight) }, drawingBuffer: { width, height }, devicePixelRatio: ratio, quality: { scale: worldScale, maxDpr: 1.5 } };
        bridge.tick({ sequence, timeMs });
        stats.textContent = `${stream.size}/${desired.length} chunks | ${pending} pending | ${blocked} budget blocks | ${graph.metrics.executed} passes, ${graph.metrics.skipped} cached | ${Math.round(registry.stats.bytes / 1048576 * 10) / 10} MiB tracked target/chunk storage`;
        if ((pending > 0 && blocked === 0) || turntable.mode === 'rotating')
            schedule();
    }
    catch (e) {
        fail(e);
    }
}
async function loadPreview() { phase = 'loading'; asset.disabled = true; status.textContent = 'Loading preview…'; try {
    const r = entries[Number(asset.value)], raw = await (await fetchChecked(`../compiled/assets/${encodeURIComponent(r.file)}`)).arrayBuffer();
    if (raw.byteLength !== r.bytes)
        throw Error('Preview size mismatch');
    await native.load(raw);
    if (phase === 'lost')
        return;
    rev.bump('materials');
    phase = 'ready';
    asset.disabled = false;
    status.textContent = `Reference district · ${r.file} preview`;
    schedule();
}
catch (e) {
    if (phase !== 'lost')
        fail(e);
} }
async function init() { try {
    const d = await (await fetchChecked('district.json')).json(), raw = await (await fetchChecked('district.bin')).arrayBuffer();
    const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', raw)), v => v.toString(16).padStart(2, '0')).join('');
    if (hash !== d.sha256)
        throw Error('District checksum');
    const payload = new DistrictPayload(d, raw);
    catalog = new ChunkCatalog(d.chunks);
    topology = new TopologyProjection();
    topology.publish(d.topology);
    markers = new MarkerPool(64);
    position();
    const manifest = await (await fetchChecked('../premium/studio-hdr.json')).json(), hdr = await (await fetchChecked('../premium/studio-hdr.bin')).arrayBuffer();
    await verifyStudio(manifest, hdr);
    native = new NativeBackend(canvas, { manifest, raw: hdr });
    caps = profileDevice(native.gl);
    if (caps.floatColor === 'unavailable')
        throw Error('HDR unavailable; use original laboratory');
    registry = new ResourceRegistry({ maxBytes: 96 * 1048576, maxEntries: 128, maxLeases: 64 });
    world = new NativeWorld(native.gl, payload, 64);
    stream = new WorldStreaming(registry, world, 30);
    presenter = new InstrumentPresenter(native.gl);
    entries = await (await fetchChecked('../compiled/assets/manifest.json')).json();
    entries = entries.filter(r => r.file.startsWith('Mechanics_') || r.file.startsWith('Creator_') || r.file.startsWith('Home_'));
    entries.forEach((r, i) => asset.add(new Option(r.file, String(i))));
    asset.onchange = () => void loadPreview();
    location.oninput = position;
    quality.onchange = () => { rev.bump('quality'); schedule(); };
    turn.oninput = () => { turntable.seek(Number(turn.value), hostTime); el('spin').textContent = 'Spin'; schedule(); };
    el('spin').onclick = () => { if (turntable.mode === 'held') {
        turntable.start(hostTime, .5);
        el('spin').textContent = 'Hold';
    }
    else {
        turntable.hold(hostTime);
        el('spin').textContent = 'Spin';
    } schedule(); };
    new ResizeObserver(schedule).observe(canvas);
    canvas.addEventListener('webglcontextlost', () => { phase = 'lost'; coordinator?.contextLost(); registry.contextLost(); status.textContent = 'Graphics context lost; reload reference lab.'; });
    await loadPreview();
}
catch (e) {
    fail(e);
} }
void init();
//#endregion
