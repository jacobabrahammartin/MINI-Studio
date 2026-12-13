import { type Topology, type Position } from './contracts.js';
/** Immutable projection of host roads, not an independent editable road graph. */
export declare class TopologyProjection {
    readonly maxRoads: number;
    readonly maxPoints: number;
    private current;
    constructor(maxRoads?: number, maxPoints?: number);
    get snapshot(): Topology;
    publish(source: Topology): Topology;
}
/** Revision-only mesh preparation. Independent segment strips, no junction topology or collision changes. Interleaved XYZ/RGB, six vertices per segment. */
export declare function roadTriangles(topology: Topology, color?: Position, lift?: number): Float32Array;
export declare class RoadGeometryCache {
    private revision;
    private value;
    read(t: Topology): Float32Array;
}
/** Prepartitioned segments in this district align with chunk edges. A segment crossing
 * multiple chunks must be subdivided by the host before using this coverage policy. */
export declare class RoadCoverage {
    private readonly owners;
    constructor(t: Topology, chunks: readonly import('./contracts.js').Chunk[]);
    /** Coalesce contiguous segments; offsets are vertex units. No geometry is rebuilt. */
    visit(active: ReadonlySet<string>, draw: (start: number, count: number) => void): void;
}
