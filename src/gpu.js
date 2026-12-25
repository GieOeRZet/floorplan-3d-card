// Oszczędności karty graficznej, które nie zmieniają obrazu (ładować przed zbudowaniem materiałów).
import * as THREE from 'three';

const swap = (name, from, to) => {
  const chunk = THREE.ShaderChunk[name];
  if (!chunk.includes(from)) throw new Error(`Inna wersja three: ${name}`);
  THREE.ShaderChunk[name] = chunk.replaceAll(from, to);
};
// 1. Lampa zgaszona, za daleka albo świecąca w plecy powierzchni nic nie dodaje: nie liczymy dla niej ani cienia, ani połysku.
const info = 'getPointLightInfo( pointLight, geometryPosition, directLight );', add = 'RE_Direct( directLight, geometryPosition,';
swap('lights_fragment_begin', info, `${info}\n\t\tdirectLight.visible = directLight.visible && dot( geometryNormal, directLight.direction ) > 0.0;`);
swap('lights_fragment_begin', add, `if ( directLight.visible ) ${add}`);

// 2. Pokój wycina z domu sprzęt, a nie "discard" w każdym pikselu: discard wyłącza wczesne odrzucanie zasłoniętych pikseli.
//    Gdy przeglądarka nie zna tego rozszerzenia, three nie ustawia USE_CLIP_DISTANCE i zostaje dotychczasowy sposób.
THREE.Material.prototype.extensions = { clipCullDistance: true };
swap('clipping_planes_pars_vertex', 'varying vec3 vClipPosition;', 'varying vec3 vClipPosition;\n\t#ifdef USE_CLIP_DISTANCE\n\t\tuniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];\n\t#endif');
swap('clipping_planes_vertex', 'vClipPosition = - mvPosition.xyz;', `vClipPosition = - mvPosition.xyz;
	#ifdef USE_CLIP_DISTANCE
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_CLIPPING_PLANES; i ++ ) {
			gl_ClipDistance[ i ] = clippingPlanes[ i ].w - dot( vClipPosition, clippingPlanes[ i ].xyz );
		}
		#pragma unroll_loop_end
	#endif`);
swap('clipping_planes_fragment', '#if NUM_CLIPPING_PLANES > 0', '#if NUM_CLIPPING_PLANES > 0 && ! defined( USE_CLIP_DISTANCE )');

const CLIP_DISTANCE0 = 0x3000;
/** Włącza i wyłącza cięcie sprzętowe; bez rozszerzenia nic nie robi (has = czy jest). */
export function hardwareClip(renderer, count) {
  const gl = renderer.getContext(), has = renderer.extensions.has('WEBGL_clip_cull_distance');
  return Object.assign(on => { if (has) for (let i = 0; i < count; i++) gl[on ? 'enable' : 'disable'](CLIP_DISTANCE0 + i); }, { has });
}

/** 3. Podłoga powiększonego pokoju wpisana z góry w bufor głębi: domu pod nią nie malujemy, bo i tak przykryje go pokój. */
export function createFloorMask(root) {
  const mesh = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.ShaderMaterial({ colorWrite: false, side: THREE.DoubleSide,
    vertexShader: 'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=-.9999*gl_Position.w;}', fragmentShader: 'void main(){gl_FragColor=vec4(0.);}' }));
  const scene = new THREE.Scene(); scene.add(mesh);
  mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.matrix.copy(root.matrixWorld);
  let shown = null;
  return room => {
    if (shown !== room.id) {
      shown = room.id; mesh.geometry.dispose();
      const [x0, y0, x1, y1] = room.rect, e = 8;                // zapas: tło w ruchu ma większe piksele
      const points = [[x0 + e, y0 + e], [x1 - e, y0 + e], [x1 - e, y1 - e], [x0 + e, y1 - e]];
      const g = mesh.geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(points.flatMap(([x, y]) => [x, 0, y]), 3));
      if (points.length) g.setIndex([0, 1, 2, 0, 2, 3]);
      mesh.visible = !!points.length;
    }
    return scene;
  };
}

/** 4. Przygaszony dom za powiększonym pokojem: w ruchu malowany w połowie rozdzielczości, w spoczynku w pełnej.
 *  Rysujemy go w rogu płótna i kopiujemy do tekstury: osobny bufor wymagałby drugiego kompletu programów. */
export function createBackdrop(renderer, scene, tone, scale = 0.5) {
  const size = new THREE.Vector2(), real = new THREE.Vector2(), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false, blending: THREE.NoBlending, uniforms: { a: { value: 0 }, t: { value: null } },
    vertexShader: 'varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `uniform float a;uniform sampler2D t;varying vec2 at;void main(){vec4 c=texture2D(t,at);gl_FragColor=vec4(${tone}*a+c.rgb*(1.-a),a+c.a*(1.-a));}` }));
  quad.frustumCulled = false;
  const stage = new THREE.Scene(); stage.add(quad);
  let copy = null, points = null;
  return {
    /** draw() maluje dom, veil = siła przygaszenia. Zostawia na całym płótnie gotowe, przygaszone tło. */
    paint(draw, camera, veil) {
      const cut = renderer.getScissorTest(), was = renderer.getScissor(new THREE.Vector4());
      renderer.getSize(size); renderer.getDrawingBufferSize(real);
      const w = Math.max(1, Math.floor(real.x * scale)), h = Math.max(1, Math.floor(real.y * scale)), ratio = renderer.getPixelRatio();
      if (!copy || copy.image.width !== w || copy.image.height !== h) {
        copy?.dispose(); copy = new THREE.FramebufferTexture(w, h);
        copy.minFilter = copy.magFilter = THREE.LinearFilter; quad.material.uniforms.t.value = copy;
      }
      if (!points) { points = new Set(); scene.traverse(o => { if (o.isPoints) points.add(o.material); }); }
      for (const m of points) m.size *= scale;               // punkty mają rozmiar liczony od całego płótna
      renderer.setViewport(0, 0, w / ratio, h / ratio); renderer.setScissor(0, 0, w / ratio, h / ratio); renderer.setScissorTest(true);
      draw();
      renderer.copyFramebufferToTexture(copy);
      renderer.setScissorTest(cut); renderer.setViewport(0, 0, size.x, size.y); renderer.setScissor(was);
      for (const m of points) m.size /= scale;
      quad.material.uniforms.a.value = veil;
      renderer.render(stage, camera);
    },
    dispose() { copy?.dispose(); quad.geometry.dispose(); quad.material.dispose(); },
  };
}
