// This round's own things: the slides about the wrong and the right python, the screen as tall as a house, the four lamps, the coders,
// the mountain of work, the stone slabs, Gamma's one sheet, the building site and the shop. The python itself is in python.js.
import { THREE, PAL, E, seg, mix, clamp, mat, mesh, group, rbox, text3, decal, print, rr, em, cap, label, card } from "./lib.js";
import * as O from "./objects.js";

const at = (x, y, z = 0) => ({ x, y, z });
const FLOOR = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.004);
/** what sinks below the floor isn't drawn any more */
export const cut = (o) => { o.traverse((m) => { if (m.material) (Array.isArray(m.material) ? m.material : [m.material]).forEach((q) => { q.clippingPlanes = [FLOOR]; }); }); return o; };
const glowTex = (() => { let t; return () => { if (t) return t; const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"), g = x.createRadialGradient(128, 128, 0, 128, 128, 128); for (let i = 0; i <= 16; i += 1) { const u = i / 16; g.addColorStop(u, `rgba(255,255,255,${((1 - u) ** 2.1).toFixed(4)})`); } x.fillStyle = g; x.fillRect(0, 0, 256, 256); return (t = new THREE.CanvasTexture(c)); }; })();

// ------------------------------------------------------------------ the slides. Every drawing is 4.2 x 2.3625
const BR = "#A5443D", DK = "#7C302C", CREAM = "#EBCFB2", K = PAL.black;
/** a drawn python along these points: body, patches, head at the last point */
function worm(x, P, w, { patch = true } = {}) {
  const path = () => { x.beginPath(); x.moveTo(...P[0]); for (let i = 1; i < P.length - 1; i += 1) { const a = P[i], b = P[i + 1]; x.quadraticCurveTo(a[0], a[1], i === P.length - 2 ? b[0] : (a[0] + b[0]) / 2, i === P.length - 2 ? b[1] : (a[1] + b[1]) / 2); } };
  x.save(); x.lineCap = x.lineJoin = "round"; path(); x.lineWidth = w; x.strokeStyle = BR; x.stroke(); if (patch) { path(); x.setLineDash([0.001, w * 1.25]); x.lineWidth = w * 0.55; x.strokeStyle = DK; x.stroke(); x.setLineDash([]); }
  const [a, b] = P.slice(-2), t = Math.atan2(b[1] - a[1], b[0] - a[0]); x.translate(...b); x.rotate(t); x.strokeStyle = K; x.lineWidth = w * 0.12; x.beginPath(); x.moveTo(w * 0.8, 0); x.lineTo(w * 1.5, 0); x.lineTo(w * 1.8, -w * 0.2); x.moveTo(w * 1.5, 0); x.lineTo(w * 1.8, w * 0.2); x.stroke(); x.fillStyle = BR; x.beginPath(); x.ellipse(w * 0.2, 0, w * 0.85, w * 0.66, 0, 0, 7); x.fill();
  [-1, 1].forEach((q) => { x.fillStyle = "#fff"; x.beginPath(); x.arc(w * 0.34, q * w * 0.34, w * 0.2, 0, 7); x.fill(); x.fillStyle = K; x.beginPath(); x.arc(w * 0.4, q * w * 0.34, w * 0.11, 0, 7); x.fill(); }); x.restore();
}
const bar = (x, a, b, w, h, c) => { rr(x, a, b, w, h, h / 2); x.fillStyle = c; x.fill(); }, head = (x, t, k = 0.32) => print(x, t, 0.26, 0.24 + k, k, { set: "head", align: "left", color: K }), text = (x, a, b, W) => W.forEach((w, i) => bar(x, a, b + i * 0.3, w, 0.15, "#DDD3DA"));
/** eight perfect slides about the snake */
export const SNAKE = [
  (x) => { x.fillStyle = K; x.beginPath(); x.ellipse(2.95, 1.2, 0.86, 0.86, 0, 0, 7); x.fill(); print(x, "PYTHON", 0.24, 1.3, 0.36, { set: "head", align: "left", color: K }); bar(x, 0.26, 1.56, 1.1, 0.14, "#DDD3DA"); },
  (x) => { head(x, "HOME"); x.strokeStyle = K; x.lineCap = "round"; x.lineWidth = 0.2; x.beginPath(); x.moveTo(3.2, 2.5); x.lineTo(3.2, 0.2); x.moveTo(3.2, 1.05); x.lineTo(1.3, 0.85); x.stroke(); worm(x, [[3.6, 0.55], [2.95, 0.5], [2.7, 1.0], [2.3, 1.25], [1.9, 0.85], [1.7, 1.5], [1.35, 1.75]], 0.24); text(x, 0.26, 1.15, [0.75, 0.6]); },
  (x) => { head(x, "FOOD"); worm(x, [[0.3, 1.9], [0.9, 1.35], [1.4, 2.05], [2.0, 1.75], [2.35, 1.5]], 0.32); x.fillStyle = "#8E8580"; x.beginPath(); x.ellipse(3.4, 1.55, 0.3, 0.2, 0, 0, 7); x.arc(3.12, 1.4, 0.13, 0, 7); x.fill(); x.strokeStyle = "#8E8580"; x.lineWidth = 0.05; x.beginPath(); x.moveTo(3.68, 1.6); x.quadraticCurveTo(3.95, 1.75, 3.9, 1.3); x.stroke(); x.fillStyle = K; x.beginPath(); x.arc(3.12, 1.52, 0.035, 0, 7); x.fill(); },
  (x) => { head(x, "SIZE"); worm(x, [[0.35, 1.2], [1, 1.02], [1.7, 1.28], [2.4, 1.02], [3.0, 1.18], [3.3, 1.15]], 0.3); rr(x, 0.3, 1.68, 3.6, 0.42, 0.06); x.fillStyle = PAL.lav; x.fill(); x.fillStyle = K; for (let i = 0; i <= 12; i += 1) x.fillRect(0.42 + i * 0.28, 1.68, 0.035, i % 3 ? 0.14 : 0.25); },
  (x) => { head(x, "SKIN"); for (let r = 0; r < 3; r += 1) for (let i = 0; i < 7; i += 1) { x.fillStyle = [BR, DK, CREAM][(i + r * 2) % 3]; x.beginPath(); const a = 0.55 + i * 0.52 + (r % 2) * 0.26, b = 1.02 + r * 0.42; x.moveTo(a, b - 0.24); x.lineTo(a + 0.24, b); x.lineTo(a, b + 0.24); x.lineTo(a - 0.24, b); x.fill(); } },
  (x) => { head(x, "SPEED"); [0.25, 0.4, 0.33].forEach((v, i) => { rr(x, 0.4 + i * 0.6, 2.1 - v * 2, 0.42, v * 2, 0.05); x.fillStyle = i === 1 ? PAL.lav : K; x.fill(); }); worm(x, [[2.3, 2.0], [2.7, 1.5], [3.0, 1.9], [3.3, 1.3], [3.5, 0.95]], 0.22); },
  (x) => { head(x, "SLEEP"); x.lineCap = "round"; worm(x, [[2.1, 2.0], [3.6, 2.0], [3.7, 1.35], [2.4, 1.3], [2.5, 1.75], [3.1, 1.68]], 0.28); print(x, "z", 3.5, 0.95, 0.24, { set: "head", color: K }); print(x, "z", 3.8, 0.62, 0.17, { set: "head", color: K }); text(x, 0.26, 1.15, [1.15, 0.9, 1.0]); },
  (x) => { print(x, "THANK YOU", 2.1, 0.95, 0.36, { set: "head", color: K }); worm(x, [[0.4, 1.7], [1.1, 1.35], [1.7, 2.0], [2.4, 1.4], [3.0, 1.75], [3.3, 1.65]], 0.26); },
];
const code = (x, a, b, L, k = 0.17) => { const n = L.length; rr(x, a, b, 3.72, n * 0.34 + 0.26, 0.12); x.fillStyle = K; x.fill(); L.forEach((t, i) => print(x, t.trimStart(), a + 0.2 + (t.length - t.trimStart().length) * 0.13, b + 0.39 + i * 0.34, k, { align: "left", color: i % 2 ? "#CDB6E6" : "#FFFFFF" })); };
/** the same eight, about the python that people write */
export const CODE = [
  (x) => { rr(x, 2.52, 0.5, 1.42, 1.4, 0.24); x.fillStyle = PAL.lav; x.fill(); print(x, "</>", 3.23, 1.38, 0.4, { set: "head", color: K }); print(x, "PYTHON", 0.24, 1.3, 0.33, { set: "head", align: "left", color: K }); bar(x, 0.26, 1.56, 1.1, 0.14, "#DDD3DA"); },
  (x) => { head(x, "HELLO"); code(x, 0.24, 0.95, ["name = \"team\"", "print(\"Hi\", name)"]); },
  (x) => { head(x, "LISTS"); ["A", "B", "C", "D"].forEach((t, i) => { rr(x, 0.28 + i * 0.94, 1.05, 0.82, 0.82, 0.12); x.fillStyle = i === 2 ? PAL.lav : K; x.fill(); print(x, t, 0.69 + i * 0.94, 1.6, 0.3, { set: "head", color: i === 2 ? K : "#fff" }); }); },
  (x) => { head(x, "LOOPS"); code(x, 0.24, 0.95, ["for n in names:", "  print(n)"]); },
  (x) => { head(x, "IF"); code(x, 0.24, 0.85, ["if tired:", "  coffee()", "else: code()"]); },
  (x) => { head(x, "TESTS"); [0, 1, 2].forEach((i) => { const y = 1.0 + i * 0.4; x.fillStyle = i === 2 ? PAL.brick : PAL.lav; x.beginPath(); x.arc(0.45, y + 0.08, 0.14, 0, 7); x.fill(); bar(x, 0.78, y, [2.6, 2.0, 2.3][i], 0.17, "#DDD3DA"); }); },
  (x) => { head(x, "DATA"); [0.35, 0.5, 0.45, 0.75, 1].forEach((v, i) => { rr(x, 0.4 + i * 0.7, 2.12 - v * 1.2, 0.5, v * 1.2, 0.06); x.fillStyle = i % 2 ? PAL.lav : K; x.fill(); }); },
  (x) => { print(x, "THANK YOU", 2.1, 1.1, 0.36, { set: "head", color: K }); print(x, "</>", 2.1, 1.86, 0.36, { set: "head", color: "#8E6DB5" }); },
];
/** the grid on the big screen: three to a row, the ninth place is free */
export const SW = 2.72, SH = (SW * 9) / 16, GRID = (i) => [(i % 3 - 1) * 2.94, (1 - Math.floor(i / 3)) * 1.76, 0.2];
export const deck = (D, o) => D.map((d) => O.slide(d, { w: SW, thin: 0.75, ...o }));

/** the same slide in another colour, after Gamma has been there */
export const tinted = (f) => { const k = SW / 4.2; return card(SW, SH, 0.18 * k, (x) => { x.scale(k, k); f(x); }, { fill: "#BFA6D9", edge: 0.07 * k * 0.75, rim: 0.05 * k, gap: 0.05 * k, depth: 0.14, ppu: 170 }); };

/** a screen as tall as a house. Origin on the floor; the middle of its picture is at (0, MID) */
export function bigScreen({ low = 1.95 } = {}) {
  const w = 9.1, h = 5.5, mid = low + h / 2, slots = Array.from({ length: 9 }, (_, i) => { const s = mesh(rbox(SW + 0.12, SH + 0.12, 0.04, 0.09, 2), mat.solid("#EFE6EC", { roughness: 0.9 })); const p = GRID(i); s.position.set(p[0], mid + p[1], 0.17); return s; });
  const g = group(mesh(rbox(w + 0.34, h + 0.34, 0.42, 0.26, 5), mat.black(), at(0, mid, -0.1)), mesh(rbox(w, h, 0.1, 0.12, 3), mat.solid("#FBF8FA", { roughness: 0.9 }), at(0, mid, 0.1)), ...slots, ...[-1, 1].flatMap((q) => [mesh(rbox(0.36, low + 0.4, 0.36, 0.08, 3), mat.black(), at(q * 3.1, low / 2, -0.35)), mesh(rbox(1.1, 0.22, 2.0, 0.1, 3), mat.black(), at(q * 3.1, 0.11, -0.35))]));
  g.userData = { MID: mid, W: w, H: h }; return g;
}

// ------------------------------------------------------------------ the team: people who write code
/** a small swivel chair with a laptop on an arm, screen to the lens. Origin on the floor */
export function seat(lines, i = 0) {
  const k = mat.black(), w = mat.white(), lap = group(mesh(rbox(1.18, 0.82, 0.08, 0.07, 3), k, at(0, 0.41, 0)), mesh(rbox(1.18, 0.07, 0.66, 0.03, 2), w, at(0, 0, 0.32))), scr = decal(1.06, 0.7, (x) => { x.fillStyle = "#1D191E"; x.fillRect(0, 0, 1.06, 0.7); lines.forEach((t, n) => print(x, t, 0.08, 0.2 + n * 0.19, 0.105, { align: "left", color: n % 2 ? "#CDB6E6" : "#fff" })); }, { ppu: 260 }); scr.position.set(0, 0.42, 0.045); lap.add(scr); lap.children[0].rotation.x = scr.rotation.x = -0.12; lap.position.set(0.86, 0.82, 0.1);
  const g = group(mesh(rbox(0.95, 0.24, 0.85, 0.11, 4), k, at(0, 0.62, 0)), mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.5, 14), w, at(0, 0.32, 0)), mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.12, 28), k, at(0, 0.1, 0)), mesh(rbox(0.7, 0.07, 0.12, 0.03, 2), w, at(0.6, 0.78, 0.1)), lap); g.userData = { lap, SEAT: 0.74, i }; return g;
}
export const LINES = [["for x in y:", "  run(x)"], ["def fix():", "  pass"], ["import re", "print(1)"], ["while True:", "  code()"]];
/** a colleague: a white pointer with a black edge */
export const mate = () => O.cursor("#F3EFF2");

// ------------------------------------------------------------------ the exam: four lamps
export const NAMES = ["SERVICE", "WORK", "AI", "DESIGN"];
/** lamp(i): a globe with its number on a post, the name on a plate. rise(p, high) brings it out of the floor (0 to 1) with its globe that high,
 *  lit(k) turns it on. Origin on the floor */
export function lamp(i) {
  const R = 0.62, k = mat.black(), glass = mat.solid("#554A5B", { roughness: 0.35 }), post = mesh(new THREE.CylinderGeometry(0.1, 0.12, 1, 18).translate(0, -0.5, 0), k), foot = mesh(new THREE.CylinderGeometry(0.42, 0.55, 0.2, 32), k, at(0, 0.1, 0)), top = group(mesh(new THREE.SphereGeometry(R, 40, 28), glass), mesh(new THREE.CylinderGeometry(0.3, 0.36, 0.24, 28), k, at(0, -R - 0.02, 0)), mesh(new THREE.CylinderGeometry(0.14, 0.24, 0.16, 24), k, at(0, R + 0.03, 0)));
  const no = [PAL.black, "#8A7D92"].map((c) => { const d = decal(0.8, 0.8, (x) => print(x, String(i + 1), 0.4, 0.62, 0.44, { set: "head", color: c }), { ppu: 200 }); d.renderOrder = 9; d.material.depthTest = true; top.add(d); return d; }), halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: "#FFF1D6", transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); halo.scale.setScalar(4.4); const rim = mesh(new THREE.TorusGeometry(R + 0.015, 0.05, 12, 64), k); top.add(halo, rim);
  const plate = label(NAMES[i], { h: 0.5, ppu: 220 }), g = group(foot, post, top, plate), ON = new THREE.Color("#FFF9EE"), OFF = new THREE.Color("#554A5B");
  cut(g); g.userData = { R, top, halo, plate, rise(p, high = 4.4) { g.visible = p > 0.001; const y = high - (high + 1.6) * (1 - p); top.position.y = y; post.position.y = y - R; post.scale.y = Math.max(0.01, high - R); foot.position.y = 0.1 - 1.2 * (1 - p); plate.position.set(0, y - 1.18, 0.3); }, lit(v, T = 0) { glass.color.copy(OFF).lerp(ON, v); glass.emissive.copy(ON).multiplyScalar(0.55 * v); halo.visible = v > 0.01; halo.material.opacity = v * (0.42 + 0.03 * Math.sin(T * 2.2 + i)); no[0].visible = v > 0.5; no[1].visible = v <= 0.5; plate.visible = v > 0.02; plate.scale.setScalar(Math.max(0.01, E.back(1.8)(clamp(v)))); }, face(cam) { no.forEach((d) => { d.position.set(0, 0, 0); const q = cam.position.clone().sub(g.position).sub(top.position).normalize(); d.position.copy(q.multiplyScalar(R + 0.03)); d.quaternion.copy(cam.quaternion); }); plate.quaternion.copy(cam.quaternion); rim.quaternion.copy(cam.quaternion); } };
  g.userData.rise(1); g.userData.lit(0); return g;
}

// ------------------------------------------------------------------ what a talk needs
/** a speaker's desk with a microphone and a sign. Origin on the floor; you stand on TOP */
export function lectern() {
  const k = mat.black(), w = mat.white(), f = decal(1.8, 0.7, (x) => print(x, "MY TALK", 0.9, 0.47, 0.25, { set: "head" }), { ppu: 200 }); f.position.set(0, 0.95, 0.515); const mic = group(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.75, 10), w, at(0, 0.35, 0)), mesh(new THREE.CapsuleGeometry(0.11, 0.16, 6, 16), k, at(0, 0.8, 0))); mic.position.set(0.72, 1.62, 0.2); mic.rotation.z = 0.35;
  const g = group(mesh(rbox(2.1, 1.5, 1.0, 0.12, 4), k, at(0, 0.8, 0)), mesh(rbox(2.4, 0.16, 1.2, 0.07, 3), w, at(0, 1.6, 0)), f, mic); g.userData = { TOP: 1.7 }; return g;
}
/** one block of the mountain. kind: ? or what has to be built */
export function block(kind, s = 1.12) {
  const q = kind === "?", d = decal(s, s, (x) => { x.scale(s, s); const c = q ? "#fff" : K; x.fillStyle = x.strokeStyle = c; x.lineWidth = 0.06; x.lineCap = x.lineJoin = "round";
    if (q) print(x, "?", 0.5, 0.76, 0.52, { set: "head" }); if (kind === "T") print(x, "Aa", 0.5, 0.68, 0.36, { set: "head", color: K });
    if (kind === "box") { x.setLineDash([0.12, 0.11]); x.strokeRect(0.24, 0.28, 0.52, 0.44); } if (kind === "pic") { rr(x, 0.18, 0.24, 0.64, 0.52, 0.06); x.fill(); x.fillStyle = "#fff"; x.beginPath(); x.arc(0.64, 0.38, 0.06, 0, 7); x.fill(); x.beginPath(); x.moveTo(0.22, 0.72); x.lineTo(0.42, 0.42); x.lineTo(0.55, 0.62); x.lineTo(0.63, 0.54); x.lineTo(0.78, 0.72); x.fill(); }
    if (kind === "line") [0.3, 0.5, 0.7].forEach((y, i) => { x.beginPath(); x.moveTo(0.2, y); x.lineTo([0.8, 0.62, 0.72][i], y); x.stroke(); }); if (kind === "move") { x.beginPath(); x.moveTo(0.5, 0.18); x.lineTo(0.5, 0.82); x.moveTo(0.18, 0.5); x.lineTo(0.82, 0.5); [[0.5, 0.18, 0, 1], [0.5, 0.82, 0, -1], [0.18, 0.5, 1, 0], [0.82, 0.5, -1, 0]].forEach(([a, b, u, v]) => { x.moveTo(a + u * 0.1 + v * 0.1, b + v * 0.1 + u * 0.1); x.lineTo(a, b); x.lineTo(a + u * 0.1 - v * 0.1, b + v * 0.1 - u * 0.1); }); x.stroke(); }
  }, { ppu: 170 }); d.position.z = s * 0.45 + 0.012; return cut(group(mesh(rbox(s, s, s * 0.9, 0.13, 4), q ? mat.black() : mat.white()), d));
}
/** where the blocks of the mountain lie: [kind, x, y] of each middle, from the bottom up. The first seven are thinking, the rest is doing */
export const PILE = (() => { const s = 1.16, out = [], R = [["?", "?", "?", "?"], ["?", "?", "?"], ["box", "T", "pic", "line"].slice(0, 2), ["pic"]]; [[-1.5, 0], [-1, 1], [-0.5, 2], [0, 3]].forEach(([x0, r]) => R[r].forEach((k, i) => out.push([k, (x0 + i) * s, (r + 0.5) * s]))); return [...out, ["line", -1.62 * s, 2.5 * s], ["move", 1.62 * s, 2.5 * s]].slice(0, 12); })();
/** one stone slab, as tall as you: a finished slide somebody has to check. Origin at its foot, in the middle */
export function stone(i) {
  const f = decal(1.7, 2.2, (x, w) => { print(x, String(i + 1), 0.42, 0.72, 0.46, { set: "head", color: K }); x.strokeStyle = K; x.lineWidth = 0.06; [1.3, 1.0, 1.2].forEach((b, n) => bar(x, 0.2, 0.98 + n * 0.27, b, 0.13, "#8E8580")); x.lineJoin = "miter"; x.strokeRect(w - 0.62, 1.66, 0.4, 0.4); }, { ppu: 140 }); f.position.set(0, 1.18, 0.172);
  const g = cut(group(mesh(rbox(1.9, 2.4, 0.32, 0.09, 3), mat.solid("#CFC2C6", { roughness: 0.85 }), at(0, 1.2, 0)), f)); return g;
}

// ------------------------------------------------------------------ Gamma's one sheet
export const SHEET = { w: 5.0, h: 5.5, y: (i) => 5.5 / 2 - 1.28 - i * 0.53 };
/** the outline: one sheet, eight lines. line(i, k) = how far line i has come in. Line one is left empty, its words are things of their own. Origin in the middle */
export function sheet8() {
  const { w, h, y } = SHEET, g = card(w, h, 0.22, (x) => { print(x, "OUTLINE", 0.36, 0.74, 0.36, { set: "head", align: "left", color: K }); x.fillStyle = "#E6DCE4"; for (let i = 0; i < 9; i += 1) x.fillRect(0.36, 1.02 + i * 0.53, w - 0.72, 0.02); }, { edge: 0.08, rim: 0.0001, gap: 0.0001, depth: 0.1, ppu: 150 });
  const rows = Array.from({ length: 8 }, (_, i) => { const n = decal(0.5, 0.46, (x) => print(x, String(i + 1), 0.25, 0.34, 0.23, { set: "head", color: K }), { ppu: 230 }), t = i ? decal(3.4, 0.3, (x) => bar(x, 0, 0.06, [0, 2.9, 2.2, 3.1, 2.5, 2.8, 2.0, 2.4][i], 0.18, "#CFC4CC"), { ppu: 120 }) : null; n.position.set(-w / 2 + 0.6, y(i), 0.03); if (t) t.position.set(-w / 2 + 1.05 + 1.7, y(i), 0.03); [n, t].forEach((o) => { if (o) o.renderOrder = 4; }); g.add(n, ...(t ? [t] : [])); return [n, t]; });
  g.userData.line = (i, k) => rows[i].forEach((o) => { if (o) { o.visible = k > 0.01; o.scale.setScalar(Math.max(0.01, k)); } }); return g;
}
/** words as thin letters that can move one by one. Origin at the left end, in the middle of the capitals */
export function words(t, size, color = PAL.black) { return text3(t, mat.flat(color), { size, depth: 0.04, bevel: 0.004, align: "left", track: 0.012 }); }
/** a magnifying glass with a lavender rim. Origin in the middle of the glass */
export function lens(r = 0.75) {
  const g = group(mesh(new THREE.TorusGeometry(r, r * 0.1, 16, 64), mat.lav()), mesh(new THREE.TorusGeometry(r * 1.09, r * 0.045, 10, 64), mat.black()), mesh(new THREE.CircleGeometry(r, 56), new THREE.MeshBasicMaterial({ color: "#FFFFFF", transparent: true, opacity: 0.16, depthWrite: false }), at(0, 0, -0.12))), h = group(mesh(rbox(r * 0.24, r * 0.4, r * 0.24, 0.05, 3), mat.white(), at(0, -r * 1.28)), mesh(rbox(r * 0.32, r * 1.1, r * 0.32, 0.12, 4), mat.black(), at(0, -r * 1.95))); h.rotation.z = 0.75; g.add(h);
  const glint = mesh(new THREE.TorusGeometry(r * 0.8, r * 0.035, 8, 24, 0.7), mat.flat("#FFFFFF"), at(0, 0, 0.03)); glint.rotation.z = 1.9; g.add(glint); return g;
}
/** a deep armchair you can sit back in, from the side of the viewer: its back to the lens. Origin on the floor, seat at SEAT */
export function armchair() { const k = mat.black(), l = mat.lav(), g = group(mesh(rbox(1.9, 0.6, 1.5, 0.24, 5), k, at(0, 0.5, 0)), mesh(rbox(1.35, 0.26, 1.2, 0.12, 4), l, at(0, 0.86, 0.12)), mesh(rbox(1.7, 1.5, 0.42, 0.2, 5), k, at(0, 1.1, -0.6)), ...[-1, 1].map((q) => mesh(rbox(0.38, 0.85, 1.5, 0.18, 5), k, at(q * 0.88, 0.82, 0.05)))); g.userData = { SEAT: 1.0 }; return g; }

// ------------------------------------------------------------------ the building site
const LINE = "#FFFFFF", plan = (draw) => (x, w, h) => { x.fillStyle = "#8E6DB5"; x.fillRect(0, 0, w, h); x.strokeStyle = "rgba(255,255,255,0.22)"; x.lineWidth = 0.012; for (let a = 0.3; a < w; a += 0.3) { x.beginPath(); x.moveTo(a, 0); x.lineTo(a, h); x.stroke(); } for (let b = 0.3; b < h; b += 0.3) { x.beginPath(); x.moveTo(0, b); x.lineTo(w, b); x.stroke(); } x.strokeStyle = LINE; x.lineWidth = 0.05; x.lineJoin = x.lineCap = "round"; draw(x, w, h); };
export const HOUSE_PLAN = plan((x, w, h) => { const c = w * 0.42, W = 1.3, y0 = h - 0.32; x.strokeRect(c - W / 2, y0 - 1.5, W, 1.5); [0.5, 1.0].forEach((v) => { x.beginPath(); x.moveTo(c - W / 2, y0 - v); x.lineTo(c + W / 2, y0 - v); x.stroke(); }); [0, 1, 2].forEach((r) => [-0.36, 0.36].forEach((d) => { if (r || d < 0) x.strokeRect(c + d - 0.13, y0 - 0.38 - r * 0.5, 0.26, 0.24); })); x.strokeRect(c + 0.22, y0 - 0.38, 0.26, 0.38); x.beginPath(); x.moveTo(c - W / 2 - 0.12, y0 - 1.5); x.lineTo(c, y0 - 2.05); x.lineTo(c + W / 2 + 0.12, y0 - 1.5); x.stroke(); });
export const SNAKE_PLAN = plan((x, w, h) => { const one = (cx, cy, s, f) => { x.lineWidth = 0.11 * s; x.beginPath(); for (let i = 0; i <= 30; i += 1) { const u = i / 30, a = cx + f * (u - 0.5) * 1.7 * s, b = cy + 0.24 * s * Math.sin(u * 10); if (i) x.lineTo(a, b); else x.moveTo(a, b); } x.stroke(); x.fillStyle = LINE; x.beginPath(); x.ellipse(cx + f * 0.92 * s, cy + 0.24 * s * Math.sin(10), 0.17 * s, 0.12 * s, 0, 0, 7); x.fill(); x.fillStyle = "#8E6DB5"; x.beginPath(); x.arc(cx + f * 0.97 * s, cy + 0.24 * s * Math.sin(10) - 0.03 * s, 0.035 * s, 0, 7); x.fill(); }; one(w * 0.34, h * 0.26, 0.95, 1); one(w * 0.68, h * 0.5, 0.95, -1); one(w * 0.36, h * 0.77, 0.95, 1); });
/** a blueprint, a thick sheet with print on both sides hidden. Origin in the middle */
export function blueprint(draw, w = 3.0, h = 2.5) { const f = decal(w - 0.14, h - 0.14, draw, { ppu: 210 }); f.position.z = 0.045; f.renderOrder = 3; return group(mesh(rbox(w, h, 0.07, 0.05, 2), mat.white()), f); }
/** a drawing table that leans towards you. Origin on the floor; the middle of its top is at TOP, tilted by TILT */
export function table() { const k = mat.black(), top = mesh(rbox(3.5, 0.14, 3.0, 0.06, 3), mat.white(), at(0, 1.55, 0)); top.rotation.x = 0.85; const g = group(top, ...[-1, 1].flatMap((q) => [mesh(rbox(0.16, 1.6, 0.16, 0.05, 2), k, at(q * 1.3, 0.8, 0)), mesh(rbox(0.2, 0.14, 1.7, 0.06, 2), k, at(q * 1.3, 0.07, 0))])); g.userData = { TOP: 1.55, TILT: 0.85 }; return g; }
/** a tick drawn by hand in brick. draw(p) = how far the pen has come */
export function tick(s = 1) { const P = [[-0.5, 0.02], [-0.14, -0.36], [0.56, 0.48]].map(([a, b]) => [a * s, b * s]), m = mat.flat("#FFFFFF"), leg = (a, b) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), q = mesh(rbox(1, 0.2 * s, 0.09, 0.045, 2), mat.brick()); q.userData = { a, b, l }; q.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]); return q; }, L = [leg(P[0], P[1]), leg(P[1], P[2])], g = group(...L); void m; g.userData = { draw(p) { L.forEach((q, i) => { const { a, b, l } = q.userData, k = clamp(p * 2 - i); q.visible = k > 0.01; q.scale.x = Math.max(0.01, k * (l + 0.18 * s)); q.position.set(mix(a[0], b[0], k / 2), mix(a[1], b[1], k / 2), 0.03 * i); }); } }; g.userData.draw(1); return g; }
/** a tower crane. turn(a) swings the arm (0 = to the right), hook(x, len) runs the hook along it. HOOK() says where it hangs. Origin on the floor */
export function crane(H = 7.3) {
  const k = mat.black(), b = mat.brick(), bars = [], beam = (to, a, c, r, m = k) => { const A = new THREE.Vector3(...a), C = new THREE.Vector3(...c), q = mesh(new THREE.CylinderGeometry(r, r, A.distanceTo(C), 8), m); q.position.copy(A).lerp(C, 0.5); q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), C.sub(A).normalize()); to.add(q); bars.push(q); return q; }, g = new THREE.Group(), arm = new THREE.Group(), e = 0.36;
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => beam(g, [x * e, 0, z * e], [x * e, H, z * e], 0.07)); for (let i = 0; i < 9; i += 1) { const y = (i * H) / 9, s = i % 2 ? 1 : -1; beam(g, [-s * e, y, e], [s * e, y + H / 9, e], 0.045); beam(g, [e, y, -s * e], [e, y + H / 9, s * e], 0.045); }
  g.add(mesh(rbox(2.2, 0.36, 2.2, 0.12, 3), mat.white(), at(0, 0.18, 0))); arm.position.y = H; beam(arm, [-2.4, 0, 0], [7.4, 0, 0], 0.12); beam(arm, [-0.2, 0.55, 0], [7.2, 0.1, 0], 0.06); for (let i = 0; i < 9; i += 1) beam(arm, [i * 0.8, 0, 0], [i * 0.8 + 0.4, mix(0.55, 0.12, (i * 0.8 + 0.4) / 7.2), 0], 0.04); beam(arm, [0, 0, 0], [0, 0.85, 0], 0.1); beam(arm, [0, 0.85, 0], [-2.3, 0, 0], 0.04); beam(arm, [0, 0.85, 0], [5, 0.25, 0], 0.04); arm.add(mesh(rbox(1.1, 0.9, 0.9, 0.12, 3), k, at(-2.2, -0.35, 0)), mesh(rbox(0.9, 0.85, 0.9, 0.12, 3), mat.white(), at(0.1, -0.5, 0.5)), mesh(rbox(0.66, 0.4, 0.06, 0.05, 2), k, at(0.1, -0.42, 0.97)));
  const line = mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 8).translate(0, -0.5, 0), k), hk = group(mesh(rbox(0.34, 0.3, 0.3, 0.08, 3), b), mesh(new THREE.TorusGeometry(0.15, 0.05, 8, 20, 4.4), k, at(0, -0.28, 0))); arm.add(line, hk); g.add(arm);
  g.userData = { H, turn(a) { arm.rotation.y = a; }, hook(x, len) { line.position.set(x, 0, 0); line.scale.y = len; hk.position.set(x, -len, 0); } }; g.userData.hook(5, 1.5); return g;
}
/** the house, storey by storey: [the parts, their height]. Origin of each at its own foot */
export const FL = { w: 3.5, h: 1.28, d: 2.2 };
export function storey(i) {
  const { w, h, d } = FL, g = group(mesh(rbox(w, h - 0.03, d, 0.08, 3), i % 2 ? mat.solid("#E9DDE8") : mat.white(), at(0, h / 2, 0))), win = (x) => g.add(mesh(rbox(0.62, 0.66, 0.1, 0.06, 3), mat.black(), at(x, h * 0.54, d / 2)), mesh(rbox(0.46, 0.5, 0.06, 0.04, 2), mat.lav(), at(x, h * 0.54, d / 2 + 0.04)));
  if (i === 0) { win(-1.05); g.add(mesh(rbox(0.8, 1.0, 0.12, 0.06, 3), mat.brick(), at(0.55, 0.5, d / 2)), mesh(new THREE.SphereGeometry(0.06, 12, 8), mat.white(), at(0.8, 0.5, d / 2 + 0.09))); } else [-1.05, 0, 1.05].forEach(win); return g;
}
export function roof() { const { w, d } = FL, s = new THREE.Shape(); s.moveTo(-w / 2 - 0.25, 0); s.lineTo(w / 2 + 0.25, 0); s.lineTo(0, 1.35); s.closePath(); const m = mesh(new THREE.ExtrudeGeometry(s, { depth: d + 0.3, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 3 }), mat.lav(), at(0, 0.05, -(d + 0.3) / 2)); return group(m, mesh(rbox(0.5, 1.2, 0.5, 0.06, 3), mat.black(), at(1.0, 0.95, -0.2))); }

// ------------------------------------------------------------------ the shop
/** a shopping trolley from the side, its handle on the left. Origin on the floor; roll(d) turns the wheels, wobble(a) the front one */
export function trolley() {
  const m = mat.black(), g = new THREE.Group(), wire = (a, b, r = 0.035) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), q = mesh(new THREE.CylinderGeometry(r, r, A.distanceTo(B), 8), m); q.position.copy(A).lerp(B, 0.5); q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); g.add(q); }, y0 = 0.95, y1 = 1.85, F = [[-1.1, y0], [1.05, y0], [1.35, y1], [-1.35, y1]];
  [0.55, -0.55].forEach((z) => { F.forEach((p, i) => wire([...p, z], [...F[(i + 1) % 4], z], 0.055)); for (let i = 1; i < 7; i += 1) wire([mix(-1.1, 1.05, i / 7), y0, z], [mix(-1.35, 1.35, i / 7), y1, z]); [0.35, 0.68].forEach((k) => wire([mix(-1.1, -1.35, k), mix(y0, y1, k), z], [mix(1.05, 1.35, k), mix(y0, y1, k), z])); wire([-1.0, y0, z], [-0.85, 0.32, z], 0.055); wire([0.95, y0, z], [0.85, 0.32, z], 0.055); wire([-0.85, 0.32, z], [0.85, 0.32, z], 0.055); wire([-1.35, y1, z], [-1.75, y1 + 0.3, z], 0.055); });
  F.forEach((p) => wire([...p, 0.55], [...p, -0.55], 0.055)); [-0.28, 0, 0.28].forEach((z) => { wire([1.05, y0, z], [1.35, y1, z]); wire([-1.1, y0, z], [-1.35, y1, z]); }); g.add(mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.35, 14).rotateX(Math.PI / 2), mat.lav(), at(-1.77, y1 + 0.31, 0)), mesh(new THREE.BoxGeometry(2.1, 0.05, 1.0), mat.solid("#6A5F6C"), at(0, y0, 0)));
  const wh = [-0.85, 0.85].flatMap((x) => [0.5, -0.5].map((z) => { const w = group(mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.12, 20).rotateX(Math.PI / 2), x > 0 && z > 0 ? mat.brick() : m), mesh(new THREE.BoxGeometry(0.22, 0.05, 0.14), mat.white())), f = group(w); f.position.set(x, 0.17, z); g.add(f); return [f, w]; })); g.userData = { roll(d) { wh.forEach(([, w]) => { w.rotation.z = -d / 0.17; }); }, wobble(a) { wh[2][0].rotation.y = a; } }; return g;
}
/** a shop far away: a wide front with a sign and two doors that slide open(0 to 1). Origin on the floor */
export function shop() {
  const k = mat.black(), w = mat.white(), g = group(mesh(rbox(15, 6.0, 3, 0.2, 4), w, at(0, 3.0, -1.6)), mesh(rbox(15.6, 1.5, 0.7, 0.16, 4), k, at(0, 5.1, 0)), mesh(rbox(4.6, 3.9, 0.12, 0.08, 3), k, at(0, 1.95, -0.06)), mesh(new THREE.PlaneGeometry(4.2, 3.7), mat.flat("#FFF6E6"), at(0, 1.85, 0.02))), t = text3("SHOP", mat.white(), { size: 0.86, depth: 0.16, bevel: 0.02, track: 0.12 }); t.position.set(0, 5.1, 0.42); g.add(t);
  [-1, 1].forEach((q) => { g.add(mesh(rbox(3.6, 2.5, 0.12, 0.08, 3), k, at(q * 4.7, 2.2, -0.05)), mesh(new THREE.PlaneGeometry(3.3, 2.2), mat.flat("#CDB6E6"), at(q * 4.7, 2.2, 0.03))); }); const awn = Array.from({ length: 11 }, (_, i) => mesh(rbox(1.36, 0.16, 1.5, 0.06, 2), i % 2 ? mat.white() : mat.lav(), at((i - 5) * 1.37, 4.2, 0.6))); awn.forEach((a) => { a.rotation.x = 0.35; g.add(a); });
  const doors = [-1, 1].map((q) => { const d = group(mesh(rbox(2.05, 3.6, 0.1, 0.06, 3), k), mesh(new THREE.PlaneGeometry(1.75, 3.3), mat.flat("#D9C8EA"), at(0, 0, 0.06))); d.position.set(q * 1.04, 1.85, 0.12); g.add(d); return d; }); g.userData = { open(p) { doors.forEach((d, i) => { d.position.x = (i ? 1 : -1) * (1.04 + 1.7 * p); }); } }; return g;
}
export { em, cap };
