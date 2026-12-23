// Położenie i faza księżyca (uproszczony wzór Meeusa, dokładność ok. 1 stopnia - do oświetlenia wystarczy).
const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;

/** { azimuth, elevation, light }: azymut od północy, wysokość w stopniach, light = oświetlona część tarczy 0..1. */
export function moonPosition(date, latitude, longitude) {
  const d = date.getTime() / 86400000 - 10957.5, e = rad(23.4397);
  const L = rad(218.316 + 13.176396 * d), M = rad(134.963 + 13.064993 * d), F = rad(93.272 + 13.22935 * d);
  const l = L + rad(6.289 * Math.sin(M)), b = rad(5.128 * Math.sin(F)), distance = 385001 - 20905 * Math.cos(M);
  const ra = Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l)), dec = Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l));
  const H = rad(280.16 + 360.9856235 * d + longitude) - ra, phi = rad(latitude);
  const elevation = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
  const azimuth = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi)) + Math.PI;
  // słońce -> faza
  const m = rad(357.5291 + 0.98560028 * d), s = m + rad(1.9148 * Math.sin(m) + 0.02 * Math.sin(2 * m)) + rad(102.9372) + Math.PI;
  const sd = Math.asin(Math.sin(e) * Math.sin(s)), sr = Math.atan2(Math.sin(s) * Math.cos(e), Math.cos(s));
  const phi2 = Math.acos(Math.sin(sd) * Math.sin(dec) + Math.cos(sd) * Math.cos(dec) * Math.cos(sr - ra)), S = 149598000;
  const inc = Math.atan2(S * Math.sin(phi2), distance - S * Math.cos(phi2));
  return { azimuth: (deg(azimuth) + 360) % 360, elevation: deg(elevation), light: (1 + Math.cos(inc)) / 2 };
}
