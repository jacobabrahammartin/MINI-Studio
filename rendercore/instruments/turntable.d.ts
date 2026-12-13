export declare class PreviewTurntable {
    private state;
    private last;
    get mode(): "held" | "rotating";
    private normalize;
    sample(timeMs: number): number;
    seek(angle: number, timeMs: number): void;
    start(timeMs: number, speed: number): void;
    hold(timeMs: number): void;
}
