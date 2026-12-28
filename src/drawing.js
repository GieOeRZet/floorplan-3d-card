// Styl "rysunek" na żywym modelu: dom maluje się raz do bufora, a jeden przebieg po obrazie dokłada kontury i uspokaja tony.
// Kontury są z głębi: na każdej płaszczyźnie druga różnica głębi jest zerem, więc niezerowa oznacza krawędź albo załamanie.
import * as THREE from 'three';

const INK = `
uniform sampler2D paint, deep; uniform vec2 px, part; uniform float wide, fine, bold, near, far, reach; in vec2 at;
layout(location = 0) out vec4 tint; layout(location = 1) out vec4 line;
vec2 mid;                     // środek piksela: głębię czytamy co pełny piksel, inaczej nierówny krok udaje krawędź
float raw(float x, float y){ return texture(deep, clamp(mid + vec2(x, y) * px, px * .5, part - px * .5)).r; }
vec3 dec(vec3 c){ return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }
vec4 tone(vec2 o){ vec4 c = texture(paint, min(at * part + o * px, part - px * .5)); return vec4(dec(c.rgb), c.a); }
float z(float d){ return near * far / (far - d * (far - near)); }
vec3 enc(vec3 c){ return mix(c * 12.92, 1.055 * pow(max(c, vec3(.0031308)), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
const vec3 L = vec3(.299, .587, .114);
void main(){
  mid = (floor(at * part / px) + .5) * px;
  vec4 c0 = tone(vec2(0.)); float d0 = raw(0., 0.), w = wide;
  float dl = raw(-fine, 0.), dr = raw(fine, 0.), du = raw(0., fine), dd = raw(0., -fine), el = raw(-bold, 0.), er = raw(bold, 0.), eu = raw(0., bold), ed = raw(0., -bold);
  float zz = z(d0), cm = zz * zz * (far - near) / (far * near), pixel = zz * reach;
  // piksel, który wpadł w szparę między deskami, to nie krawędź; sprawdzamy o punkt dalej, bo przy gęstości ok. 2,6 fine = bold
  vec4 beyond = vec4(raw(-fine - 1., 0.), raw(fine + 1., 0.), raw(0., fine + 1.), raw(0., -fine - 1.)), near4 = min(vec4(dl, dr, du, dd), max(vec4(d0), beyond));
  // ani taki, który przebija o włos: gdy punkt za nim leży na tej samej płaszczyźnie co my i sąsiad z drugiej strony, płaszczyzna biegnie dalej
  vec4 lean = d0 - near4.yxwz, plane = d0 + lean, off = abs(d0 + lean * (fine + 1.) / fine - beyond) * cm;
  near4 = mix(near4, plane, step(off, vec4(pixel * .15)) * step(abs(near4 - plane) * cm, vec4(4.)) * step(d0, .99999));
  dl = near4.x; dr = near4.y; du = near4.z; dd = near4.w;
  // załamanie: ile się zmienia nachylenie na szerokości kreski; sylwetka: coś bliższego urywa się obok
  float bend = max(abs(dl + dr - 2. * d0), abs(du + dd - 2. * d0)) * cm / (pixel * fine), step2 = max(max(dl + dr, du + dd) - 2. * d0, 2. * d0 - min(el + er, eu + ed)) * cm;
  // powierzchnia widziana prawie z boku: jej szpary i uchwyty byłyby rządkiem kropek
  float steep = max(min(abs(dl - d0), abs(dr - d0)), min(abs(du - d0), abs(dd - d0))) * cm / (pixel * fine), calm = 1. - smoothstep(1.6, 3.6, steep);
  if (d0 < 1.) calm *= step(min(d0 - max(dl, dr), d0 - max(du, dd)) * cm, pixel * .5);
  // to samo dla niego samego: wszyscy wokół leżą na jednej płaszczyźnie, a on wystaje
  vec2 up = (vec2(dl + dr, du + dd) * .5 - d0) * cm, bent = abs(vec2(dl + dr - beyond.x - beyond.y, du + dd - beyond.z - beyond.w)) * cm;
  if (d0 < 1. && ((up.x > pixel * fine * .2 && up.x < 4. && bent.x < pixel * .15 && abs(raw(-1., 0.) + raw(1., 0.) - dl - dr) * cm < pixel * .15) || (up.y > pixel * fine * .2 && up.y < 4. && bent.y < pixel * .15 && abs(raw(0., -1.) + raw(0., 1.) - du - dd) * cm < pixel * .15))) calm = 0.;
  float close = 1. - smoothstep(.25, 1.1, pixel);      // z daleka drobne kreski by się zlały
  float fold = smoothstep(.6, 1.6, bend) * mix(.38, .85, close) * calm, edge = smoothstep(6. + pixel * bold * (9. + 2. * steep), 12. + pixel * bold * (16. + 3. * steep), step2) * mix(.8, 1., close);
  // wygładzenie: sąsiedzi o podobnej barwie, żeby faktury zamieniły się w plamy
#ifdef PLAIN
  // dzień jest szary, a barwne światło zostaje barwne; bez uśredniania, bo nie ma faktur
  vec3 e = enc(c0.rgb); float lo = min(e.r, min(e.g, e.b)), hi = max(e.r, max(e.g, e.b)), seam = 0.; e = mix(vec3(dot(e, L)), e, smoothstep(.10, .34, (hi - lo) / max(hi, .08))); fold *= .75;
#else
  vec3 sum = c0.rgb * 2.; float n = 2.; vec3 e0 = enc(c0.rgb); float l0 = dot(e0, L), lo = l0, hi = l0, side = 0.;
  for (int i = 0; i < 8; i++) { float k = float(i) * .7854; vec4 c = tone(vec2(cos(k), sin(k)) * w * 1.15); vec3 e = enc(c.rgb); float s = exp(-dot(e - e0, e - e0) * 90.); sum += c.rgb * s; n += s; float l = dot(e, L); side += l; lo = min(lo, l); hi = max(hi, l); }
  // cienka ciemna fuga albo rysa w fakturze: ciemniejsza niż otoczenie, nie zwykłe przejście światła
  float seam = smoothstep(.022, .10, side / 8. - l0) * mix(.3, .6, close) * calm;
  vec3 e = enc(sum / n); float l = dot(e, L);
  // tony w łagodnych stopniach, mocniejsza barwa, chłodniejszy cień
  float q = .1, b = floor(l / q), step1 = (b + clamp((l / q - b - .5) / .6 + .5, 0., 1.)) * q, lum = mix(l, step1, .5);
  e *= lum / max(l, .004); e = mix(vec3(lum), e, 1.32 - .12 * smoothstep(.7, 1., lum)); e = (e - .5) * 1.05 + .5; e += (1. - smoothstep(0., .3, lum)) * vec3(-.004, 0., .016);
#endif
  float ink = clamp(max(max(fold, edge), seam), 0., 1.) * step(d0 < 1. ? 0. : 1., 0.);
  float halo = d0 < 1. ? 0. : step(min(min(el, er), min(eu, ed)), .9999);      // obrys także po stronie tła
  float alpha = clamp(c0.a, 0., 1.);
  tint = vec4(clamp(e, 0., 1.) * mix(1., alpha, step(alpha, .999)), alpha); line = vec4(ink, halo, 0., 1.);
}`;
// Złożenie: kreska zostaje tylko wtedy, gdy dokądś prowadzi, czyli przecina kwadrat o boku 2 * ring wokół piksela.
// Samotna plamka (szpara, krawędź cieńsza niż piksel, sęk) znika niezależnie od przyczyny.
const JOIN = `
uniform sampler2D tint, line; uniform vec2 px, part; uniform float a; uniform int ring; uniform vec3 pen; in vec2 at; out vec4 result;
void main(){
  vec4 c = texture(tint, min(at * part, part - px * .5)); ivec2 p = ivec2(at * part / px), end = ivec2(part / px + .5) - 1;
  vec2 k = texelFetch(line, min(p, end), 0).rg; float ink = k.r, halo = k.g, alpha = c.a;
  if (ink > .04) {
    float far = 0.;
    for (int i = -ring; i < ring && far < .1; i++) {
      far = max(far, texelFetch(line, clamp(p + ivec2(i, -ring), ivec2(0), end), 0).r); far = max(far, texelFetch(line, clamp(p + ivec2(ring, i), ivec2(0), end), 0).r);
      far = max(far, texelFetch(line, clamp(p + ivec2(-i, ring), ivec2(0), end), 0).r); far = max(far, texelFetch(line, clamp(p + ivec2(-ring, -i), ivec2(0), end), 0).r);
    }
    ink *= smoothstep(.04, .1, far);
  }
  vec3 col = mix(c.rgb, pen, ink * .94);
  alpha = max(alpha, halo * .9); col = mix(col, pen * .9, halo * (1. - c.a));
  result = vec4(mix(col, vec3(.035, .045, .06), a), mix(alpha, 1., a));
}`;

/** plain = styl „bryly”: same cienkie, szare kontury brył, bez fug i bez stopniowania tonów. */
export function createDrawing(renderer, plain = false) {
  const size = new THREE.Vector2(), target = new THREE.WebGLRenderTarget(4, 4, { samples: 4, colorSpace: THREE.SRGBColorSpace, generateMipmaps: false, stencilBuffer: true, depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedInt248Type, undefined, undefined, undefined, undefined, undefined, undefined, THREE.DepthStencilFormat) });
  // barwy zapisane jak na płótnie: poświaty i przezroczystości mieszają się wtedy tak samo jak w zwykłym widoku (inaczej wychodzą bledsze)
  target.isXRRenderTarget = true; target.texture.internalFormat = 'RGBA8';
  const uniforms = { paint: { value: target.texture }, deep: { value: target.depthTexture }, px: { value: new THREE.Vector2() }, part: { value: new THREE.Vector2(1, 1) }, wide: { value: 1 }, fine: { value: 1 }, bold: { value: 1 }, near: { value: 1 }, far: { value: 2 }, reach: { value: 0 } };
  // barwy i kreski osobno, żeby przy składaniu było widać, czy kreska ma ciąg dalszy
  const sheet = new THREE.WebGLRenderTarget(4, 4, { count: 2, depthBuffer: false, generateMipmaps: false });
  sheet.textures[1].minFilter = sheet.textures[1].magFilter = THREE.NearestFilter;
  const join = { tint: { value: sheet.textures[0] }, line: { value: sheet.textures[1] }, px: uniforms.px, part: uniforms.part, a: { value: 0 }, ring: { value: 3 }, pen: { value: plain ? new THREE.Color(0.13, 0.135, 0.15) : new THREE.Color(0.030, 0.036, 0.055) } };
  const page = (values, fragmentShader, extra) => {
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, uniforms: values,
      vertexShader: 'out vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader, ...extra }));
    quad.frustumCulled = false;
    const stage = new THREE.Scene(); stage.add(quad); return stage;
  };
  const inked = page(uniforms, plain ? '#define PLAIN' + INK : INK, { blending: THREE.NoBlending });
  const joined = page(join, JOIN, { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor });
  // wygładzony obraz składa się raz, dopiero przy flush: robiony po każdym etapie, i to z szablonem, dławił karty Intela w Windows
  target.resolveStencilBuffer = false; target.held = true;
  const nothing = new THREE.Scene();
  let part = 1;
  return {
    target,
    /** Od teraz rysujemy do bufora; share = część rozdzielczości (tło w ruchu), tiny = tylko jeden punkt (rozgrzewka). */
    begin(share = 1, tiny = false) {
      renderer.getDrawingBufferSize(size);
      if (target.width !== size.x || target.height !== size.y) { target.setSize(size.x, size.y); sheet.setSize(size.x, size.y); }
      part = share; const w = Math.max(1, Math.floor(size.x * share)), h = Math.max(1, Math.floor(size.y * share));
      target.viewport.set(0, 0, w, h); target.scissor.set(0, 0, tiny ? 1 : w, tiny ? 1 : h); target.scissorTest = tiny || share < 1;
      sheet.viewport.copy(target.viewport); sheet.scissor.copy(target.scissor); sheet.scissorTest = target.scissorTest;
      uniforms.part.value.set(w / size.x, h / size.y); renderer.setRenderTarget(target);
    },
    /** Kontury na płótno; veil = przygaszenie, over = na to, co już jest na płótnie. */
    flush(camera, { veil = 0, over = false } = {}) {
      const tall = size.y * part, auto = renderer.autoClear;
      uniforms.px.value.set(1 / size.x, 1 / size.y); uniforms.wide.value = Math.max(0.8, renderer.getPixelRatio() * 0.72 * part);
      uniforms.fine.value = Math.max(1, Math.round(renderer.getPixelRatio() * 0.6 * part)); uniforms.bold.value = Math.max(1, Math.round(renderer.getPixelRatio() * 0.9 * part));
      uniforms.near.value = camera.near; uniforms.far.value = camera.far; join.a.value = veil; join.ring.value = Math.max(3, Math.round(renderer.getPixelRatio() * 1.5 * part));
      uniforms.reach.value = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / tall;
      renderer.autoClear = false; target.held = false; renderer.setRenderTarget(target); renderer.render(nothing, camera); target.held = true;
      renderer.setRenderTarget(sheet); renderer.render(inked, camera);
      renderer.setRenderTarget(null); renderer.autoClear = !over; renderer.render(joined, camera); renderer.autoClear = auto;
    },
dispose() { target.depthTexture.dispose(); target.dispose(); sheet.dispose(); for (const { children: [q] } of [inked, joined]) { q.geometry.dispose(); q.material.dispose(); } },
  };
}
