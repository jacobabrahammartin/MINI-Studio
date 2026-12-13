import { type Marker, type Topology } from '../world/contracts.js';
export declare class MarkerPool {
    readonly capacity: number;
    readonly positions: Float32Array;
    readonly headings: Float32Array;
    readonly kinds: Uint8Array;
    private readonly ids;
    private countValue;
    private revisionValue;
    constructor(capacity: number);
    get count(): number;
    get revision(): number;
    idAt(i: number): string;
    publish(markers: readonly Marker[], revision: number): void;
}
/** A map topology cache uses exactly the same immutable projection as the road renderer. */
export declare class MapTopologyCache {
    private revision;
    private lines;
    read(t: Topology): Float32Array;
}
