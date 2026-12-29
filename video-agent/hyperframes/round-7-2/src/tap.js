// The tap as tall as a house. The next film owns it (round 7.3, src/props.js): this is its code, unchanged, so that both films show the same thing.
import { THREE, PAL, E, seg, mix, clamp, mat, mesh, group, rbox, burst, shock } from "./lib.js";

const at = (x, y, z = 0) => ({ x, y, z });
export const WATER = "#CFC9E6"; // one calm, pale colour for everything wet

// ------------------------------------------------------------------ the tap
/** the shape of a drop, 1 wide and about 1.5 high, origin at its tip on top */
const dropGeo = () => { const P = []; for (let i = 0; i <= 34; i += 1) { const u = i / 34, a = u * Math.PI, y = -1.5 + 0.75 * (1 - Math.cos(a)); P.push(new THREE.Vector2(Math.max(0.0001, 0.5 * Math.sin(a) * Math.pow(Math.cos(a / 2), 0.62) * 1.32), y)); } return new THREE.LatheGeometry(P, 40); };
export const TAP = { mouth: 3.02, TOP: 4.55, big: 1.12 };
/**
 * A tap as tall as a house, white and soft, with a black cross handle. Origin on the floor, right below the spout; the body stands 2.05 to the right, TAP.TOP high.
 * Use: const tap = add(bigTap()); in update: tap.position.set(x, y, z); tap.userData.drip(T, [t1, t2]) = a drop as big as a car swells, hangs and LANDS at each second t
 *   drip(T, t, { floor: 0.4 })  lands at that height (on water, on a head) instead of on the floor
 *   hang(T, p, shiver)          one drop that stays up: p = how big (0 to 1), shiver = how much it trembles. After drip(), not together with it
 *   turn(a)                     the handle, in radians
 */
export function bigTap() {
  const white = mat.white({ roughness: 0.42 }), black = mat.black({ roughness: 0.45 }), g = new THREE.Group(), X = 2.05, tube = (pts, r, m = white, n = 60) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, "centripetal"), n, r, 28), m), cyl = (r0, r1, h, x, y, m = white) => mesh(new THREE.CylinderGeometry(r0, r1, h, 48), m, at(x, y, 0)), ring = (r, k, x, y, m = white) => { const q = mesh(new THREE.TorusGeometry(r, k, 14, 48), m, at(x, y, 0)); q.rotation.x = Math.PI / 2; return q; };
  // the foot, the body, the spout
  g.add(cyl(0.92, 1.0, 0.26, X, 0.13), ring(0.9, 0.12, X, 0.27), cyl(0.5, 0.6, 2.5, X, 1.45), ring(0.55, 0.13, X, 0.75), mesh(new THREE.SphereGeometry(0.72, 40, 28), white, at(X, 2.62, 0)), cyl(0.42, 0.5, 0.5, X, 3.3), ring(0.44, 0.1, X, 3.5));
  g.add(tube([[X, 2.62, 0], [1.45, 2.8, 0], [1.0, 3.35, 0], [0.5, 3.72, 0], [0.1, 3.62, 0], [0, 3.35, 0], [0, 3.1, 0]], 0.36), cyl(0.44, 0.44, 0.3, 0, 3.17), ring(0.4, 0.07, 0, 3.03), mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.02, 40), mat.flat("#8B7F92"), at(0, 3.01, 0)));
  // the handle leans to the lens, so that you see the cross
  const lean = group(), handle = group(), arm = (a) => { const q = group(mesh(new THREE.CylinderGeometry(0.115, 0.15, 0.62, 20), black, at(0, 0.42, 0)), mesh(new THREE.SphereGeometry(0.23, 24, 18), black, at(0, 0.78, 0))); q.rotation.set(Math.PI / 2, 0, a, "ZXY"); return q; };
  [0, 1, 2, 3].forEach((i) => { const q = arm(0); const h = group(q); h.rotation.y = Math.PI / 4 + (i * Math.PI) / 2; handle.add(h); });
  handle.add(mesh(new THREE.SphereGeometry(0.3, 28, 20), black), mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.1, 32), white, at(0, 0.29, 0))); lean.add(handle, mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.5, 24), black, at(0, -0.3, 0))); lean.position.set(X, 3.98, 0); lean.rotation.x = 0.62; g.add(lean);
  // the drop, its ring and its splash
  const wet = new THREE.MeshStandardMaterial({ color: WATER, roughness: 0.18, emissive: new THREE.Color("#EDE9FA"), emissiveIntensity: 0.22 }), drop = mesh(dropGeo(), wet), glint = mesh(new THREE.SphereGeometry(0.075, 16, 12), mat.flat("#FFFFFF"), at(-0.2, -0.95, 0.37)); glint.scale.set(0.8, 1.7, 0.5); glint.rotation.z = -0.25; drop.add(glint); g.add(drop);
  const waves = [0, 1].map(() => { const s = shock("#FFFFFF", { w: 0.07 }); g.add(s); return s; }), spray = burst(16, 8, { size: 0.2, speed: 4.6, up: 3.6, life: 0.8, colors: ["#EFEBFA", WATER] }); spray.geometry = new THREE.SphereGeometry(0.12, 12, 10); g.add(spray);
  const u = g.userData = { drop, wet, handle, X,
    /** where the tip of the drop is, for something that watches it */
    turn(a) { handle.rotation.y = a; },
    hang(T, p, shiver = 0) { drop.visible = p > 0.01; const s = TAP.big * p, q = shiver * Math.sin(T * 31); drop.position.set(0.02 * q, TAP.mouth + 0.12, 0); drop.scale.set(s * (1 + 0.05 * q), s * (1 + 0.14 * p - 0.05 * q), s * (1 + 0.05 * q)); waves[0].visible = waves[1].visible = spray.visible = false; },
    drip(T, t, { floor = 0, swell = 1.5, fall = 0.4 } = {}) {
      const all = [].concat(t), next = all.find((q) => q > T), last = [...all].reverse().find((q) => q <= T); u.hang(T, 0);
      if (next !== undefined) { const go = next - fall, p = seg(T, last === undefined ? go - swell : Math.max(last + 0.12, go - swell), go, E.io2); if (T < go) u.hang(T, p, 0.5 * p ** 6); else { const q = (T - go) / fall, s = TAP.big, k = 0.2 * Math.sin(Math.PI * q); drop.visible = true; drop.position.set(0, mix(TAP.mouth + 0.12, floor + s * 1.3, q * q), 0); drop.scale.set(s * (1 - k * 0.5), s * (1 + k), s * (1 - k * 0.5)); } }
      if (last !== undefined) { waves.forEach((w, i) => { w.position.y = floor + 0.03; w.userData.run(T, last + 0.16 * i, { dur: 1.1, from: 0.5, to: i ? 3.2 : 5.2, o: 0.9 }); }); spray.userData.run(T, last, [0, floor + 0.15, 0]); }
      if (last !== undefined && T - last < 0.14) { const q = (T - last) / 0.14, s = TAP.big; drop.visible = true; drop.position.set(0, floor + s * mix(1.3, 0.12, q), 0); drop.scale.set(s * mix(1, 2.3, q), s * mix(0.87, 0.08, q), s * mix(1, 2.3, q)); } // it bursts
      return clamp(next === undefined ? 0 : 1 - (next - T) / swell);
    } };
  u.turn(0); u.hang(0, 0); return g;
}
