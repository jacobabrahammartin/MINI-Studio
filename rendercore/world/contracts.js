export const finitePosition = (p) => p.length === 3 && p.every(Number.isFinite);
export const nat = (n) => Number.isSafeInteger(n) && n >= 0;
export const validBounds = (b) => b.length === 6 && b.every(Number.isFinite) && b[0] <= b[3] && b[1] <= b[4] && b[2] <= b[5];
//#endregion
