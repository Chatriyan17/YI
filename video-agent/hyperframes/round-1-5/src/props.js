// What only this round has: the dare, the heavy websites, the door, coins, weather, an auto and a cab, the arrow, the date, the present.
import { THREE, PAL, E, seg, clamp, hash, rng, mat, mesh, group, rbox, extrude, text3, decal, blob, print, rr, card, em, cap } from "./lib.js";

import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const at = (x, y, z = 0) => ({ x, y, z }), poly = (pts) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };
const bar = (x, a, b, w, h, c) => { rr(x, a, b, w, h, h / 2); x.fillStyle = c; x.fill(); };
/** a polygon with round corners: [x, y, radius] */
const soft = (pts, S = THREE.Shape) => { const s = new S(), n = pts.length; pts.forEach(([x, y, r = 0.1], i) => { const p = pts[(i + n - 1) % n], q = pts[(i + 1) % n], a = Math.hypot(p[0] - x, p[1] - y), b = Math.hypot(q[0] - x, q[1] - y), u = Math.min(r / a, 0.49), v = Math.min(r / b, 0.49), A = [x + (p[0] - x) * u, y + (p[1] - y) * u], B = [x + (q[0] - x) * v, y + (q[1] - y) * v]; if (i) s.lineTo(...A); else s.moveTo(...A); s.quadraticCurveTo(x, y, ...B); }); s.closePath(); return s; };

/** the dare, on two posts. Origin on the floor, its top at TOP */
export function sign() {
  const W = 3.5, H = 2.25, y = 2.3, f = decal(W - 0.16, H - 0.16, (x, w, h) => { x.strokeStyle = PAL.white; x.lineWidth = 0.05; rr(x, 0.08, 0.08, w - 0.16, h - 0.16, 0.16); x.stroke(); print(x, "NO AI", w / 2, 1.12, 0.72, { set: "head" }); rr(x, w / 2 - 0.95, 1.34, 1.9, 0.52, 0.26); x.fillStyle = PAL.brick; x.fill(); print(x, "1 DAY", w / 2, 1.73, 0.27, { set: "head" }); }, { ppu: 220 }); f.position.set(0, y, 0.215);
  const g = group(...[-1, 1].map((s) => mesh(rbox(0.3, 1.5, 0.26, 0.06, 3), mat.white(), at(s * 1.15, 0.75, -0.1))), mesh(rbox(W, H, 0.4, 0.22, 5), mat.black(), at(0, y, 0)), f); g.userData = { TOP: y + H / 2 }; return g;
}
/** a website as a heavy book, lying flat. Its page looks up, its edge to the lens. Origin at the bottom */
export const BOOK = 0.31;
let bookTop, bookEdge;
export function book(n, w = 2.5, d = 1.8) {
  const h = BOOK - 0.015, k = mat.black(), g = group(mesh(rbox(w, 0.07, d, 0.03, 2), k, at(0, 0.035, 0)), mesh(rbox(w, 0.07, d, 0.03, 2), k, at(0, h - 0.035, 0)), mesh(new THREE.BoxGeometry(w - 0.12, h - 0.12, d - 0.1), mat.white(), at(0, h / 2, 0)));
  const page = decal(w - 0.06, d - 0.06, (x, a, b) => { x.fillStyle = PAL.white; rr(x, 0, 0, a, b, 0.06); x.fill(); x.fillStyle = PAL.black; x.fillRect(0, 0, a, 0.27); [0, 1, 2].forEach((i) => { x.beginPath(); x.arc(0.17 + i * 0.17, 0.135, 0.052, 0, 7); x.fillStyle = PAL.white; x.fill(); }); bar(x, 0.2, 0.42, a * 0.5, 0.17, PAL.black); [0, 1, 2, 3, 4].forEach((i) => bar(x, 0.2, 0.76 + i * 0.18, (a - 0.4) * (0.72 + 0.28 * hash(n * 7 + i)), 0.08, "#C9C0C5")); }, { ppu: 170 });
  page.rotation.x = -Math.PI / 2; page.position.y = h + 0.006; const edge = decal(0.62, h - 0.02, (x, a, b) => { x.fillStyle = PAL.black; x.fillRect(0, 0, a, b); print(x, String(n), a / 2, b / 2 + 0.085, 0.17, { set: "head" }); }, { ppu: 260 }); edge.position.set(-w / 2 + 0.42, h / 2, d / 2 - 0.02); g.add(page, edge); return g;
}
/** the way back: a door that stands on its own. open(p) from 0 to 1. Origin on the floor */
export function door() {
  const W = 2.3, H = 4.0, t = 0.26, w = mat.white(), k = mat.black(), leaf = group(mesh(rbox(W, H, 0.16, 0.05, 3), k, at(W / 2, H / 2, 0)), mesh(new THREE.SphereGeometry(0.13, 20, 14), mat.brick(), at(W - 0.28, H * 0.47, 0.17)), ...[[0.72, 1.35], [0.24, 1.25]].map(([y, h]) => mesh(rbox(W - 0.7, h, 0.06, 0.02, 2), mat.solid("#332D34"), at(W / 2, H * y, 0.09)))); leaf.position.set(-W / 2, 0, 0.12);
  const inside = decal(W, H, (x, a, b) => { x.fillStyle = PAL.black; x.fillRect(0, 0, a, b); print(x, "C:\\>_", 0.24, 0.52, 0.2, { align: "left" }); print(x, "WELCOME", a / 2, 1.2, 0.27, { set: "head" }); print(x, "BACK", a / 2, 1.72, 0.42, { set: "head" }); }, { ppu: 200 }); inside.position.set(0, H / 2, -0.1);
  const g = group(inside, mesh(rbox(t, H + t, 0.6, 0.07, 3), w, at(-W / 2 - t / 2, (H + t) / 2, 0)), mesh(rbox(t, H + t, 0.6, 0.07, 3), w, at(W / 2 + t / 2, (H + t) / 2, 0)), mesh(rbox(W + 2 * t, t, 0.6, 0.07, 3), w, at(0, H + t / 2, 0)), leaf); g.userData = { open(p) { leaf.rotation.y = -1.95 * p; } }; return g;
}
/** the finish of the lane: the way back. Origin on the floor */
export function gate(word, w = 6.4, h = 4.3) {
  const k = mat.black(), f = decal(w - 0.4, 1.0, (x, a, b) => print(x, word, a / 2, b / 2 + 0.27, 0.54, { set: "head", track: 0.03 }), { ppu: 170 }); f.position.set(0, h, 0.27);
  return group(...[-1, 1].flatMap((s) => [mesh(rbox(0.42, h + 0.3, 0.42, 0.1, 3), k, at(s * (w / 2 - 0.3), h / 2, 0)), mesh(rbox(1.0, 0.24, 1.0, 0.1, 3), mat.white(), at(s * (w / 2 - 0.3), 0.12, 0))]), mesh(rbox(w, 1.25, 0.5, 0.2, 5), k, at(0, h, 0)), f);
}
/** what the two phones show */
export const SCREENS = {
  scan: (x, w, h) => { print(x, "UPI", w / 2, 1.0, 0.4, { set: "head", color: PAL.black }); x.strokeStyle = PAL.lav; x.lineWidth = 0.1; rr(x, w / 2 - 0.62, 1.4, 1.24, 1.24, 0.2); x.stroke(); bar(x, w / 2 - 0.45, 3.1, 0.9, 0.16, "#D9D0D6"); },
  paid: (x, w, h) => { print(x, "UPI", w / 2, 0.78, 0.26, { set: "head", color: PAL.black }); x.fillStyle = PAL.lav; x.beginPath(); x.arc(w / 2, 1.78, 0.68, 0, 7); x.fill(); x.strokeStyle = PAL.black; x.lineWidth = 0.17; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(w / 2 - 0.3, 1.8); x.lineTo(w / 2 - 0.07, 2.04); x.lineTo(w / 2 + 0.33, 1.52); x.stroke(); print(x, "PAID", w / 2, 3.18, 0.46, { set: "head", color: PAL.black }); bar(x, w / 2 - 0.45, 3.5, 0.9, 0.12, "#D9D0D6"); },
  map: (x, w, h, on = 0) => { x.fillStyle = "#EFE7E2"; x.fillRect(0, 0, w, h); x.strokeStyle = PAL.white; x.lineWidth = 0.26; [[-0.1, 0.9, w + 0.1, 1.35], [-0.1, 2.1, w + 0.1, 1.95], [0.55, -0.1, 0.75, 3.1], [1.6, -0.1, 1.45, 3.1]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); });
    x.strokeStyle = PAL.black; x.lineWidth = 0.09; x.lineJoin = x.lineCap = "round"; x.beginPath(); x.moveTo(0.63, 0.55); x.lineTo(0.69, 1.09); x.lineTo(1.54, 1.25); x.lineTo(1.5, 1.98); x.stroke(); x.fillStyle = PAL.brick; x.beginPath(); x.arc(1.5, 1.98, 0.17, 0, 7); x.fill(); if (on) { x.fillStyle = PAL.lav; x.beginPath(); x.arc(1.02, 1.15, 0.28, 0, 7); x.fill(); rr(x, 0.84, 1.07, 0.36, 0.16, 0.06); x.fillStyle = PAL.black; x.fill(); }
    x.fillStyle = PAL.white; x.fillRect(0, 2.75, w, h); print(x, on ? "YOUR CAB" : "BOOK", w / 2, 3.22, 0.23, { set: "head", color: PAL.black }); print(x, on ? "IS COMING" : "A CAB", w / 2, 3.6, 0.23, { set: "head", color: PAL.black }); },
  mapOn: (x, w, h) => SCREENS.map(x, w, h, 1),
};
/** one word that fills the screen of the old computer */
export const shout = (t) => (x, w, h) => { x.fillStyle = PAL.black; x.fillRect(0, 0, w, h); const l = t.split("|"), k = Math.min(l.length > 1 ? 0.6 : 0.75, ...l.map((q) => (cap("head") * (w - 0.5)) / em(q, "head"))); l.forEach((q, i) => print(x, q, w / 2, h / 2 + k / 2 + (i - (l.length - 1) / 2) * k * 1.35, k, { set: "head" })); };
/** a hill of coins, matt and quiet. pour(T, t): they fall into a heap at t; sag from 0 to 1 lets the top slide down. Origin on the floor */
export function coins(n = 190, R = 1.7, H = 1.95) {
  const c = 0.36, t = 0.055, prof = [[0.0001, -t], [c - 0.02, -t], [c, -t + 0.02], [c, t - 0.02], [c - 0.02, t], [c - 0.065, t], [c - 0.085, t - 0.025], [0.0001, t - 0.025]].map((p) => new THREE.Vector2(...p)), geo = new THREE.LatheGeometry(prof, 28).toNonIndexed(), q0 = geo.attributes.position, tone = new Float32Array(q0.count * 3);
  for (let i = 0; i < q0.count; i += 3) { const far = Math.max(...[0, 1, 2].map((j) => Math.hypot(q0.getX(i + j), q0.getZ(i + j)))), v = far < c - 0.06 ? 0.74 : 1; for (let j = 0; j < 9; j += 1) tone[i * 3 + j] = v; } geo.setAttribute("color", new THREE.BufferAttribute(tone, 3)); // the face is a little darker than its rim
  const N = n + 27, im = new THREE.InstancedMesh(geo, mat.white({ side: THREE.DoubleSide, vertexColors: true }), N), r = rng(9), o = new THREE.Object3D(), col = new THREE.Color(), P = [];
  for (let i = 0; i < n; i += 1) { const u = i / n, y = H * (1 - Math.sqrt(1 - u * 0.985)), a = r() * 6.283, q = (R * (1 - y / H)) ** 0.9 * (0.88 + 0.2 * r()); P.push({ x: Math.cos(a) * q, z: Math.sin(a) * q * 0.85, y: y + 0.07, rx: 0.55 * Math.sin(a) + (r() - 0.5) * 1.5, rz: -0.55 * Math.cos(a) + (r() - 0.5) * 1.5, d: 0.42 * (y / H) + 0.12 * r() }); }
  [[-1.62, 1.15, 9], [-0.8, 1.62, 12], [0.1, 1.75, 6]].forEach(([x, z, k]) => { for (let i = 0; i < k; i += 1) P.push({ x: x + 0.03 * Math.sin(i * 5), z: z + 0.03 * Math.cos(i * 3), y: 0.055 + i * 0.112, rx: 0, rz: 0, d: 0.3 + 0.02 * i, stack: 1 }); }); P.forEach((_, i) => im.setColorAt(i, col.set(["#DDBF8E", "#CFAF7E", "#E6CDA2"][Math.floor(r() * 3)])));
  im.frustumCulled = false; const core = mesh(new THREE.ConeGeometry(R * 0.94, H * 0.95, 40), mat.solid("#A88A62")), g = group(core, im); g.userData = { H, pour(T, t0, sag = 0) { g.visible = T > t0 - 0.3; if (!g.visible) return; const s = seg(T, t0, t0 + 0.55, E.out2), k = 1 - 0.32 * sag, wide = 1 + 0.16 * sag; core.scale.set(wide, Math.max(0.001, s * k), 0.85 * wide); core.position.y = (H * 0.95 * s * k) / 2; P.forEach((p, i) => { const f = seg(T, t0 - 0.25 + p.d, t0 + p.d), up = 5 * (1 - f * f), a = p.stack ? 1 : wide; o.position.set(p.x * a, p.y * (p.stack ? 1 : k) + up, p.z * a); o.rotation.set(p.rx + up * 0.3, 0, p.rz + up * 0.2); o.scale.setScalar(f > 0 ? 1 : 0.0001); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.instanceMatrix.needsUpdate = true; } }; return g;
}

// ------------------------------------------------------------------ weather and traffic
/** a soft cloud. Origin in the middle */
export function cloud() { const m = mat.solid("#EFEAF0", { roughness: 0.95 }), g = group(...[[-1.7, -0.1, 0.72], [-0.75, 0.32, 1.0], [0.45, 0.42, 1.12], [1.5, 0.05, 0.82], [0.1, -0.2, 0.9], [-1.0, -0.25, 0.75], [1.0, -0.3, 0.7]].map(([x, y, r]) => mesh(new THREE.SphereGeometry(r, 36, 24), m, at(x, y, 0)))); g.scale.z = 0.7; return group(g); }
/** few, thin, pale lines that fall calmly: fast or bright rain flickers. run(T, how much, [x, z] of the middle) */
export function rainfall(n = 44, w = 9, top = 5.6) {
  const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.032, 0.5), new THREE.MeshBasicMaterial({ color: "#FFFFFF", transparent: true, opacity: 0.75, depthWrite: false }), n), o = new THREE.Object3D(), r = rng(21), P = Array.from({ length: n }, () => [(r() - 0.5) * w, r(), (r() - 0.5) * 5, 0.8 + 0.4 * r()]); im.frustumCulled = false;
  im.userData.run = (T, k, [x, z]) => { im.visible = k > 0.001; if (!im.visible) return; P.forEach(([a, b, c, v], i) => { const u = (b + (T * 3.4 * v) / top) % 1; o.position.set(x + a - 0.35 * u, top * (1 - u), z + c); o.rotation.z = -0.06; o.scale.set(1, Math.min(1, 6 * u, 6 * (1 - u)) * k, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.instanceMatrix.needsUpdate = true; }; return im;
}
/** open(p) from 0 to 1. Origin at the foot of its stick */
export function umbrella(H = 3.7, R = 1.85) {
  const top = group(), n = 8, k = mat.black({ side: THREE.DoubleSide }), pos = [], N = 48, M = 10, dome = (u, a) => { const rr2 = R * Math.sin((u * Math.PI) / 2.15), lobe = 1 - 0.09 * u * u * Math.abs(Math.sin((a * n) / 2)) ** 0.7; return [rr2 * Math.cos(a) * lobe, 0.95 * Math.cos((u * Math.PI) / 2.15) + 0.1 * u ** 3 * Math.abs(Math.sin((a * n) / 2)), rr2 * Math.sin(a) * lobe]; };
  for (let i = 0; i < M; i += 1) for (let j = 0; j < N; j += 1) { const a = dome(i / M, (j / N) * 2 * Math.PI), b = dome((i + 1) / M, (j / N) * 2 * Math.PI), c = dome((i + 1) / M, ((j + 1) / N) * 2 * Math.PI), d = dome(i / M, ((j + 1) / N) * 2 * Math.PI); pos.push(...a, ...c, ...b, ...a, ...d, ...c); } // one skin, smooth from rib to rib
  let geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo = mergeVertices(geo, 1e-3); geo.computeVertexNormals(); top.add(mesh(geo, k), mesh(new THREE.SphereGeometry(0.1, 16, 12), mat.white(), at(0, 1.0, 0))); top.position.y = H - 0.95;
  const g = group(mesh(new THREE.CylinderGeometry(0.055, 0.055, H, 14), mat.white(), at(0, H / 2, 0)), top); g.userData = { open(p) { top.scale.set(0.12 + 0.88 * p, 1.7 - 0.7 * p, 0.12 + 0.88 * p); top.position.y = H - 0.95 * (1.7 - 0.7 * p); } }; return g;
}
const wheel = (R, z) => { const g = group(mesh(new THREE.CylinderGeometry(R, R, 0.26, 36).rotateX(Math.PI / 2), mat.black()), mesh(new THREE.CylinderGeometry(R * 0.55, R * 0.55, 0.3, 28).rotateX(Math.PI / 2), mat.white()), mesh(rbox(R * 0.85, 0.09, 0.34, 0.03, 2), mat.black())); g.position.z = z; return g; };
/** our own small auto rickshaw, driving to the right (+x). Origin on the floor. roll(x) turns its wheels, x = how far it has come */
export function auto() {
  const black = mat.black(), roof = soft([[-1.62, 1.0, 0.05], [-1.72, 2.4, 0.4], [0.62, 2.4, 0.24], [1.18, 1.0, 0.05]]); roof.holes.push(soft([[-1.12, 1.1, 0.1], [-0.02, 1.1, 0.1], [-0.02, 2.08, 0.16], [-1.12, 2.08, 0.16]], THREE.Path), soft([[0.14, 1.1, 0.1], [0.96, 1.1, 0.1], [0.55, 2.08, 0.16], [0.14, 2.08, 0.16]], THREE.Path));
  const b = group(mesh(extrude(roof, { depth: 1.5, bevel: 0.06, seg: 3 }), mat.solid("#F0BE2E")), mesh(extrude(soft([[-1.72, 0.36, 0.14], [-1.72, 1.12, 0.1], [1.2, 1.12, 0.12], [1.62, 0.62, 0.22], [1.56, 0.36, 0.1]]), { depth: 1.62, bevel: 0.07, seg: 3 }), black), mesh(rbox(1.0, 0.3, 1.1, 0.1, 3), mat.solid("#4A434C"), at(-0.62, 1.2, 0)), mesh(new THREE.SphereGeometry(0.17, 20, 14), mat.white(), at(1.55, 0.84, 0)), mesh(rbox(1.7, 0.09, 0.03, 0.01, 1), mat.solid("#F0BE2E"), at(-0.35, 0.76, 0.82)));
  const W = [[-1.05, 0.74], [-1.05, -0.74], [1.12, 0.0]].map(([x, z]) => { const w = wheel(0.42, z); w.position.x = x; w.position.y = 0.42; return w; }), g = group(b, ...W); W[2].scale.z = 1.4; g.userData = { body: b, roll(x) { W.forEach((w) => { w.rotation.z = -x / 0.42; }); b.position.y = 0.03 * Math.sin(x * 5); } }; return g;
}
/** a cab, our own shape, driving to the left (-x) */
export function cab() {
  const cabin = soft([[-1.02, 0.98, 0.05], [-0.55, 1.72, 0.22], [0.85, 1.72, 0.26], [1.42, 0.98, 0.05]]); cabin.holes.push(soft([[-0.78, 1.04, 0.06], [-0.4, 1.58, 0.12], [0.12, 1.58, 0.05], [0.12, 1.04, 0.05]], THREE.Path), soft([[0.28, 1.04, 0.05], [0.28, 1.58, 0.05], [0.76, 1.58, 0.14], [1.14, 1.04, 0.06]], THREE.Path));
  const s = decal(1.1, 0.36, (x, w, h) => { rr(x, 0, 0, w, h, h / 2); x.fillStyle = PAL.lav; x.fill(); print(x, "CAB", w / 2, h / 2 + 0.09, 0.18, { set: "head", color: PAL.black }); }, { ppu: 260 }); s.position.set(0.2, 0.68, 0.87); const b = group(mesh(extrude(soft([[-2.05, 0.34, 0.12], [-2.05, 0.86, 0.22], [-1.05, 1.06, 0.2], [1.55, 1.06, 0.2], [2.05, 0.94, 0.2], [2.05, 0.34, 0.12]]), { depth: 1.7, bevel: 0.1, seg: 4 }), mat.white()), mesh(extrude(cabin, { depth: 1.45, bevel: 0.06, seg: 3 }), mat.black()), s, mesh(new THREE.SphereGeometry(0.13, 18, 12), mat.lav(), at(-2.0, 0.74, 0.5)));
  const W = [[-1.25, 0.72], [1.25, 0.72], [-1.25, -0.72], [1.25, -0.72]].map(([x, z]) => { const w = wheel(0.4, z); w.position.x = x; w.position.y = 0.4; return w; }), g = group(b, ...W); g.userData = { TOP: 1.74, body: b, roll(x) { W.forEach((w) => { w.rotation.z = -x / 0.4; }); } }; return g;
}

// ------------------------------------------------------------------ the arrow
/** as heavy as a crane: it lies on a turntable on a mast. Its front is black and says what people did for decades, its back is lavender.
 *  aim(turn, tilt): turn 0 = it points right, 1 = it has swung round through the picture and points left; tilt = how far its tip is up.
 *  jib = what rides along on it; its top edge is at TOP, the shaft runs from X0 to X1. Origin on the floor */
export const ARM = { Y: 3.95, TOP: 1.12, X0: -3.95, X1: 0.8, TIP: 3.95 };
export function arrow() {
  const { Y, TOP: a, X0, X1, TIP } = ARM, hh = 2.5, sh = (e) => soft([[X0 - e, -a - e, 0.16], [X1 - e, -a - e, 0.02], [X1 - e, -hh - e * 2, 0.24], [TIP + e * 1.5, 0, 0.3], [X1 - e, hh + e * 2, 0.24], [X1 - e, a + e, 0.02], [X0 - e, a + e, 0.16]]);
  const half = (m, z) => mesh(extrude(sh(0), { depth: 0.56, bevel: 0.08, seg: 4, crease: 0.5 }), m, at(0, 0, z)), say = (t, ink, back) => { const s = 0.62, w = em(t, "head") * (s / cap("head")) + 0.2, d = decal(w, 1.0, (x) => print(x, t, w / 2, 0.81, s, { set: "head", color: ink }), { ppu: 200 }); d.position.set(back ? 0.35 : 0.0, 0, back ? -0.603 : 0.603); if (back) d.rotation.y = Math.PI; return d; };
  const jib = group(half(mat.black(), 0.32), half(mat.lav(), -0.32), mesh(extrude(sh(0.09), { depth: 0.16, bevel: 0.03, seg: 2, crease: 0.5 }), mat.white()), say("YOU ADJUST", PAL.white), say("IT ADJUSTS", PAL.black, 1)), slew = group(jib); slew.position.y = Y;
  const k = mat.black(), mh = Y - a - 0.32, ringm = mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.2, 48), mat.lav(), at(0, mh + 0.02, 0)), g = group(mesh(new THREE.CylinderGeometry(1.5, 1.7, 0.42, 56), k, at(0, 0.21, 0)), mesh(new THREE.CylinderGeometry(1.28, 1.28, 0.12, 56), mat.white(), at(0, 0.47, 0)), mesh(new THREE.CylinderGeometry(0.52, 0.72, mh, 40), k, at(0, mh / 2, 0)), ringm, slew);
  const hub = group(mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.36, 40), k)); hub.position.y = mh + 0.26; g.add(hub); for (let i = 0; i < 6; i += 1) hub.add(mesh(new THREE.SphereGeometry(0.085, 12, 8), mat.white(), at(0.72 * Math.sin(i * 1.047), 0, 0.72 * Math.cos(i * 1.047))));
  g.userData = { jib, slew, aim(turn, tilt) { slew.rotation.y = -Math.PI * turn; hub.rotation.y = -Math.PI * turn; jib.rotation.z = tilt; } }; return g;
}
/** five ways to operate a computer, by age. Origin at the bottom edge, one unit high */
export function way(i) {
  if (i === 0) { const w = 1.95, h = 1.0, s = poly([[-w / 2, 0], [w / 2, 0], [w / 2, h], [-w / 2 + 0.2, h], [-w / 2, h - 0.2]]), f = decal(w, h, (x) => { x.fillStyle = PAL.black; for (let r = 0; r < 5; r += 1) for (let c = 0; c < 15; c += 1) if (hash(r * 31 + c * 7 + 2) > 0.52) x.fillRect(0.2 + c * 0.108, 0.2 + r * 0.14, 0.05, 0.095); }, { ppu: 260 }); f.position.set(0, h / 2, 0.082); const e = mesh(extrude(poly([[-w / 2 - 0.05, -0.0], [w / 2 + 0.05, -0.0], [w / 2 + 0.05, h + 0.05], [-w / 2 + 0.18, h + 0.05], [-w / 2 - 0.05, h - 0.18]]), { depth: 0.1, bevel: 0.01, seg: 1 }), mat.black(), at(0, 0, -0.03)); return group(e, mesh(extrude(s, { depth: 0.14, bevel: 0.015, seg: 1 }), mat.solid("#F6EBD9")), f); }
  if (i === 1) { const f = decal(1.5, 0.84, (x) => { rr(x, 0, 0, 1.5, 0.84, 0.08); x.fillStyle = PAL.black; x.fill(); print(x, "C:\\>COPY", 0.13, 0.36, 0.17, { align: "left" }); print(x, "A.TXT B:", 0.13, 0.66, 0.17, { align: "left" }); }, { ppu: 260 }); f.position.set(0, 0.5, 0.165); return group(mesh(rbox(1.68, 1.0, 0.3, 0.1, 4), mat.white(), at(0, 0.5, 0)), f); }
  if (i === 2) { const b = mesh(new THREE.SphereGeometry(0.5, 40, 28), mat.white(), at(0, 0.5, 0)); b.scale.set(0.74, 1, 0.5); const l = mesh(new THREE.TorusGeometry(0.39, 0.018, 8, 40, Math.PI), mat.black(), at(0, 0.6, 0.05)); l.scale.set(0.93, 0.12, 0.62); l.rotation.x = Math.PI / 2; const wh = mesh(rbox(0.1, 0.24, 0.14, 0.05, 3), mat.black(), at(0, 0.76, 0.2)); const cord = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0.98, 0], [0.05, 1.2, 0], [-0.12, 1.32, 0], [-0.3, 1.24, -0.05]].map((p) => new THREE.Vector3(...p))), 24, 0.028, 8), mat.black()); return group(b, wh, cord); }
  if (i === 3) { const f = decal(1.1, 0.9, (x) => { rr(x, 0, 0, 1.1, 0.9, 0.07); x.fillStyle = PAL.white; x.fill(); x.fillStyle = PAL.black; x.fillRect(0, 0, 1.1, 0.2); [0, 1, 2].forEach((k) => bar(x, 0.1 + k * 0.32, 0.075, 0.22, 0.06, PAL.white)); rr(x, 0.06, 0.41, 0.98, 0.18, 0.04); x.fillStyle = PAL.lav; x.fill(); [0.29, 0.47, 0.67].forEach((y) => bar(x, 0.14, y, 0.62, 0.07, PAL.black)); }, { ppu: 300 }); f.position.set(0, 0.5, 0.135); return group(mesh(rbox(1.2, 1.0, 0.24, 0.08, 4), mat.black(), at(0, 0.5, 0)), f); }
  const f = decal(0.5, 0.88, (x) => { rr(x, 0, 0, 0.5, 0.88, 0.07); x.fillStyle = PAL.white; x.fill(); x.strokeStyle = PAL.lav; x.lineWidth = 0.05; x.beginPath(); x.arc(0.25, 0.44, 0.15, 0, 7); x.stroke(); x.fillStyle = PAL.black; x.beginPath(); x.arc(0.25, 0.44, 0.07, 0, 7); x.fill(); }, { ppu: 320 }); f.position.set(0, 0.5, 0.085); return group(mesh(rbox(0.6, 1.0, 0.15, 0.1, 4), mat.black(), at(0, 0.5, 0)), f);
}
/** the date, as a calendar page as heavy as a safe. Origin on the floor */
export function date() {
  const w = 3.5, h = 2.15, f = decal(w - 0.24, h - 0.24, (x, a, b) => { rr(x, 0, 0, a, b, 0.16); x.fillStyle = PAL.white; x.fill(); print(x, "30 NOV", a / 2, 0.87, 0.56, { set: "head", color: PAL.black }); print(x, "2022", a / 2, 1.64, 0.56, { set: "head", color: PAL.black }); }, { ppu: 220 }); f.position.set(0, h / 2, 0.41);
  return group(mesh(rbox(w, h, 0.8, 0.2, 5), mat.black(), at(0, h / 2, 0)), f, ...[-1, 1].map((s) => { const r = mesh(new THREE.TorusGeometry(0.17, 0.05, 10, 28), mat.black(), at(s * 0.95, h + 0.03, 0.1)); r.rotation.y = Math.PI / 2; return r; }));
}
/** a tower that carries somebody; to(h) = how high it stands */
export function tower(w = 2.0, m = mat.white()) { const b = mesh(rbox(w, 1, 1.5, 0.08, 3), m), t = mesh(rbox(w + 0.24, 0.22, 1.74, 0.1, 3), mat.black()), s = blob(w * 2.1, 2.6, 0.36), g = group(s, b, t); g.userData = { to(h, dy = 0) { g.visible = h > 0.12 && dy > -8; const k = Math.max(0.05, h - 0.1); b.scale.y = k; b.position.y = k / 2; t.position.y = h - 0.1; g.position.y = dy; s.visible = dy > -1; } }; return g; }

// ------------------------------------------------------------------ the end
/** a closed present with a question mark. lift(p) opens the lid by a finger's width. Origin on the floor */
export function present() {
  const w = 3.3, h = 2.35, d = 2.6, L = mat.lav(), white = mat.white(), lid = group(mesh(rbox(w + 0.3, 0.62, d + 0.3, 0.14, 4), white, at(0, 0.31, 0)), mesh(rbox(0.56, 0.66, d + 0.36, 0.06, 3), L, at(0, 0.31, 0)));
  const lobe = (s) => { const m = mesh(new THREE.TorusGeometry(0.46, 0.17, 16, 36), L, at(s * 0.52, 0.98, 0)); m.rotation.z = s * 0.45; m.scale.set(1.15, 0.8, 1.3); return m; }; lid.add(lobe(-1), lobe(1), mesh(new THREE.SphereGeometry(0.27, 22, 16), L, at(0, 0.82, 0)));
  const q = text3("?", mat.black(), { size: 1.35, depth: 0.2, bevel: 0.03 }); q.position.set(0, h * 0.47, d / 2 + 0.14); const plate = mesh(new THREE.CylinderGeometry(1.02, 1.02, 0.1, 56).rotateX(Math.PI / 2), L, at(0, h * 0.47, d / 2 + 0.04)), glow = mesh(rbox(w - 0.1, 0.3, d - 0.1, 0.05, 2), mat.flat("#FFF6E4"), at(0, h - 0.05, 0));
  const g = group(mesh(rbox(w, h, d, 0.12, 4), white, at(0, h / 2, 0)), mesh(rbox(0.56, h, d + 0.06, 0.03, 2), L, at(0, h / 2, 0)), glow, plate, q, lid); g.userData = { TOP: h + 0.6, q, lift(p) { lid.position.y = h - 0.02 + 0.3 * p; lid.rotation.z = 0.09 * p; } }; g.userData.lift(0); return g;
}
export { clamp, card };
