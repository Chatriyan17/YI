// The things of this round: the button that can be round or square, the whiteboard with its heavy lines, the long chat, the drawer, the window, the lamp, the note.
import { THREE, PAL, E, seg, mix, clamp, mat, mesh, group, rbox, roundRect, extrude, decal, print, rr, blob, card, em, cap, tint, text3, hash } from "./lib.js";
const P = (x, y, z = 0) => ({ x, y, z });

// ------------------------------------------------------------------ the button
/** a button as big as you like: a black base with a lavender cap. shape(0) = round, shape(1) = square with sharp corners, anything between is real
 *  geometry. Origin in the middle, R = half its width */
export function okButton(R = 1, { t = "OK", d = R * 0.56 } = {}) {
  const N = 18, bm = mat.black(), cm = mat.lav(), S = Array.from({ length: N + 1 }, (_, i) => {
    const q = 1 - i / N, f = (w, dd, m, z) => mesh(extrude(roundRect(w * 2, w * 2, Math.max(0.015 * w, w * 0.999 * q)), { depth: dd, bevel: Math.min(0.05 * R, dd / 3), seg: 3, curve: 26, crease: 0.6 }), m, P(0, 0, z));
    return group(f(R, d * 0.62, bm, -d * 0.19), f(R * 0.88, d * 0.5, cm, d * 0.25)); });
  const k = R * 0.62, l = decal(R * 1.7, R * 1, (x, a, b) => print(x, t, a / 2, b / 2 + k / 2, k, { set: "head", color: PAL.black }), { ppu: 200 }); l.position.z = d * 0.5 + 0.012;
  const g = group(...S, l); g.userData = { R, d, cap: cm, shape(p) { const i = Math.round(clamp(p) * N); S.forEach((s, j) => { s.visible = i === j; }); } }; g.userData.shape(0); return g;
}
/** what you asked for: a sheet of paper with a round button drawn on it. Origin in the middle */
export function drawing(w = 1.9) {
  const g = group(mesh(rbox(w, w, 0.07, 0.05, 2), mat.white()), decal(w - 0.06, w - 0.06, (x, a) => { const c = a / 2, r = a * 0.33; x.lineCap = "round"; x.strokeStyle = PAL.brick; x.lineWidth = a * 0.05; x.beginPath(); for (let i = 0; i <= 80; i += 1) { const q = -1.2 + (i / 80) * 6.62, k = r * (1 + 0.035 * Math.sin(q * 2 + 0.6) + 0.018 * (i / 80)); const X = c + Math.cos(q) * k, Y = c + Math.sin(q) * k; if (i) x.lineTo(X, Y); else x.moveTo(X, Y); } x.stroke(); print(x, "OK", c, c + a * 0.085, a * 0.17, { set: "head", color: PAL.brick }); }, { ppu: 260 }));
  g.children[1].position.z = 0.042; return g;
}

// ------------------------------------------------------------------ the whiteboard
export const PL = { w: 4.75, h: 0.75, d: 0.4 };
const COL = { brick: [mat.brick, PAL.white], black: [mat.black, PAL.white], white: [mat.white, PAL.black], lav: [mat.lav, PAL.black] };
/** one line of the chat as a thick plate. Origin in the middle. opt: icon = a file next to the word, secret = a dashed edge */
export function plate(t, color, { w = PL.w, h = PL.h, d = PL.d, icon = false, secret = false, blank = false } = {}) {
  const [m, ink] = COL[color], skin = m(), room = w - 0.6 - (icon ? 0.62 : 0), k = Math.min(h * 0.52, (cap("head") * room) / em(t, "head")), W = w - 0.1, H = h - 0.06;
  const f = decal(W, H, (x) => {
    if (color === "white") { x.lineWidth = 0.045; x.strokeStyle = PAL.black; rr(x, 0.05, 0.05, W - 0.1, H - 0.1, 0.1); x.stroke(); }
    if (secret) { x.setLineDash([0.16, 0.1]); x.lineWidth = 0.035; x.strokeStyle = ink; rr(x, 0.07, 0.07, W - 0.14, H - 0.14, 0.1); x.stroke(); x.setLineDash([]); }
    let c = W / 2; if (icon) { const a = 0.34, b = 0.44, wT = em(t, "head") * (k / cap("head")), x0 = (W - wT - a - 0.24) / 2, y0 = (H - b) / 2; c = x0 + a + 0.24 + wT / 2; x.fillStyle = ink; x.beginPath(); x.moveTo(x0, y0); x.lineTo(x0 + a * 0.6, y0); x.lineTo(x0 + a, y0 + a * 0.4); x.lineTo(x0 + a, y0 + b); x.lineTo(x0, y0 + b); x.closePath(); x.fill(); x.fillStyle = color === "black" ? "#1D191E" : "#F3EFF2"; [0.2, 0.29].forEach((q) => x.fillRect(x0 + 0.07, y0 + q, a - 0.14, 0.04)); }
    if (!blank) print(x, t, c, H / 2 + k / 2, k, { set: "head", color: ink }); }, { ppu: 200 }); f.position.z = d / 2 + 0.012; f.renderOrder = 3;
  const g = group(mesh(rbox(w, h, d, 0.13, 4), skin), f); g.userData = { w, h, d, skin, face: f, k }; return g;
}
export const LINES6 = () => [plate("ROUND BUTTONS", "brick"), plate("MAKE IT BIG", "white"), plate("MY FILE", "black", { icon: true }), plate("HERE'S AN IDEA", "lav"), plate("FROM THE APP", "black", { secret: true }), plate("ONE MORE THING", "white")];
export const BD = { w: 7.3, y0: 1.15, row: 0.85, h: 4.25, top: 5.4, x: -1.0, z: 0.13 + PL.d / 2, side: 2.45 };
/** the whiteboard on wheels: a black frame, a tray with a sponge. Plates sit at row(i), 0 = the top line; the space beside them is at BD.side. Origin on the floor */
export function board({ sponge: sp = true, w = BD.w } = {}) {
  const m = mat.black(), h = BD.h, y = BD.y0 + h / 2, f = 0.17, g = new THREE.Group();
  g.add(mesh(rbox(w, h, 0.16, 0.04, 2), mat.solid("#FBF9FA", { roughness: 0.4 }), P(0, y, 0.04)), mesh(rbox(w, h, 0.1, 0.03, 2), mat.solid("#D8CCD2"), P(0, y, -0.07)));
  [[0, y + h / 2 + f / 2, w + 2 * f, f], [0, y - h / 2 - f / 2, w + 2 * f, f], [-w / 2 - f / 2, y, f, h + 2 * f], [w / 2 + f / 2, y, f, h + 2 * f]].forEach(([a, b, c, d]) => g.add(mesh(rbox(c, d, 0.34, 0.07, 3), m, P(a, b, 0))));
  [-1, 1].forEach((s) => { const x = s * (w / 2 - 0.7); g.add(mesh(rbox(0.2, BD.y0, 0.2, 0.05, 2), m, P(x, BD.y0 / 2 + 0.1, -0.05)), mesh(rbox(0.26, 0.18, 2.0, 0.08, 3), m, P(x, 0.34, -0.05))); [-0.8, 0.7].forEach((z) => { const c = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.16, 24), mat.white(), P(x, 0.17, z)); c.rotation.z = Math.PI / 2; g.add(c); }); });
  const tray = group(mesh(rbox(2.1, 0.12, 0.72, 0.05, 2), m, P(0, 0, 0)), mesh(rbox(2.1, 0.2, 0.08, 0.03, 2), m, P(0, 0.05, 0.33))); tray.position.set(w / 2 - 1.12, BD.y0 + 0.02, 0.5); g.add(tray);
  if (sp) { const s = sponge(); s.position.set(w / 2 - 1.55, BD.y0 + 0.28, 0.46); s.scale.setScalar(0.62); g.add(s); }
  g.userData = { tray, row: (i) => BD.top - BD.row * (i + 0.5) }; return g;
}
/** the sponge: lavender below, white felt on top. Origin in the middle */
export function sponge() { const g = group(mesh(rbox(1.5, 0.42, 0.8, 0.12, 4), mat.lav(), P(0, 0.1, 0)), mesh(rbox(1.52, 0.24, 0.82, 0.08, 3), mat.white(), P(0, -0.2, 0))); const h = decal(1.4, 0.36, (x) => { x.fillStyle = "rgba(60,40,75,.35)"; for (let i = 0; i < 15; i += 1) { x.beginPath(); x.arc(0.08 + 1.24 * hash(i + 2), 0.06 + 0.24 * hash(i + 40), 0.018 + 0.03 * hash(i + 80), 0, 7); x.fill(); } }, { ppu: 200 }); h.position.set(0, 0.1, 0.405); g.add(h); return g; }
/** wet marks of a sponge on the floor: three broad arcs. Lies flat, origin in the middle */
export function smear(w = 4.6, h = 2.6) { const d = decal(w, h, (x) => { x.lineCap = "round"; [[1.25, 0.62], [0.95, 0.5], [0.62, 0.56]].forEach(([r, l], i) => { x.save(); x.translate(w * (0.3 + 0.2 * i), h * 0.78); x.scale(1, 0.8); for (let j = 0; j < 7; j += 1) { x.strokeStyle = `rgba(169,140,199,${0.35 + 0.08 * (j % 3)})`; x.lineWidth = 0.07; x.beginPath(); x.arc(0, 0, r - 0.27 + j * 0.09, -Math.PI * (0.92 - 0.02 * hash(i * 9 + j)), -Math.PI * (0.92 - l) + 0.12 * hash(i * 5 + j)); x.stroke(); } x.restore(); }); }, { ppu: 150 }); d.rotation.x = -Math.PI / 2; d.position.y = 0.02; d.renderOrder = 2; const g = group(d); return g; }
/** a small curtain on a rail, two halves: open(0..1). Origin on the floor */
export function curtain({ w = 2.5, h = 3.4 } = {}) {
  const m = mat.lav({ side: THREE.DoubleSide }), b = mat.black(), half = (s) => { const geo = new THREE.PlaneGeometry(w / 2, h - 0.35, 48, 1), p = geo.attributes.position; for (let i = 0; i < p.count; i += 1) p.setZ(i, 0.11 * Math.sin((p.getX(i) / (w / 2)) * Math.PI * 7)); geo.computeVertexNormals(); geo.translate((-s * w) / 4, 0, 0); const q = mesh(geo, m, P((s * w) / 2, h / 2, 0)); return q; };
  const L = half(-1), R = half(1), dark = mesh(new THREE.PlaneGeometry(w, h - 0.4), mat.flat("#4A414A"), P(0, h / 2, -0.25)), rail = mesh(new THREE.CylinderGeometry(0.07, 0.07, w + 0.5, 16), b, P(0, h - 0.14, 0)); rail.rotation.z = Math.PI / 2;
  const g = group(L, R, dark, rail, ...[-1, 1].flatMap((s) => [mesh(rbox(0.12, h, 0.12, 0.04, 2), b, P(s * (w / 2 + 0.14), h / 2, 0)), mesh(rbox(0.5, 0.1, 0.9, 0.05, 2), b, P(s * (w / 2 + 0.14), 0.05, 0))])); g.userData = { open(p) { L.scale.x = R.scale.x = mix(1.02, 0.2, p); } }; g.userData.open(0); return g;
}

// ------------------------------------------------------------------ the chat, a paper as long as a street
/** a strip of paper with a chat on it; its upper end is torn off and shows a bit of a brick message. Origin at the torn end, it hangs down from there */
export function chat({ w = 3.5, parts = 4, ph = 5 } = {}) {
  let deep = false; const ink = []; // two prints: a very pale one while it runs (dark lines would flicker), the real colours when it slows down: ink(0..1)
  const clip = [new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.05)], g = new THREE.Group(), msg = (x, y, h, mine, l) => { const W = w * l, a = mine ? w - W - 0.22 : 0.22; rr(x, a, y, W, h, 0.2); x.fillStyle = deep ? (mine ? "#E9D5D0" : "#DCD0E8") : mine ? "#FAF2EF" : "#F3EEF8"; x.fill(); const n = Math.round((h - 0.24) / 0.24); for (let i = 0; i < n; i += 1) { rr(x, a + 0.2, y + 0.2 + i * 0.24, (W - 0.4) * [1, 0.85, 0.6][(i + (n === 1 ? 1 : 0)) % 3], 0.1, 0.05); x.fillStyle = deep ? (mine ? "#C9A29C" : "#B3A0C6") : mine ? "#F0E4E0" : "#E8E0F0"; x.fill(); } };
  for (let i = 0; i < parts; i += 1) {
    [0, 1].forEach((layer) => { deep = layer === 1; const d = decal(w, ph, (x) => { x.beginPath(); if (i === 0) { x.moveTo(0, 0.55); for (let j = 1; j <= 22; j += 1) x.lineTo((w * j) / 22, 0.14 + 0.5 * hash(j * 3.1) * (j % 2 ? 1 : 0.55)); } else { x.moveTo(0, 0); x.lineTo(w, 0); } x.lineTo(w, ph); x.lineTo(0, ph); x.closePath(); if (!deep) { x.fillStyle = PAL.white; x.fill(); } x.save(); x.clip(); if (i === 0) { rr(x, w * 0.3, -0.5, w * 0.64, 1.42, 0.2); x.fillStyle = PAL.brick; x.fill(); } let y = i === 0 ? 1.2 : 0.18, k = i * 7; while (y < ph - 0.5) { const h = [0.72, 0.48, 0.96, 0.48, 0.72][k % 5]; if (y + h > ph) break; msg(x, y, h, k % 2, [0.62, 0.5, 0.7, 0.44, 0.58][k % 5]); y += h + 0.17; k += 1; } x.restore(); }, { ppu: 120 });
    d.material.side = THREE.DoubleSide; d.material.clippingPlanes = clip; if (deep) { d.position.z = 0.02; d.renderOrder = 3; ink.push(d.material); } else { d.material.alphaTest = 0.5; d.material.depthWrite = true; } d.position.y = -ph * (i + 0.5); g.add(d); });
  }
  g.userData = { L: parts * ph, ink(p) { ink.forEach((m) => { m.opacity = p; }); } }; return g;
}
/** the paper that piles up in folds on the floor. grow(0..1). Origin on the floor */
export function heap(w = 3.5) { const f = Array.from({ length: 7 }, (_, i) => mesh(rbox(w + 0.25 * hash(i), 0.13, 1.5 - 0.09 * i, 0.06, 2), mat.white(), P(0.14 * (hash(i + 5) - 0.5), 0.08 + i * 0.145, 0.2 * (hash(i + 9) - 0.5)))); f.forEach((m, i) => { m.rotation.y = 0.12 * (hash(i + 3) - 0.5); }); const g = group(...f); g.userData = { grow(p) { f.forEach((m, i) => { const q = clamp(p * 7 - i); m.visible = q > 0.02; m.scale.set(1, Math.max(0.02, q), Math.max(0.3, q)); }); } }; return g; }
/** a magnifying glass (from round 4.2). Origin in the middle of the glass */
export function lens(r = 0.75) {
  const g = group(mesh(new THREE.TorusGeometry(r, r * 0.15, 16, 56), mat.lav()), mesh(new THREE.TorusGeometry(r * 1.13, r * 0.06, 10, 56), mat.black()), mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshBasicMaterial({ color: "#FFFFFF", transparent: true, opacity: 0.35, depthWrite: false }))), h = group(mesh(rbox(r * 0.3, r * 0.4, r * 0.3, 0.05, 3), mat.white(), P(0, -r * 1.3)), mesh(rbox(r * 0.38, r * 1.25, r * 0.38, 0.12, 4), mat.black(), P(0, -r * 2.05))); h.rotation.z = 0.7; g.add(h);
  const glint = mesh(new THREE.TorusGeometry(r * 0.68, r * 0.05, 8, 24, 0.8), mat.flat("#FFFFFF"), P(0, 0, 0.03)); glint.rotation.z = 1.9; g.add(glint); return g;
}

// ------------------------------------------------------------------ the drawer
export const DR = { w: 3.9, L: 12, n: 11, h: 1.9 };
/** a low chest with one drawer as long as a corridor, full of notes. pull(0..1) = how far it's out; bow(i, a) tilts a note. Origin on the floor, at the chest's front; the drawer comes towards you */
export function drawer() {
  const { w, L, n, h } = DR, side = mat.solid("#EFE6EA"), g = group(mesh(rbox(w + 0.5, h, 2.6, 0.16, 4), mat.black(), P(0, h / 2, -1.35)), mesh(rbox(w + 0.7, 0.16, 2.8, 0.06, 2), mat.white(), P(0, h + 0.04, -1.35))), box = new THREE.Group(); g.add(box);
  box.add(mesh(new THREE.BoxGeometry(w - 0.2, 0.1, L), mat.solid("#CDC2C8"), P(0, 0.3, -L / 2)), ...[-1, 1].map((s) => mesh(new THREE.BoxGeometry(0.12, 0.95, L), side, P(s * (w / 2 - 0.12), 0.75, -L / 2))), mesh(rbox(w, 1.55, 0.24, 0.09, 3), mat.black(), P(0, 0.85, 0.05)), mesh(rbox(1.3, 0.2, 0.26, 0.09, 3), mat.white(), P(0, 0.62, 0.26)));
  const lb = decal(2.2, 0.5, (x, a, b) => { rr(x, 0, 0, a, b, 0.1); x.fillStyle = PAL.white; x.fill(); print(x, "SAVED", a / 2, b / 2 + 0.13, 0.26, { set: "head", color: PAL.black }); }, { ppu: 180 }); lb.position.set(0, 1.18, 0.182); box.add(lb);
  const fills = ["#FFFFFF", "#E2D8EC", "#F3EFF2"], notes = Array.from({ length: n }, (_, i) => { const m = mesh(rbox(w - 0.55, 1.3, 0.09, 0.08, 2), mat.solid(fills[i % 3]), P(0, 0.65, 0)), t = mesh(rbox(1.0, 0.3, 0.09, 0.06, 2), mat.solid(fills[i % 3]), P([-0.95, 0, 0.95][i % 3], 1.36, 0)), q = group(m, t); q.position.set(0, 0.36, -0.9 - i * ((L - 2.6) / (n - 1))); box.add(q); return q; });
  g.userData = { box, notes, zOf: (i) => notes[i].position.z, bow(i, a) { notes[i].rotation.x = a; }, pull(p) { box.position.z = 0.1 + (L - 0.6) * p; } }; g.userData.pull(0); return g;
}
/** a puff of dust: soft discs that spread and fade. run(T, t0) */
export function dust(n = 12, seed = 3, R = 1.6) { const m = Array.from({ length: n }, () => mesh(new THREE.SphereGeometry(0.2, 14, 10), mat.flat("#E6D9CC", { transparent: true, depthWrite: false }))), g = group(...m); g.userData = { run(T, t0, life = 1.2) { const x = T - t0; g.visible = x > 0 && x < life; if (!g.visible) return; const p = E.out3(x / life); m.forEach((s, i) => { const a = hash(seed + i) * 6.28, r = R * (0.5 + 0.7 * hash(seed + i + 30)); s.position.set(Math.cos(a) * r * p * 1.3, 0.15 + 0.9 * hash(i + seed + 60) * p, Math.sin(a) * r * p * 0.5 + 0.3); s.scale.setScalar(0.6 + 1.5 * p); s.material.opacity = 0.75 * (1 - x / life); }); } }; return g; }

// ------------------------------------------------------------------ the lesson: a window, a lamp, a short note
const MINI = [["#F3EFF2", "MAKE IT BIG", PAL.black], ["#1D191E", "MY FILE", PAL.white], ["#A083C2", "HERE'S AN IDEA", PAL.black], ["#1D191E", "FROM THE APP", PAL.white], ["#F3EFF2", "ONE MORE THING", PAL.black]];
export const MINI2 = [["#A5443D", "ROUND BUTTONS", PAL.white], ["#E4D9EF", "SHORT SUMMARY", PAL.black]];
/** the little window that shows what's on the board right now. rows(k) = how many lines are in it, 0 to 5. Origin in the middle */
export function windowPane(w = 2.5, h = 2.9, list = MINI) {
  const g = group(mesh(rbox(w + 0.16, h + 0.16, 0.2, 0.18, 4), mat.black()), decal(w, h, (x) => { rr(x, 0, 0, w, h, 0.13); x.fillStyle = PAL.white; x.fill(); x.save(); x.clip(); x.fillStyle = "#A083C2"; x.fillRect(0, 0, w, 0.62); x.restore(); x.fillStyle = x.strokeStyle = PAL.black; x.lineWidth = 0.05; x.beginPath(); x.moveTo(0.16, 0.31); x.quadraticCurveTo(0.42, 0.02, 0.68, 0.31); x.quadraticCurveTo(0.42, 0.6, 0.16, 0.31); x.stroke(); x.beginPath(); x.arc(0.42, 0.31, 0.095, 0, 7); x.fill(); print(x, "AI SEES", 0.84, 0.42, 0.22, { set: "head", align: "left", color: PAL.black }); }, { ppu: 200 })); g.children[1].position.z = 0.108;
  const rows = list.map(([c, t, ink], i) => { const W = w - 0.3, H = 0.36, d = decal(W, H, (x) => { rr(x, 0.02, 0.02, W - 0.04, H - 0.04, 0.08); x.fillStyle = c; x.fill(); x.lineWidth = 0.025; x.strokeStyle = PAL.black; x.stroke(); print(x, t, W / 2, H / 2 + 0.075, 0.15, { set: "head", color: ink }); }, { ppu: 220 }); d.position.set(0, h / 2 - 0.88 - i * 0.43, 0.13); d.renderOrder = 4; g.add(d); return d; });
  g.userData = { w, h, rows, show(T, t0, gap) { rows.forEach((r, i) => { const p = E.back(1.8)(seg(T, t0 + i * gap, t0 + i * gap + 0.22)); r.visible = p > 0.01; r.scale.setScalar(Math.max(0.01, p)); }); } }; return g;
}
/** a warning lamp: a glass dome on a black foot. glow(0..1) brings it up slowly. Origin at the foot */
export function lamp(r = 0.52) {
  const dm = mat.solid("#EADFD8", { roughness: 0.3 }), pts = [...Array(15)].map((_, i) => { const a = (i / 14) * (Math.PI / 2); return new THREE.Vector2(Math.max(0.0001, Math.cos(a) * r), 0.24 + r * 0.45 + Math.sin(a) * r); }); pts.unshift(new THREE.Vector2(r, 0.24));
  const halo = decal(6, 6, (x) => { const q = x.createRadialGradient(3, 3, 0.3, 3, 3, 3); [[0, 0.62], [0.25, 0.36], [0.55, 0.12], [1, 0]].forEach(([p, a]) => q.addColorStop(p, `rgba(168,79,73,${a})`)); x.fillStyle = q; x.fillRect(0, 0, 6, 6); }, { ppu: 40, fog: false }); halo.position.set(0, 0.24 + r * 0.8, -0.5);
  const core = decal(r * 1.5, r * 1.5, (x, w) => { const q = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); [[0, 1], [0.3, 0.75], [1, 0]].forEach(([p, a]) => q.addColorStop(p, `rgba(247,232,213,${a})`)); x.fillStyle = q; x.fillRect(0, 0, w, w); }, { ppu: 200 }); core.position.set(-r * 0.12, 0.26 + r * 0.72, r + 0.02);
  const g = group(mesh(new THREE.CylinderGeometry(r * 1.18, r * 1.3, 0.26, 40), mat.black(), P(0, 0.13, 0)), mesh(new THREE.LatheGeometry(pts, 48), dm), halo, core);
  g.userData = { halo, glow(p) { tint(dm.color, "#EADFD8", PAL.brick, p); dm.emissive.set(PAL.brick).multiplyScalar(0.12 * p); core.visible = p > 0.01; core.material.opacity = p; halo.material.opacity = p; halo.visible = p > 0.01; } }; g.userData.glow(0); return g;
}
/** the note on the fresh board: SHORT SUMMARY, an empty first line and two more. type(0..1) writes ROUND BUTTONS into the first line. Origin in the middle */
export function summary(w = 5.0, h = 3.3) {
  const g = group(mesh(rbox(w, h, 0.22, 0.12, 4), mat.solid("#E4D9EF")), decal(w - 0.1, h - 0.1, (x, W) => { print(x, "SHORT SUMMARY", 0.3, 0.7, Math.min(0.36, (cap("head") * (W - 0.6)) / em("SHORT SUMMARY", "head")), { set: "head", align: "left", color: PAL.black }); x.fillStyle = PAL.black; x.fillRect(0.3, 0.92, W - 0.6, 0.05); x.setLineDash([0.14, 0.1]); x.lineWidth = 0.035; x.strokeStyle = PAL.brick; rr(x, 0.26, 1.16, W - 0.52, 0.72, 0.12); x.stroke(); x.setLineDash([]); ["MAKE IT BIG", "MY FILE"].forEach((t, i) => { x.beginPath(); x.arc(0.42, 2.27 + i * 0.5, 0.075, 0, 7); x.fill(); print(x, t, 0.66, 2.38 + i * 0.5, 0.22, { set: "head", align: "left", color: PAL.black }); }); }, { ppu: 200 })); g.children[1].position.z = 0.122;
  const lw = w - 0.62, bar = mesh(rbox(lw, 0.72, 0.26, 0.12, 4), mat.brick(), P(0, h / 2 - 0.05 - 1.52, 0.2)), t = "ROUND BUTTONS", k = Math.min(0.38, (cap("head") * (lw - 0.5)) / em(t, "head")), s = k / cap("head"), full = em(t, "head") * s, d = decal(full + 0.04, 0.6, (x) => print(x, t, 0.02, 0.3 + k / 2, k, { set: "head", align: "left", color: PAL.white }), { ppu: 220 }); d.geometry.translate((full + 0.04) / 2, 0, 0); d.position.set(-full / 2, h / 2 - 0.05 - 1.52, 0.345); d.renderOrder = 5; const caret = mesh(new THREE.PlaneGeometry(0.06, 0.48), mat.flat(PAL.white), P(0, d.position.y, 0.35)); g.add(bar, d, caret);
  g.userData = { w, h, bar, type(p, T, on) { bar.visible = on > 0; bar.scale.set(1, Math.max(0.01, on), 1); const n = Math.floor(clamp(p) * t.length + 1e-6), q = n ? (em(t.slice(0, n), "head") * s + 0.02) / (full + 0.04) : 0; d.visible = n > 0; d.scale.x = Math.max(0.004, Math.min(1, q)); d.material.map.repeat.x = d.scale.x; caret.visible = on > 0.9 && p < 1; caret.position.x = d.position.x + (n ? em(t.slice(0, n), "head") * s : 0) + 0.06; } }; g.userData.type(0, 0, 0); return g;
}

// ------------------------------------------------------------------ the classroom
/** a school desk with a chair behind it. Origin on the floor, in the middle of the desk */
export function desk() { const b = mat.black(), t = mat.white(), leg = (x, z, h) => mesh(rbox(0.1, h, 0.1, 0.03, 2), b, P(x, h / 2, z)); return group(mesh(rbox(2.3, 0.16, 1.15, 0.06, 3), t, P(0, 1.02, 0)), mesh(rbox(2.0, 0.3, 0.9, 0.05, 2), mat.lav(), P(0, 0.82, 0)), ...[-1, 1].flatMap((s) => [leg(s * 0.98, 0.42, 0.95), leg(s * 0.98, -0.42, 0.95)]), mesh(rbox(1.25, 0.12, 0.9, 0.05, 2), t, P(0, 0.66, -1.35)), mesh(rbox(1.25, 0.62, 0.12, 0.05, 2), t, P(0, 1.5, -1.82)), ...[-1, 1].flatMap((s) => [leg(s * 0.5, -1.0, 0.62), leg(s * 0.5, -1.8, 1.7)])); }
/** the school bell: a dome with a hammer. ring(T, t0) */
export function bell(r = 0.55) { const dome = mesh(new THREE.SphereGeometry(r, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), mat.black({ roughness: 0.35 })); dome.rotation.x = Math.PI / 2; dome.scale.y = 0.7; const arm = group(mesh(rbox(0.09, r * 1.5, 0.09, 0.03, 2), mat.white(), P(0, r * 0.75, 0)), mesh(new THREE.SphereGeometry(0.15, 18, 12), mat.white(), P(0, r * 1.5, 0))); arm.position.set(-r * 1.55, -r * 1.1, 0.16); const b = group(mesh(new THREE.CylinderGeometry(r * 0.2, r * 0.2, 0.2, 20).rotateX(Math.PI / 2), mat.white(), P(0, 0, r * 0.68)), dome), g = group(mesh(rbox(r * 3.6, r * 2.7, 0.14, 0.2, 4), mat.white(), P(-r * 0.4, 0, -0.09)), b, arm); g.userData = { ring(T, t0, dur = 1.2) { const x = T - t0, on = x > 0 && x < dur ? 1 - 0.6 * (x / dur) : 0; arm.rotation.z = -0.24 + 0.17 * on * Math.sin(T * 34); b.rotation.z = 0.05 * on * Math.sin(T * 34); b.position.x = 0.03 * on * Math.sin(T * 34); } }; return g; }
export { tint, blob, card, text3 };
