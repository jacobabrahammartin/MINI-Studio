import { openDevice } from './gpu/device.js';
import { verifyComposite } from './gpu/certification.js';
import { verifyComputeVisibility } from './gpu/visibility.js';
import { NativeWebGpu } from './gpu/webgpu-executor.js';
import { verifyStencilIndirect } from './certification/stencil-probe.js';
import { DiagnosticSurface, readRgba, comparePixels } from './certification/readback.js';
import { captureEvidence, releaseReadiness } from './certification/report.js';
import { ProductionCoordinator } from './production/index.js';
import { QUALITY, RevisionRegistry } from './core.js';
//#region Explicit user-initiated certification; no additional render loop
const $ = (id) => document.getElementById(id);
const run = $('run'), save = $('save'), status = $('status'), output = $('output'), gallery = $('gallery');
let report = null;
const fetchBytes = async (url) => { const r = await fetch(url); if (!r.ok)
    throw Error(`HTTP ${r.status}: ${url}`); return r.arrayBuffer(); };
const json = async (url) => JSON.parse(new TextDecoder().decode(await fetchBytes(url)));
const gpu = () => navigator.gpu;
const session = async () => { const entry = gpu(); if (!entry)
    throw Error('WebGPU unavailable'); const s = await openDevice(entry); return s; };
function preview(file, pixels, w, h) { const figure = document.createElement('figure'), canvas = document.createElement('canvas'), caption = document.createElement('figcaption'); canvas.width = w; canvas.height = h; canvas.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(pixels), w, h), 0, 0); caption.textContent = file; figure.append(canvas, caption); gallery.append(figure); }
async function assetCase(file, catalog, studio, studioRaw) {
    // Each workload uses a separate owned device, with explicit RGBA8 diagnostic output.
    const s = await openDevice(gpu(), 'rgba8unorm');
    const canvas = document.createElement('canvas'), surface = new DiagnosticSurface(s, () => canvas);
    let backend = null, coordinator = null;
    try {
        backend = new NativeWebGpu(s, canvas, surface);
        const b = backend;
        await b.initialize({ file, raw: await fetchBytes(`../assets/${encodeURIComponent(file)}`), catalog, studio, studioRaw, fetchImage: f => fetchBytes(`../gpu/textures/${encodeURIComponent(f)}`) });
        const rev = new RevisionRegistry();
        let seq = 0;
        coordinator = new ProductionCoordinator(b, 'continuous');
        const c = coordinator;
        const submit = async () => { await s.checked(async () => { const w = canvas.width, h = canvas.height; const result = c.submit({ sequence: ++seq, timeMs: seq, revisions: rev.snapshot(), viewport: { width: w, height: h }, drawingBuffer: { width: w, height: h }, devicePixelRatio: 1, quality: QUALITY[3] }); if (result !== 'submitted')
            throw Error(result); await s.device.queue.onSubmittedWorkDone(); }); return readRgba(s, surface.getCurrentTexture(), canvas.width, canvas.height); };
        const portrait = file.includes('Portrait');
        const [w, h] = portrait ? [320, 480] : [480, 320];
        await b.configure(w, h, .5, 1);
        const a = await submit(), first = b.metrics.interfacePasses, repeat = await submit(), delta = comparePixels(a, repeat);
        if (delta.changedPixels || b.metrics.interfacePasses !== first)
            throw Error('Unchanged frame/cache mismatch');
        let diverse = 0;
        for (let i = 0; i < a.length; i += 4)
            if (a[i] !== a[0] || a[i + 1] !== a[1] || a[i + 2] !== a[2])
                diverse++;
        if (diverse < a.length / 4 * .005)
            throw Error('Blank or nearly uniform output');
        b.yaw = .38;
        b.pitch = .18;
        rev.bump('camera');
        const changed = comparePixels(a, await submit());
        if (!changed.changedPixels || b.metrics.interfacePasses !== first + 1)
            throw Error('Camera change failed');
        await b.configure(h, w, .5, 1);
        rev.bump('viewport');
        const resized = await submit();
        if (resized.length !== h * w * 4 || b.metrics.interfacePasses !== first + 2)
            throw Error('Resize invalidation failed');
        preview(file, a, w, h);
        return { file, width: w, height: h, draws: b.metrics.draws, triangles: b.metrics.triangles, anchors: b.metrics.anchors, repeat: delta, camera: changed, nonBackgroundPixels: diverse, resize: [h, w], estimatedBytes: b.estimatedBytes, scope: 'Offscreen WebGPU; not cross-backend material parity or canvas certification' };
    }
    finally {
        try {
            await s.device.queue.onSubmittedWorkDone();
        }
        finally {
            if (coordinator)
                coordinator.dispose();
            else if (backend)
                backend.dispose();
            else
                s.dispose();
        }
    }
}
async function execute() {
    run.disabled = true;
    save.disabled = true;
    gallery.replaceChildren();
    const evidence = [];
    const publish = (e) => { evidence.push(e); output.textContent = JSON.stringify(evidence, null, 2); status.textContent = `${e.id}: ${e.outcome}`; };
    try {
        if (!gpu()) {
            publish({ id: 'webgpu-raster', scope: 'actual-device', outcome: 'blocked', detail: 'navigator.gpu unavailable; try a supported secure browser. No fallback result counted as WebGPU.' });
            return;
        }
        publish(await captureEvidence('device-probes', 'actual-device', async () => { const s = await session(); try {
            const composite = await verifyComposite(s), stencil = await verifyStencilIndirect(s);
            const bounds = new Float32Array([-1, -1, -1, 0, 1, 1, 1, 0, 4, 4, 4, 0, 5, 5, 5, 0, 0, 0, 0, 0, .5, .5, .5, 0]), planes = new Float32Array([1, 0, 0, 2, -1, 0, 0, 2, 0, 1, 0, 2, 0, -1, 0, 2, 0, 0, 1, 2, 0, 0, -1, 2]);
            const visibility = await verifyComputeVisibility(s, bounds, planes, 36);
            if (!visibility.matches)
                throw Error('Compute visibility mismatch');
            return { caps: s.caps, composite, stencil, visibility: Array.from(visibility.visible), indirect: Array.from(visibility.indirect) };
        }
        finally {
            s.dispose();
        } }));
        const [catalog, studio, studioRaw] = await Promise.all([json('../gpu/texture-catalog.json'), json('../premium/studio-hdr.json'), fetchBytes('../premium/studio-hdr.bin')]);
        const cases = Object.keys(catalog.assets).filter(f => !catalog.assets[f].reasons.length).sort();
        for (const f of cases) {
            status.textContent = `Testing ${f}`;
            publish(await captureEvidence(`asset:${f}`, 'actual-device', () => assetCase(f, catalog, studio, studioRaw)));
        }
        publish({ id: 'webgpu-raster', scope: 'actual-device', outcome: evidence.length === cases.length + 1 && evidence.every(e => e.outcome === 'pass') ? 'pass' : 'fail', detail: `${cases.length} static offscreen workloads; startup probes included` });
    }
    catch (e) {
        publish({ id: 'harness', scope: 'actual-device', outcome: 'fail', detail: String(e) });
    }
    finally {
        report = { schema: 1, release: 'R15', date: new Date().toISOString(), browser: navigator.userAgent, secureContext: isSecureContext, evidence, readiness: releaseReadiness(evidence), note: 'Self-reported diagnostic evidence; not signed or independently certified. GPU may be software. No production promotion.' };
        output.textContent = JSON.stringify(report, null, 2);
        status.textContent = 'Diagnostic complete — save the report for review.';
        run.disabled = false;
        save.disabled = false;
    }
}
run.onclick = () => void execute();
save.onclick = () => { if (!report)
    return; const url = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' })); const a = document.createElement('a'); a.href = url; a.download = 'RenderCore_R15_device_report.json'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); };
//#endregion
