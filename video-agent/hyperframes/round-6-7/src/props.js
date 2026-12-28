// The things of this round: the square wheel (post 25 ends on it, so it's the same code there), the plate that tips, the signs, the chairs, the parcel, the cup.
import { THREE, PAL, E, seg, mix, clamp, mat, mesh, group, rbox, roundRect, extrude, decal, print, rr, em, cap, card, text3 } from "./lib.js";
const P = (x, y, z = 0) => ({ x, y, z });

// ------------------------------------------------------------------ the star
export const WOOD = "#E3C49C", WOOD2 = "#CFA978";
/** THE SQUARE WHEEL: a black tyre, a light wooden rim, four thick spokes and a white hub, and all of it is square. S = its height (you are about 1 high),
 *  D = how thick it is. Origin at the middle of its bottom edge, standing on one flat side, its face to the lens. userData: S, D, R (the corner), and
 *  turn = the wheel itself: turn it by its middle, turn.rotation.z, or let rolling() below do it. Needs only lib.js */
export function squareWheel(S = 3.4, D = S * 0.27) {
  const R = S * 0.13, hole = (s, path) => { s.holes.push(new THREE.Path(path)); return s; }, circle = (r) => Array.from({ length: 49 }, (_, i) => new THREE.Vector2(r * Math.cos((-i / 48) * Math.PI * 2), r * Math.sin((-i / 48) * Math.PI * 2)));
  const wood = mat.solid(WOOD, { roughness: 0.8 }), dark = mat.solid(WOOD2, { roughness: 0.85 }), black = mat.black(), white = mat.white(), turn = new THREE.Group(), add = (geo, m, p) => { const o = mesh(geo, m, p); turn.add(o); return o; }, disc = (r, d) => new THREE.CylinderGeometry(r, r, d, 48).rotateX(Math.PI / 2);
  add(extrude(hole(roundRect(S, S, R), roundRect(S * 0.79, S * 0.79, S * 0.07).getPoints(10).reverse()), { depth: D, bevel: S * 0.022, seg: 4, curve: 12, crease: 0.6 }), black);
  // the rim is square outside and round inside, so it's a wheel and not a window
  add(extrude(hole(roundRect(S * 0.8, S * 0.8, S * 0.072), circle(S * 0.325)), { depth: D * 0.84, bevel: S * 0.015, seg: 3, curve: 10, crease: 0.6 }), wood);
  for (let i = 0; i < 4; i += 1) { // four spokes, each held by two dark pegs, and a pale nut on the hub between them
    const q = group(mesh(rbox(S * 0.115, S * 0.27, D * 0.56, S * 0.03, 4), wood, P(0, S * 0.215, 0)), ...[-1, 1].map((z) => mesh(disc(S * 0.022, 0.05), dark, P(0, S * 0.385, z * D * 0.42)))); q.rotation.z = Math.PI / 4 + (i * Math.PI) / 2; turn.add(q);
    [-1, 1].forEach((z) => { const a = (i * Math.PI) / 2; add(new THREE.CylinderGeometry(S * 0.017, S * 0.017, D * 0.06, 6).rotateX(Math.PI / 2), black, P(Math.cos(a) * S * 0.092, Math.sin(a) * S * 0.092, z * D * 0.5)); });
  }
  add(disc(S * 0.128, D * 0.98), white); [-1, 1].forEach((z) => { const o = add(new THREE.TorusGeometry(S * 0.12, S * 0.012, 10, 48), white, P(0, 0, z * D * 0.485)); o.renderOrder = 0; }); add(disc(S * 0.052, D * 1.16), black);
  // the tread: grooves across the tyre, so you see it turn
  const cut = mat.solid("#4A434C", { roughness: 0.7 }); for (let i = 0; i < 4; i += 1) for (let k = -2; k <= 2; k += 1) { const m = mesh(rbox(S * 0.035, S * 0.012, D * 0.8, S * 0.005, 2), cut); const h = group(m); m.position.set(k * S * 0.145, S * 0.4995, 0); h.rotation.z = (i * Math.PI) / 2; turn.add(h); }
  turn.position.y = S / 2; const g = group(turn); g.userData = { S, D, R, turn }; return g;
}
/** where a square wheel is after q quarter turns to the right (any number, 1.5 = on its corner): { x, y, a } = how far its middle has come, how high its middle is,
 *  and its angle. It really rolls over its soft corner, so nothing slides and nothing sinks into the floor */
export function rolling(q, S, R = S * 0.13) {
  const n = Math.floor(q), f = (q - n) * Math.PI / 2, a = S / 2 - R, step = 2 * a + (R * Math.PI) / 2, c = Math.cos(f), s = Math.sin(f);
  return { x: n * step + a + R * f + (-a * c + a * s), y: R + a * s + a * c, a: -q * Math.PI / 2, step };
}
/** puts the wheel there: x0 = where its middle was at q = 0 */
export const rollTo = (w, q, x0 = 0, y0 = 0) => { const { S, R, turn } = w.userData, r = rolling(q, S, R); w.position.x = x0 + r.x; w.position.y = y0; turn.position.y = r.y; turn.rotation.z = r.a; return r; };
/** quarter turns by the clock: falls = [[starts to lift, lands, +1 or -1], ...]. Slow up to the corner, fast down, a tiny bounce back when it lands */
export const tumble = (T, falls, q0 = 0) => falls.reduce((q, [a, b, d = 1]) => { const p = clamp((T - a) / (b - a)), x = T - b; return q + d * (p < 1 ? (p < 0.62 ? 0.5 * E.io2(clamp(p / 0.62) * 0.5) * 2 * 0.98 : mix(0.49, 1, ((p - 0.62) / 0.38) ** 2)) : 1 - (x < 0.2 ? 0.035 * Math.sin((Math.PI * x) / 0.2) : 0)); }, q0);
