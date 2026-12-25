// Gotowy rysunek pokoju barwiony światłami: karta graficzna tylko sumuje mapy światła i mnoży je przez obraz.
// Kolejność: okno (niebo, roleta) i ekran telewizora pod rysunkiem, rysunek, na wierzchu świecące szczeliny, pasek i lampki.

const BACK = [0.055, 0.063, 0.086];
const quadVs = `#version 300 es
in vec2 p; in vec2 t; uniform vec4 view; out vec2 uv; void main(){ uv = t; gl_Position = vec4(p * view.xy + view.zw, 0., 1.); }`;
const head = '#version 300 es\nprecision highp float; in vec2 uv; out vec4 o;\n';
const sumFs = n => `${head}uniform sampler2D maps; uniform vec3 light[${n}]; uniform float peak[${n}]; uniform vec2 grid;
void main(){ vec3 s = vec3(0.); vec2 cell = clamp(uv, .002, .998);
  for (int i = 0; i < ${n}; i++) { if (light[i].r + light[i].g + light[i].b < .002) continue;
    float v = textureLod(maps, (cell + vec2(float(i % int(grid.x)), float(i / int(grid.x)))) / grid, 0.).r; s += light[i] * peak[i] * v * v; }
  o = vec4(sqrt(min(s / 3., 1.)), 1.); }`;
const roomFs = `${head}uniform sampler2D picture, sum; uniform vec3 ambient;
vec3 soft(vec3 c, float a){ vec3 k = max(c - .72 * a, 0.); return min(c, .72 * a) + .28 * a * (1. - exp(-k / (.28 * max(a, .01)))); }
void main(){ vec4 c = texture(picture, uv); vec3 l = texture(sum, uv).rgb; l = l * l * 3.; o = vec4(soft(c.rgb * (ambient + l), c.a), c.a); }`;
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
  const room = program(quadVs, roomFs), pane = program(quadVs, windowFs), tv = program(quadVs, screenFs), glow = program(glowVs, glowFs);
  const buffer = gl.createBuffer(), vao = gl.createVertexArray();
  gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  [[0, 2, 0], [1, 2, 8], [2, 3, 16]].forEach(([i, n, off]) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 28, off); });
  const draw = data => { gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STREAM_DRAW); gl.drawArrays(gl.TRIANGLES, 0, data.length / 7); };
  const quad = (q, t = [[0, 0], [1, 0], [1, 1], [0, 1]], c = [0, 0, 0]) => [0, 1, 2, 0, 2, 3].flatMap(i => [...q[i], ...t[i], ...c]);
  const texture = (unit, mip) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  let data, sum, target, size, view = [1, 1, 0, 0];
  const picture = texture(0, true), maps = texture(1), field = texture(2), screen = texture(3);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));

  return {
    gl,
    /** Rysunek, mapy światła i opis miejsc z jednego zestawu (świątecznego albo zwykłego). */
    load(next, image, lights) {
      data = next; const names = Object.keys(data.maps), n = names.length;
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, picture); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image); gl.generateMipmap(gl.TEXTURE_2D);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, maps); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, lights);
      size = [Math.round(lights.width / data.cols), Math.round(lights.height / data.rows)];
      gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, field); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, ...size, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      target ??= gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, target); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, field, 0); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      sum = program(quadVs, sumFs(n)); sum.names = names; sum.peak = new Float32Array(names.map(k => data.maps[k][1])); sum.light = new Float32Array(n * 3);
    },
    setScreen(image) { gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, screen); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image); },
    /** Kadr: skala (piksele ekranu na piksel rysunku) i położenie lewego górnego rogu rysunku. */
    frame(width, height, ratio, k, x, y) {
      const w = Math.round(width * ratio), h = Math.round(height * ratio);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      view = [2 * k / width, -2 * k / height, 2 * x / width - 1, 1 - 2 * y / height];
    },
    /** lights: mapa -> [r, g, b]; ambient; day 0..1; closed 0..1; screenOn; strips: [{ line, colors, wide }], slots i dots: kolory świecących miejsc. */
    render({ lights, ambient, day, closed, screenOn, tape, slots, dots }) {
      if (!data || gl.isContextLost()) return;
      const all = [0, 1, 2, 3].map(i => [[0, 0], [data.w, 0], [data.w, data.h], [0, data.h]][i]);
      gl.disable(gl.BLEND);
      sum.names.forEach((k, i) => sum.light.set(lights[k] || [0, 0, 0], i * 3));
      gl.bindFramebuffer(gl.FRAMEBUFFER, target); gl.viewport(0, 0, ...size); sum.use();
      gl.uniform1i(sum.u('maps'), 1); gl.uniform3fv(sum.u('light'), sum.light); gl.uniform1fv(sum.u('peak'), sum.peak); gl.uniform2f(sum.u('grid'), data.cols, data.rows); gl.uniform4f(sum.u('view'), 2, 2, -1, -1);
      draw(quad([[0, 0], [1, 0], [1, 1], [0, 1]]));
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(...BACK, 1); gl.clear(gl.COLOR_BUFFER_BIT);
      const inside = [0, 1, 2].map(i => (lights.sufit?.[i] || 0) * 0.5);
      pane.use(); gl.uniform4fv(pane.u('view'), view); gl.uniform1f(pane.u('day'), day); gl.uniform1f(pane.u('closed'), closed); gl.uniform3fv(pane.u('inside'), inside); draw(quad(data.window));
      tv.use(); gl.uniform4fv(tv.u('view'), view); gl.uniform1i(tv.u('screen'), 3); gl.uniform1f(tv.u('on'), screenOn); gl.uniform1f(tv.u('room'), Math.max(day, inside[1])); draw(quad(data.tv));
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      room.use(); gl.uniform4fv(room.u('view'), view); gl.uniform1i(room.u('picture'), 0); gl.uniform1i(room.u('sum'), 2); gl.uniform3fv(room.u('ambient'), ambient); draw(quad(all));
      // światło dodawane na wierzchu
      const v = [], add = (q, t, c) => { if (c[0] + c[1] + c[2] > 0.01) v.push(...quad(q, t, c)); };
      const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t), flat = [[0, 0], [0, 0], [0, 0], [0, 0]];
      // szczelina w szafce: blask z głębi, najjaśniejszy w środku i gasnący ku brzegom; na zewnątrz prawie nic nie ucieka
      if (slots) for (const [a, b, c, d] of data.slots) {
        const e = 2.2, wide = [[a[0] - e, a[1] + e / 2], [b[0] + e, b[1] - e / 2], [c[0] + e, c[1] - e / 2], [d[0] - e, d[1] + e / 2]];
        add(wide, [[-0.62, 0.42], [0.62, 0.42], [0.62, -0.5], [-0.62, -0.5]], slots.map(x => x * 1.05));
      }
      if (tape) { const [a, b] = data.corner, n = tape.length;
        tape.forEach((c, i) => { const p = mix(a, b, i / n), q = mix(a, b, (i + 1) / n);
          for (const [wide, k] of [[22, 0.4], [4.5, 1]]) add([[p[0] - wide, p[1]], [p[0] + wide, p[1]], [q[0] + wide, q[1]], [q[0] - wide, q[1]]], [[-1, 0], [1, 0], [1, 0], [-1, 0]], c.map(x => x * k)); }); }
      if (dots) for (const [x, y, k] of data.dots) for (const [r, s] of [[15, 0.42], [5, 1.3]]) add([[x - r, y - r], [x + r, y - r], [x + r, y + r], [x - r, y + r]], [[-1, -1], [1, -1], [1, 1], [-1, 1]], dots[k].map(c => c * s));
      if (v.length) { gl.blendFunc(gl.ONE, gl.ONE); glow.use(); gl.uniform4fv(glow.u('view'), view); draw(v); }
    },
    dispose() { gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}
