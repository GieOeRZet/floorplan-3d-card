// Styl komiksowy: filtr na gotowym obrazie. Kontur z głębokości i załamań brył, jasność w stopniach, raster w cieniach.
// Wzór wyglądu: styl-komiksowy/README.md.
import * as THREE from 'three';

const DEPTH = 1100;                    // zakres zapisanej głębokości: tyle cm przed i za punktem, na który patrzy kamera

const COMMON = /* glsl */`
  precision highp float;
  uniform sampler2D tGeo; uniform vec2 px; uniform float u, uDist, uCm;
  varying vec2 vUv;
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y) * 2. - 1.; }
  // głębokość w cm; tło = daleko za domem
  float depthOf(vec4 g) { float d = g.b + g.a / 255.; return d > .998 ? uDist + ${DEPTH}. : uDist + (d * 2. - 1.) * ${DEPTH}.; }
  float depthAt(vec2 uv) { return depthOf(texture2D(tGeo, uv)); }
  vec3 normalOf(vec4 g) { vec2 n = g.rg * 2. - 1.; return vec3(n, sqrt(max(0., 1. - dot(n, n)))); }
  vec2 shaky(vec2 uv) { vec2 p = uv / px / u; return uv + vec2(noise(p / 60.), noise(p / 60. + 71.)) * 1.3 * u * px; }   // lekko drżąca ręka
`;
const VERT = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';

// tusz: r = kreska
const INK = COMMON + /* glsl */`
  vec2 edge(vec2 uv, float w) {        // x = uskok głębokości [cm], y = załamanie powierzchni
    vec2 dx = vec2(px.x * w, 0.), dy = vec2(0., px.y * w);
    vec4 c = texture2D(tGeo, uv), l = texture2D(tGeo, uv - dx), r = texture2D(tGeo, uv + dx), t = texture2D(tGeo, uv - dy), b = texture2D(tGeo, uv + dy);
    float d = depthOf(c);
    float e = max(abs(depthOf(l) + depthOf(r) - 2. * d), abs(depthOf(t) + depthOf(b) - 2. * d));
    return vec2(e, max(distance(normalOf(l), normalOf(r)), distance(normalOf(t), normalOf(b))));
  }
  void main() {
    vec2 uv = (floor(shaky(vUv) / px) + .5) * px, p = vUv / px / u;                        // równo w środki pikseli: skośna płaszczyzna nie daje fałszywych kresek
    vec2 thin = edge(uv, max(1., floor(.8 * u + .5))), fat = edge(uv, max(2., floor(2. * u + .5)));
    float press = clamp(.62 + .45 * noise(p / 70.), .25, 1.), s = clamp(uCm, .3, 1.4);     // nacisk pędzla; z bliska rysujemy też drobniejsze uskoki
    float ink = max(smoothstep(3. * s, 8. * s, thin.x), smoothstep(.4, .75, thin.y) * .85);
    ink = max(ink, smoothstep(26., 48., fat.x) * press);
    gl_FragColor = vec4(ink, 0., 0., 1.);
  }`;

const TOON = COMMON + /* glsl */`
  uniform sampler2D tColor, tInk; uniform mat4 uEye; uniform vec2 uTan; uniform float uTop, uAspect;
  vec3 lin(vec3 c) { return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }
  vec3 gam(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c)); }
  vec3 f(vec3 t) { return mix(7.787 * t + 16. / 116., pow(max(t, 0.), vec3(1. / 3.)), step(.008856, t)); }
  vec3 fi(vec3 t) { return mix((t - 16. / 116.) / 7.787, t * t * t, step(.206893, t)); }
  vec3 toLab(vec3 c) { vec3 q = f(vec3(dot(lin(c), vec3(.4124, .3576, .1805)) / .9505, dot(lin(c), vec3(.2126, .7152, .0722)), dot(lin(c), vec3(.0193, .1192, .9505)) / 1.089)); return vec3(116. * q.y - 16., 500. * (q.x - q.y), 200. * (q.y - q.z)); }
  vec3 toRgb(vec3 l) { float y = (l.x + 16.) / 116.; vec3 q = fi(vec3(y + l.y / 500., y, y - l.z / 200.)) * vec3(.9505, 1., 1.089);
    return clamp(gam(vec3(dot(q, vec3(3.2406, -1.5372, -.4986)), dot(q, vec3(-.9689, 1.8758, .0415)), dot(q, vec3(.0557, -.2040, 1.0570)))), 0., 1.); }
  // plama farby: średnia z tej ćwiartki otoczenia, która jest najbardziej jednolita
  vec4 paint(vec2 uv) {
    vec4 best = vec4(0.); float least = 1e9;
    for (int i = 0; i < 4; i++) {
      vec2 s = vec2(i < 2 ? -1. : 1., (i == 0 || i == 2) ? -1. : 1.) * px * u; vec4 m = vec4(0.); float q = 0.;
      for (int k = 0; k < 4; k++) { vec4 c = textureLod(tColor, uv + s * vec2((k & 1) == 0 ? .3 : 1.7, k < 2 ? .3 : 1.7), 0.); m += c; q += dot(c, c); }
      m *= .25; q = q * .25 - dot(m, m);
      if (q < least) { least = q; best = m; }
    }
    return best;
  }
  void main() {
    vec2 uv = shaky(vUv); vec4 g = texture2D(tGeo, uv); float d = depthOf(g), a = d < uDist + ${DEPTH - 1}. ? 1. : 0.;
    vec4 c = paint(uv); vec3 lab = toLab(c.rgb / max(c.a, .02)); float l = lab.x;
    // tusz w kątach: ile sąsiednich punktów leży bliżej oka
    float ao = 0.;
    for (int i = 0; i < 12; i++) { float t = float(i) * 2.4 + .4, r = (i % 2 == 0 ? 14. : 42.) * u; ao += clamp((d - depthAt(uv + vec2(cos(t), sin(t)) * r * px)) / (i % 2 == 0 ? 130. : 200.), 0., 1.) * (i % 2 == 0 ? .55 : .4) / 6.; }
    float t = pow(clamp((l - 10.) / 74., 0., 1.), .62), s = t * 9., b = floor(s);
    t = mix((b + clamp((s - b - .5) / .2 + .5, 0., 1.)) / 9., t, .35);
    float lit = clamp((l - 44.) / 22., 0., 1.);
    t *= 1. - ao * (1. - .35 * lit);
    float k = 1.05 + .75 * lit, cool = (1. - lit) * clamp((-lab.z - 3.) / 6., 0., 1.);
    lab = vec3(5. + t * 93. * (1. - .17 * lit), lab.yz * k);
    lab.z += lit * 3. * clamp(1. - length(lab.yz) / 22., 0., 1.); lab.z *= 1. - .5 * cool;
    vec3 o = toRgb(lab);
    // raster tylko w cieniach
    vec2 q = vUv / px; q = vec2(q.x + q.y, q.x - q.y) * .7071; float p = 8. * u;
    o *= 1. - clamp(clamp((.46 - t) / .46, 0., 1.) * p * .4 - length(mod(q, p) - p * .5) + .5, 0., 1.) * .2;
    // poświata jasnych miejsc
    float haze = clamp((toLab(textureLod(tColor, vUv, log2(max(26. * u, 1.))).rgb).x - 74.) / 20., 0., 1.);
    o = 1. - (1. - o) * (1. - haze * .1);
    // wierzch ścian: płaski, prawie czarny
    vec3 at = (uEye * vec4((vUv * 2. - 1.) * uTan * d, -d, 1.)).xyz, up = (uEye * vec4(normalOf(g), 0.)).xyz;
    if (a > 0. && abs(at.y - uTop) < 4. && up.y > .8) o = vec3(.048, .052, .062);
    // tło z winietą, dookoła domu gruby obrys
    vec2 v = (vUv - vec2(.5, .45)) * vec2(1., 1.); float far = clamp(length(v) * 1.25, 0., 1.), rim = 0.;
    for (int i = 0; i < 8; i++) { float w = float(i) * .7854; rim = max(rim, depthAt(uv + vec2(cos(w), sin(w)) * 3.2 * u * px) < uDist + ${DEPTH - 1}. ? 1. : 0.); }
    vec4 soft = textureLod(tColor, vUv, log2(max(60. * u, 1.)));
    vec3 back = vec3(.137, .145, .165) * (1.12 - .75 * far) + soft.rgb * clamp((toLab(soft.rgb).x - 50.) / 30., 0., 1.) * .2;
    o = mix(mix(back, vec3(.03), rim), o, a);
    // kreska: wygładzona, a tam, gdzie robi się gęsto, słabsza, żeby drobiazgi nie zlały się w czarną plamę
    float ink = textureLod(tInk, vUv, 0.).r * .4;
    for (int i = 0; i < 4; i++) ink += textureLod(tInk, vUv + vec2(i < 2 ? -.6 : .6, (i == 0 || i == 2) ? -.6 : .6) * px, 0.).r * .15;
    ink *= 1. - clamp((textureLod(tInk, vUv, log2(max(12. * u, 1.))).r - .3) / .3, 0., 1.) * .6;
    o = mix(o, vec3(.03, .035, .045), clamp(ink * 1.15, 0., 1.));
    gl_FragColor = vec4(o * (1.03 - .33 * far * far), 1.);
  }`;

export function createComic({ renderer, scene, camera, wallHeight, overlays }) {
  const uniforms = { tColor: { value: null }, tGeo: { value: null }, tInk: { value: null }, px: { value: new THREE.Vector2() }, u: { value: 1 }, uDist: { value: 0 }, uCm: { value: 1 }, uEye: { value: camera.matrixWorld }, uTan: { value: new THREE.Vector2() }, uTop: { value: wallHeight } };
  const pass = fragmentShader => new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader, depthTest: false, depthWrite: false, toneMapped: false });
  const ink = pass(INK), toon = pass(TOON);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), ink); quad.frustumCulled = false;
  const flat = new THREE.Scene(); flat.add(quad);
  const nearest = { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter };
  const geo = new THREE.WebGLRenderTarget(1, 1, nearest), lines = new THREE.WebGLRenderTarget(1, 1, { minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true, depthBuffer: false });
  uniforms.tGeo.value = geo.texture; uniforms.tInk.value = lines.texture;
  // kształt zamiast koloru: rg = kierunek powierzchni, ba = głębokość
  const shape = new THREE.MeshNormalMaterial({ side: THREE.DoubleSide, blending: THREE.NoBlending });
  shape.onBeforeCompile = s => {
    s.uniforms.uDist = uniforms.uDist;
    s.fragmentShader = `uniform float uDist;\n${s.fragmentShader.replace(/}\s*$/, `
      float q = clamp(((1. / gl_FragCoord.w - uDist) / ${DEPTH}. + 1.) * .5, 0., .997) * 255.;
      gl_FragColor = vec4(normalize(normal).xy * .5 + .5, floor(q) / 255., fract(q)); }`)}`;
  };
  const size = new THREE.Vector2(), clear = new THREE.Color();
  const hidden = m => m.transparent || m.colorWrite === false;
  let color = null;

  return {
    /** drawScene(shape): rysuje scenę; z materiałem - same kształty, bez zasłon i półprzejrzystości. */
    draw(drawScene, { target, roofless, cm }) {
      renderer.getDrawingBufferSize(size);
      if (!color || color.image.width !== size.x || color.image.height !== size.y) {
        color?.dispose();
        color = new THREE.FramebufferTexture(size.x, size.y);
        Object.assign(color, { magFilter: THREE.LinearFilter, minFilter: THREE.LinearMipmapLinearFilter, generateMipmaps: true });
        uniforms.tColor.value = color; geo.setSize(size.x, size.y); lines.setSize(size.x, size.y);
        uniforms.px.value.set(1 / size.x, 1 / size.y);
      }
      const shown = overlays.map(o => o.visible);
      overlays.forEach(o => { o.visible = false; });
      drawScene();
      renderer.copyFramebufferToTexture(color);

      uniforms.uDist.value = camera.position.distanceTo(target);
      uniforms.u.value = Math.max(0.55, Math.min(size.x, size.y) / 1500);
      uniforms.uCm.value = cm(size.y);
      uniforms.uTan.value.set(camera.aspect, 1).multiplyScalar(Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
      uniforms.uTop.value = roofless ? wallHeight : 1e5;
      const off = [], auto = renderer.shadowMap.autoUpdate, alpha = renderer.getClearAlpha();
      renderer.getClearColor(clear);
      scene.traverse(o => { if (o.visible && (o.isSprite || o.isPoints || o.isLine || (o.isMesh && [].concat(o.material).some(hidden)))) { off.push(o); o.visible = false; } });
      renderer.shadowMap.autoUpdate = false;
      renderer.setRenderTarget(geo); renderer.setClearColor(0xffffff, 1);
      drawScene(shape);
      renderer.setClearColor(clear, alpha);
      off.forEach(o => { o.visible = true; });

      quad.material = ink; renderer.setRenderTarget(lines); renderer.render(flat, camera);
      quad.material = toon; renderer.setRenderTarget(null); renderer.render(flat, camera);
      // podpisy bez filtra
      overlays.forEach((o, i) => { o.visible = shown[i]; });
      if (shown.some(Boolean)) {
        renderer.autoClear = false; camera.layers.set(2);
        overlays.forEach(o => o.layers.set(2));
        renderer.render(scene, camera);
        overlays.forEach(o => o.layers.set(0)); camera.layers.set(0); renderer.autoClear = true;
      }
      renderer.shadowMap.autoUpdate = auto;
    },
    dispose() { color?.dispose(); geo.dispose(); lines.dispose(); ink.dispose(); toon.dispose(); shape.dispose(); quad.geometry.dispose(); },
  };
}
