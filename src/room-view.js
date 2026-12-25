// Gotowy rysunek pokoju barwiony światłami: karta graficzna tylko sumuje mapy światła i mnoży je przez obraz.
// Kolejność: okno (niebo, roleta) i ekran telewizora pod rysunkiem, rysunek, na wierzchu świecące szczeliny, pasek i lampki.

const BACK = [0.055, 0.063, 0.086];
const quadVs = `#version 300 es
in vec2 p; in vec2 t; uniform vec4 view; out vec2 uv; void main(){ uv = t; gl_Position = vec4(p * view.xy + view.zw, 0., 1.); }`;
const head = '#version 300 es\nprecision highp float; in vec2 uv; out vec4 o;\n';
const mapFs = `${head}uniform sampler2D maps; uniform vec3 light; void main(){ float v = textureLod(maps, uv, 0.).r; o = vec4(light * v * v, 1.); }`;
// przyciemnienie wszystkiego poza wybranym pokojem: mapa numerów pokoi, brzeg wygładzony między czterema sąsiadami
const veilFs = `${head}uniform sampler2D rooms; uniform vec4 keep; uniform vec3 back; uniform float a;
float inside(ivec2 p){ float r = texelFetch(rooms, clamp(p, ivec2(0), textureSize(rooms, 0) - 1), 0).r * 255.; return any(lessThan(abs(keep - r), vec4(.5))) ? 1. : 0.; }
void main(){ vec2 p = uv * vec2(textureSize(rooms, 0)) - .5, f = fract(p); ivec2 i = ivec2(floor(p));
  float in1 = mix(mix(inside(i), inside(i + ivec2(1, 0)), f.x), mix(inside(i + ivec2(0, 1)), inside(i + 1), f.x), f.y), k = a * (1. - smoothstep(.3, .7, in1)); o = vec4(back * k, k); }`;
const roomFs = `${head}uniform sampler2D picture, sum; uniform vec3 ambient; uniform float span;
vec3 soft(vec3 c, float a){ vec3 k = max(c - .72 * a, 0.); return min(c, .72 * a) + .28 * a * (1. - exp(-k / (.28 * max(a, .01)))); }
void main(){ vec4 c = texture(picture, uv); vec3 l = texture(sum, uv).rgb * span; o = vec4(soft(c.rgb * (ambient + l), c.a), c.a); }`;
const windowFs = `${head}uniform float day, closed; uniform vec3 inside;
void main(){ vec3 sky = mix(mix(vec3(.075, .10, .19), vec3(.05, .065, .12), uv.y), mix(vec3(.50, .64, .78), vec3(.36, .47, .58), uv.y), day);
  float band = fract((uv.x * 1.17 + uv.y * .55) * 2.6); sky *= 1. + (band < .16 || (band > .26 && band < .31) ? .11 : 0.);
  if (uv.y < closed) { float s = fract(uv.y * 46.), k = smoothstep(0., .16, s) * (.86 + .22 * (1. - s)); sky = vec3(.60, .38, .15) * k * (mix(.24, .92, day) + inside * .5); }
  else if (uv.y < closed + .012 && closed > .001) sky = vec3(.05, .05, .06);
  o = vec4(sky, 1.); }`;
const screenFs = `${head}uniform sampler2D screen; uniform float on, room;
void main(){ vec3 off = vec3(.043, .047, .062) * (.55 + room) + vec3(.05) * room * smoothstep(.5, .46, abs(fract(uv.x * .8 + uv.y * .45) - .35) * 2.6); o = vec4(mix(off, texture(screen, uv).rgb, on), 1.); }`;
const glowVs = `#version 300 es
in vec2 p; in vec2 t; in vec3 c; uniform vec4 view; out vec2 uv; out vec3 color; void main(){ uv = t; color = c; gl_Position = vec4(p * view.xy + view.zw, 0., 1.); }`;
const glowFs = `${head}in vec3 color; void main(){ float r = dot(uv, uv); o = vec4(color * (exp(-r * 5.) - .0067), 0.); }`;

/** Starszy opis (jeden pokój, mapy w równej siatce) w układzie, w którym każda mapa ma własny prostokąt w atlasie i w polu światła. */
export function describe(data, lights) {
  if (data.field) return data;
  const w = Math.round(lights.width / data.cols), h = Math.round(lights.height / data.rows);
  return { ...data, field: [w, h], corners: { pasek_salon: data.corner }, panes: [{ id: 'salon', light: 'sufit', quad: data.window }],
    maps: Object.fromEntries(Object.entries(data.maps).map(([k, [i, peak]]) => [k, [i % data.cols * w, Math.floor(i / data.cols) * h, w, h, 0, 0, peak]])) };
}

export function createRoomView(canvas) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'low-power' });
  if (!gl) throw new Error('przeglądarka nie obsługuje WebGL 2');
  const program = (vs, fs) => {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); }
    ['p', 't', 'c'].forEach((name, i) => gl.bindAttribLocation(p, i, name));
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'shader');
    const at = {}; return { use: () => gl.useProgram(p), u: name => at[name] ??= gl.getUniformLocation(p, name), p };
  };
  const room = program(quadVs, roomFs), pane = program(quadVs, windowFs), tv = program(quadVs, screenFs), glow = program(glowVs, glowFs), sum = program(quadVs, mapFs), dim = program(quadVs, veilFs);
  const span = gl.getExtension('EXT_color_buffer_float') ? 1 : 3;           // bez pola zmiennoprzecinkowego zakres 0..3 ściskamy do 0..1
  const buffer = gl.createBuffer(), vao = gl.createVertexArray();
  gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  [[0, 2, 0], [1, 2, 8], [2, 3, 16]].forEach(([i, n, off]) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 28, off); });
  const draw = data => { gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STREAM_DRAW); gl.drawArrays(gl.TRIANGLES, 0, data.length / 7); };
  const quad = (q, t = [[0, 0], [1, 0], [1, 1], [0, 1]], c = [0, 0, 0]) => [0, 1, 2, 0, 2, 3].flatMap(i => [...q[i], ...t[i], ...c]);
  const texture = (unit, mip) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  let data, target, size, atlas, rooms, view = [1, 1, 0, 0];
  const picture = texture(0, true), maps = texture(1), field = texture(2), screen = texture(3);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));

  return {
    gl,
    /** Rysunek, mapy światła i opis miejsc z jednego zestawu (świątecznego albo zwykłego). */
    load(next, image, lights) {
      data = describe(next, lights); size = data.field; atlas = [lights.width, lights.height];
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, picture); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image); gl.generateMipmap(gl.TEXTURE_2D);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, maps); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, lights);
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, field); gl.texImage2D(gl.TEXTURE_2D, 0, span === 1 ? gl.RGBA16F : gl.RGBA8, ...size, 0, gl.RGBA, span === 1 ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null);
      target ??= gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, target); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, field, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      return data;
    },
    /** Mapa numerów pokoi (kanał G mapy dotyku). */
    setRooms({ data: px, width, height }) {
      const ids = new Uint8Array(width * height); for (let k = 0; k < ids.length; k++) ids[k] = px[k * 4 + 1];
      gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, rooms ??= texture(4)); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, width, height, 0, gl.RED, gl.UNSIGNED_BYTE, ids);
    },
    setScreen(image) { gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, screen); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image); },
    /** Kadr: skala (piksele ekranu na piksel rysunku) i położenie lewego górnego rogu rysunku. */
    frame(width, height, ratio, k, x, y) {
      const w = Math.round(width * ratio), h = Math.round(height * ratio);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      view = [2 * k / width, -2 * k / height, 2 * x / width - 1, 1 - 2 * y / height];
    },
    /** Sumuje światła w małym polu; wystarczy raz na zmianę kolorów. lights: mapa -> [r, g, b]. */
    mix(lights) {
      if (!data || gl.isContextLost()) return;
      gl.bindFramebuffer(gl.FRAMEBUFFER, target); gl.viewport(0, 0, ...size); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); sum.use(); gl.uniform1i(sum.u('maps'), 1); gl.uniform4f(sum.u('view'), 2 / size[0], 2 / size[1], -1, -1);
      for (const k in data.maps) {
        const c = lights[k]; if (!c || c[0] + c[1] + c[2] < 0.002) continue;
        const [ax, ay, w, h, fx, fy, peak] = data.maps[k], [W, H] = atlas, box = (x, y) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
        gl.uniform3f(sum.u('light'), ...c.map(v => v * peak / span)); draw(quad(box(fx, fy), box(ax, ay).map(([x, y]) => [x / W, y / H])));
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    },
    /** ambient; day 0..1; closed: okno -> 0..1; screenOn; tapes: pasek -> kolory diod; slots, dots i bulbs: kolory świecących miejsc; veil: { rooms: numery, a } przyciemnia wszystko poza pokojem; port: mała klatka [szer., wys., obrys] zamiast całego widoku. */
    render({ lights, ambient, day, closed, screenOn, tapes, slots, dots, bulbs, veil, port }) {
      if (!data || gl.isContextLost()) return;
      const full = view, all = [[0, 0], [data.w, 0], [data.w, data.h], [0, data.h]]; let W = canvas.width, H = canvas.height;
      if (port) { const [w, h, [x0, y0, x1, y1]] = port, k = Math.min(w / (x1 - x0), h / (y1 - y0)); W = w; H = h; view = [2 * k / w, -2 * k / h, -(x0 + x1) * k / w, (y0 + y1) * k / h]; }
      gl.disable(gl.BLEND); gl.viewport(0, 0, W, H); gl.clearColor(...BACK, 1); gl.clear(gl.COLOR_BUFFER_BIT);
      const glowOf = id => [0, 1, 2].map(i => (lights[id]?.[i] || 0) * 0.5), inside = glowOf(data.maps.sufit ? 'sufit' : 'salon');
      pane.use(); gl.uniform4fv(pane.u('view'), view); gl.uniform1f(pane.u('day'), day);
      for (const w of data.panes) { gl.uniform1f(pane.u('closed'), closed[w.id] || 0); gl.uniform3fv(pane.u('inside'), glowOf(w.light)); draw(quad(w.quad)); }
      tv.use(); gl.uniform4fv(tv.u('view'), view); gl.uniform1i(tv.u('screen'), 3); gl.uniform1f(tv.u('on'), screenOn); gl.uniform1f(tv.u('room'), Math.max(day, inside[1])); draw(quad(data.tv));
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      room.use(); gl.uniform4fv(room.u('view'), view); gl.uniform1i(room.u('picture'), 0); gl.uniform1i(room.u('sum'), 2); gl.uniform1f(room.u('span'), span); gl.uniform3fv(room.u('ambient'), ambient); draw(quad(all));
      // światło dodawane na wierzchu
      const v = [], add = (q, t, c) => { if (c[0] + c[1] + c[2] > 0.01) v.push(...quad(q, t, c)); };
      const unit = data.rooms ? 0.5 : 1, mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
      // szczelina w szafce: blask z głębi, najjaśniejszy w środku i gasnący ku brzegom; na zewnątrz prawie nic nie ucieka
      if (slots) for (const [a, b, c, d] of data.slots) {
        const e = 2.2 * unit, wide = [[a[0] - e, a[1] + e / 2], [b[0] + e, b[1] - e / 2], [c[0] + e, c[1] - e / 2], [d[0] - e, d[1] + e / 2]];
        add(wide, [[-0.62, 0.42], [0.62, 0.42], [0.62, -0.5], [-0.62, -0.5]], slots.map(x => x * 1.05));
      }
      for (const id in tapes) { const tape = tapes[id], n = tape?.length, [a, b] = data.corners[id] || []; if (!n || !a) continue;
        tape.forEach((c, i) => { const p = mix(a, b, i / n), q = mix(a, b, (i + 1) / n);
          for (const [wide, k] of [[22 * unit, 0.4], [4.5 * unit, 1]]) add([[p[0] - wide, p[1]], [p[0] + wide, p[1]], [q[0] + wide, q[1]], [q[0] - wide, q[1]]], [[-1, 0], [1, 0], [1, 0], [-1, 0]], c.map(x => x * k)); }); }
      if (dots) for (const [x, y, k] of data.dots) for (const [r, s] of [[15 * unit, 0.42], [5 * unit, 1.3]]) add([[x - r, y - r], [x + r, y - r], [x + r, y + r], [x - r, y + r]], [[-1, -1], [1, -1], [1, 1], [-1, 1]], dots[k].map(c => c * s));
      for (const id in bulbs) for (const [x, y, q] of data.bulbs?.[id] || []) for (const [s, k] of [[1, 0.75], [4, 0.16]]) { const e = q * s; add([[x - e, y - e], [x + e, y - e], [x + e, y + e], [x - e, y + e]], [[-1, -1], [1, -1], [1, 1], [-1, 1]], bulbs[id].map(c => c * k)); }
      if (v.length) { gl.blendFunc(gl.ONE, gl.ONE); glow.use(); gl.uniform4fv(glow.u('view'), view); draw(v); }
      if (veil?.a > 0.003) { gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); dim.use(); gl.uniform4fv(dim.u('view'), view); gl.uniform1i(dim.u('rooms'), 4); gl.uniform4f(dim.u('keep'), ...[0, 1, 2, 3].map(i => veil.rooms[i] ?? veil.rooms[0])); gl.uniform3f(dim.u('back'), ...BACK); gl.uniform1f(dim.u('a'), veil.a); draw(quad(all)); }
      view = full;
    },
    dispose() { gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}
