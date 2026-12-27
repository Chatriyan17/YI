// This round's own things: the fan of eight slides, the five jobs, the empty chair, the click counter, the seesaw, the box with three doors,
// the calendar, the moon, and the light in the room (it goes down with the evening and with the closed box, the doors bring it back).
import { THREE, PAL, seg, mix, clamp, mat, mesh, group, rbox, extrude, roundRect, decal, print, rr, card, em, cap, tint } from "./lib.js";
import * as O from "./objects.js";
import { DURATION, NIGHT, dusk } from "./script.js";

const at = (x, y, z = 0) => ({ x, y, z });
/** the one picture that comes back all through the film: eight slides like a peacock's fan. Place of slide i: [x, y, turn] */
export const fan = (i, R, wide = 1.4, n = 8) => { const a = mix(-wide, wide, i / (n - 1)); return [R * Math.sin(a), R * Math.cos(a), -a * 0.72]; };

/** the moon: a flat glowing disc with a few craters, so it stays bright when the room goes dark */
export function moon(R) { return decal(R * 2.1, R * 2.1, (x, w) => { const c = w / 2; x.fillStyle = "#FFFBF4"; x.beginPath(); x.arc(c, c, R, 0, 7); x.fill(); x.save(); x.clip(); x.fillStyle = "#F0E3D2"; [[-0.5, 0.35, 0.2], [0.42, 0.5, 0.28], [0.6, -0.2, 0.13], [-0.62, -0.28, 0.15], [0.05, -0.62, 0.17], [-0.12, 0.72, 0.1]].forEach(([a, b, r]) => { x.beginPath(); x.arc(c + a * R, c + b * R, r * R, 0, 7); x.fill(); }); x.restore(); }, { ppu: 90, fog: false }); }

/** the five things one sentence turns into, about 1.3 wide each. Origin in the middle */
export const jobs = () => {
  const bar = (x, a, b, w, h, c) => { rr(x, a, b, w, h, h / 2); x.fillStyle = c; x.fill(); };
  const outline = group(mesh(rbox(1.25, 1.55, 0.2, 0.12, 4), mat.black()), decal(1.07, 1.3, (x, w, h) => { rr(x, 0, 0, w, h, 0.06); x.fillStyle = "#fff"; x.fill(); [0, 1, 2, 3].forEach((i) => { x.fillStyle = PAL.lav; x.beginPath(); x.arc(0.2, 0.32 + i * 0.27, 0.075, 0, 7); x.fill(); bar(x, 0.35, 0.27 + i * 0.27, [0.55, 0.42, 0.58, 0.36][i], 0.1, PAL.black); }); }, { ppu: 200 }), mesh(rbox(0.52, 0.2, 0.2, 0.07, 3), mat.lav(), at(0, 0.74, 0.1))); outline.children[1].position.set(0, -0.05, 0.112);
  const cards = group(...[0, 1, 2].map((i) => { const c = card(1.05, 0.72, 0.1, (x, w) => { bar(x, 0.12, 0.14, 0.5, 0.12, PAL.black); bar(x, 0.12, 0.36, w - 0.3, 0.08, "#D8CFD6"); bar(x, 0.12, 0.52, w - 0.5, 0.08, "#D8CFD6"); }, { ppu: 200, edge: 0.05, rim: 0.0001, gap: 0.0001, depth: 0.1 }); c.position.set(-0.16 + 0.16 * i, 0.3 - 0.3 * i, -0.2 + 0.2 * i); c.rotation.z = 0.12 - 0.12 * i; return c; }));
  const layout = group(mesh(rbox(1.5, 1.15, 0.16, 0.12, 4), mat.black()), mesh(rbox(0.62, 0.87, 0.2, 0.06, 3), mat.lav(), at(-0.33, 0, 0.13)), mesh(rbox(0.6, 0.39, 0.2, 0.06, 3), mat.white(), at(0.36, 0.24, 0.13)), mesh(rbox(0.6, 0.39, 0.2, 0.06, 3), mat.white(), at(0.36, -0.24, 0.13)));
  const image = group(mesh(rbox(1.5, 1.2, 0.2, 0.08, 3), mat.black()), decal(1.26, 0.96, (x, w, h) => { x.fillStyle = PAL.lav; x.fillRect(0, 0, w, h); x.fillStyle = "#fff"; x.beginPath(); x.arc(w * 0.72, h * 0.3, 0.14, 0, 7); x.fill(); x.fillStyle = PAL.black; x.beginPath(); x.moveTo(0, h); x.lineTo(w * 0.36, h * 0.42); x.lineTo(w * 0.58, h * 0.78); x.lineTo(w * 0.76, h * 0.58); x.lineTo(w, h * 0.92); x.lineTo(w, h); x.fill(); }, { ppu: 200 })); image.children[1].position.z = 0.112;
  // a paint roller, for the theme
  const drum = mesh(new THREE.CylinderGeometry(0.27, 0.27, 1.15, 32).rotateZ(Math.PI / 2), mat.solid("#E9B4BB"), at(0, 0.45, 0)), theme = group(drum, ...[-1, 1].map((s) => mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 24).rotateZ(Math.PI / 2), mat.black(), at(s * 0.6, 0.45, 0))), mesh(rbox(0.09, 0.62, 0.09, 0.04, 2), mat.black(), at(0.7, 0.18, 0)), mesh(rbox(0.79, 0.09, 0.09, 0.04, 2), mat.black(), at(0.35, -0.09, 0)), mesh(rbox(0.24, 0.72, 0.24, 0.1, 4), mat.lav(), at(0, -0.45, 0)));
  return [outline, cards, layout, image, theme];
};

/** the boss's chair: it stands with its back to you until it turns round. Empty. Origin on the floor */
export function chair() {
  const m = mat.black(), top = group(mesh(rbox(1.9, 0.42, 1.6, 0.2, 5), m, at(0, 1.0, 0)), mesh(rbox(1.9, 2.2, 0.42, 0.21, 6), m, at(0, 2.2, -0.68)), mesh(rbox(1.5, 0.2, 1.25, 0.1, 4), mat.lav(), at(0, 1.24, 0.06)), mesh(rbox(1.46, 1.72, 0.14, 0.07, 4), mat.lav(), at(0, 2.24, -0.46)), ...[-1, 1].flatMap((s) => [mesh(rbox(0.26, 0.2, 1.3, 0.1, 4), m, at(s * 1.02, 1.72, 0)), mesh(rbox(0.18, 0.62, 0.2, 0.06, 3), m, at(s * 1.02, 1.4, 0.2))]));
  const g = group(top, mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.7, 20), mat.white(), at(0, 0.55, 0)), ...[0, 1, 2, 3, 4].map((i) => { const q = group(mesh(rbox(0.92, 0.14, 0.2, 0.06, 3), m, at(0.42, 0.22, 0)), mesh(new THREE.SphereGeometry(0.13, 16, 12), mat.white(), at(0.84, 0.13, 0))); q.rotation.y = (i * Math.PI * 2) / 5; return q; })); g.userData = { top }; return g;
}

/** the click counter: two number windows and a button. set(n), press(T, t). Origin on the floor */
export function clicker() {
  const W = 3.0, H = 1.75, b = mesh(rbox(W, H, 1.3, 0.32, 6), mat.black(), at(0, H / 2, 0)), but = mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.4, 40), mat.brick(), at(0, H + 0.12, 0)), g = group(b, but), D = [0, 1].map((k) => Array.from({ length: 10 }, (_, n) => { const d = decal(1.08, 1.25, (x, w, h) => { rr(x, 0, 0, w, h, 0.14); x.fillStyle = "#fff"; x.fill(); print(x, String(n), w / 2, h / 2 + 0.42, 0.84, { set: "head", color: PAL.black }); }, { ppu: 170 }); d.position.set(k ? 0.6 : -0.6, H / 2, 0.665); g.add(d); return d; }));
  g.userData = { TOP: H + 0.3, set(n) { const v = [Math.floor(n / 10), n % 10]; D.forEach((l, k) => l.forEach((d, i) => { d.visible = i === v[k]; })); }, press(T, ts) { but.position.y = H + 0.12 - ts.reduce((a, t) => Math.max(a, T > t - 0.06 ? 0.2 * seg(T, t - 0.06, t) * (1 - seg(T, t + 0.05, t + 0.2)) : 0), 0); } }; g.userData.set(0); return g;
}

/** one slide's worth of commands: seven blocks with a white cap that says which slide it is. Origin on the floor */
export const JOBS = ["LAYOUT", "BOX", "DRAG", "COLOUR", "TEXT", "SIZE", "LINE UP"], BH = 0.6, STACK = BH * 7 + 0.5;
export const stack = (n) => { const g = group(...JOBS.map((t, i) => { const p = O.plank(t, { w: 1.72, h: BH - 0.04, d: 1.4 }); p.position.y = i * BH; return p; }), O.plank("SLIDE " + n, { w: 1.86, h: 0.48, d: 1.5, m: mat.white(), ink: PAL.black })); g.children[7].position.y = 7 * BH; return g; };

/** a seesaw. tip(a) leans it: positive = the left side is down. side(x) = where something on the beam stands: [x, y] */
export function seesaw(len = 7.4) {
  const s = new THREE.Shape(); s.moveTo(-0.95, 0); s.lineTo(0.95, 0); s.lineTo(0, 1.35); s.closePath(); const beam = group(mesh(rbox(len, 0.26, 1.7, 0.12, 4), mat.white()), mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.8, 24).rotateX(Math.PI / 2), mat.lav())), g = group(mesh(extrude(s, { depth: 1.2, bevel: 0.09, seg: 3, crease: 0.4 }), mat.black()), beam); beam.position.y = 1.34;
  g.userData = { beam, tip(a) { beam.rotation.z = a; } }; return g;
}

/** the closed box, and the lesson: three doors in its front. cut(p) draws the door frames, open(i, p) swings door i, light(i, p) lets it out.
 *  Inside 1: the steps in their order. 2: a slide with a check. 3: a slide whose colour you change. Origin on the floor, middle */
export const BOX = { W: 6.0, H: 3.3, D: 2.5, X: [-1.94, 0, 1.94], w: 1.58, h: 2.2, y0: 0.24 };
export function box() {
  const { W, H, D, X, w, h, y0 } = BOX, m = mat.lav(), wall = roundRect(W, H, 0.22); X.forEach((x) => { const p = new THREE.Path(), a = x - w / 2, b = y0 - H / 2; p.moveTo(a, b); p.lineTo(a, b + h); p.lineTo(a + w, b + h); p.lineTo(a + w, b); p.closePath(); wall.holes.push(p); });
  const front = mesh(new THREE.ExtrudeGeometry(wall, { depth: 0.24, bevelEnabled: false, curveSegments: 10 }), m, at(0, H / 2, D / 2 - 0.24)), g = group(front, mesh(rbox(W, 0.24, D - 0.02, 0.1, 4), m, at(0, H - 0.12, 0)), mesh(rbox(W, 0.2, D - 0.02, 0.08, 3), m, at(0, 0.1, 0)), ...[-1, 1].map((s) => mesh(rbox(0.24, H, D - 0.02, 0.1, 4), m, at(s * (W / 2 - 0.12), H / 2, 0))));
  const glow = mat.flat("#FFF6E6"), back = mesh(new THREE.PlaneGeometry(W - 0.3, H - 0.3), glow, at(0, H / 2, -0.75)); g.add(back, ...[-0.97, 0.97].map((x) => mesh(rbox(0.16, H - 0.3, 1.6, 0.04, 2), mat.white(), at(x, H / 2, 0.1))));
  // the frames, and the names above them: drawn from left to right when the doors are cut
  const names = ["UNDERSTAND", "CHECK", "CHANGE"], frames = X.map((x, i) => { const f = decal(w + 0.34, h + 0.62, (q, a, b) => { q.strokeStyle = PAL.black; q.lineWidth = 0.1; q.lineJoin = "round"; q.strokeRect(0.17, 0.5, w, h); const k = Math.min(0.24, (1.72 * cap("head")) / em(names[i], "head")); print(q, names[i], a / 2, 0.4, k, { set: "head", color: PAL.black }); }, { ppu: 200 }); f.position.set(x, y0 + (h + 0.62) / 2 - 0.12, D / 2 + 0.012); g.add(f); return f; });
  const doors = X.map((x) => { const leaf = group(mesh(rbox(w - 0.03, h - 0.03, 0.16, 0.05, 3), mat.lav(), at(w / 2, 0, 0)), mesh(new THREE.SphereGeometry(0.105, 20, 14), mat.black(), at(w - 0.24, 0, 0.17))); leaf.position.set(x - w / 2, y0 + h / 2, D / 2 - 0.1); g.add(leaf); return leaf; });
  const lids = X.map((x) => { const l = mesh(new THREE.PlaneGeometry(w + 0.12, h + 0.12), m, at(x, y0 + h / 2, D / 2 + 0.004)); g.add(l); return l; }), whole = mesh(new THREE.ShapeGeometry(roundRect(W, H, 0.22), 10), m, at(0, H / 2, D / 2 + 0.006)); g.add(whole); // until the doors are cut, there is not even a seam
  const steps = group(...["OUTLINE", "CARDS", "LAYOUT", "THEME"].map((t, i) => { const p = O.plank(t, { w: 1.3, h: 0.43, d: 0.5, m: i % 2 ? mat.white() : mat.black(), ink: i % 2 ? PAL.black : PAL.white }); p.position.y = (3 - i) * 0.47; return p; })); steps.position.set(X[0], y0 + 0.04, 0.3);
  const proof = group(O.slide("title", { w: 1.28, thin: 0.7, theme: "bubblegum" }), O.badge("check", 0.42)); proof.children[1].position.set(0.3, -0.62, 0.3); proof.position.set(X[1], y0 + 1.35, 0.4);
  const pink = O.slide("title", { w: 1.28, thin: 0.7, theme: "bubblegum" }), fresh = O.slide("title", { w: 1.28, thin: 0.7 }), rail = mesh(rbox(1.2, 0.12, 0.12, 0.05, 2), mat.black(), at(0, -0.8, 0.1)), knob = mesh(new THREE.SphereGeometry(0.19, 24, 16), mat.brick(), at(-0.45, -0.8, 0.16)), change = group(pink, fresh, rail, knob); change.position.set(X[2], y0 + 1.45, 0.4); g.add(steps, proof, change);
  // the light that falls out of each door: a long bright patch on the floor
  const patch = decal(3.4, 4.2, (q, a, b) => { const l = q.createLinearGradient(0, 0, 0, b); l.addColorStop(0, "rgba(255,248,234,0.98)"); l.addColorStop(0.55, "rgba(255,248,234,0.6)"); l.addColorStop(1, "rgba(255,248,234,0)"); q.fillStyle = l; q.beginPath(); q.moveTo(a / 2 - w / 2, 0); q.lineTo(a / 2 + w / 2, 0); q.lineTo(a, b); q.lineTo(0, b); q.fill(); }, { ppu: 60 }), rays = X.map((x) => { const p = patch.clone(); p.material = patch.material.clone(); p.rotation.x = -Math.PI / 2; p.scale.set(1.15, 1.5, 1); p.position.set(x, 0.02, D / 2 + 3.15); p.renderOrder = 2; g.add(p); return p; });
  g.userData = { steps, proof, change, doors, cut(T, t) { const shut = T < t; whole.visible = shut; [front, back, ...doors, ...lids].forEach((o) => { o.visible = !shut; }); frames.forEach((f, i) => { const p = seg(T, t + 0.16 * i, t + 0.16 * i + 0.12); f.visible = p > 0; lids[i].visible = p <= 0; f.material.opacity = p; f.scale.setScalar(1 + 0.16 * (1 - p)); }); },
    open(i, p) { doors[i].rotation.y = -1.6 * p; doors[i].children[1].visible = frames[i].visible; rays[i].visible = p > 0.01; rays[i].material.opacity = clamp(p); }, change2(p) { knob.position.x = mix(-0.45, 0.45, p); const f = p > 0.5; pink.visible = !f; fresh.visible = f; } };
  return g;
}

/** a block calendar. day(p) = how far "NO AI" is stamped. Origin on the floor */
export function calendar() {
  const W = 4.3, H = 3.7, g = group(mesh(rbox(W, H, 0.9, 0.24, 5), mat.white(), at(0, H / 2, 0)), mesh(rbox(W + 0.02, 0.86, 0.94, 0.22, 5), mat.brick(), at(0, H - 0.42, 0)), ...[-1.2, 0, 1.2].map((x) => mesh(new THREE.TorusGeometry(0.2, 0.06, 12, 28).rotateY(Math.PI / 2), mat.black(), at(x, H, 0))));
  const one = decal(W - 0.3, 2.7, (x, w) => { print(x, "1 DAY", w / 2, 1.5, 1.0, { set: "head", color: PAL.black }); }, { ppu: 170 }), no = decal(3.0, 0.9, (x, w, h) => { rr(x, 0, 0, w, h, 0.2); x.fillStyle = PAL.black; x.fill(); print(x, "NO AI", w / 2, h / 2 + 0.25, 0.5, { set: "head", color: PAL.white }); }, { ppu: 200 }), head = decal(3.4, 0.6, (x, w, h) => print(x, "TOMORROW", w / 2, h / 2 + 0.15, 0.3, { set: "head", color: PAL.white }), { ppu: 200 });
  one.position.set(0, 1.5, 0.462); no.position.set(0, 0.72, 0.48); head.position.set(0, H - 0.44, 0.48); g.add(one, no, head); g.userData = { no, TOP: H }; return g;
}

/** the light in the room follows dusk() in script.js, in every second of the film */
export function room(scene) {
  const L = scene.children.filter((o) => o.isLight).map((o) => [o, o.intensity]), lines = scene.children.find((o) => o.isLineSegments);
  return { root: new THREE.Group(), from: -9, to: DURATION + 9, views: [], update(T) { const d = dusk(T); L.forEach(([o, v]) => { o.intensity = v * (1 - 0.5 * d); }); tint(scene.background, PAL.bg, NIGHT, d); scene.fog.color.copy(scene.background); if (lines) tint(lines.material.color, PAL.line, "#A28672", d); } };
}
