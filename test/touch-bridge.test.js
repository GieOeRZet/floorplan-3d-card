import test from 'node:test';
import assert from 'node:assert/strict';
import { createTouchBridge } from '../src/touch-bridge.js';
globalThis.PointerEvent ??= class extends Event { constructor(t, o) { super(t, o); Object.assign(this, { pointerId: o.pointerId, isPrimary: o.isPrimary, clientX: o.clientX }); } };
const touch = (type, time, list) => { const e = new Event(type); Object.defineProperty(e, 'timeStamp', { value: time }); e.changedTouches = e.touches = list; return e; };
test('dotyk bez zdarzeń pointer* jest odtwarzany, a zwykły nie jest dublowany', () => {
  const host = new EventTarget(), scope = new EventTarget(), log = [];
  for (const t of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel']) host.addEventListener(t, e => log.push(`${t}${e.isPrimary ? 'P' : ''}${e.clientX}`));
  let trusted; const real = scope.addEventListener.bind(scope); scope.addEventListener = (t, f) => { trusted = f; real(t, f); };
  const bridge = createTouchBridge(host, scope), at = x => [{ identifier: 0, clientX: x, clientY: 0, screenX: 0, screenY: 0 }];
  trusted({ isTrusted: true, pointerType: 'touch', timeStamp: 1000 });
  host.dispatchEvent(touch('touchstart', 1000, at(5))); host.dispatchEvent(touch('touchend', 1050, at(5)));
  assert.deepEqual(log, []);
  host.dispatchEvent(touch('touchstart', 5000, at(1))); host.dispatchEvent(touch('touchmove', 5020, at(2))); host.dispatchEvent(touch('touchend', 5040, at(3)));
  assert.deepEqual(log, ['pointerdownP1', 'pointermoveP2', 'pointerupP3']); assert.equal(bridge.used, 1);
  bridge.dispose(); host.dispatchEvent(touch('touchstart', 9000, at(1))); assert.equal(log.length, 3);
});
test('palce, których puszczenia nikt nie zgłosił, nie robią z następnego dotknięcia dodatkowego', () => {
  const host = new EventTarget(), scope = new EventTarget(), log = [], f = (id, x) => ({ identifier: id, clientX: x, clientY: 0, screenX: 0, screenY: 0 });
  for (const t of ['pointerdown', 'pointercancel']) host.addEventListener(t, e => log.push(`${t}${e.isPrimary ? 'P' : ''}${e.clientX}`));
  const bridge = createTouchBridge(host, scope);
  host.dispatchEvent(touch('touchstart', 1000, [f(0, 1), f(1, 2), f(2, 3)])); log.length = 0;      // zrzut trzema palcami, potem cisza
  host.dispatchEvent(touch('touchstart', 2000, [f(0, 9)]));
  assert.equal(log.at(-1), 'pointerdownP9'); assert.equal(log.filter(x => x.startsWith('pointercancel')).length, 3);
  bridge.dispose();
});
