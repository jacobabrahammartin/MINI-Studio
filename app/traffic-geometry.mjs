export function buildTrafficGeometry() {
    const positions = [], colors = [];
    const paint = [-1, -1, -1], glass = [.095, .16, .20], rubber = [.045, .05, .055], alloy = [.52, .57, .61], lamp = [.85, .9, .95], tail = [.70, .045, .06], grille = [.09, .10, .12];
    const tri = (a, b, c, col) => { positions.push(...a, ...b, ...c); colors.push(...col, ...col, ...col); };
    const quad = (a, b, c, d, col) => { tri(a, b, c, col); tri(a, c, d, col); };
    // Rounded sectional body with sloped bonnet and tail; shared by all agents.
    const sections = [[-1.91, .70, .55, .36], [-1.78, .86, .84, .27], [-1.30, .90, .99, .25], [-.40, .91, .99, .25], [.68, .90, .87, .25], [1.48, .83, .72, .27], [1.89, .69, .54, .35]];
    const rings = sections.map(([z, w, top, bottom]) => [[-w * .84, bottom, z], [-w, bottom + .15, z], [-w, top - .17, z], [-w * .79, top, z], [w * .79, top, z], [w, top - .17, z], [w, bottom + .15, z], [w * .84, bottom, z]]);
    for (let i = 0; i < rings.length - 1; i++)
        for (let j = 0; j < 8; j++)
            quad(rings[i][j], rings[i][(j + 1) % 8], rings[i + 1][(j + 1) % 8], rings[i + 1][j], paint);
    [rings[0], rings[rings.length - 1]].forEach(r => { for (let j = 1; j < 7; j++)
        tri(r[0], r[j], r[j + 1], paint); });
    // Glazed cabin, individual front/rear windshields, pillars and painted roof.
    const cabin = (z, w, y) => [[-w, y, z], [w, y, z]];
    const a = cabin(-1.30, .74, .93), b = cabin(-.80, .62, 1.40), c = cabin(.32, .64, 1.40), d = cabin(.88, .73, .89);
    quad(a[0], a[1], b[1], b[0], glass);
    quad(b[0], b[1], c[1], c[0], paint);
    quad(c[0], c[1], d[1], d[0], glass);
    for (const side of [0, 1]) {
        const sign = side === 0 ? -1 : 1;
        quad(a[side], b[side], c[side], d[side], glass);
        const x = sign * .68;
        quad([x, .94, -.28], [sign * .625, 1.4, -.28], [sign * .625, 1.4, -.19], [x, .94, -.19], paint);
        quad([sign * .735, .92, .86], [sign * .645, 1.4, .32], [sign * .63, 1.4, .25], [sign * .71, .92, .74], paint);
    }
    // Wheels with individual tread shoulders, sidewalls, hubcaps and spokes.
    for (const side of [-1, 1])
        for (const z of [-1.19, 1.18]) {
            const outer = side * .93, inner = side * .72, center = .32, r = .31;
            for (let j = 0; j < 20; j++) {
                const t = j * Math.PI / 10, u = (j + 1) * Math.PI / 10;
                const pt = (x, a, rad) => [x, center + Math.sin(a) * rad, z + Math.cos(a) * rad];
                quad(pt(inner, t, r), pt(outer, t, r), pt(outer, u, r), pt(inner, u, r), rubber);
                quad(pt(outer, t, r), pt(outer, t, .205), pt(outer, u, .205), pt(outer, u, r), rubber);
                tri([outer + side * .008, center, z], pt(outer + side * .008, t, .20), pt(outer + side * .008, u, .20), j % 4 === 0 ? grille : alloy);
            }
        }
    for (const side of [-1, 1]) {
        const x = side * .53;
        quad([x - .21, .50, 1.895], [x + .21, .50, 1.895], [x + .18, .65, 1.84], [x - .18, .65, 1.84], lamp);
        quad([x - .19, .55, -1.916], [x + .19, .55, -1.916], [x + .19, .72, -1.80], [x - .19, .72, -1.80], tail);
    }
    quad([-.32, .39, 1.917], [.32, .39, 1.917], [.32, .52, 1.917], [-.32, .52, 1.917], grille);
    return { positions: Float32Array.from(positions), colors: Float32Array.from(colors) };
}
// #endregion

