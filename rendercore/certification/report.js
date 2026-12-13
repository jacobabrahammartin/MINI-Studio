export const productionGates = Object.freeze(['webgpu-raster', 'canvas-presentation', 'cross-backend-materials', 'animated-gltf', 'physical-stencil', 'native-world', 'gpu-visibility-performance', 'adaptive-quality', 'texture-quality', 'mobile-sustained', 'host-parity']);
/** A diagnostic report can never automatically promote a backend. Missing or non-device evidence is not a pass. */
export function releaseReadiness(evidence) { const gates = productionGates.map(id => { const rows = evidence.filter(e => e.id === id); return { id, outcome: rows.some(e => e.outcome === 'fail') ? 'fail' : rows.some(e => e.outcome === 'pass' && e.scope === 'actual-device') ? 'pass' : 'blocked' }; }); return { eligibleForManualReview: gates.every(g => g.outcome === 'pass'), automaticPromotion: false, gates }; }
export async function captureEvidence(id, scope, run) { try {
    return { id, scope, outcome: 'pass', detail: await run() };
}
catch (e) {
    return { id, scope, outcome: 'fail', detail: String(e) };
} }
//#endregion
