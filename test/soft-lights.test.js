import test from 'node:test';
import assert from 'node:assert/strict';
import { SOUTH_ROOM as R } from '../src/plan.js';
import { blurLeds } from '../src/glow.js';

// taki sam podział jak w south-room.js: pokój oświetlają tylko diody nad oparciem sofy
test('czerwony dół paska za sofą nie barwi światła w pokoju', () => {
  const colors = Array.from({ length: 24 }, (_, i) => i < 7 ? [255, 0, 0] : i < 16 ? [0, 0, 255] : [255, 255, 255]);
  const seen = blurLeds(colors, 4, R.strip.hidden / 260, 1, 0.14), all = blurLeds(colors, 4, 0, 1, 0.14);
  assert.ok(all[0][0] > 0.6 && all[0][0] > all[0][2], 'bez zasłony najniższy punkt jest czerwony');
  assert.ok(seen[0][2] > 2 * seen[0][0], 'po zasłonięciu najniższy punkt jest niebieski');
});
