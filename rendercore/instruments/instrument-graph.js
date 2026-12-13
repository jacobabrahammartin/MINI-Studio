import { compileGraph } from '../graph/index.js';
//#region Independent world, map and preview targets (no shared-depth claim)
export function instrumentGraph(world, map, preview) {
    const target = (e, depth) => ({ ...e, format: 'rgba16f', samples: 1, depth });
    const graph = { resources: [{ id: 'world', kind: 'transient', target: target(world, 'depth24-stencil8') }, { id: 'map', kind: 'persistent', target: target(map, 'none') }, { id: 'preview', kind: 'persistent', target: target(preview, 'depth24-stencil8') }, { id: 'screen', kind: 'external-output' }], passes: [
            { id: 'world', reads: [], writes: ['world'], policy: 'always' },
            { id: 'map', reads: [], writes: ['map'], policy: 'revision', revisions: ['geometry', 'pose', 'camera', 'viewport', 'quality'] },
            { id: 'preview', reads: [], writes: ['preview'], policy: 'revision', revisions: ['materials', 'lighting', 'viewport', 'quality'] },
            { id: 'present', reads: ['world', 'map', 'preview'], writes: ['screen'], policy: 'always' }
        ] };
    return compileGraph(graph);
}
//#endregion
