// Original P14 inspection assets, stored losslessly to accommodate Git transport.
// Lazy by design: no inspection asset is decoded during ordinary workspace startup.
const assets = Object.freeze({
  Landscape: Object.freeze({ file: 'World_Landscape_Inspection_P14.glb.zlib', bytes: 4385320, sha256: '657d56eb3c819fbc814c2d041b3788ea5e31afc5720f3620b14703a265c13c18' }),
  Portrait: Object.freeze({ file: 'World_Portrait_Inspection_P14.glb.zlib', bytes: 4115896, sha256: '00107afcd225e404481d1b731e23be5e955f9de424b615e09cf9373a1a1f0363' })
});
export async function readWorldInspection(orientation, { fetcher = fetch, signal } = {}) {
  if (!Object.hasOwn(assets, orientation)) throw new RangeError('Unsupported inspection orientation');
  const asset = assets[orientation];
  const base = new URL('../assets/', import.meta.url);
  const response = await fetcher(new URL(asset.file, base), { signal });
  if (!response.ok || !response.body) throw new Error('Inspection asset unavailable: ' + asset.file);
  const reader = response.body.pipeThrough(new DecompressionStream('deflate')).getReader();
  const data = new Uint8Array(asset.bytes);
  let offset = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (offset + value.byteLength > data.byteLength) throw new Error('Inspection asset exceeds expected length');
      data.set(value, offset);
      offset += value.byteLength;
    }
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
  if (offset !== data.byteLength) throw new Error('Incomplete inspection asset');
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
  const hash = Array.from(digest, b => b.toString(16).padStart(2, '0')).join('');
  if (hash !== asset.sha256) throw new Error('Inspection asset integrity check failed');
  return data.buffer;
}
export async function loadWorldInspection(loader, orientation, options) {
  const buffer = await readWorldInspection(orientation, options);
  return loader.parseAsync(buffer, new URL('../assets/', import.meta.url).href);
}
