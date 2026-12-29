// The star of the next film: the box with the rocket. Taken over exactly from the next film (its src/props.js), so that both films show the same thing.
import { THREE, PAL, mat, mesh, group, rbox, extrude, roundRect, decal, print, em, cap, blob } from "./lib.js";

const at = (x, y, z = 0) => ({ x, y, z });
// ------------------------------------------------------------------ the box with the rocket: shared with post 33 (its last picture)
export const BOX = { w: 4.8, d: 2.9, floor: 0.42, h: 2.35, lid: 0.5, TOP: 3.27, tail: -2.55, ry: 4.05 };
/** The box: clean and white, as big as a car, × 1,000 on its side, a brick rocket strapped to its back. It drives to the right (+x), its number looks at +z.
 *  Origin on the floor under its middle; 4.8 wide, 2.9 deep, 4.9 high with the rocket; the flame comes out on the left, 2.5 behind its middle.
 *  const b = rocketBox(), u = b.userData;  u.fire(p, T) = the flame, 0 to 1 (more = longer);  u.open(p) = the lid, 0 shut, 1 wide open to the back, the rocket goes with it;
 *  u.roll(x) turns the wheels for x units of way. { n: "× 1,001" } = another number, { n: "" } = no print, { back: null } = without the rocket */
let boxGeo;
export function rocketBox({ n = "× 1,000", back = "rocket" } = {}) {
  const { w, d, floor, h, lid, TOP, ry } = BOX, white = mat.white({ color: "#FBF8FA", roughness: 0.6 }), black = mat.black({ roughness: 0.5 }), t = 0.16;
  if (!boxGeo) {
    const ring = roundRect(w, d, 0.36); ring.holes.push(roundRect(w - 2 * t, d - 2 * t, 0.24));
    const top = roundRect(w + 0.16, d + 0.16, 0.42), flat = (s, o) => extrude(s, o).rotateX(-Math.PI / 2);
    boxGeo = { wall: flat(ring, { depth: h, bevel: 0.05, seg: 3, curve: 12 }), floor: flat(roundRect(w - 0.1, d - 0.1, 0.3), { depth: 0.52, bevel: 0.05, seg: 2 }), lid: flat(top, { depth: lid, bevel: 0.11, seg: 5, curve: 12 }), wheel: new THREE.CylinderGeometry(0.4, 0.4, 0.34, 36).rotateX(Math.PI / 2), hub: new THREE.CylinderGeometry(0.2, 0.2, 0.36, 24).rotateX(Math.PI / 2), dot: new THREE.CylinderGeometry(0.05, 0.05, 0.38, 10).rotateX(Math.PI / 2) };
  }
  const body = group(mesh(boxGeo.wall, white, at(0, floor + h / 2)), mesh(boxGeo.floor, white, at(0, floor + 0.28)));
  const wheels = [[-1.5, 1.22], [1.5, 1.22], [-1.5, -1.22], [1.5, -1.22]].map(([x, z]) => { const q = group(mesh(boxGeo.wheel, black), mesh(boxGeo.hub, white), ...[0, 1, 2].map((i) => mesh(boxGeo.dot, black, at(0.11 * Math.cos(i * 2.094), 0.11 * Math.sin(i * 2.094))))); q.position.set(x, 0.4, z); body.add(q); return q; });
  let face; if (n) { const s = 0.86, W = em(n, "head", 0) * s / cap("head") + 0.2; face = decal(W, 1.5, (x, a, b) => print(x, n, a / 2, b / 2 + s / 2 - 0.05, s, { set: "head", color: PAL.black }), { ppu: 190 }); face.position.set(0, floor + h / 2 - 0.02, d / 2 + 0.012); face.renderOrder = 3; body.add(face); }
  // the lid turns on its back edge, and the rocket rides on it
  const hinge = new THREE.Group(); hinge.position.set(0, floor + h, -d / 2 - 0.02); body.add(hinge); hinge.add(mesh(boxGeo.lid, white, at(0, lid / 2, d / 2 + 0.02)), mesh(rbox(w - 0.46, 0.1, d - 0.46, 0.05, 2), white, at(0, -0.01, d / 2 + 0.02)));
  const u = {}, load = new THREE.Group(); load.position.set(0, ry - floor - h, d / 2 + 0.02); hinge.add(load);
  if (back === "rocket") { const r = rocket(); load.add(r); u.fire = r.userData.fire; u.rocket = r; const sh = blob(4.4, 2.3, 0.4); sh.position.set(-0.1, lid + 0.012, d / 2 + 0.05); sh.material.polygonOffset = false; hinge.add(sh); u.lidShadow = sh; } else u.fire = () => {};
  const g = group(body); g.userData = { ...u, body, face, load, hinge, wheels, open(p) { hinge.rotation.x = -1.78 * p; if (u.lidShadow) u.lidShadow.visible = p < 0.3; }, roll(x) { wheels.forEach((q) => { q.rotation.z = -x / 0.4; }); } };
  g.userData.fire(0, 0); return g;
}
/** the rocket alone, lying on its side: its nose points to +x, the flame comes out at x = -2.3. Origin in its middle, 4.9 long. fire(p, T) */
export function rocket() {
  const V = (...p) => p.map(([x, y]) => new THREE.Vector2(x, y)), turn = (pts, m, s = 48) => mesh(new THREE.LatheGeometry(new THREE.SplineCurve(V(...pts)).getPoints(40), s).rotateZ(-Math.PI / 2), m), brick = mat.brick({ roughness: 0.45 }), white = mat.white(), black = mat.black({ roughness: 0.5 });
  const g = group(turn([[0.5, -2.0], [0.68, -1.4], [0.76, -0.4], [0.72, 0.7], [0.54, 1.62], [0.36, 2.18], [0.2, 2.4], [0.0001, 2.48]], brick)), end = mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.04, 40).rotateZ(Math.PI / 2), black, at(-2.0, 0)); g.add(end);
  g.add(mesh(new THREE.CylinderGeometry(0.4, 0.58, 0.42, 40, 1, true).rotateZ(-Math.PI / 2), mat.black({ side: THREE.DoubleSide, roughness: 0.5 }), at(-2.18, 0)), mesh(new THREE.TorusGeometry(0.58, 0.06, 10, 40).rotateY(Math.PI / 2), black, at(-2.38, 0)));
  // four fins, a window, and the two straps that hold it down
  const f = new THREE.Shape(); f.moveTo(0.1, 0.5); f.quadraticCurveTo(-0.55, 0.75, -0.95, 1.32); f.quadraticCurveTo(-1.12, 1.36, -1.14, 1.16); f.lineTo(-1.06, 0.4); f.closePath(); const fin = extrude(f, { depth: 0.18, bevel: 0.07, seg: 4, offset: false });
  [0.62, 2.2, -0.62, -2.2].forEach((a) => { const q = group(mesh(fin, brick, at(-0.95, -0.02))); q.rotation.x = a; g.add(q); });
  const pane = group(mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.12, 36).rotateX(Math.PI / 2), white), mesh(new THREE.TorusGeometry(0.3, 0.07, 12, 40), black, at(0, 0, 0.04))); pane.position.set(1.05, 0.06, 0.66); pane.rotation.y = 0.2; g.add(pane);
  [[-0.55, 0.795], [0.45, 0.775]].forEach(([x, r]) => { g.add(mesh(new THREE.CylinderGeometry(r, r, 0.3, 56).rotateZ(Math.PI / 2), black, at(x, 0)), mesh(rbox(0.34, 0.6, 1.5, 0.06, 3), black, at(x, -0.52))); const k = mesh(rbox(0.46, 0.3, 0.12, 0.05, 3), white, at(x, -0.02, r)); g.add(k); });
  // the flame: three soft drops, one in the other; it breathes, it doesn't flicker
  const drop = (r, l, c, o = 1) => { const m = mesh(new THREE.LatheGeometry(new THREE.SplineCurve(V([0.0001, 0], [0.62 * r, 0.05], [r, 0.22 * l], [0.62 * r, 0.6 * l], [0.0001, l])).getPoints(26), 28).rotateZ(Math.PI / 2), mat.flat(c, { transparent: true, opacity: o, depthWrite: false })); return m; };
  const fl = [drop(0.62, 2.7, "#C4604E"), drop(0.44, 1.9, "#E9A56F"), drop(0.27, 1.15, "#FFF3E0")], fire = group(...fl); fire.position.x = -2.3; g.add(fire); fl.forEach((m, i) => { m.renderOrder = 4 + i; });
  g.userData = { flame: fire, fire(p, T = 0) { fire.visible = p > 0.01; if (!fire.visible) return; const v = 1 + 0.09 * Math.sin(T * 27) + 0.06 * Math.sin(T * 41 + 1); fl.forEach((m, i) => m.scale.set(p * (v + 0.05 * i * Math.sin(T * 33 + i)), Math.min(1.25, 0.35 + 0.75 * p), Math.min(1.25, 0.35 + 0.75 * p))); } };
  return g;
}

