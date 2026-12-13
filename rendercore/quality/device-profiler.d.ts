import type { BackendCapabilities } from '../production/contracts.js';
export type CompressionFamily = 'astc' | 'etc2' | 's3tc' | 'bptc' | 'pvrtc';
export interface DeviceProfile extends BackendCapabilities {
    readonly compression: readonly CompressionFamily[];
    readonly floatColor: 'advertised' | 'unavailable';
    readonly maxCombinedTextureUnits: number;
}
export declare function profileDevice(gl: WebGL2RenderingContext): DeviceProfile;
