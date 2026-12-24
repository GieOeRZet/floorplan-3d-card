import test from 'node:test';
import assert from 'node:assert/strict';
import { DOORS, HALLWAY as H, LAMP_ROOMS, ROOMS } from '../src/plan.js';

test('przedpokój: lampy, rama i sprzęty mieszczą się w nim i nie zasłaniają drzwi', () => {
  const [x0, y0, x1, y1] = ROOMS.find(r => r.id === 'przedpokoj').rect;
  assert.equal(H.spots.xs.length, 3); assert.ok(LAMP_ROOMS.includes('przedpokoj')); assert.equal(H.spots.y, (y0 + y1) / 2);
  const middle = id => { const d = DOORS.find(q => q.id === id); return d.hinge[0] + d.closed[0] * d.w / 2; };
  assert.equal(H.spots.xs[0] - x0, 150); assert.ok(Math.abs(H.spots.xs[2] - middle('wc')) < 1);      // 1,5 m od drzwi łazienki; środek drzwi WC
  const doors = side => H.walls.filter(w => w.n === side && w.open).map(w => w.open);
  const clear = (side, a, b) => assert.ok(a > x0 && b < x1 && doors(side).every(([p, q]) => b < p || a > q), `${side} ${a}-${b}`);
  clear('n', ...H.intercom.x); clear('n', ...H.ventilation.x); clear('s', H.frame.x - H.frame.r, H.frame.x + H.frame.r);
});
