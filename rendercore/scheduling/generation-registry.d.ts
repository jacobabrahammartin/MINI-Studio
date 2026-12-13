export interface WorkTicket {
    readonly key: string;
    readonly generation: number;
}
export declare class GenerationRegistry {
    readonly capacity: number;
    private readonly entries;
    private counter;
    private phase;
    constructor(capacity?: number);
    get size(): number;
    begin(key: string): WorkTicket;
    /** Transfers ownership of one completion. Stale or duplicate results are released, never published. */
    complete(ticket: WorkTicket, publish: () => void, release: () => void): 'staged' | 'stale';
    cancel(ticket: WorkTicket): void;
    /** Successful publish transfers ownership to host; callback must be synchronous and exception-safe. */
    drain(maxItems: number): number;
    dispose(): void;
}
