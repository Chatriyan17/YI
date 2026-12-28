// The things only this round has. One rule: whatever is made up is a flat painted board with props behind it (the hotel, SYDNEY, the castle),
// whatever is true is solid (CANBERRA, the road to the real place).
import { THREE, PAL, E, seg, mix, clamp, hash, mat, mesh, group, rbox, extrude, decal, print, rr, em, cap, blob, text3, card } from "./lib.js";
import { robot } from "./objects.js";

export const at = (x, y, z = 0) => ({ x, y, z });
export const LAV = "#A083C2", INK = "#1D191E", WOOD = "#DDBF99", WOOD2 = "#C39F74", STONE = "#CFC6C4";

/** a star with five points as a flat outline, r = its outer radius */
export const starShape = (r, k = 0.48) => { const s = new THREE.Shape(); for (let i = 0; i < 10; i += 1) { const a = Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * k : r; if (i) s.lineTo(Math.cos(a) * q, Math.sin(a) * q); else s.moveTo(Math.cos(a) * q, Math.sin(a) * q); } s.closePath(); return s; };
export const star2 = (x, cx, cy, r, c) => { x.beginPath(); for (let i = 0; i < 10; i += 1) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.48 : r; x.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); } x.closePath(); x.fillStyle = x.strokeStyle = c; x.lineJoin = "round"; x.lineWidth = r * 0.16; x.fill(); x.stroke(); };

// ------------------------------------------------------------------ made up: painted boards
/** two wooden props behind a board. y = how high they hold it, z = how far back they stand */
export function props(xs, y, z, r = 0.09) { const m = mat.solid(WOOD2, { roughness: 0.9 }), g = new THREE.Group(), L = Math.hypot(y, z), a = Math.atan2(z, y); xs.forEach((x) => { const s = mesh(rbox(r * 2, L, r * 1.6, 0.03, 2), m, at(x, y / 2, -z / 2)); s.rotation.x = a; g.add(s, mesh(rbox(r * 2.2, r * 1.8, z, 0.03, 2), m, at(x, r, -z / 2)), mesh(rbox(r * 4, r * 2.4, r * 4, 0.04, 2), mat.black(), at(x, r * 1.2, -z))); }); return g; }

/** the hotel: a painted front, as thin as a board. White, HOTEL, five stars, three rows of windows, a black door, and in the middle one window that's
 *  really open: HOTEL.WIN, 1.1 wide, its middle 2.45 above the floor. Origin at the middle of its bottom edge, standing on the floor, its front at z = 0.
 *  fall(a) tips it over forwards by a radians (Math.PI / 2 = flat on its face, the raw wood is up); whoever stands at z = 2.3 comes out of the open window */
export const HOTEL = { w: 5.5, h: 5.4, d: 0.14, WIN: { y: 2.45, w: 1.1, h: 1.6 } };
export function hotel() {
  const { w, h, d, WIN } = HOTEL, s = new THREE.Shape(); [[-w / 2, 0], [w / 2, 0], [w / 2, h - 0.24], [w / 2 - 0.3, h - 0.24], [w / 2 - 0.3, h], [-w / 2 + 0.3, h], [-w / 2 + 0.3, h - 0.24], [-w / 2, h - 0.24]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath();
  const hole = new THREE.Path(), a = WIN.w / 2, b0 = WIN.y - WIN.h / 2, b1 = WIN.y + WIN.h / 2; hole.moveTo(-a, b0); hole.lineTo(-a, b1); hole.lineTo(a, b1); hole.lineTo(a, b0); hole.closePath(); s.holes.push(hole);
  const board = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }).translate(0, 0, -d), mat.solid(WOOD, { roughness: 0.9 }));
  const front = decal(w, h, (x) => {
    const Y = (y) => h - y, L = (c, k, pts) => { x.strokeStyle = c; x.lineWidth = k; x.beginPath(); pts.forEach(([p, q], i) => (i ? x.lineTo(p + w / 2, Y(q)) : x.moveTo(p + w / 2, Y(q)))); x.stroke(); }, B = (c, p, q, W, H, r = 0) => { x.fillStyle = c; rr(x, p + w / 2 - W / 2, Y(q + H), W, H, r); x.fill(); };
    x.fillStyle = "#FCFAFB"; x.beginPath(); x.rect(0, Y(h - 0.24), w, h - 0.24); x.rect(w / 2 - a, Y(b1), 2 * a, WIN.h); x.fill("evenodd"); x.fillRect(0.3, 0, w - 0.6, 0.25);
    print(x, "HOTEL", w / 2, Y(4.27), 0.86, { set: "head", color: PAL.black, track: 0.05 }); for (let i = 0; i < 5; i += 1) star2(x, w / 2 + (i - 2) * 0.56, Y(3.87), 0.215, LAV);
    B("#DCD2D8", 0, 3.4, w, 0.09); B(PAL.black, 0, 3.48, w, 0.05); B("#DCD2D8", 0, 0, w, 0.16);
    // the painted windows: a frame, a pane with a curtain, a sill, and a painted shadow that never moves
    [2.42, 1.33, 0.36].forEach((y, r) => [-2.08, -1.12, 1.12, 2.08].forEach((c, i) => { const W = 0.7, H = r === 2 ? 0.7 : 0.8; B("#D3C8CF", c + 0.05, y - 0.06, W + 0.06, H + 0.03, 0.04); B(PAL.black, c, y, W, H, 0.05); B("#CDBBDF", c, y + 0.07, W - 0.14, H - 0.14, 0.02); x.fillStyle = "#F3EFF2"; [-1, 1].forEach((q) => { const e = c + w / 2 + q * (W / 2 - 0.07); x.beginPath(); x.moveTo(e, Y(y + H - 0.07)); x.lineTo(c + w / 2 + q * 0.03, Y(y + H - 0.07)); x.quadraticCurveTo(c + w / 2 + q * 0.12, Y(y + H * 0.45), e, Y(y + H * 0.3)); x.closePath(); x.fill(); }); B(PAL.black, c, y + 0.07, 0.05, H - 0.14); B(PAL.white, c, y - 0.1, W + 0.16, 0.1, 0.02); L(PAL.black, 0.025, [[c - W / 2 - 0.08, y - 0.1], [c + W / 2 + 0.08, y - 0.1]]); }));
    // the open window: a black frame and lavender shutters, folded back
    x.fillStyle = PAL.black; x.beginPath(); x.rect(w / 2 - a - 0.08, Y(b1 + 0.08), 2 * a + 0.16, WIN.h + 0.16); x.rect(w / 2 - a, Y(b1), 2 * a, WIN.h); x.fill("evenodd");
    // the door
    B(PAL.black, 0, 0, 0.96, 1.22, 0.05); B("#3A333B", 0, 0.68, 0.6, 0.38, 0.03); B("#3A333B", 0, 0.14, 0.6, 0.38, 0.03); B(PAL.white, 0.36, 0.54, 0.09, 0.09, 0.05);
    B(PAL.black, 0, 1.3, 1.5, 0.12, 0.02);
  }, { ppu: 190 }); front.position.set(0, h / 2, 0.006); front.material.depthWrite = false; front.renderOrder = 3;
  // behind it: battens, two props, and a note from the painter
  const wood = mat.solid(WOOD2, { roughness: 0.9 }), back = group(...[0.62, 3.62, 4.9].map((y) => mesh(rbox(w - 0.3, 0.2, 0.12, 0.03, 2), wood, at(0, y, -d - 0.05))), ...[-1.22, 1.22].map((x) => mesh(rbox(0.2, h - 0.5, 0.1, 0.03, 2), wood, at(x, h / 2 - 0.05, -d - 0.04))), (() => { const q = props([-1.95, 1.95], 3.3, 1.55); q.position.z = -d - 0.1; return q; })());
  const wet = group(mesh(rbox(1.9, 0.72, 0.06, 0.03, 2), mat.white(), at(0, 0, 0)), decal(1.8, 0.64, (x, A, B) => { x.strokeStyle = "#A5443D"; x.lineWidth = 0.05; x.strokeRect(0.05, 0.05, A - 0.1, B - 0.1); print(x, "WET PAINT", A / 2, B / 2 + 0.11, 0.21, { set: "head", color: "#A5443D" }); }, { ppu: 200 })); wet.children[1].position.z = 0.04; wet.rotation.set(0, Math.PI, 0); wet.position.set(0, 4.26, -d - 0.13);
  // seen from behind and lying on its face, what is up on the front is near the lens: the note is turned so that it can be read then
  wet.rotation.set(0, Math.PI, Math.PI); wet.rotation.z += 0.06; back.add(wet);
  const tip = group(board, front, back), g = group(tip); g.userData = { tip, wet, fall(q) { tip.rotation.x = q; front.material.color.setScalar(1 - 0.45 * clamp(q / 1.57)); } }; return g;
}
