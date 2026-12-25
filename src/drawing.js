// Styl "rysunek" na żywym modelu: dom maluje się raz do bufora, a jeden przebieg po obrazie dokłada kontury i uspokaja tony.
// Kontury są z głębi: na każdej płaszczyźnie druga różnica głębi jest zerem, więc niezerowa oznacza krawędź albo załamanie.
import * as THREE from 'three';

const INK = `
uniform sampler2D paint, deep; uniform vec2 px, part; uniform float wide, fine, bold, near, far, a, reach; varying vec2 at;
vec2 mid;                     // środek piksela: głębię czytamy co pełny piksel, inaczej nierówny krok udaje krawędź
float raw(float x, float y){ return texture2D(deep, clamp(mid + vec2(x, y) * px, px * .5, part - px * .5)).r; }
vec4 tone(vec2 o){ return texture2D(paint, min(at * part + o * px, part - px * .5)); }
float z(float d){ return near * far / (far - d * (far - near)); }
vec3 enc(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, vec3(.0031308)), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
// punkt odstający od płaszczyzny, gdy jego sąsiedzi po bokach na niej leżą: ślad rasteryzacji, nie krawędź
float lone(float d, float d0, float back, vec2 dir, float s0, float s1, float cm, float eps){
  float e = 2. * d0 - back, off = abs(d - e) * cm; if (off < eps || off > 4.) return d;
  vec2 q = dir.yx; return max(abs(raw(dir.x - q.x, dir.y - q.y) - e - s0 + d0), abs(raw(dir.x + q.x, dir.y + q.y) - e - s1 + d0)) * cm < eps ? e : d;
}
const vec3 L = vec3(.299, .587, .114);
void main(){
  mid = (floor(at * part / px) + .5) * px;
  vec4 c0 = tone(vec2(0.)); float d0 = raw(0., 0.), w = wide;
  float dl = raw(-fine, 0.), dr = raw(fine, 0.), du = raw(0., fine), dd = raw(0., -fine), el = raw(-bold, 0.), er = raw(bold, 0.), eu = raw(0., bold), ed = raw(0., -bold);
  float zz = z(d0), cm = zz * zz * (far - near) / (far * near), pixel = zz * reach;
  // pojedynczy piksel, który wpadł w szparę między deskami albo wystaje o włos z płaszczyzny, to nie krawędź; punkt za nim (fine + 1) mówi, jak biegnie płaszczyzna
  float nl = raw(-fine - 1., 0.), nr = raw(fine + 1., 0.), nu = raw(0., fine + 1.), nd = raw(0., -fine - 1.);
  dl = min(dl, max(d0, nl)); dr = min(dr, max(d0, nr)); du = min(du, max(d0, nu)); dd = min(dd, max(d0, nd));
  vec4 lift = vec4(min(d0, nl) - dl, min(d0, nr) - dr, min(d0, nu) - du, min(d0, nd) - dd);
  lift *= step(lift * cm, vec4(4.)) * step(0., lift); dl += lift.x; dr += lift.y; du += lift.z; dd += lift.w;
  float eps = pixel * .4, l1 = dl, r1 = dr, u1 = du, b1 = dd;
  dl = lone(l1, d0, r1, vec2(-fine, 0.), u1, b1, cm, eps); dr = lone(r1, d0, l1, vec2(fine, 0.), b1, u1, cm, eps);
  du = lone(u1, d0, b1, vec2(0., fine), l1, r1, cm, eps); dd = lone(b1, d0, u1, vec2(0., -fine), r1, l1, cm, eps);
  // załamanie: ile się zmienia nachylenie na szerokości kreski; sylwetka: coś bliższego urywa się obok
  float bend = max(abs(dl + dr - 2. * d0), abs(du + dd - 2. * d0)) * cm / (pixel * fine), step2 = max(max(dl + dr, du + dd) - 2. * d0, 2. * d0 - min(el + er, eu + ed)) * cm;
  // powierzchnia widziana prawie z boku: jej szpary i uchwyty byłyby rządkiem kropek
  float steep = max(min(abs(dl - d0), abs(dr - d0)), min(abs(du - d0), abs(dd - d0))) * cm / (pixel * fine), calm = 1. - smoothstep(1.6, 3.6, steep);
  if (d0 < 1.) calm *= step(min(d0 - max(dl, dr), d0 - max(du, dd)) * cm, pixel * .5);      // i on sam też nie
  vec2 up = vec2(min(dl, dr), min(du, dd)) - d0, flat2 = abs(vec2(dl - nl + dr - nr, du - nu + dd - nd)) * cm;
  if (d0 < 1. && ((up.x > 0. && up.x * cm < 4. && flat2.x < pixel * .5) || (up.y > 0. && up.y * cm < 4. && flat2.y < pixel * .5))) calm = 0.;
  float close = 1. - smoothstep(.25, 1.1, pixel);      // z daleka drobne kreski by się zlały
  float fold = smoothstep(.6, 1.6, bend) * mix(.38, .85, close) * calm, edge = smoothstep(6. + pixel * bold * (9. + 2. * steep), 12. + pixel * bold * (16. + 3. * steep), step2) * mix(.8, 1., close);
  // wygładzenie: sąsiedzi o podobnej barwie, żeby faktury zamieniły się w plamy
  vec3 sum = c0.rgb * 2.; float n = 2.; vec3 e0 = enc(c0.rgb); float l0 = dot(e0, L), lo = l0, hi = l0, side = 0.;
  for (int i = 0; i < 8; i++) { float k = float(i) * .7854; vec4 c = tone(vec2(cos(k), sin(k)) * w * 1.15); vec3 e = enc(c.rgb); float s = exp(-dot(e - e0, e - e0) * 90.); sum += c.rgb * s; n += s; float l = dot(e, L); side += l; lo = min(lo, l); hi = max(hi, l); }
  // cienka ciemna fuga albo rysa w fakturze: ciemniejsza niż otoczenie, nie zwykłe przejście światła
  float seam = smoothstep(.022, .10, side / 8. - l0) * mix(.3, .6, close) * calm;
  vec3 e = enc(sum / n); float l = dot(e, L);
  // tony w łagodnych stopniach, mocniejsza barwa, chłodniejszy cień
  float q = .1, b = floor(l / q), step1 = (b + clamp((l / q - b - .5) / .3 + .5, 0., 1.)) * q, lum = mix(l, step1, .5);
  e *= lum / max(l, .004); e = mix(vec3(lum), e, 1.32 - .12 * smoothstep(.7, 1., lum)); e = (e - .5) * 1.05 + .5; e += (1. - smoothstep(0., .3, lum)) * vec3(-.004, 0., .016);
  float ink = clamp(max(max(fold, edge), seam), 0., 1.) * step(d0 < 1. ? 0. : 1., 0.);
  float halo = d0 < 1. ? 0. : step(min(min(el, er), min(eu, ed)), .9999);      // obrys także po stronie tła
  float alpha = clamp(c0.a, 0., 1.);
  vec3 col = mix(clamp(e, 0., 1.) * mix(1., alpha, step(alpha, .999)), vec3(.030, .036, .055), ink * .94);
  alpha = max(alpha, halo * .9); col = mix(col, vec3(.030, .036, .055) * .9, halo * (1. - c0.a));
  gl_FragColor = vec4(mix(col, vec3(.035, .045, .06), a), mix(alpha, 1., a));
}`;

export function createDrawing(renderer) {
  const size = new THREE.Vector2(), target = new THREE.WebGLRenderTarget(4, 4, { samples: 4, colorSpace: THREE.SRGBColorSpace, generateMipmaps: false, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) });
  const uniforms = { paint: { value: target.texture }, deep: { value: target.depthTexture }, px: { value: new THREE.Vector2() }, part: { value: new THREE.Vector2(1, 1) }, wide: { value: 1 }, fine: { value: 1 }, bold: { value: 1 }, near: { value: 1 }, far: { value: 2 }, a: { value: 0 }, reach: { value: 0 } };
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, uniforms,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: 'varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: INK }));
  quad.frustumCulled = false;
  const stage = new THREE.Scene(); stage.add(quad);
  let part = 1;
  return {
    target,
    /** Od teraz rysujemy do bufora; share = część rozdzielczości (tło w ruchu), tiny = tylko jeden punkt (rozgrzewka). */
    begin(share = 1, tiny = false) {
      renderer.getDrawingBufferSize(size);
      if (target.width !== size.x || target.height !== size.y) target.setSize(size.x, size.y);
      part = share; const w = Math.max(1, Math.floor(size.x * share)), h = Math.max(1, Math.floor(size.y * share));
      target.viewport.set(0, 0, w, h); target.scissor.set(0, 0, tiny ? 1 : w, tiny ? 1 : h); target.scissorTest = tiny || share < 1;
      uniforms.part.value.set(w / size.x, h / size.y); renderer.setRenderTarget(target);
    },
    /** Kontury na płótno; veil = przygaszenie, over = na to, co już jest na płótnie. */
    flush(camera, { veil = 0, over = false } = {}) {
      renderer.setRenderTarget(null);
      const tall = size.y * part, auto = renderer.autoClear;
      uniforms.px.value.set(1 / size.x, 1 / size.y); uniforms.wide.value = Math.max(0.8, renderer.getPixelRatio() * 0.72 * part);
      uniforms.fine.value = Math.max(1, Math.round(renderer.getPixelRatio() * 0.6 * part)); uniforms.bold.value = Math.max(1, Math.round(renderer.getPixelRatio() * 0.9 * part));
      uniforms.near.value = camera.near; uniforms.far.value = camera.far; uniforms.a.value = veil;
      uniforms.reach.value = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / tall;
      renderer.autoClear = !over; renderer.render(stage, camera); renderer.autoClear = auto;
    },
    dispose() { target.depthTexture.dispose(); target.dispose(); quad.geometry.dispose(); quad.material.dispose(); },
  };
}
