// Zapamiętane tło zbliżenia: przygaszona reszta domu za pokojem. Gdy w pokoju miga tylko pasek LED, tła nie malujemy od nowa,
// a sam pokój (światła, cienie, poświaty) rysuje się w każdej klatce naprawdę.
import * as THREE from 'three';

const LIFE = 1000;      // paski w innych pokojach też widać w tle: odświeżamy je co najmniej raz na sekundę

export function createStill(renderer) {
  const size = new THREE.Vector2(), key = new THREE.Matrix4(), lens = new THREE.Matrix4(); let map = null, room = null, born = 0;
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, depthTest: false, depthWrite: false, blending: THREE.NoBlending, uniforms: { map: { value: null } },
    vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'uniform sampler2D map;out vec4 c;void main(){c=texelFetch(map,ivec2(gl_FragCoord.xy),0);}' }));
  quad.frustumCulled = false;
  const stage = new THREE.Scene(); stage.add(quad);
  return {
    /** Czy zapamiętane tło pasuje do tego ujęcia. */
    fits(id, camera, aside) {
      renderer.getDrawingBufferSize(size);
      return room === id && map.image.width === size.x && map.image.height === size.y && key.equals(camera.matrixWorld) && lens.equals(camera.projectionMatrix) && !(aside && performance.now() - born > LIFE);
    },
    /** Zapamiętuje to, co jest teraz na płótnie. */
    keep(id, camera) {
      renderer.getDrawingBufferSize(size);
      if (map?.image.width !== size.x || map.image.height !== size.y) { map?.dispose(); map = new THREE.FramebufferTexture(size.x, size.y); map.minFilter = map.magFilter = THREE.NearestFilter; quad.material.uniforms.map.value = map; }
      renderer.copyFramebufferToTexture(map); key.copy(camera.matrixWorld); lens.copy(camera.projectionMatrix); room = id; born = performance.now();
    },
    /** Tło na płótno; dalsze rysowanie (pokój) ma go już nie czyścić. */
    paint(camera) { renderer.autoClear = true; renderer.render(stage, camera); renderer.autoClear = false; },
    drop() { room = null; },
    dispose() { map?.dispose(); quad.geometry.dispose(); quad.material.dispose(); },
  };
}
