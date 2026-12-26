// Atrapa przeglądarki i karty graficznej: model domu buduje się naprawdę, tylko nic nie jest rysowane. Liczy, które światła przeliczyły cień.
import { build } from 'esbuild';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const three = JSON.stringify(resolve('node_modules/three/build/three.module.js'));
const RENDERER = `
export * from ${three};
import * as T from ${three};
export class WebGLRenderer {
  constructor() { Object.assign(this, { domElement: document.createElement('canvas'), debug: {}, shadowMap: { autoUpdate: true }, autoClear: true, clippingPlanes: [], info: { render: {}, reset() {} }, extensions: { has: () => true }, ratio: 2, cast: [] });
    this.properties = { get: () => ({ currentProgram: { id: 1 } }) };
    this.gl = new Proxy({}, { get: (t, k) => k === 'isContextLost' ? () => false : k === 'TIMEOUT_EXPIRED' ? 5 : k === 'clientWaitSync' ? () => 1 : typeof k === 'string' && /^[A-Z_0-9]+$/.test(k) ? 1 : () => ({}) }); }
  getContext() { return this.gl; } setPixelRatio(v) { this.ratio = v; } getPixelRatio() { return this.ratio; } setSize(w, h) { this.w = w; this.h = h; }
  getSize(v) { return v.set(this.w, this.h); } getDrawingBufferSize(v) { return v.set(this.w * this.ratio, this.h * this.ratio); }
  setRenderTarget(t) { this.t = t; } getRenderTarget() { return this.t; } getScissorTest() { return false; } getScissor(v) { return v; }
  setScissor() {} setScissorTest() {} setViewport() {} copyFramebufferToTexture() {} clear() {} clearDepth() {} clearStencil() {} initTexture() {} async compileAsync() {} dispose() {} forceContextLoss() {}
  render(scene) { if (this.shadowMap.autoUpdate) scene.traverseVisible(l => { if (l.isLight && l.castShadow && l.shadow.needsUpdate) { l.shadow.needsUpdate = false; this.cast.push(l); } }); }
}`;

const brush = canvas => new Proxy({ canvas }, { set: (t, k, v) => (t[k] = v, true), get: (t, k) => k in t ? t[k] : k === 'measureText' ? s => ({ width: 10 * String(s).length })
  : /create.*Gradient|createPattern/.test(k) ? () => ({ setTransform() {}, addColorStop() {} }) : /ImageData$/.test(k) && k !== 'putImageData' ? (a, b, c, d) => ({ data: new Uint8ClampedArray((c ?? a) * (d ?? b) * 4), width: c ?? a, height: d ?? b }) : () => {} });
export class Node2D extends EventTarget {
  style = {}; width = 300; height = 150; clientWidth = 412; clientHeight = 700; children = [];
  getContext() { return this.pen ??= brush(this); } appendChild(c) { this.children.push(c); return c; } append() {} remove() {} setAttribute() {} setPointerCapture() {} releasePointerCapture() {}
  getBoundingClientRect() { return { left: 0, top: 0, width: this.clientWidth, height: this.clientHeight }; } getRootNode() { return document; } get ownerDocument() { return document; }
}

/** createScene z prawdziwego src/scene.js. */
export async function loadScene() {
  globalThis.document = Object.assign(new Node2D(), { createElement: () => new Node2D(), createElementNS: () => new Node2D(), hidden: false });
  Object.assign(globalThis, { window: globalThis, devicePixelRatio: 2, requestAnimationFrame: f => setTimeout(() => f(performance.now()), 4), cancelAnimationFrame: clearTimeout,
    ResizeObserver: class { constructor(f) { this.f = f; } observe() { setTimeout(this.f, 0); } disconnect() {} }, DOMMatrix: class { rotate() { return this; } scale() { return this; } translate() { return this; } } });
  const dir = mkdtempSync(join(tmpdir(), 'dom-'));
  try {
    await build({ entryPoints: ['src/scene.js'], bundle: true, format: 'esm', outfile: join(dir, 'scene.mjs'), logLevel: 'silent',
      plugins: [{ name: 'atrapa', setup(b) { b.onResolve({ filter: /^three$/ }, () => ({ path: 'three', namespace: 'atrapa' })); b.onLoad({ filter: /.*/, namespace: 'atrapa' }, () => ({ contents: RENDERER, resolveDir: resolve('.') })); } }] });
    return (await import(pathToFileURL(join(dir, 'scene.mjs')))).createScene;
  } finally { rmSync(dir, { recursive: true, force: true }); }
}
