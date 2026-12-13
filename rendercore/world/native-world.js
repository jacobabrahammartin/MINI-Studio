import { lookAt, mul } from '../math.js';
import { RoadGeometryCache, RoadCoverage } from './topology.js';
import { MapTopologyCache } from '../instruments/navigation.js';
import { MarkerGeometry } from '../instruments/markers.js';
//#region Reference shader, linear output and shared instance geometry
export const WORLD_VERTEX = `#version 300 es
precision highp float;
layout(location=0) in vec3 position;layout(location=1) in vec3 color;layout(location=2) in vec4 instance;
uniform mat4 uVP;out vec3 vColor;
void main(){vColor=color;gl_Position=uVP*vec4(position*instance.w+instance.xyz,1.);}`;
export const WORLD_FRAGMENT = `#version 300 es
precision highp float;in vec3 vColor;out vec4 outColor;
void main(){outColor=vec4(vColor,1.);}`;
export const PRESENT_FRAGMENT = `#version 300 es
precision highp float;in vec2 vUV;out vec4 outColor;uniform sampler2D uSource;
vec3 tone(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 srgb(vec3 x){return mix(12.92*x,1.055*pow(max(x,vec3(0.)),vec3(1./2.4))-.055,step(vec3(.0031308),x));}
void main(){vec4 c=texture(uSource,vUV);outColor=vec4(srgb(tone(max(c.rgb+vec3(.035,.055,.075)*(1.-c.a),vec3(0.)))),1.);}`;
export function program(gl, vertex, fragment) {
    const p = gl.createProgram();
    if (!p)
        throw Error('Program allocation');
    const shaders = [];
    try {
        [vertex, fragment].forEach((code, i) => { const s = gl.createShader(i === 0 ? gl.VERTEX_SHADER : gl.FRAGMENT_SHADER); if (!s)
            throw Error('Shader allocation'); shaders.push(s); gl.shaderSource(s, code); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
            throw Error(gl.getShaderInfoLog(s) ?? 'Shader compile'); gl.attachShader(p, s); });
        gl.linkProgram(p);
        if (!gl.getProgramParameter(p, gl.LINK_STATUS))
            throw Error(gl.getProgramInfoLog(p) ?? 'Program link');
        return p;
    }
    catch (e) {
        gl.deleteProgram(p);
        throw e;
    }
    finally {
        shaders.forEach(s => gl.deleteShader(s));
    }
}
export function perspective(fov, aspect, near, far) { const f = 1 / Math.tan(fov * .5); return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0]); }
export function worldVP(eye, center, aspect, fov = .85) { return mul(perspective(fov, aspect, 1, 1200), lookAt(eye, center)); }
export function mapVP(extent) { const span = extent[1] - extent[0], mid = (extent[1] + extent[0]) * .5, s = 1.88 / span; return new Float32Array([s, 0, 0, 0, 0, 0, 0, 0, 0, -s, 0, 0, -mid * s, mid * s, 0, 1]); }
export class NativeWorld {
    constructor(gl, payload, markerCapacity) {
        this.gl = gl;
        this.payload = payload;
        this.roads = new RoadGeometryCache();
        this.map = new MapTopologyCache();
        this.coverage = null;
        this.activeChunks = new Set();
        this.roadMesh = null;
        this.mapMesh = null;
        this.roadRevision = -1;
        this.markerRevision = -1;
        this.pipeline = program(gl, WORLD_VERTEX, WORLD_FRAGMENT);
        this.vp = gl.getUniformLocation(this.pipeline, 'uVP');
        this.treeKeys = new Map(payload.manifest.chunks.map(c => [c.id, c.trees]));
        this.markerGeometry = new MarkerGeometry(markerCapacity);
        this.tree = this.mesh(payload.view(payload.manifest.treeMesh));
        this.markerMesh = this.mesh(new Float32Array(markerCapacity * 18), gl.DYNAMIC_DRAW);
        this.markerMesh.count = 0;
    }
    mesh(data, usage = this.gl.STATIC_DRAW) { const g = this.gl, vao = g.createVertexArray(), buffer = g.createBuffer(); try {
        if (!vao || !buffer)
            throw Error('Mesh allocation');
        g.bindVertexArray(vao);
        g.bindBuffer(g.ARRAY_BUFFER, buffer);
        g.bufferData(g.ARRAY_BUFFER, data, usage);
        [0, 1].forEach(i => { g.enableVertexAttribArray(i); g.vertexAttribPointer(i, 3, g.FLOAT, false, 24, i * 12); });
        g.disableVertexAttribArray(2);
        g.vertexAttrib4f(2, 0, 0, 0, 1);
        this.check();
        return { vao, buffer, count: data.length / 6, capacity: data.length };
    }
    catch (e) {
        g.deleteVertexArray(vao);
        g.deleteBuffer(buffer);
        throw e;
    }
    finally {
        g.bindVertexArray(null);
        g.bindBuffer(g.ARRAY_BUFFER, null);
    } }
    destroyMesh(m) { this.gl.deleteVertexArray(m.vao); this.gl.deleteBuffer(m.buffer); }
    check() { const g = this.gl, e = g.getError(); if (e !== g.NO_ERROR)
        throw Error(`World GL error ${e}`); }
    create(choice) { const g = this.gl, treeKey = this.treeKeys.get(choice.chunk.id); if (!treeKey)
        throw Error('Unknown tree group'); const trees = this.payload.view(treeKey), surface = this.mesh(this.payload.view(choice.level.file)); const vegetation = g.createBuffer(); try {
        if (!vegetation)
            throw Error('Vegetation allocation');
        g.bindBuffer(g.ARRAY_BUFFER, vegetation);
        g.bufferData(g.ARRAY_BUFFER, trees, g.STATIC_DRAW);
        this.check();
        return { surface, vegetation, trees: trees.length / 4 };
    }
    catch (e) {
        this.destroyMesh(surface);
        g.deleteBuffer(vegetation);
        throw e;
    }
    finally {
        g.bindBuffer(g.ARRAY_BUFFER, null);
    } }
    destroy(value) { this.destroyMesh(value.surface); this.gl.deleteBuffer(value.vegetation); }
    /** Patch only within allocated mesh storage. Caller owns edit revision and bounds updates. */
    upload(value, offset, data) { const g = this.gl; if (!Number.isInteger(offset) || offset < 0 || offset + data.length > value.surface.capacity)
        throw Error('Terrain upload range'); const prior = g.getParameter(g.COPY_WRITE_BUFFER_BINDING); try {
        g.bindBuffer(g.COPY_WRITE_BUFFER, value.surface.buffer);
        g.bufferSubData(g.COPY_WRITE_BUFFER, offset * 4, data);
        this.check();
    }
    finally {
        g.bindBuffer(g.COPY_WRITE_BUFFER, prior);
    } }
    begin(target, clear, matrix, depth) { const g = this.gl; g.bindFramebuffer(g.FRAMEBUFFER, target.framebuffer); g.viewport(0, 0, target.spec.width, target.spec.height); [g.BLEND, g.SCISSOR_TEST, g.STENCIL_TEST, g.CULL_FACE, g.RASTERIZER_DISCARD].forEach(v => g.disable(v)); depth === 'on' ? g.enable(g.DEPTH_TEST) : g.disable(g.DEPTH_TEST); g.depthFunc(g.LEQUAL); g.depthMask(true); g.colorMask(true, true, true, true); g.clearColor(...clear, 1); g.clear(g.COLOR_BUFFER_BIT | (target.depth ? g.DEPTH_BUFFER_BIT | g.STENCIL_BUFFER_BIT : 0)); g.useProgram(this.pipeline); g.uniformMatrix4fv(this.vp, false, matrix); g.vertexAttrib4f(2, 0, 0, 0, 1); }
    draw(m, mode = this.gl.TRIANGLES) { this.gl.bindVertexArray(m.vao); this.gl.drawArrays(mode, 0, m.count); }
    syncRoads(t) { if (t.revision === this.roadRevision)
        return; const r = this.mesh(this.roads.read(t)); let m; try {
        m = this.mesh(this.map.read(t));
    }
    catch (e) {
        this.destroyMesh(r);
        throw e;
    } if (this.roadMesh)
        this.destroyMesh(this.roadMesh); if (this.mapMesh)
        this.destroyMesh(this.mapMesh); this.roadMesh = r; this.mapMesh = m; this.coverage = new RoadCoverage(t, this.payload.manifest.chunks); this.roadRevision = t.revision; }
    world(target, stream, topology, eye, center) { const g = this.gl; this.syncRoads(topology); this.begin(target, [.11, .24, .36], worldVP(eye, center, target.spec.width / target.spec.height), 'on'); this.activeChunks.clear(); stream.visit((chunk, choice) => { this.activeChunks.add(choice.chunk.id); this.draw(chunk.surface); g.bindVertexArray(this.tree.vao); g.bindBuffer(g.ARRAY_BUFFER, chunk.vegetation); g.enableVertexAttribArray(2); g.vertexAttribPointer(2, 4, g.FLOAT, false, 16, 0); g.vertexAttribDivisor(2, 1); g.drawArraysInstanced(g.TRIANGLES, 0, this.tree.count, chunk.trees); g.disableVertexAttribArray(2); g.vertexAttribDivisor(2, 0); }); g.bindVertexArray(this.roadMesh.vao); this.coverage.visit(this.activeChunks, (start, count) => g.drawArrays(g.TRIANGLES, start, count)); g.bindVertexArray(null); this.check(); }
    navigation(target, t, markers) {
        const g = this.gl;
        this.syncRoads(t);
        this.begin(target, [.018, .035, .055], mapVP(this.payload.manifest.extent), 'off');
        this.draw(this.mapMesh, g.LINES);
        if (markers.revision !== this.markerRevision) {
            const d = this.markerGeometry.update(markers);
            g.bindBuffer(g.ARRAY_BUFFER, this.markerMesh.buffer);
            g.bufferSubData(g.ARRAY_BUFFER, 0, d);
            this.check();
            this.markerMesh.count = d.length / 6;
            this.markerRevision = markers.revision;
        }
        this.draw(this.markerMesh);
        g.bindVertexArray(null);
        this.check();
    }
    dispose() { [this.tree, this.markerMesh, this.roadMesh, this.mapMesh].forEach(m => { if (m)
        this.destroyMesh(m); }); this.gl.deleteProgram(this.pipeline); }
}
//#endregion
