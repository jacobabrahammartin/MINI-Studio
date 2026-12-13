import { DeviceSession } from './device.js';
export declare const EXPECTED_COMPOSITE: readonly number[];
export declare function validateCompositePixel(pixel: ArrayLike<number>): void;
export declare function verifyComposite(session: DeviceSession): Promise<readonly number[]>;
