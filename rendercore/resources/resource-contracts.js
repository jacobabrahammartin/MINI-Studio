export const integer = (n, min = 0) => {
    if (!Number.isSafeInteger(n) || n < min)
        throw new RangeError('Resource integer outside supported range');
    return n;
};
export const keyOf = (...parts) => JSON.stringify(parts);
//#endregion
