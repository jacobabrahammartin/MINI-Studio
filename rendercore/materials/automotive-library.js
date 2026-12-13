const preset = (metalness, roughness, clearcoat, clearcoatRoughness, anisotropy = 0, transmission = 0, ior = 1.5) => Object.freeze({ metalness, roughness, clearcoat, clearcoatRoughness, anisotropy, transmission, ior });
export const AUTOMOTIVE_LIBRARY = Object.freeze({ chrome: preset(1, .12, 0, .1), paint: preset(.65, .32, 1, .09), leather: preset(0, .67, 0, .5), carbon: preset(.15, .32, .85, .12, .35), aluminum: preset(1, .32, 0, .3, .65), glass: preset(0, .08, 0, .1, 0, 1, 1.5) });
/** Native shader cannot reproduce full anisotropy or optical refraction. Keep host path for these. */
export function materialPath(p) { return p.anisotropy !== 0 || p.transmission !== 0 ? 'host-required' : 'premium-reference'; }
//#endregion
