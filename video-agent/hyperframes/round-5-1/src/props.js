// Things made for this round: the bill, the tin robot, the stopwatch, the iron weights, the balance and the staircase itself.
import { THREE, PAL, E, seg, mix, clamp, mat, mesh, group, rbox, extrude, text3, decal, print, rr, em, cap } from "./lib.js";
import * as O from "./objects.js";

const at = (x, y, z = 0) => ({ x, y, z });
const TIN = "#B5ABA8";

// ------------------------------------------------------------------ the staircase
/** X, Z: where it stands. Every step is H high and D deep; its left edge moves in a little, the right edge is common */
export const ST = { X: 100, Z: -82, H: 1.4, D: 1.9, R: 3.4, L: (i) => -4.2 + 0.25 * i, F: (i) => 2.6 - 1.9 * i, NAMES: ["SERVICE", "WORK", "AI", "DESIGN"] };
/** a place on step i (0 to 3), or on the floor in front of it (-1): x from the middle, back from the step's front edge */
export const on = (i, x, back = 0.95) => [ST.X + x, ST.H * (i + 1), ST.Z + (i < 0 ? 2.6 + 1.9 : ST.F(i)) - back];
const FLOOR = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.004), UNLIT = "#DCC8B0", UNINK = "#C2AB91";
/** step i: 1 and 2 are Old AI's black, 3 is New AI's lavender, 4 is white with your brick on it. rise(p) lifts it out of the floor, 0 to 1;
 *  lit(k) = 0 dark like the sand, 1 in its own colours. The parts below the floor aren't drawn */
export function step(i) {
  const top = ST.H * (i + 1), l = ST.L(i), w = ST.R - l, skin = ["#1D191E", "#1D191E", "#A083C2", "#F3EFF2"][i], ink = ["#FFFFFF", "#FFFFFF", "#0B090B", "#0B090B"][i], num = ["#FFFFFF", "#FFFFFF", "#0B090B", "#A5443D"][i], cut = { clippingPlanes: [FLOOR] };
  const m = mat.solid(skin, { roughness: 0.66, ...cut }), a = mat.flat(num, cut), b = mat.flat(ink, cut), g = group(mesh(rbox(w, top + 0.3, ST.D + 0.12, 0.1, 4), m, at((l + ST.R) / 2, top / 2 - 0.15, -ST.D / 2)));
  const n = text3(String(i + 1), a, { size: 0.94, depth: 0.16, bevel: 0.02 }), t = text3(ST.NAMES[i], b, { size: 0.62, depth: 0.12, bevel: 0.015, track: 0.03 }); n.position.set(l + 0.72, top - 0.7, 0.1); t.position.set(l + 1.35 + t.userData.width / 2, top - 0.7 - 0.16, 0.1); g.add(n, t);
  g.position.set(ST.X, 0, ST.Z + ST.F(i)); g.userData = { top, end: l + 1.35 + t.userData.width, rise(p) { g.visible = p > 0.001; g.position.y = -(top + 0.25) * (1 - p); }, lit(k) { m.color.set(UNLIT).lerp(C.set(skin), k); a.color.set(UNINK).lerp(C.set(num), k); b.color.set(UNINK).lerp(C.set(ink), k); }, n, t };
  return g;
}
const C = new THREE.Color();

// ------------------------------------------------------------------ the electricity bill
const bolt = (x, cx, cy, s, c) => { x.beginPath(); [[0.12, -0.5], [-0.3, 0.08], [-0.04, 0.08], [-0.12, 0.5], [0.3, -0.1], [0.04, -0.1]].forEach(([a, b], i) => (i ? x.lineTo(cx + a * s, cy + b * s) : x.moveTo(cx + a * s, cy + b * s))); x.closePath(); x.fillStyle = c; x.fill(); };
export const BILL = { w: 3.6, h: 4.6 };
function drawBill(x, w, h) {
  x.fillStyle = PAL.white; x.fillRect(0, 0, w, h); x.fillStyle = PAL.black; x.fillRect(0, 0, w, 1.12); bolt(x, 0.52, 0.56, 0.8, PAL.white);
  print(x, "ELECTRICITY", 0.95, 0.52, 0.27, { set: "head", align: "left" }); print(x, "BILL", 0.95, 0.92, 0.27, { set: "head", align: "left" });
  const field = (y, name, value) => { print(x, name, 0.3, y, 0.15, { color: PAL.grey, align: "left" }); rr(x, 0.3, y + 0.14, w - 0.6, 0.66, 0.1); x.fillStyle = "#EFE9EE"; x.fill(); print(x, value, 0.46, y + 0.6, 0.28, { set: "head", align: "left", color: PAL.black }); };
  field(1.5, "PAY BEFORE", "15 FEB"); field(2.62, "NUMBER", "4082 7719"); [0.8, 0.55, 0.66].forEach((k, i) => { rr(x, 0.3, 3.7 + i * 0.25, (w - 0.6) * k, 0.12, 0.06); x.fillStyle = "#D9D0D6"; x.fill(); });
}
/** it folds up like a paper fan: fold(0) = open, fold(1) = flat on the floor. Origin at the bottom edge, middle; scan(k) = a line of light, 0 to 1 (off outside) */
export function bill(n = 6) {
  const { w, h } = BILL, s = h / n, back = mat.solid("#1D191E"), all = Array.from({ length: n }, (_, i) => { const p = group(mesh(rbox(w + 0.16, s + (i === 0 || i === n - 1 ? 0.08 : 0.012), 0.07, 0.02, 1), back, at(0, -s / 2 + (i === 0 ? 0.034 : i === n - 1 ? -0.034 : 0), 0)), decal(w, s, (x) => { x.translate(0, -i * s); drawBill(x, w, h); }, { ppu: 190 })); p.children[1].position.set(0, -s / 2, 0.042); return p; }), g = group(...all);
  const beam = group(mesh(new THREE.PlaneGeometry(w + 0.5, 0.11), mat.flat(PAL.lav)), mesh(new THREE.PlaneGeometry(w, 0.8), new THREE.MeshBasicMaterial({ color: PAL.lav, transparent: true, opacity: 0.3, depthWrite: false }), at(0, 0.4, -0.01))); beam.position.z = 0.09; beam.renderOrder = 8; g.add(beam);
  g.userData = { fold(p) { const a = p * 1.5, c = Math.cos(a) * s; let y = c * n, z = 0; all.forEach((q, i) => { const d = i % 2 ? -1 : 1; q.position.set(0, y, z); q.rotation.x = -d * a; y -= c; z += d * Math.sin(a) * s; }); }, scan(k) { beam.visible = k > 0 && k < 1; beam.position.y = h * (1 - k); } };
  g.userData.fold(0); g.userData.scan(-1); return g;
}
/** the folded bill as a baton, with the goal on its flag. Origin at its foot */
export function baton() {
  const g = new THREE.Group(), b = mat.black(), c = (y, h, r, m) => g.add(mesh(new THREE.CylinderGeometry(r, r, h, 28), m, at(0, y, 0))); c(0.95, 1.9, 0.12, mat.white()); c(0.1, 0.2, 0.15, b); c(0.75, 0.1, 0.135, b); c(1.92, 0.16, 0.15, b);
  const f = group(mesh(rbox(1.9, 0.78, 0.07, 0.04, 2), mat.brick()), decal(1.8, 0.7, (x, w, h) => print(x, "BILL PAID", w / 2, h / 2 + 0.12, 0.24, { set: "head" }), { ppu: 230 })); f.children[1].position.z = 0.045; f.children.forEach((q) => { q.position.x = 1.02; }); f.position.y = 1.42; g.add(f);
  g.userData = { wave(T) { f.rotation.y = 0.16 * Math.sin(T * 3.1); f.rotation.z = 0.03 * Math.sin(T * 4.3); } }; return g;
}

// ------------------------------------------------------------------ the ideas of the first ten seconds
/** a wind-up tin robot made of simple solids, with no face. Origin at its feet, 2.95 high */
export function robot() {
  const tin = mat.solid(TIN, { roughness: 0.5 }), k = mat.black(), w = mat.white(), g = new THREE.Group(), add = (geo, m, x, y, z = 0) => { const q = mesh(geo, m, at(x, y, z)); g.add(q); return q; };
  [-0.36, 0.36].forEach((x) => { add(rbox(0.5, 0.26, 0.8, 0.09, 3), k, x, 0.13, 0.08); add(new THREE.CylinderGeometry(0.15, 0.15, 0.5, 18), w, x, 0.45); });
  add(rbox(1.5, 1.25, 0.95, 0.14, 4), tin, 0, 1.25); add(new THREE.CylinderGeometry(0.17, 0.17, 0.2, 18), k, 0, 1.95); add(rbox(1.08, 0.74, 0.82, 0.14, 4), tin, 0, 2.38); add(rbox(0.82, 0.2, 0.1, 0.05, 2), k, 0, 2.4, 0.39);
  add(new THREE.CylinderGeometry(0.035, 0.035, 0.34, 10), k, 0, 2.9); add(new THREE.SphereGeometry(0.1, 16, 12), mat.brick(), 0, 3.08);
  add(new THREE.CylinderGeometry(0.33, 0.33, 0.08, 32).rotateX(Math.PI / 2), w, -0.3, 1.32, 0.49); const nd = add(new THREE.BoxGeometry(0.05, 0.26, 0.03), mat.brick(), -0.3, 1.38, 0.55); nd.rotation.z = -0.6; [0, 1].forEach((i) => add(new THREE.SphereGeometry(0.09, 14, 10), k, 0.42, 1.5 - i * 0.32, 0.47));
  [-1, 1].forEach((s) => { const a = add(new THREE.CapsuleGeometry(0.13, 0.7, 4, 14), w, s * 0.95, 1.3); a.rotation.z = s * 0.24; add(new THREE.SphereGeometry(0.2, 16, 12), k, s * 1.08, 0.85); });
  return g;
}
/** an empty speech bubble as a thick thing with three dots. Origin at the tip of its tail; arm(p) raises its hand */
export function chat() {
  const s = new THREE.Shape(), w = 2.1, h = 1.3, r = 0.42, y = 0.42, x = -w / 2 + 0.25; s.moveTo(0, 0); s.lineTo(0.42, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); s.lineTo(-0.12, y); s.closePath();
  const g = group(mesh(extrude(s, { depth: 0.55, bevel: 0.07, seg: 3 }), mat.lav()), ...[-0.5, 0, 0.5].map((d) => mesh(new THREE.SphereGeometry(0.15, 18, 12), mat.black(), at(x + w / 2 + d, y + h / 2, 0.27)))), arm = group(mesh(new THREE.CapsuleGeometry(0.08, 0.8, 4, 12), mat.black(), at(0, 0.42, 0)), mesh(new THREE.SphereGeometry(0.2, 18, 14), mat.white(), at(0, 0.98, 0)));
  arm.position.set(x + w - 0.3, y + h - 0.15, 0); g.add(arm); g.userData = { arm(p, T = 0) { arm.visible = p > 0.01; arm.scale.setScalar(Math.max(0.01, p)); arm.rotation.z = -0.25 + 0.28 * Math.sin(T * 8) * p; } }; g.userData.arm(0); return g;
}
/** the third idea: the robot with the bubble on its head */
export function both() { const r = robot(), c = chat(); c.scale.setScalar(0.95); c.position.set(-0.1, 2.98, 0.02); return group(r, c); }
/** a stopwatch that counts ten seconds down. left(s) turns the hand and sets the number. Origin in the middle, radius 1 */
export function stopwatch() {
  const cyl = (r, d, m, z = 0) => mesh(new THREE.CylinderGeometry(r, r, d, 56).rotateX(Math.PI / 2), m, at(0, 0, z)), g = group(cyl(1, 0.36, mat.black()), cyl(0.86, 0.06, mat.white(), 0.17), mesh(rbox(0.3, 0.34, 0.26, 0.07, 2), mat.black(), at(0, 1.12, 0)), mesh(rbox(0.5, 0.2, 0.3, 0.08, 2), mat.brick(), at(0, 1.33, 0)));
  const ticks = decal(1.7, 1.7, (x) => { x.translate(0.85, 0.85); x.strokeStyle = PAL.black; x.lineCap = "round"; for (let i = 0; i < 10; i += 1) { const a = (i / 10) * Math.PI * 2; x.lineWidth = 0.05; x.beginPath(); x.moveTo(Math.sin(a) * 0.67, -Math.cos(a) * 0.67); x.lineTo(Math.sin(a) * 0.77, -Math.cos(a) * 0.77); x.stroke(); } }, { ppu: 200 }), nums = Array.from({ length: 11 }, (_, i) => decal(1.1, 0.9, (x) => print(x, String(i), 0.55, 0.72, 0.52, { set: "head", color: PAL.black }), { ppu: 200 })), hand = group(mesh(rbox(0.07, 0.24, 0.05, 0.02, 2), mat.brick(), at(0, 0.66, 0))); ticks.position.z = 0.205; hand.position.z = 0.24; nums.forEach((d) => { d.position.z = 0.215; g.add(d); }); g.add(ticks, hand);
  g.userData = { left(s) { const n = clamp(Math.ceil(s - 1e-6), 0, 10); nums.forEach((d, i) => { d.visible = i === n; }); hand.rotation.z = (-(10 - s) / 10) * Math.PI * 2; } }; g.userData.left(10); return g;
}
/** one screw. Origin in the middle */
export function screw() { const m = mat.solid(TIN, { roughness: 0.45 }), g = group(mesh(new THREE.CylinderGeometry(0.3, 0.24, 0.2, 28), m, at(0, 0.5, 0)), mesh(new THREE.BoxGeometry(0.42, 0.06, 0.08), mat.black(), at(0, 0.6, 0)), mesh(new THREE.CylinderGeometry(0.12, 0.06, 0.95, 18), m, at(0, -0.05, 0))); for (let i = 0; i < 5; i += 1) { const t = mesh(new THREE.TorusGeometry(0.13 - i * 0.011, 0.028, 8, 22), mat.black(), at(0, 0.28 - i * 0.16, 0)); t.rotation.x = Math.PI / 2 + 0.2; g.add(t); } return g; }

// ------------------------------------------------------------------ the work
/** an iron weight with a ring on top. Origin at the bottom; w wide, h high without the ring */
export function weight(lines, { w = 1.75, h = 1.2, m = mat.black({ roughness: 0.48 }), ink = PAL.white } = {}) {
  const s = new THREE.Shape(), a = w / 2, b = a * 0.8, d = w * 0.52; s.moveTo(-a, 0); s.lineTo(a, 0); s.lineTo(b, h); s.lineTo(-b, h); s.closePath(); const body = mesh(extrude(s, { depth: d, bevel: 0.07, seg: 4 }), m), R = w * 0.15, r = mesh(new THREE.TorusGeometry(R, R * 0.32, 14, 36), m, at(0, h + R * 0.75, 0)), neck = mesh(rbox(R * 1.5, 0.16, R * 1.3, 0.05, 2), m, at(0, h + 0.03, 0));
  const k = Math.min(0.24, ...lines.map((t) => (cap("head") * (b * 2 - 0.18)) / em(t, "head"))), gap = k * 1.55, f = decal(w, h, (x) => lines.forEach((t, i) => print(x, t, w / 2, h / 2 + k / 2 + 0.04 + (i - (lines.length - 1) / 2) * gap, k, { set: "head", color: ink })), { ppu: 230 }); f.position.set(0, h / 2, d / 2 + 0.012); f.renderOrder = 6;
  const g = group(body, r, neck, f); g.userData = { w, h }; return g;
}
export const DATE = () => weight(["REMEMBER", "THE DATE"]), TYPE = () => weight(["TYPE", "THE NUMBER"]), CHECK = (w = 0.95) => weight(["CHECK"], { w, h: w * 0.62, m: mat.lav(), ink: PAL.black });
/** a calendar page with two bells on top, like an alarm clock. ring(T, t) = it rings by itself. Origin at the bottom */
export function calendar() {
  const w = 1.5, h = 1.4, b = group(mesh(rbox(w, h, 0.4, 0.12, 4), mat.white(), at(0, h / 2, 0)), mesh(rbox(w + 0.02, 0.42, 0.42, 0.1, 4), mat.lav(), at(0, h - 0.2, 0)), decal(w - 0.1, h - 0.06, (x, a, c) => { print(x, "FEB", a / 2, 0.27, 0.17, { set: "head", color: PAL.black }); print(x, "15", a / 2, c - 0.2, 0.56, { set: "head", color: PAL.black }); }, { ppu: 230 })); b.children[2].position.set(0, h / 2, 0.222);
  const bells = [-1, 1].map((s) => { const q = group(mesh(new THREE.SphereGeometry(0.26, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat.black()), mesh(new THREE.SphereGeometry(0.06, 12, 8), mat.black(), at(0, 0.28, 0))); q.position.set(s * 0.42, h + 0.03, 0); q.rotation.z = -s * 0.3; b.add(q); return q; }), g = group(b);
  g.userData = { ring(T, t) { const x = T - t, v = x > 0 && x < 1.1 ? Math.sin(Math.min(1, x * 6) * Math.PI / 2) * (1 - x / 1.1) : 0; b.rotation.z = 0.13 * v * Math.sin(x * 26); b.position.y = 0.08 * v * Math.abs(Math.sin(x * 13)); bells.forEach((q, i) => { q.scale.setScalar(1 + 0.12 * v * Math.abs(Math.sin(x * 26 + i * 1.5))); }); } }; return g;
}
/** a balance: before on the left pan, now on the right. set(a) tips it (a > 0 = left goes down). Things are added to pans[0] and pans[1]. Origin at the bottom */
export function balance() {
  const H = 2.75, A = 1.55, L = 1.42, k = mat.black(), w = mat.white(), g = group(mesh(rbox(1.5, 0.22, 1.1, 0.09, 3), k, at(0, 0.11, 0)), mesh(new THREE.CylinderGeometry(0.09, 0.14, H, 20), k, at(0, H / 2, 0)), mesh(new THREE.SphereGeometry(0.2, 24, 16), mat.brick(), at(0, H, 0.06))), beam = mesh(rbox(A * 2 + 0.2, 0.16, 0.2, 0.07, 3), k), pans = [-1, 1].map(() => { const p = group(mesh(new THREE.CylinderGeometry(0.82, 0.62, 0.13, 40), w, at(0, -L, 0))); [-1, 1].forEach((s) => { const c = mesh(new THREE.CylinderGeometry(0.022, 0.022, Math.hypot(L, 0.72), 8), k, at(s * 0.36, -L / 2 + 0.03, 0)); c.rotation.z = s * Math.atan2(0.72, L); p.add(c); }); g.add(p); return p; }); beam.position.y = H; g.add(beam);
  g.userData = { pans, L, set(a) { beam.rotation.z = a; pans.forEach((p, i) => { const s = i ? 1 : -1; p.position.set(s * A * Math.cos(a), H + s * A * Math.sin(a), 0.02); }); } }; g.userData.set(0); return g;
}

// ------------------------------------------------------------------ the design
const lens = (x, cx, cy, r) => { x.strokeStyle = PAL.black; x.lineCap = "round"; x.lineWidth = r * 0.42; x.beginPath(); x.arc(cx - r * 0.2, cy - r * 0.2, r, 0, 7); x.stroke(); x.beginPath(); x.moveTo(cx + r * 0.62, cy + r * 0.62); x.lineTo(cx + r * 1.35, cy + r * 1.35); x.stroke(); };
const undo = (x, cx, cy, r) => { x.strokeStyle = x.fillStyle = PAL.black; x.lineCap = "round"; x.lineWidth = r * 0.42; x.beginPath(); x.arc(cx, cy, r, -Math.PI * 0.72, Math.PI * 0.75); x.stroke(); const a = -Math.PI * 0.72, px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r; x.beginPath(); x.moveTo(px - r * 0.95, py + r * 0.1); x.lineTo(px + r * 0.35, py - r * 0.75); x.lineTo(px + r * 0.4, py + r * 0.65); x.closePath(); x.fill(); };
/** the three pieces you put into the phone: [y on the phone, w, h, drawing] */
export const PIECES = [[1.12, 1.86, 0.62, (x, w, h) => { lens(x, 0.36, h / 2, 0.12); print(x, "MY BILL", 0.68, h / 2 + 0.085, 0.17, { set: "head", align: "left", color: PAL.black }); }], [0.02, 1.86, 1.2, (x, w, h) => print(x, "PAY", w / 2, h / 2 + 0.2, 0.4, { set: "head", color: PAL.black })], [-1.12, 1.4, 0.62, (x, w, h) => { undo(x, 0.32, h / 2 + 0.01, 0.13); print(x, "UNDO", 0.6, h / 2 + 0.085, 0.17, { set: "head", align: "left", color: PAL.black }); }]];
/** the phone, still blank, with three empty places. put(i, k) = how lit piece i is. Origin at the bottom edge */
export function phone() {
  const p = O.phone({ on: (x, w, h) => { x.fillStyle = "#F6F2F5"; x.fillRect(0, 0, w, h); x.strokeStyle = "#BDB2BA"; x.lineWidth = 0.03; x.setLineDash([0.1, 0.08]); PIECES.forEach(([y, a, b]) => { rr(x, w / 2 - a / 2, h / 2 - y - b / 2, a, b, 0.16); x.stroke(); }); } });
  const keys = PIECES.map(([, w, h, draw]) => { const m = mat.white(), f = decal(w - 0.06, h - 0.06, (x, a, b) => { x.translate(-0.03, -0.03); draw(x, a + 0.06, b + 0.06); }, { ppu: 230 }); f.position.z = 0.132; f.renderOrder = 7; const g = group(mesh(rbox(w, h, 0.24, 0.14, 4), m), f); g.userData = { m }; return g; });
  p.userData.keys = keys; return p;
}
/** the cup, with your name on its foot */
export function cup() { const g = O.trophy(), d = decal(1.6, 0.52, (x, w, h) => print(x, "YOU", w / 2, h / 2 + 0.17, 0.34, { set: "head", color: PAL.brick }), { ppu: 230 }); d.position.set(0, 0.31, 0.89); g.add(d); return g; }
/** a word stamped on a lavender block */
export function mark(t, h = 1) { const k = h * 0.5, w = em(t, "head") * (k / cap("head")) + h * 0.85, d = decal(w - 0.06, h - 0.06, (x, a, b) => { x.strokeStyle = PAL.black; x.lineWidth = h * 0.05; rr(x, h * 0.09, h * 0.09, a - h * 0.18, b - h * 0.18, 0.12); x.stroke(); print(x, t, a / 2, b / 2 + k / 2, k, { set: "head", color: PAL.black }); }, { ppu: 190 }); d.position.z = 0.152; d.renderOrder = 9; return group(mesh(rbox(w, h, 0.28, 0.12, 3), mat.lav()), d); }
export { mix, seg, E };
