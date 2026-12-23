import test from 'node:test';
import assert from 'node:assert/strict';
import { LIT, decayOf, gapOf } from '../src/door-light.js';
import { DOORS, ROOMS, BOILER_ROOM, BATHROOM } from '../src/plan.js';

const inside = ([x0, y0, x1, y1], [x, y]) => x >= x0 && x <= x1 && y >= y0 && y <= y1;
test('lampa zna swój pokój, a jej obszar kończy się na drzwiach', () => {
  const room = (x, y) => ROOMS[Math.floor(decayOf(x, y)) - 1].id;
  assert.equal(room(BATHROOM.lamp.x, BATHROOM.lamp.y), 'lazienka'); assert.equal(room(BOILER_ROOM.lamp.x, BOILER_ROOM.lamp.y), 'kotlownia');
  const bath = LIT[ROOMS.findIndex(r => r.id === 'lazienka')];
  assert.ok(inside(bath, [226, 450]) && !inside(bath, [240, 450]));
});
test('szpara: zamknięte drzwi nie przepuszczają, uchylone świecą na zewnątrz pokoju', () => {
  for (const { id, exterior } of DOORS) {
    if (exterior) continue;
    assert.ok(gapOf(id, 0).width < 0.01, id);
    const { at, width, out } = gapOf(id, 15), r = ROOMS.find(q => q.id === id).rect;
    assert.ok(width > 15 && width < 25, id);
    assert.ok(!inside(r, [at[0] + out[0] * 60, at[1] + out[1] * 60]), `${id}: poświata wraca do pokoju`);
  }
  assert.equal(gapOf('spizarnia', 0).width, 0);
});
