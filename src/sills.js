// Parapety. Układ lokalny okna: x wzdłuż ściany, y w górę od dołu otworu, z od elewacji (0) do wnętrza.
import * as THREE from 'three';

const OVER = 4.5, DROP = 4.5, REST = 2.2;     // wysunięcie przed elewację, wysokość noska, wierzch przy ramie
/** Wierzch parapetu zewnętrznego przy rolecie: na nim staje opuszczony pancerz. */
export const OUTER_SILL = REST - 0.3;

// profil w płaszczyźnie (z, y) wyciągnięty wzdłuż x
const along = (shape, x, length) => new THREE.ExtrudeGeometry(shape, { depth: length, bevelEnabled: false, curveSegments: 10 }).rotateY(-Math.PI / 2).translate(x + length, 0, 0);

/** Zewnętrzny jak na zdjęciu: blacha w dekorze złoty dąb z zaokrąglonym noskiem i brązowe zaślepki po bokach. frame = zewnętrzne lico ramy. */
export function outerSill(len, frame, { oak, cap }) {
  const outline = (grow, r) => {              // wierzch ze spadkiem, zaokrąglenie, nosek
    const s = new THREE.Shape(), front = -OVER - grow, top = 0.9 + grow, foot = -DROP - grow;
    s.moveTo(frame, REST + grow); s.lineTo(front + r, top); s.quadraticCurveTo(front, top, front, top - r); s.lineTo(front, foot);
    return s;
  };
  const sheet = outline(0, 2.6);
  sheet.lineTo(-OVER + 1, -DROP); sheet.lineTo(-OVER + 1, 0); sheet.lineTo(frame, 0); sheet.closePath();
  const end = outline(0.9, 3.2);
  end.lineTo(-OVER + 1.8, -DROP - 0.9); end.lineTo(-OVER + 1.8, -1.4); end.lineTo(-0.1, -1.4); end.lineTo(-0.1, 0); end.lineTo(frame, 0); end.closePath();
  const back = new THREE.Shape([[frame - 1, 0], [frame, 0], [frame, REST + 1.6], [frame - 1, REST + 1.6]].map(p => new THREE.Vector2(...p)));   // zagięcie przy ramie
  return [[along(sheet, 1, len - 2), oak], [along(back, 1.6, len - 3.2), oak], [along(end, 0.05, 1.7), cap], [along(end, len - 1.75, 1.7), cap]].map(([g, m]) => {
    const mesh = new THREE.Mesh(g, m); mesh.castShadow = mesh.receiveShadow = true; return mesh;
  });
}

/** Wewnętrzny: płyta od samej ramy przez wnękę, za licem ściany szersza o 4 cm z każdej strony i wysunięta o 9 cm. */
export function innerSill(len, frame, wall, material) {
  const front = wall + 9, r = 1.2;
  const s = new THREE.Shape([[0, frame], [0, wall], [-4, wall], [-4, front - r], [-4 + r, front], [len + 4 - r, front], [len + 4, front - r], [len + 4, wall], [len, wall], [len, frame]].map(([x, z]) => new THREE.Vector2(x, -z)));
  const mesh = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 3, bevelEnabled: false }).rotateX(-Math.PI / 2), material);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}
