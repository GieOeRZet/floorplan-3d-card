import test from 'node:test';
import assert from 'node:assert/strict';
import { createTouchBridge } from '../src/touch-bridge.js';
globalThis.PointerEvent ??= class extends Event { constructor(t, o) { super(t, o); Object.assign(this, { pointerId: o.pointerId, isPrimary: o.isPrimary, clientX: o.clientX }); } };
const touch = (type, time, list) => { const e = new Event(type); Object.defineProperty(e, 'timeStamp', { value: time }); e.changedTouches = list; return e; };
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
