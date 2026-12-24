// The series' own two seconds: two doors slam shut in front of the lens. Old AI on the black one, New AI on the lavender one.
import { THREE, PAL, E, SHIFT, pxAt, seg, mix, clamp, label, text3, group, mesh, mat, pop, ring, kf } from "./lib.js";
import * as O from "./objects.js";
import { at, CHANNEL, SERIES, ROUND } from "./script.js";

export function intro(scene, { cam }) {
  const root = new THREE.Group(); cam.add(root); const D = 10, k = pxAt(D), P = (x, y) => [(x - 540) / k, (1960 / 2 - SHIFT - y - 20) / k];
  const SLAM = at("stop") + 0.14, NAME = at("me1", 1), OPEN = at("me1", 2) - 0.03;
  const all = group(); root.add(all); all.position.z = -D; const door = (s, m) => { const g = group(mesh(new THREE.BoxGeometry(1.9, 6.4, 0.5), m, { x: s * 0.95, y: -0.42, z: -0.25 })); all.add(g); return g; }, L = door(-1, mat.flat(PAL.black)), R = door(1, mat.flat(PAL.lav));
  const a = text3("AI", mat.flat(PAL.white), { size: 0.66, depth: 0.1, bevel: 0.01, track: 0.02 }), b = text3("AI", mat.flat(PAL.black), { size: 0.66, depth: 0.1, bevel: 0.01, track: 0.02 }); a.position.set(-0.87, 0.44, 0.05); b.position.set(0.87, 0.44, 0.05); L.add(a); R.add(b);
  const vs = group(mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.12, 48).rotateX(Math.PI / 2), mat.flat(PAL.white)), mesh(new THREE.RingGeometry(0.3, 0.33, 60), mat.flat(PAL.black), { x: 0, y: 0, z: 0.061 })); const vt = text3("VS", mat.flat(PAL.black), { size: 0.21, depth: 0.03, bevel: 0 }); vt.position.z = 0.08; vs.add(vt); vs.position.set(0, 0.44, 0.3); all.add(vs);
  const tag = (s, h, y, o) => { const l = label(s, { h, ppu: 400, ...o }); l.position.set(0, y, 0.45); all.add(l); return l; }, round = tag("ROUND " + ROUND, 0.29, -0.22, { fill: PAL.white, ink: PAL.black, edge: PAL.black }), by = tag("BY CHATRIYAN", 0.2, -0.57), ch = tag(CHANNEL === SERIES ? "A DESIGN SERIES" : CHANNEL.toUpperCase(), 0.2, -0.57);
  const you = O.cursor(); all.add(you);
  return { root, from: SLAM - 0.2, to: OPEN + 0.5, jump: false, views: [], shakes: [], quick: [[SLAM - 0.16, SLAM + 0.02, 6], [OPEN, OPEN + 0.34, 5]],
    update(T) {
      const shut = seg(T, SLAM - 0.15, SLAM, E.in2), kick = T > SLAM ? 0.05 * Math.exp(-11 * (T - SLAM)) * Math.abs(Math.sin(22 * (T - SLAM))) : 0, open = seg(T, OPEN, OPEN + 0.36, E.in3), x = 1.75 * (1 - shut) + kick + 1.95 * open; L.position.x = -x; R.position.x = x;
      all.scale.setScalar(1 + 0.05 * seg(T, SLAM, OPEN) + 0.03 * Math.exp(-9 * Math.max(0, T - SLAM)) * (T > SLAM ? 1 : 0)); all.position.y = T > SLAM ? 0.05 * Math.exp(-10 * (T - SLAM)) * Math.cos(30 * (T - SLAM)) : 0;
      const stamp = (o, t) => { const p = seg(T, t - 0.1, t, E.in2); o.visible = p > 0; o.scale.setScalar(mix(1.9, 1, p) * (1 + (T > t ? -0.1 * Math.exp(-10 * (T - t)) * Math.cos(24 * (T - t)) : 0))); };
      stamp(a, SLAM + 0.24); stamp(b, SLAM + 0.68); vs.visible = T > SLAM + 0.36; vs.scale.setScalar(pop(T, SLAM + 0.4, OPEN - 0.02)); vs.rotation.z = (1 - seg(T, SLAM + 0.4, SLAM + 0.72, E.out3)) * -4 + ring(T, SLAM + 0.68, 0.2, 3, 6);
      round.scale.setScalar(pop(T, SLAM + 0.98, OPEN - 0.05)); ch.scale.setScalar(pop(T, SLAM + 1.22, NAME - 0.1)); by.scale.setScalar(pop(T, NAME, OPEN - 0.05));
      const u = pop(T, SLAM + 1.02, OPEN - 0.1); you.position.set(0.62, -0.08 + 0.24 * Math.abs(Math.sin((T - SLAM) * 5)) * Math.exp(-1.6 * Math.max(0, T - SLAM - 1.02)), 0.5); you.scale.setScalar(Math.max(0.001, 0.17 * u)); you.userData.pose(0, 0.14 * Math.sin(T * 6));
    },
  };
}
