import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { createFeature, addFeature, unify, twin, hooksOf, BLANK } from '../src/hooks.js';

const f = (rank, key, more) => createFeature({ rank, key, shader(s, on) { s.fragmentShader += `[${key}:${on}]`; }, ...more });
const compile = m => { const s = { uniforms: {}, vertexShader: '#include <common>', fragmentShader: '#include <common>' }; m.onBeforeCompile(s); return s; };

test('materiały z różnymi dodatkami dostają jeden program, a różnią się tylko liczbą uHas', () => {
  const day = f(7, 'day'), soft = f(1, 'soft'), lamp = f(2, 'lamp'), a = new THREE.MeshStandardMaterial(), b = new THREE.MeshStandardMaterial({ map: new THREE.Texture() });
  addFeature(a, day); addFeature(a, soft); addFeature(b, lamp); addFeature(b, day);
  assert.notEqual(a.customProgramCacheKey(), b.customProgramCacheKey());
  const join = unify([a, b]); join(a); join(b);
  assert.equal(a.customProgramCacheKey(), b.customProgramCacheKey());
  assert.equal(compile(a).fragmentShader, compile(b).fragmentShader);
  assert.deepEqual([compile(a).uniforms.uHas.value, compile(b).uniforms.uHas.value], [0b101, 0b110]);
  assert.match(compile(a).fragmentShader, /\[day:true\]/);           // wspólny dla wszystkich: bez warunku
  assert.equal(a.map, BLANK); assert.notEqual(b.map, BLANK);
});

test('elewacja ma osobną rodzinę, działka własny program, a zamrożony materiał czeka na unify', () => {
  const day = f(7, 'day'), wash = f(0, 'wash', { kind: 'wash' }), yard = f(8, 'yard', { alone: true }), extra = f(1, 'soft'), [a, b, c] = [0, 0, 0].map(() => new THREE.MeshStandardMaterial());
  addFeature(a, day); addFeature(b, wash); addFeature(b, day); addFeature(c, yard); addFeature(c, day);
  const own = c.customProgramCacheKey(), join = unify([a, b, c]); for (const m of [a, b, c]) join(m, true);
  assert.notEqual(a.customProgramCacheKey(), b.customProgramCacheKey()); assert.equal(c.customProgramCacheKey(), own);
  const before = a.customProgramCacheKey(); addFeature(a, extra); assert.equal(a.customProgramCacheKey(), before);
  const again = unify([a, b, c]), copy = twin(a); again(copy); assert.equal(hooksOf(copy), hooksOf(a));
  again(a); assert.equal(a.customProgramCacheKey(), copy.customProgramCacheKey()); assert.notEqual(a.customProgramCacheKey(), before);
});
