// This round's own things: the balance as big as a house, its weights, the pins, the feathers, the word blocks, the pages, the magnifying glass,
// the lever, the suitcases with their belt and meter, and the stage with the stopwatch. theatre and star come from round-3-1, steam from round-2-2.
import { THREE, PAL, E, seg, mix, clamp, hash, rng, mat, mesh, group, rbox, extrude, text3, decal, print, rr, card, em, cap, tint, spring, sheet } from "./lib.js";
import * as O from "./objects.js";

const P = (x, y, z = 0) => ({ x, y, z }), DARK = "#3A3140", WARM = "#FFF3DC", IRON = () => mat.solid("#211D22", { roughness: 0.5 });

// ------------------------------------------------------------------ the balance
/** its measures: PY = the pivot, R = half the beam, REST = the pans' floor when it's level, PAN = how wide a pan is (half), TOP = where a pan hangs from, above its floor */
export const B = { PY: 6.7, R: 3.1, REST: 1.95, PAN: 1.62, TOP: 4.3 };
/** where the floor of a pan is at a tilt a (positive = the left one is down). side -1 or 1 */
export const panAt = (side, a) => [side * B.R * Math.cos(a), B.REST + side * B.R * Math.sin(a)];
/** the tilt at T: steps = [[second, how much it changes, swings a second, damping], ...]. It overshoots and settles */
export const tilting = (T, steps) => steps.reduce((v, [t, d, f = 0.95, z = 0.3]) => v + d * spring(T, t, f, z), 0);
/** the scale: set(tilt, T) puts beam and pans in place; pans[0] and pans[1] are groups whose origin is the pan's floor, so what lies in a pan
 *  is their child and moves along. Signs hang on the pans. Origin on the floor, in the middle */
export function balance(signs = ["BY HAND", "WITH AI"]) {
  const g = new THREE.Group(), bk = mat.black(), wh = mat.white(), lav = mat.lav(), { PY, R, REST, PAN, TOP } = B;
  g.add(mesh(rbox(3.7, 0.5, 2.5, 0.2, 5), bk, P(0, 0.25)), mesh(rbox(2.7, 0.34, 1.8, 0.14, 4), wh, P(0, 0.66)));
  const pts = [[0.0001, 0.8], [0.82, 0.8], [0.82, 0.98], [0.46, 1.25], [0.34, 1.7], [0.27, 3.4], [0.23, 5.4], [0.3, 5.75], [0.46, 5.9], [0.46, 6.05], [0.0001, 6.05]].map((p) => new THREE.Vector2(...p));
  g.add(mesh(new THREE.LatheGeometry(pts, 40), bk)); [[1.72, 0.36], [5.6, 0.28]].forEach(([y, r]) => { const t = mesh(new THREE.TorusGeometry(r, 0.085, 14, 40), wh, P(0, y)); t.rotation.x = Math.PI / 2; g.add(t); });
  // the beam: thick in the middle, thin at its ends, with a needle that points down at a small scale on the column
  const s = new THREE.Shape(); s.moveTo(-R - 0.1, -0.1); s.quadraticCurveTo(-R * 0.45, -0.16, 0, -0.42); s.quadraticCurveTo(R * 0.45, -0.16, R + 0.1, -0.1); s.lineTo(R + 0.1, 0.13); s.quadraticCurveTo(R * 0.45, 0.2, 0, 0.5); s.quadraticCurveTo(-R * 0.45, 0.2, -R - 0.1, 0.13); s.closePath();
  const beam = group(mesh(extrude(s, { depth: 0.46, bevel: 0.07, seg: 3, curve: 20, crease: 0.5 }), bk)); beam.position.y = PY;
  const hub = (z) => { const h = group(mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.16, 48).rotateX(Math.PI / 2), wh), mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.14, 40).rotateX(Math.PI / 2), lav, P(0, 0, 0.06 * Math.sign(z))), mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.16, 24).rotateX(Math.PI / 2), bk, P(0, 0, 0.1 * Math.sign(z)))); h.position.z = z; return h; };
  beam.add(hub(0.3), hub(-0.3)); [-1, 1].forEach((k) => beam.add(mesh(new THREE.SphereGeometry(0.25, 28, 18), wh, P(k * R, 0.02)))); g.add(beam);
  const nd = new THREE.Shape(); nd.moveTo(-0.075, 0); nd.lineTo(0.075, 0); nd.lineTo(0, -1.55); nd.closePath(); const needle = mesh(extrude(nd, { depth: 0.08, bevel: 0.015, seg: 1 }), mat.brick(), P(0, PY, 0.46)); g.add(needle);
  const arc = decal(2.2, 0.8, (x) => { x.translate(1.1, -1.2); x.strokeStyle = PAL.black; x.lineCap = "round"; x.lineWidth = 0.07; x.beginPath(); x.arc(0, 0, 1.75, Math.PI / 2 - 0.52, Math.PI / 2 + 0.52); x.stroke(); for (let i = -4; i <= 4; i += 1) { const a = Math.PI / 2 + i * 0.13, k = i % 4 ? 1.63 : 1.52; x.lineWidth = i ? 0.04 : 0.07; x.beginPath(); x.moveTo(Math.cos(a) * k, Math.sin(a) * k); x.lineTo(Math.cos(a) * 1.75, Math.sin(a) * 1.75); x.stroke(); } }, { ppu: 200 }); arc.position.set(0, PY - 1.6, 0.36); g.add(arc);
  // the pans: a shallow bowl on two chains
  const bowl = [[0.0001, -0.42], [0.55, -0.42], [0.62, -0.36], [1.2, -0.24], [PAN, 0.06], [PAN + 0.05, 0.12], [PAN - 0.04, 0.12], [1.3, 0.0], [0.0001, -0.01]].map((p) => new THREE.Vector2(...p)), bg = new THREE.LatheGeometry(bowl, 64), rim = new THREE.TorusGeometry(PAN + 0.03, 0.075, 14, 72).rotateX(Math.PI / 2), link = new THREE.TorusGeometry(0.115, 0.04, 8, 18).scale(0.78, 1.25, 1);
  const N = 15, SP = (TOP - 0.55) / N, bar = rbox(PAN * 2 + 0.5, 0.2, 0.24, 0.09, 4), o = new THREE.Object3D();
  const pans = [-1, 1].map((side, i) => {
    const p = new THREE.Group(), im = new THREE.InstancedMesh(link, bk, N * 2 + 2); [-1, 1].forEach((k, c) => { for (let j = 0; j < N; j += 1) { o.position.set(k * (PAN + 0.02), 0.32 + SP * (j + 0.5), 0); o.rotation.set(0, j % 2 ? Math.PI / 2 : 0, 0); o.scale.setScalar(1.08); o.updateMatrix(); im.setMatrixAt(c * N + j, o.matrix); } }); [0, 1].forEach((j) => { o.position.set(0, TOP + 0.12 + 0.2 * j, 0); o.rotation.set(0, j ? Math.PI / 2 : 0, 0); o.updateMatrix(); im.setMatrixAt(N * 2 + j, o.matrix); }); im.frustumCulled = false;
    p.add(mesh(bg, mat.white({ side: THREE.DoubleSide })), mesh(rim, bk, P(0, 0.1)), im, mesh(bar, bk, P(0, TOP - 0.1))); [-1, 1].forEach((k) => p.add(mesh(new THREE.SphereGeometry(0.15, 20, 14), wh, P(k * (PAN + 0.02), TOP - 0.1))));
    if (signs) { const w = 2.5, h = 0.62, dark = i === 0, sg = group(mesh(rbox(w, h, 0.14, 0.12, 4), dark ? mat.black() : mat.lav())), ink = (z) => { const d = decal(w - 0.1, h - 0.06, (x, a, b) => print(x, signs[i], a / 2, b / 2 + 0.17, 0.34, { set: "head", color: dark ? PAL.white : PAL.black }), { ppu: 190 }); d.position.z = 0.082 * z; if (z < 0) d.rotation.y = Math.PI; d.renderOrder = 3; return d; }; sg.add(ink(1), ink(-1)); sg.position.set(0, -0.36, PAN + 0.1); p.add(sg); p.userData.sign = sg; }
    g.add(p); return p;
  });
  g.userData = { beam, pans, set(a, T = 0) { beam.rotation.z = a; needle.rotation.z = a; pans.forEach((p, i) => { const [x, y] = panAt(i ? 1 : -1, a); p.position.set(x, y, 0); p.rotation.z = 0.012 * Math.sin(T * 1.9 + i * 2); }); } }; g.userData.set(0); return g;
}
/** a weight with a ring on top, its name big on the front and on the back. Origin at its bottom; H = its height without the ring */
export const H = 1.14;
export function weight(name, { w = 2.75, h = H, d = 1.7, m, ink = PAL.white } = {}) {
  const s = new THREE.Shape(), a = w / 2, b = w / 2 - 0.26; s.moveTo(-a, 0); s.lineTo(a, 0); s.lineTo(b, h); s.lineTo(-b, h); s.closePath(); m = m || IRON();
  const g = group(mesh(extrude(s, { depth: d, bevel: 0.11, seg: 4, crease: 0.5 }), m)), t = mesh(new THREE.TorusGeometry(0.33, 0.1, 14, 40), m, P(0, h + 0.2)); g.add(t, mesh(new THREE.CylinderGeometry(0.2, 0.26, 0.16, 28), m, P(0, h + 0.02)));
  const size = Math.min(0.42, (cap("head") * (w - 0.72)) / em(name, "head")), im = mat.solid(ink, { roughness: 0.7 }); [1, -1].forEach((z) => { const l = text3(name, im, { size, depth: 0.1, bevel: 0.015 }); l.position.set(0, h * 0.46, z * (d / 2 + 0.03)); if (z < 0) l.rotation.y = Math.PI; g.add(l); });
  g.userData = { ringTop: h + 0.6, skin: m }; return g;
}
/** the third weight: smaller, lavender */
export const checking = () => weight("CHECKING", { w: 2.35, h: 0.92, d: 1.45, m: mat.lav(), ink: PAL.black });
/** makes the floor hide whatever is under it, so that things can come up through it: an invisible sheet in the colour of the space */
export const under = (w = 70) => { const m = mesh(new THREE.PlaneGeometry(w, w).rotateX(-Math.PI / 2), mat.flat(PAL.bg, { fog: false }), P(0, -0.015)); m.renderOrder = -1; return m; };
/** a round hatch in the floor. Origin on the floor; size() opens and shuts it */
export const hatch = (r) => { const d = decal(r * 2, r * 2, (x) => { x.beginPath(); x.arc(r, r, r - 0.02, 0, 7); x.fillStyle = PAL.white; x.fill(); x.beginPath(); x.arc(r, r, r - 0.14, 0, 7); x.fillStyle = "#2A2429"; x.fill(); }, { ppu: 90 }); d.rotation.x = -Math.PI / 2; d.position.y = 0.006; return group(d); };

// ------------------------------------------------------------------ what's weighed
/** forty places to eat, as pins with knife and fork, standing in a circle. run(T, t) lets them pop up one after the other; squash(p) flattens them. Origin on the floor */
export function places(n = 40, R = 1.42) {
  const r = rng(12), prof = [[0.0001, 0], [0.05, 0.06], [0.2, 0.36], [0.27, 0.56], [0.2, 0.77], [0.0001, 0.85]], geo = new THREE.LatheGeometry(new THREE.SplineCurve(prof.map((p) => new THREE.Vector2(...p))).getPoints(18).map((p) => new THREE.Vector2(Math.max(0.0001, p.x), p.y)), 20);
  const body = new THREE.InstancedMesh(geo, mat.black(), n), tex = sheet(0.4, 0.4, (x) => { x.fillStyle = PAL.white; x.beginPath(); x.arc(0.2, 0.2, 0.19, 0, 7); x.fill(); x.strokeStyle = PAL.black; x.lineCap = "round"; x.lineWidth = 0.034; x.beginPath(); [-0.05, 0, 0.05].forEach((o) => { x.moveTo(0.14 + o * 0.8, 0.09); x.lineTo(0.14 + o * 0.8, 0.16); }); x.moveTo(0.1, 0.17); x.lineTo(0.18, 0.17); x.moveTo(0.14, 0.17); x.lineTo(0.14, 0.31); x.moveTo(0.26, 0.09); x.lineTo(0.26, 0.31); x.stroke(); x.fillStyle = PAL.black; x.beginPath(); x.ellipse(0.272, 0.15, 0.03, 0.07, 0, 0, 7); x.fill(); }, 300), front = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.44, 0.44).translate(0, 0.55, 0.285), new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.3 }), n), o = new THREE.Object3D(), Q = [];
  for (let i = 0; i < n; i += 1) { const a = i * 2.39996, d = R * Math.sqrt((i + 0.5) / n); Q.push([Math.cos(a) * d, Math.sin(a) * d * 0.92, 0.86 + 0.24 * r()]); } const g = group(body, front); [body, front].forEach((m) => { m.frustumCulled = false; });
  g.userData = { at: Q, run(T, t, sq = 0) { Q.forEach(([x, z, k], i) => { const p = seg(T, t + 0.011 * i, t + 0.011 * i + 0.24, E.back(2)), hop = 0.1 * Math.abs(Math.sin(T * 6 + i * 1.7)); o.position.set(x, hop * (1 - sq), z); o.scale.set(k * p + 1e-4, (k * p + 1e-4) * (1 - 0.92 * sq), k * p + 1e-4); o.updateMatrix(); body.setMatrixAt(i, o.matrix); front.setMatrixAt(i, o.matrix); }); body.instanceMatrix.needsUpdate = front.instanceMatrix.needsUpdate = true; } }; return g;
}
/** a feather: one tap weighs that much. Origin in the middle, it lies along x */
export function feather(l = 1.5) {
  const s = new THREE.Shape(), k = l / 1.5; s.moveTo(-0.45, 0); s.bezierCurveTo(-0.35, 0.3, 0.25, 0.36, 0.75, 0.06); s.bezierCurveTo(0.35, -0.2, 0.1, -0.24, 0.02, -0.2); s.lineTo(0.0, -0.11); s.lineTo(-0.09, -0.2); s.bezierCurveTo(-0.25, -0.2, -0.38, -0.14, -0.45, 0); s.closePath();
  const f = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }), mat.white(), P(0, 0, 0)), e = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: true, bevelSize: 0.075, bevelThickness: 0.01, bevelSegments: 1 }), mat.flat(PAL.black), P(0, 0, -0.05)), q = mesh(rbox(1.2, 0.045, 0.05, 0.02, 2), mat.flat(PAL.black), P(-0.22, 0.02, 0.08)); q.rotation.z = 0.05; const g = group(e, f, q); g.scale.setScalar(k); return group(g);
}
/** the twelve words, two to a row, six rows: a wall that grows from the bottom up. Each is a child for the pan; at[i] = its place, origin of a block at its bottom */
export const WORDS = ["PLEASE", "MAKE", "THE", "HEADING", "ON", "SLIDE", "THREE", "BOLD,", "BUT", "NOT", "THE", "OTHERS."], BH = 0.54;
const wordBlock = (t, w, h, d = 1.25) => { const k = Math.min(h * 0.54, (cap("head") * (w - 0.2)) / em(t, "head")), g = group(mesh(rbox(w, h, d, 0.1, 4), mat.black(), P(0, h / 2))), f = decal(w - 0.06, h - 0.04, (x, a, b) => print(x, t, a / 2, b / 2 + k / 2, k, { set: "head" }), { ppu: 230 }); f.position.set(0, h / 2, d / 2 + 0.012); g.add(f); g.userData = { face: f }; return g; };
const WIDE = [[1.68, 1.32], [1.05, 1.95], [0.95, 2.05], [1.5, 1.5], [1.5, 1.5], [1.05, 1.95]];
export function words() {
  const list = WORDS.map((t, i) => { const [a, b] = WIDE[Math.floor(i / 2)], w = i % 2 ? b : a, p = wordBlock(t, w - 0.04, BH - 0.03), f = p.userData.face.clone(); f.position.z *= -1; f.rotation.y = Math.PI; p.add(f); p.userData.at = [i % 2 ? (a + b) / 2 - b / 2 : -(a + b) / 2 + a / 2, Math.floor(i / 2) * BH, 0]; return p; }); return list;
}
/** a magnifying glass with a lavender rim. Origin in the middle of the glass */
export function lens(r = 0.75) {
  const g = group(mesh(new THREE.TorusGeometry(r, r * 0.15, 16, 56), mat.lav()), mesh(new THREE.TorusGeometry(r * 1.13, r * 0.06, 10, 56), mat.black()), mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshBasicMaterial({ color: "#FFFFFF", transparent: true, opacity: 0.42, depthWrite: false }))), h = group(mesh(rbox(r * 0.3, r * 0.4, r * 0.3, 0.05, 3), mat.white(), P(0, -r * 1.3)), mesh(rbox(r * 0.38, r * 1.25, r * 0.38, 0.12, 4), mat.black(), P(0, -r * 2.05))); h.rotation.z = 0.7; g.add(h);
  const glint = mesh(new THREE.TorusGeometry(r * 0.68, r * 0.05, 8, 24, 0.8), mat.flat("#FFFFFF"), P(0, 0, 0.03)); glint.rotation.z = 1.9; g.add(glint); return g;
}
/** the outline: n pages that hang together. open(p): 0 = a stack, 1 = a long folded screen. Origin at the bottom, in the middle; W = how wide it gets */
export function outline(n = 8, w = 1.08, h = 1.5) {
  const g = new THREE.Group(), pages = Array.from({ length: n }, (_, i) => { const f = (s) => { const d = decal(w - 0.03, h - 0.03, (x, a, b) => { x.fillStyle = PAL.white; x.fillRect(0, 0, a, b); x.scale(1.35, 1.35); print(x, String(i + 1), 0.1, 0.34, 0.24, { set: "head", align: "left", color: PAL.black }); rr(x, 0.34, 0.17, 0.32, 0.12, 0.06); x.fillStyle = PAL.lav; x.fill(); [0, 1, 2, 3].forEach((k) => { rr(x, 0.1, 0.5 + k * 0.145, [0.57, 0.46, 0.54, 0.34][(k + i) % 4], 0.07, 0.035); x.fillStyle = "#A59CA1"; x.fill(); }); }, { ppu: 230 }); d.position.z = 0.028 * s; if (s < 0) d.rotation.y = Math.PI; return d; }; const p = group(mesh(rbox(w, h, 0.05, 0.02, 2), mat.black()), f(1), f(-1)); g.add(p); return p; });
  g.userData = { W: n * w * Math.cos(0.42), open(p) { const a = mix(1.5, 0.42, p), c = w * Math.cos(a); pages.forEach((q, i) => { q.position.set((i - (n - 1) / 2) * c, h / 2, 0); q.rotation.y = i % 2 ? a : -a; }); } }; g.userData.open(1); return g;
}
/** Old Computer's lever. pull(p) 0 to 1. Origin on the floor */
export function lever() { const arm = group(mesh(rbox(0.17, 1.7, 0.17, 0.07, 3), mat.white(), P(0, 0.85)), mesh(new THREE.SphereGeometry(0.3, 28, 18), mat.lav(), P(0, 1.8))), g = group(mesh(rbox(1.25, 0.62, 1.0, 0.16, 4), mat.black(), P(0, 0.31)), mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.5, 32).rotateX(Math.PI / 2), mat.white(), P(0, 0.6)), arm); arm.position.set(0, 0.6, 0.0); g.userData = { arm, pull(p) { arm.rotation.z = mix(0.62, -0.75, p); } }; g.userData.pull(0); return g; }

// ------------------------------------------------------------------ the slide with one heading
/** a slide whose heading is thin (0) or bold (1). Font only has the heavy weight, so the thin one is the same letters with their edge taken off. Origin in the middle */
export function headed(w = 4.4) {
  const h = (w * 9) / 16, draw = (x) => { print(x, "OUR PLAN", w * 0.08, 1.02, 0.46, { set: "head", align: "left", color: PAL.black }); [0, 1, 2].forEach((i) => { x.fillStyle = PAL.lav; x.beginPath(); x.arc(w * 0.105, h * 0.6 + i * 0.32, 0.075, 0, 7); x.fill(); rr(x, w * 0.16, h * 0.6 + i * 0.32 - 0.06, w * [0.62, 0.48, 0.56][i], 0.12, 0.06); x.fillStyle = "#CFC6CB"; x.fill(); }); };
  const thin = (x) => { draw(x); x.save(); x.fillStyle = PAL.white; x.fillRect(0, 0, w, 1.2); x.restore(); const c = document.createElement("canvas"), k = 300; c.width = w * k; c.height = 1.3 * k; const q = c.getContext("2d"); q.scale(k, k); print(q, "OUR PLAN", w * 0.08, 1.02, 0.46, { set: "head", align: "left", color: PAL.black }); q.globalCompositeOperation = "destination-out"; outlineOf(q, "OUR PLAN", w * 0.08, 1.02, 0.46, 0.072); x.drawImage(c, 0, 0, w, 1.3); };
  const mk = (f) => card(w, h, 0.18, f, { edge: 0.08, rim: 0.055, gap: 0.055, depth: 0.16, ppu: 200 }), a = mk(thin), b = mk(draw), g = group(a, b); g.userData = { w, h, bold(v) { a.visible = !v; b.visible = !!v; } }; g.userData.bold(false); return g;
}
/** strokes the edges of the letters only */
function outlineOf(x, t, px, py, h, width) { const f = x.fill; x.fill = () => {}; print(x, t, px, py, h, { set: "head", align: "left", color: "#000", stroke: width }); x.fill = f; }

// ------------------------------------------------------------------ the airport
/** a suitcase, lavender, with a tag that says AI IDEA. Origin at the bottom */
export function suitcase(w = 1.9, h = 1.35, name = "AI IDEA") { const g = group(mesh(rbox(w, h, 0.85, 0.24, 5), mat.lav(), P(0, h / 2 + 0.08)), mesh(rbox(0.14, h + 0.03, 0.88, 0.05, 2), mat.black(), P(-w * 0.36, h / 2 + 0.08)), mesh(rbox(0.14, h + 0.03, 0.88, 0.05, 2), mat.black(), P(w * 0.36, h / 2 + 0.08))), t = mesh(new THREE.TorusGeometry(0.27, 0.075, 12, 28, Math.PI), mat.black(), P(0, h + 0.05)); g.add(t); [-1, 1].forEach((k) => g.add(mesh(new THREE.SphereGeometry(0.1, 14, 10), mat.black(), P(k * w * 0.36, 0.07, 0.2)))); const s = Math.min(0.24, (cap("head") * (w * 0.6)) / em(name, "head")), d = decal(w * 0.64, 0.5, (x, a, b) => print(x, name, a / 2, b / 2 + s / 2, s, { set: "head", color: PAL.black }), { ppu: 220 }); d.position.set(0, h / 2 + 0.08, 0.44); g.add(d); g.userData = { TOP: h + 0.12 }; return g; }
/** a belt with a platform in its middle. go(d) moves the belt's marks. Origin on the floor; things ride at BELT */
export const BELT = 0.86;
export function belt(l = 13, px = 1.5) { const g = group(mesh(rbox(l, 0.3, 1.7, 0.14, 4), mat.black(), P(0, BELT - 0.17)), mesh(rbox(px * 2, 0.16, 1.95, 0.07, 3), mat.white(), P(0, BELT - 0.09))); [-4.6, -2.4, 2.4, 4.6].forEach((x) => g.add(mesh(rbox(0.26, BELT - 0.2, 1.1, 0.08, 3), mat.white(), P(x, (BELT - 0.2) / 2)))); const marks = Array.from({ length: 8 }, () => { const m = mesh(rbox(0.34, 0.1, 0.06, 0.03, 2), mat.lav(), P(0, BELT - 0.17, 0.86)); g.add(m); return m; }); g.userData = { go(d) { marks.forEach((m, i) => { const q = (((i * l) / 8 + d) % l + l) % l; m.position.x = q - l / 2; m.visible = Math.abs(m.position.x) > px + 0.15 && Math.abs(m.position.x) < l / 2 - 0.25; }); } }; g.userData.go(0); return g; }
/** half a dial as big as a gate: LIGHTER on the left, HEAVIER on the right. set(v) from -1 to 1 turns the needle. Origin at its middle, bottom */
export function meter(R = 2.5) {
  const s = new THREE.Shape(); s.absarc(0, 0, R + 0.2, 0, Math.PI); s.closePath(); const face = decal(R * 2, R, (x) => { x.translate(R, R); [[Math.PI, Math.PI * 1.5, PAL.lav], [Math.PI * 1.5, Math.PI * 2, PAL.brick]].forEach(([a, b, c]) => { x.beginPath(); x.arc(0, 0, R * 0.98, a, b); x.arc(0, 0, R * 0.7, b, a, true); x.closePath(); x.fillStyle = c; x.fill(); }); const word = (t, m, c) => { const k = 0.25, W = em(t, "head", 0.07) * (k / cap("head")); let a = m - W / 2 / (R * 0.79); [...t].forEach((ch) => { const cw = (em(ch, "head") + 0.07) * (k / cap("head")), q = a + cw / 2 / (R * 0.79); x.save(); x.rotate(q); x.translate(0, -R * 0.79); print(x, ch, 0, 0, k, { set: "head", color: c }); x.restore(); a += cw / (R * 0.79); }); }; word("LIGHTER", -Math.PI / 4, PAL.black); word("HEAVIER", Math.PI / 4, PAL.white); x.fillStyle = PAL.white; x.fillRect(-0.05, -R, 0.1, R * 0.32); }, { ppu: 190 }); face.position.set(0, R / 2, 0.17);
  const nd = new THREE.Shape(); nd.moveTo(-0.13, 0); nd.lineTo(0.13, 0); nd.lineTo(0.02, R * 0.72); nd.lineTo(-0.02, R * 0.72); nd.closePath(); const n = mesh(extrude(nd, { depth: 0.1, bevel: 0.02, seg: 1 }), mat.white(), P(0, 0, 0.26)), g = group(mesh(extrude(s, { depth: 0.3, bevel: 0.05, seg: 3, curve: 40, crease: 0.5 }), mat.black()), face, n, mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.2, 32).rotateX(Math.PI / 2), mat.white(), P(0, 0.1, 0.3))); g.userData = { set(v) { n.rotation.z = -v * 1.2; } }; return g;
}

// ------------------------------------------------------------------ the next round
/** a stopwatch. run(p) turns the hand; the number stands still. Origin in the middle */
export function stopwatch(R = 1.15, num = "10") {
  const g = group(mesh(new THREE.CylinderGeometry(R, R, 0.42, 64).rotateX(Math.PI / 2), mat.black()), mesh(new THREE.CylinderGeometry(R * 0.86, R * 0.86, 0.06, 64).rotateX(Math.PI / 2), mat.white(), P(0, 0, 0.2)), mesh(rbox(0.3, 0.3, 0.26, 0.05, 3), mat.black(), P(0, R + 0.1)), mesh(rbox(0.52, 0.22, 0.34, 0.08, 3), mat.lav(), P(0, R + 0.3))), side = mesh(rbox(0.3, 0.2, 0.24, 0.06, 3), mat.black()); side.position.set(R * 0.76, R * 0.76, 0); side.rotation.z = -Math.PI / 4; g.add(side);
  const f = decal(R * 1.7, R * 1.7, (x, w) => { x.translate(w / 2, w / 2); for (let i = 0; i < 10; i += 1) { const a = (i / 10) * Math.PI * 2; x.strokeStyle = PAL.black; x.lineWidth = 0.05; x.beginPath(); x.moveTo(Math.sin(a) * R * 0.68, -Math.cos(a) * R * 0.68); x.lineTo(Math.sin(a) * R * 0.78, -Math.cos(a) * R * 0.78); x.stroke(); } print(x, num, 0, R * 0.29, R * 0.58, { set: "head", color: PAL.black }); }, { ppu: 220 }); f.position.z = 0.24; g.add(f);
  const hand = group(mesh(rbox(0.07, R * 0.24, 0.05, 0.02, 2), mat.flat(PAL.brick), P(0, R * 0.68))); hand.position.z = 0.28; g.add(hand); g.userData = { run(p) { hand.rotation.z = -p * Math.PI * 2; } }; return g;
}
/** a cue card with three lines nobody can read. Origin in the middle */
export const cue = () => card(1.15, 0.8, 0.08, (x, w) => { print(x, "PITCH", w / 2, 0.27, 0.14, { set: "head", color: PAL.black }); [0, 1, 2].forEach((i) => { rr(x, 0.14, 0.36 + i * 0.13, [0.86, 0.7, 0.8][i], 0.06, 0.03); x.fillStyle = "#A59CA1"; x.fill(); }); }, { edge: 0.05, rim: 0.0001, gap: 0.0001, depth: 0.06, ppu: 240 });

// ------------------------------------------------------------------ from round-2-2: steam
function wisp(n = 26, sides = 8) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array((n + 1) * sides * 3), nor = new Float32Array(pos.length), idx = [];
  for (let i = 0; i < n; i += 1) for (let j = 0; j < sides; j += 1) { const a = i * sides + j, b = i * sides + ((j + 1) % sides); idx.push(a, a + sides, b, b, a + sides, b + sides); }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); geo.setIndex(idx);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: "#F4EEF2", emissive: "#FFFFFF", emissiveIntensity: 0.1, roughness: 1, transparent: true, opacity: 0.8, side: THREE.DoubleSide })); m.frustumCulled = false;
  m.userData.run = (T, { h = 1.7, r = 0.13, sway = 0.17, k = 0, speed = 0.55 }) => {
    const u = (T * speed + k) % 1, a = 0.62 * u * u, b = a + 0.66 * Math.sin(Math.PI * Math.min(1, u * 1.02)) ** 0.6; // the piece of the path that is there now
    for (let i = 0; i <= n; i += 1) { const p = i / n, y = mix(a, b, p), x = sway * Math.sin(y * 7.5 - T * 2.2 + k * 9) * (0.35 + y), w = r * Math.sin(Math.PI * p) ** 0.75 * Math.sin(Math.PI * clamp(u * 1.02, 0, 1)) ** 0.5; for (let j = 0; j < sides; j += 1) { const q = (j / sides) * Math.PI * 2, o = (i * sides + j) * 3; pos[o] = x + Math.cos(q) * w; pos[o + 1] = y * h; pos[o + 2] = Math.sin(q) * w; nor[o] = Math.cos(q); nor[o + 2] = Math.sin(q); } }
    geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true;
  };
  return m;
}
/** steam over something: steam(3, { h, r, w }) with run(T, how much 0 to 1) */
export function steam(n = 3, { h = 1.7, r = 0.13, w = 1.3, speed = 0.55 } = {}) {
  const all = Array.from({ length: n }, () => wisp()), g = group(...all); all.forEach((m, i) => { m.position.x = n > 1 ? (i / (n - 1) - 0.5) * w : 0; m.position.z = 0.12 * (i % 2); });
  g.userData = { run(T, k = 1) { g.visible = k > 0.01; if (g.visible) all.forEach((m, i) => m.userData.run(T, { h, r: r * k, k: i * 0.37 + 0.1, speed })); } }; return g;
}


// ------------------------------------------------------------------ from round-3-1: the stage
/** a five-pointed star with soft corners, as a solid */
export function star(r, material, depth = 0.16) { const s = new THREE.Shape(); for (let i = 0; i <= 10; i += 1) { const a = Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.52 : r; if (i) s.lineTo(Math.cos(a) * q, Math.sin(a) * q); else s.moveTo(Math.cos(a) * q, Math.sin(a) * q); } return mesh(extrude(s, { depth, bevel: 0.04, seg: 3, crease: 1 }), material); }

/** the magic stage. TOP = the height of its boards. light(v) 0 to 1; curtain(v) 1 = up, 0 = a heap on the floor; glow(v) = the sign behind it.
 *  Origin on the floor, in the middle */
export const TOP = 0.62;
export function theatre({ sign = true } = {}) {
  const g = new THREE.Group(), W = 6.5, H = 5.0, bk = mat.black(), wall = mat.solid("#2A242E", { roughness: 0.9 });
  g.add(mesh(rbox(W + 0.3, TOP, 3.5, 0.14, 4), bk, P(0, TOP / 2, 0)), mesh(rbox(W + 0.05, 0.1, 3.2, 0.05, 2), mat.white(), P(0, TOP, -0.04)), mesh(rbox(W - 0.5, H - 0.4, 0.22, 0.05, 2), wall, P(0, H / 2, -1.52)));
  [-1, 1].forEach((s) => g.add(mesh(rbox(0.42, H, 0.5, 0.12, 4), bk, P(s * (W / 2 - 0.12), H / 2, -1.2)))); g.add(mesh(rbox(W + 0.5, 0.52, 0.72, 0.16, 4), bk, P(0, H, -1.15)));
  // the row of lamps along the front edge
  const bulb = mat.flat(WARM), geo = new THREE.SphereGeometry(0.105, 18, 12); for (let i = 0; i < 9; i += 1) g.add(mesh(geo, bulb, P((i - 4) * 0.74, TOP - 0.29, 1.76)));
  // the curtain: soft folds, five quiet stars
  const cw = W - 0.7, ch = H - 0.86, cg = new THREE.PlaneGeometry(cw, ch, 120, 10), q = cg.attributes.position; cg.translate(0, ch / 2, 0); for (let i = 0; i < q.count; i += 1) { const x = q.getX(i), y = q.getY(i) / ch; q.setZ(i, 0.1 * Math.sin(x * 7.4 + 0.5 * Math.sin(y * 3)) * (0.6 + 0.4 * (1 - y))); } cg.computeVertexNormals();
  const cm = mat.solid("#A98CC7", { side: THREE.DoubleSide, roughness: 0.85 }), cloth = mesh(cg, cm), sm = mat.solid("#CBB7DF", { roughness: 0.8 }), cur = group(cloth), stars = [[-2.2, 3.3, 0.3], [-1.1, 1.05, 0.2], [2.2, 3.25, 0.32], [2.35, 1.3, 0.2], [0.05, 3.5, 0.18]].map(([x, y, r]) => { const s = star(r, sm); s.position.set(x, y, 0.16); cur.add(s); return s; }); cur.position.set(0, TOP + 0.04, -0.92); g.add(cur);
  // the light: a cone from above and a round spot on the boards
  const cone = mesh(new THREE.CylinderGeometry(0.24, 1.75, H - 0.7, 48, 1, true), mat.flat("#FFFFFF", { transparent: true, depthWrite: false, side: THREE.BackSide })); cone.position.set(0, TOP + (H - 0.7) / 2, 0.1); cone.scale.z = 0.5; cone.renderOrder = 3; // flatter than in round 3.1, or the folds of the curtain cut into it
  const spot = decal(3.7, 2.2, (x, w, h) => { x.translate(w / 2, h / 2); x.scale(1, h / w); const r = x.createRadialGradient(0, 0, 0, 0, 0, w / 2); r.addColorStop(0, "rgba(203,183,223,1)"); r.addColorStop(0.75, "rgba(203,183,223,.85)"); r.addColorStop(1, "rgba(203,183,223,0)"); x.fillStyle = r; x.fillRect(-w, -w, 2 * w, 2 * w); }); spot.rotation.x = -Math.PI / 2; spot.position.set(0, TOP + 0.062, 0.1); g.add(cone, spot);
  let glow = () => {}, board = null; if (sign) {
    const b = group(mesh(rbox(5.0, 1.62, 0.2, 0.22, 4), bk)), ink = decal(4.8, 1.5, (x, w) => { rr(x, 0.06, 0.06, w - 0.12, 1.38, 0.18); x.lineWidth = 0.055; x.strokeStyle = WARM; x.stroke(); print(x, "I NEED A", w / 2, 0.61, 0.3, { set: "head", color: WARM }); print(x, "PRESENTATION", w / 2, 1.17, 0.365, { set: "head", color: WARM }); }, { ppu: 220 }), halo = decal(6.4, 3.2, (x, w, h) => { x.translate(w / 2, h / 2); x.scale(1, h / w); const r = x.createRadialGradient(0, 0, w * 0.1, 0, 0, w / 2); r.addColorStop(0, "rgba(255,226,178,.95)"); r.addColorStop(1, "rgba(255,226,178,0)"); x.fillStyle = r; x.fillRect(-w, -w, 2 * w, 2 * w); }); // the sign has a light of its own
    ink.position.z = 0.115; halo.position.z = -0.13; b.add(halo, ink); b.position.set(0, 3.72, -1.27); g.add(b); board = b; glow = (v) => { halo.material.opacity = 0.62 * v; ink.material.color.setScalar(mix(0.55, 1, clamp(v))); b.scale.setScalar(1 + 0.03 * Math.max(0, v - 1)); };
  }
  g.userData = { stars, board, light(v) { cone.material.opacity = 0.3 * v; cone.visible = v > 0.01; spot.material.opacity = v; tint(bulb.color, DARK, WARM, v); tint(cm.color, "#75618B", "#A98CC7", v); tint(sm.color, "#83709A", "#CBB7DF", v); },
    /** where the light stands on the stage */ aim(x) { cone.position.x = spot.position.x = x; },
    curtain(v) { cur.scale.set(1, mix(0.085, 1, v), mix(3.2, 1, v)); cur.position.z = mix(-0.7, -0.92, v); stars.forEach((s) => { s.visible = v > 0.35; }); }, glow };
  g.userData.light(1); return g;
}

