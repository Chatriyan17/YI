// The cast and props of "AI vs AI" as physical objects. The four brands are their real logos (logos.js); everything else is our own design.
// Old AI's things are black, New AI's are lavender, the referee is both black and white, and you are the small brick cursor.
import { THREE, PAL, seg, mix, clamp, hash, rng, mat, mesh, group, rbox, extrude, text3, decal, print, rr, blob, label } from "./lib.js";
import { loud } from "./voice.js";

const at = (x, y, z = 0) => ({ x, y, z });

// ------------------------------------------------------------------ the debaters
// ChatGPT, Claude, Google Maps and YouTube are their own real logos: src/logos.js
/** Keyboard: the keys face you, so it can stand up and argue. Origin at the bottom edge */
export function keyboard() {
  const b = group(mesh(rbox(4.55, 2.12, 0.46, 0.22, 5), mat.black())), g = group(b), white = mat.white(), keys = []; b.position.y = 1.06;
  const add = (x, y, w = 0.35) => { const k = mesh(rbox(w, 0.35, 0.28, 0.075, 3), white, at(x, y, 0.3)); b.add(k); keys.push(k); };
  [10, 9, 8].forEach((n, r) => { for (let i = 0; i < n; i += 1) add((i - (n - 1) / 2) * 0.415, 0.68 - r * 0.43); }); add(-1.68, -0.61, 0.5); add(0, -0.61, 2.55); add(1.68, -0.61, 0.5);
  /** real key presses, in quick mechanical bursts */
  const press = (T, on, rate = 13) => { const n = Math.floor(T * rate), f = T * rate - n; keys.forEach((k) => { k.position.z = 0.3; }); if (on > 0.05) for (let j = 0; j < 3; j += 1) { const k = keys[Math.floor(hash(n * 3 + j + 1) * keys.length)]; k.position.z = 0.3 - 0.15 * Math.sin(Math.PI * clamp(f * 1.15)); } };
  g.userData = { body: b, keys, press, talk(T, k = 1) { const v = loud("kb", T); press(T, v); b.scale.set(1 + 0.02 * v * k, 1 + 0.09 * v * k, 1); b.rotation.z = 0.02 * v * Math.sin(T * 41); return v; } };
  return g;
}
// ------------------------------------------------------------------ the referee and you
/** Chatriyan: the referee's coin. Black and white stripes, a C. Origin in the middle */
export function coin() {
  const R = 1.95, D = 0.42, edge = [], n = 8, b = 0.11; edge.push(new THREE.Vector2(0.0001, -D / 2));
  for (let i = 0; i <= n; i += 1) { const a = -Math.PI / 2 + (Math.PI / 2) * (i / n); edge.push(new THREE.Vector2(R - b + b * Math.cos(a), -D / 2 + b + b * Math.sin(a))); }
  for (let i = 0; i <= n; i += 1) { const a = (Math.PI / 2) * (i / n); edge.push(new THREE.Vector2(R - b + b * Math.cos(a), D / 2 - b + b * Math.sin(a))); } edge.push(new THREE.Vector2(0.0001, D / 2));
  const body = mesh(new THREE.LatheGeometry(edge, 72), mat.black()); body.rotation.x = Math.PI / 2; const g = group(body), white = mat.white(), r = 1.68, k = 9, bw = (2 * r) / k;
  const side = (sgn) => {
    const f = new THREE.Group();
    for (let i = 0; i < k; i += 2) { const x0 = -r + i * bw, x1 = x0 + bw, s = new THREE.Shape(), m = 12; for (let j = 0; j <= m; j += 1) { const x = x0 + ((x1 - x0) * j) / m, y = -Math.sqrt(Math.max(0, r * r - x * x)); if (j) s.lineTo(x, y); else s.moveTo(x, y); } for (let j = m; j >= 0; j -= 1) { const x = x0 + ((x1 - x0) * j) / m; s.lineTo(x, Math.sqrt(Math.max(0, r * r - x * x))); } f.add(mesh(extrude(s, { depth: 0.07, bevel: 0.02, seg: 2, curve: 4 }), white)); }
    const hub = mesh(new THREE.CylinderGeometry(1.08, 1.08, 0.12, 56), mat.black(), at(0, 0, 0.03)); hub.rotation.x = Math.PI / 2; f.add(hub, mesh(new THREE.TorusGeometry(1.08, 0.055, 12, 72), white, at(0, 0, 0.08)));
    const c = text3("C", white, { size: 1.12, depth: 0.12, bevel: 0.02 }); c.position.set(-0.03, 0, 0.11); f.add(c); f.position.z = (sgn * D) / 2; if (sgn < 0) f.rotation.y = Math.PI; return f;
  };
  g.add(side(1), side(-1)); g.userData = { talk(T, k = 1) { const v = loud("me", T); g.scale.multiplyScalar(1 + 0.05 * v * k); return v; } };
  return g;
}
const arrowShape = () => { const s = new THREE.Shape(); [[0, 0], [0, -1.42], [0.33, -1.12], [0.55, -1.62], [0.83, -1.5], [0.61, -1.01], [1.04, -1.01]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };
/** You: a mouse pointer with a white sticker edge. Origin where it stands (the end of its tail); it points up and left */
export function cursor(color = PAL.brick) {
  const o = arrowShape(), m = color === PAL.brick ? mat.brick() : mat.solid(color), k = 1.0;
  const skin = mesh(extrude(o, { depth: 0.3, bevel: 0.05, seg: 2, crease: 0.4 }), m, at(0, 0, 0.06)), edge = mesh(new THREE.ExtrudeGeometry(o, { depth: 0.12, bevelEnabled: true, bevelSize: 0.13, bevelThickness: 0.02, bevelSegments: 1 }), mat.flat(PAL.white), at(0, 0, -0.1)), line = mesh(new THREE.ExtrudeGeometry(o, { depth: 0.08, bevelEnabled: true, bevelSize: 0.19, bevelThickness: 0.02, bevelSegments: 1 }), mat.flat(PAL.black), at(0, 0, -0.16));
  const b = group(skin, edge, line); b.position.set(-0.69 * k, 1.56 * k, 0); const g = group(group(b)); g.userData = { body: g.children[0], tip: [-0.69, 1.56], skin: m };
  /** squash and lean: s = stretch (0 = none), lean in radians */
  g.userData.pose = (s = 0, lean = 0) => { g.children[0].scale.set(1 - 0.5 * s, 1 + s, 1); g.children[0].rotation.z = lean; };
  return g;
}
/** people: white pointers with a black edge, by the dozen. put(i, x, y, z, s, lean) places one; done() shows them */
export function crowd(n) {
  const o = arrowShape(), mk = (geo, color, z) => { geo.translate(-0.69, 1.56, z); const im = new THREE.InstancedMesh(geo, mat.flat(color), n); im.frustumCulled = false; return im; };
  const a = mk(new THREE.ExtrudeGeometry(o, { depth: 0.1, bevelEnabled: true, bevelSize: 0.13, bevelThickness: 0.02, bevelSegments: 1 }), PAL.black, -0.12), b = mk(new THREE.ExtrudeGeometry(o, { depth: 0.14, bevelEnabled: false }), PAL.white, 0), g = group(a, b), d = new THREE.Object3D();
  g.userData = { put(i, x, y, z, s, lean = 0) { d.position.set(x, y, z); d.rotation.set(0, 0, lean); d.scale.setScalar(Math.max(0.0001, s)); d.updateMatrix(); a.setMatrixAt(i, d.matrix); b.setMatrixAt(i, d.matrix); }, done() { a.instanceMatrix.needsUpdate = b.instanceMatrix.needsUpdate = true; } };
  return g;
}

// ------------------------------------------------------------------ props
/** a cord on the floor through these points */
export function cord(points, { r = 0.075, color = PAL.black, seg: s = 200, closed = false } = {}) {
  const c = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), closed, "centripetal"), g = mesh(new THREE.TubeGeometry(c, s, r, 7, closed), mat.flat(color)); g.userData = { curve: c }; return g;
}
/** a tube whose points move: line(fn) with fn(u) -> [x, y, z] rebuilds it for this frame */
export function liveLine(n = 160, { r = 0.08, color = PAL.black, sides = 6 } = {}) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array((n + 1) * sides * 3), idx = []; for (let i = 0; i < n; i += 1) for (let j = 0; j < sides; j += 1) { const a = i * sides + j, b = i * sides + ((j + 1) % sides); idx.push(a, b, a + sides, b, b + sides, a + sides); }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setIndex(idx); const m = new THREE.Mesh(geo, mat.flat(color, { side: THREE.DoubleSide })); m.frustumCulled = false; const P = Array.from({ length: n + 1 }, () => new THREE.Vector3()), t = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), up = new THREE.Vector3(0.13, 0.99, 0.05);
  m.userData.line = (fn, w = 1) => { P.forEach((p, i) => p.set(...fn(i / n))); for (let i = 0; i <= n; i += 1) { t.copy(P[Math.min(n, i + 1)]).sub(P[Math.max(0, i - 1)]).normalize(); a.crossVectors(t, up).normalize(); b.crossVectors(t, a); for (let j = 0; j < sides; j += 1) { const q = (j / sides) * Math.PI * 2, c = Math.cos(q) * r * w, s = Math.sin(q) * r * w, k = (i * sides + j) * 3; pos[k] = P[i].x + a.x * c + b.x * s; pos[k + 1] = P[i].y + a.y * c + b.y * s; pos[k + 2] = P[i].z + a.z * c + b.z * s; } } geo.attributes.position.needsUpdate = true; };
  return m;
}
/** big standing number or word, black, with its own floor shadow. Origin on the floor, middle */
export function standing(str, size, { color = "black", depth = 0.55, track = 0.02, bevel = 0.05 } = {}) {
  const m = mat[color] ? mat[color]() : mat.solid(color), t = text3(str, m, { size, depth, bevel, track }), g = group(t); t.position.y = size / 2; t.userData.letters.forEach((l) => { l.userData.mesh.material = m.clone(); }); g.userData = { letters: t.userData.letters, width: t.userData.width, text: t };
  return g;
}
/** the measure: a weighing scale. Whatever you must learn first is put on your shoulders and the needle says how much, 0 to 4.
 *  set(v) turns the needle, press(y) dips the plate. Origin on the floor; the plate is at TOP */
export function scale(material = mat.black()) {
  const w = 4.3, h = 2.25, g = new THREE.Group(), R = 0.86, cy = 1.32, plate = group(mesh(rbox(4.75, 0.2, 2.5, 0.09, 3), mat.white()), mesh(rbox(1.5, 0.3, 1.2, 0.05, 2), mat.black(), at(0, -0.2, 0))); plate.position.y = h + 0.28;
  g.add(mesh(rbox(w, h, 2.1, 0.32, 5), material, at(0, h / 2, 0)), plate);
  const A0 = Math.PI * 1.12, A1 = -Math.PI * 0.12, ang = (v) => mix(A0, A1, v / 4), rim = mesh(new THREE.CylinderGeometry(R + 0.1, R + 0.1, 0.14, 64), mat.black(), at(0, cy, 1.06)); rim.rotation.x = Math.PI / 2; g.add(rim);
  const dial = decal(R * 2, R * 2, (x) => { x.translate(R, R); x.fillStyle = "#fff"; x.beginPath(); x.arc(0, 0, R - 0.01, 0, 7); x.fill(); for (let i = 0; i <= 16; i += 1) { const a = -ang(i / 4), big = i % 4 === 0; x.strokeStyle = PAL.black; x.lineWidth = big ? 0.045 : 0.02; x.beginPath(); x.moveTo(Math.cos(a) * (big ? 0.66 : 0.71), Math.sin(a) * (big ? 0.66 : 0.71)); x.lineTo(Math.cos(a) * 0.79, Math.sin(a) * 0.79); x.stroke(); if (big) print(x, String(i / 4), Math.cos(a) * 0.5, Math.sin(a) * 0.5 + 0.085, 0.17, { set: "head", color: PAL.black }); } }, { ppu: 260 }); dial.position.set(0, cy, 1.14); g.add(dial);
  const text = decal(3.4, 0.4, (x) => print(x, "THINGS TO LEARN", 1.7, 0.29, 0.18, { track: 0.14 }), { ppu: 190 }); text.position.set(0, 0.24, 1.062); g.add(text);
  const nd = group(mesh(rbox(0.72, 0.075, 0.05, 0.02, 2), mat.flat(PAL.brick), at(0.3, 0, 0))), hub = mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 24), mat.black(), at(0, cy, 1.2)); hub.rotation.x = Math.PI / 2; nd.position.set(0, cy, 1.18); g.add(nd, hub);
  g.userData = { set: (v) => { nd.rotation.z = ang(v); }, press: (y) => { plate.position.y = h + 0.28 - y; }, TOP: h + 0.38, dial: [0, cy, 1.2] }; g.userData.set(0); return g;
}
/** one thing an old interface makes you learn, as a slab that lands on your head: 0 menus, 1 buttons, 2 commands, 3 the right order. Origin at the bottom */
export const SLAB = 0.8;
export function slab(kind, w = 4.4, d = 1.8) {
  const h = SLAB - 0.03, g = group(mesh(rbox(w, h, d, 0.13, 4), mat.black(), at(0, h / 2, 0))), name = ["MENUS", "BUTTONS", "COMMANDS", "RIGHT ORDER"][kind];
  const f = decal(w - 0.12, h - 0.08, (x, a, b) => {
    x.strokeStyle = x.fillStyle = "#fff"; x.lineWidth = 0.035; rr(x, 0.05, 0.05, a - 0.1, b - 0.1, 0.12); x.stroke(); x.beginPath(); x.arc(0.42, b / 2, 0.22, 0, 7); x.fill(); print(x, String(kind + 1), 0.42, b / 2 + 0.105, 0.21, { set: "head", color: PAL.black }); print(x, name, 0.82, b / 2 + 0.135, 0.27, { set: "head", align: "left" });
    const m = a - 0.52, y = b / 2; x.lineJoin = x.lineCap = "round";
    if (kind === 0) [[-0.14, 0.26], [0, 0.4], [0.14, 0.32]].forEach(([o, l]) => { rr(x, m - 0.24, y + o - 0.035, l, 0.07, 0.035); x.fill(); });
    if (kind === 1) { rr(x, m - 0.34, y - 0.17, 0.6, 0.34, 0.17); x.fill(); print(x, "OK", m - 0.04, y + 0.065, 0.13, { set: "head", color: PAL.black }); }
    if (kind === 2) print(x, ">_", m - 0.04, y + 0.1, 0.22);
  }, { ppu: 210 }); f.position.set(0, h / 2, d / 2 + 0.012); g.add(f); return g;
}
/** a round white badge with a hand-drawn check (or a cross) */
export function badge(kind = "check", r = 0.6) {
  const g = decal(r * 2.2, r * 2.2, (x) => { const c = r * 1.1; x.fillStyle = PAL.white; x.strokeStyle = PAL.black; x.lineWidth = r * 0.13; x.beginPath(); x.arc(c, c, r, 0, 7); x.fill(); x.stroke(); x.lineCap = x.lineJoin = "round"; x.lineWidth = r * 0.26; x.beginPath(); if (kind === "check") { x.moveTo(c - r * 0.42, c + r * 0.04); x.lineTo(c - r * 0.1, c + r * 0.36); x.lineTo(c + r * 0.46, c - r * 0.34); } else { const q = r * 0.34; x.moveTo(c - q, c - q); x.lineTo(c + q, c + q); x.moveTo(c + q, c - q); x.lineTo(c - q, c + q); } x.stroke(); }, { ppu: 200 });
  g.renderOrder = 22; return g;
}
/** a birthday cake, black below and white above, with lavender icing. Origin on the floor; candles stand at TOP */
export function cake() {
  const g = new THREE.Group(), icing = mat.lav(), r = rng(5), tier = (R, y, h, m) => { g.add(mesh(new THREE.CylinderGeometry(R, R, h, 64), m, at(0, y + h / 2, 0))); const ring = mesh(new THREE.TorusGeometry(R - 0.02, 0.17, 14, 72), icing, at(0, y + h - 0.02, 0)); ring.rotation.x = Math.PI / 2; g.add(ring, mesh(new THREE.CylinderGeometry(R, R, 0.16, 64), icing, at(0, y + h + 0.06, 0))); const n = Math.round(R * 8); for (let i = 0; i < n; i += 1) { const a = (i / n) * Math.PI * 2 + 0.1 * r(), l = 0.12 + 0.42 * r(), c = mesh(new THREE.CapsuleGeometry(0.115, l, 4, 12), icing, at(Math.sin(a) * (R + 0.015), y + h - 0.08 - l / 2, Math.cos(a) * (R + 0.015))); g.add(c); } };
  g.add(mesh(new THREE.CylinderGeometry(3.05, 2.9, 0.16, 64), mat.white(), at(0, 0.08, 0))); tier(2.55, 0.16, 1.25, mat.black()); tier(1.85, 1.5, 0.95, mat.white()); g.userData = { TOP: 2.58 }; return g;
}
/** a flame: brick outside, cream inside. Origin at the wick */
export function flame() { const q = (s, c, z) => { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.bezierCurveTo(0.24 * s, 0.02, 0.24 * s, 0.24 * s, 0, 0.62 * s); sh.bezierCurveTo(-0.24 * s, 0.24 * s, -0.24 * s, 0.02, 0, 0); return mesh(new THREE.ShapeGeometry(sh, 14), mat.flat(c, { side: THREE.DoubleSide }), at(0, 0, z)); }; return group(q(1, PAL.brick, 0), q(0.55, "#F7E8D5", 0.02)); }
/** round reading glasses for a pointer: put them on with g.userData.body.add() */
export function glasses() { const m = mat.flat(PAL.white), k = mat.flat(PAL.black), g = new THREE.Group(); [-0.24, 0.24].forEach((x) => { g.add(mesh(new THREE.CircleGeometry(0.2, 30), m, at(x, 0, 0)), mesh(new THREE.RingGeometry(0.17, 0.235, 36), k, at(x, 0, 0.01)), mesh(new THREE.CircleGeometry(0.065, 20), k, at(x + 0.03, -0.02, 0.012))); }); g.add(mesh(new THREE.PlaneGeometry(0.1, 0.06), k, at(0, 0.04, 0.01))); return g; }
/** a wheel with teeth, lying in the xy plane */
export function gear(R, teeth, material, depth = 0.4) {
  const s = new THREE.Shape(), n = teeth * 4; for (let i = 0; i <= n; i += 1) { const a = (i / n) * Math.PI * 2, r = i % 4 === 1 || i % 4 === 2 ? R : R * 0.84; if (i) s.lineTo(Math.cos(a) * r, Math.sin(a) * r); else s.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  const h = new THREE.Path(); h.absarc(0, 0, R * 0.34, 0, Math.PI * 2, true); s.holes.push(h); return mesh(extrude(s, { depth, bevel: 0.04, seg: 2, curve: 16, crease: 0.3 }), material);
}
/** speech bubble as a flat sheet with a tail: side -1 = tail bottom left, 1 = bottom right. Prints the text or calls draw */
export function bubble(str, { h = 0.95, fill = PAL.lav, ink = PAL.black, side = -1, w, draw, edge = 0, set = "head" } = {}) {
  const c = h * 0.36, tw = str ? em2(str, set) * (c / (set === "head" ? 0.668 : 0.73)) : 0; w = w || tw + h * 0.8; const m = 0.12, t = h * 0.26, r = h * 0.42;
  const g = decal(w + m * 2, h + t + m * 2, (x) => { const L = m, T = m, tx = side < 0 ? L + r * 0.9 : L + w - r * 0.9; x.beginPath(); x.roundRect(L, T, w, h, r); x.moveTo(tx - side * -0.02, T + h - 0.03); x.lineTo(tx + side * h * 0.3, T + h + t); x.lineTo(tx - side * h * 0.34, T + h - 0.03); x.closePath(); if (edge) { x.lineWidth = edge * 2; x.strokeStyle = PAL.black; x.lineJoin = "round"; x.stroke(); } x.fillStyle = fill; x.fill("nonzero"); if (str) print(x, str, L + w / 2, T + h / 2 + (set === "head" ? c / 2 : c / 2), c, { set, color: ink }); if (draw) draw(x, L, T, w, h); }, { ppu: 150 });
  g.userData.w = w; g.userData.h = h; return g;
}
const em2 = (s, set) => { const c = document.createElement("canvas").getContext("2d"); return print(c, s, 0, 0, set === "head" ? 0.668 : 0.73, { set }); };
/** a cup for the winner, black, with a white 1 */
export function trophy() {
  const P = [[0.0001, 0.62], [0.52, 0.62], [0.5, 0.74], [0.24, 0.92], [0.17, 1.25], [0.3, 1.5], [0.82, 1.78], [1.1, 2.25], [1.2, 2.85], [1.24, 3.35], [1.3, 3.42], [1.24, 3.48], [1.12, 3.4], [1.05, 2.85], [0.9, 2.3], [0.5, 1.95], [0.0001, 1.85]], curve = new THREE.SplineCurve(P.map((p) => new THREE.Vector2(p[0], p[1]))), prof = curve.getPoints(56).map((p) => new THREE.Vector2(Math.max(0.0001, p.x), p.y)), m = mat.black({ side: THREE.DoubleSide, roughness: 0.42 });
  const g = group(mesh(new THREE.LatheGeometry(prof, 56), m), mesh(rbox(1.75, 0.62, 1.75, 0.1, 3), mat.white(), at(0, 0.31, 0))); [-1, 1].forEach((s) => { const h = mesh(new THREE.TorusGeometry(0.5, 0.1, 12, 32, Math.PI * 1.12), m, at(s * 1.12, 2.62, 0)); h.rotation.z = s > 0 ? -Math.PI * 0.56 : Math.PI * 0.44; g.add(h); });
  const n = text3("1", mat.white(), { size: 0.85, depth: 0.12, bevel: 0.02 }); n.position.set(0, 2.72, 1.17); n.rotation.x = -0.12; g.add(n); return g;
}
// ------------------------------------------------------------------ this round's own things
/** Old Computer: a black monitor with a white frame. show("name") changes what the screen says. Origin on the floor */
const SCREENS = { idle: ["C:\\>_"], right: ["C:\\>di_"], typed: ["C:\\>dit_"], bad: ["C:\\>dit", "Bad command", "or file name", "C:\\>_"], learn: ["C:\\>help", "dir  copy", "del  ren", "C:\\>_"], told: ["C:\\>slide_"] };
export function computer() {
  const mon = group(mesh(rbox(3.6, 2.75, 1.9, 0.3, 6), mat.black()), mesh(rbox(3.16, 2.31, 0.12, 0.14, 4), mat.white(), at(0, 0.02, 0.95))), g = group(mesh(rbox(2.6, 0.34, 1.9, 0.12, 4), mat.black(), at(0, 0.17, 0)), mesh(rbox(1.1, 0.34, 0.9, 0.08, 3), mat.white(), at(0, 0.45, 0)), mon), S = {}; mon.position.y = 1.96;
  Object.entries(SCREENS).forEach(([k, l]) => { const d = decal(2.84, 1.99, (x, w, h) => { rr(x, 0, 0, w, h, 0.12); x.fillStyle = PAL.black; x.fill(); l.forEach((t, i) => print(x, t, 0.18, 0.46 + i * 0.44, 0.235, { align: "left" })); }, { ppu: 220 }); d.position.set(0, 0.02, 1.025); mon.add(d); S[k] = d; });
  g.userData = { mon, TOP: 3.34, show(k) { Object.entries(S).forEach(([q, d]) => { d.visible = q === k; }); }, talk(T, k = 1) { const v = loud("pc", T); mon.scale.set(1 + 0.02 * v * k, 1 + 0.06 * v * k, 1); mon.rotation.z = 0.018 * v * Math.sin(T * 38); return v; } }; g.userData.show("idle"); return g;
}
/** a phone. draws = { name: draw(ctx, w, h) }. Origin at the bottom edge */
export function phone(draws, { w = 2.35, h = 4.2 } = {}) {
  const b = group(mesh(rbox(w, h, 0.34, 0.3, 6), mat.black())), g = group(b), S = {}; b.position.y = h / 2; const a = w - 0.22, c = h - 0.22;
  Object.entries(draws).forEach(([k, f]) => { const d = decal(a, c, (x) => { rr(x, 0, 0, a, c, 0.22); x.fillStyle = PAL.white; x.fill(); x.save(); x.clip(); f(x, a, c); x.restore(); rr(x, a / 2 - 0.3, 0.1, 0.6, 0.13, 0.065); x.fillStyle = PAL.black; x.fill(); }, { ppu: 190 }); d.position.z = 0.185; b.add(d); S[k] = d; });
  g.userData = { body: b, H: h, show(k) { Object.entries(S).forEach(([q, d]) => { d.visible = q === k; }); } }; return g;
}
/** a voice note: a bubble with a play button and moving bars. run(T, how loud 0 to 1, how much has played 0 to 1) */
export function voiceNote({ w = 5.2, side = -1, fill = PAL.white, time = "0:07" } = {}) {
  const nb = bubble("", { h: 1.35, w, fill, side, edge: 0.07, draw: (x, L, Y, W, H) => { x.fillStyle = PAL.black; x.beginPath(); x.arc(L + 0.74, Y + H / 2, 0.42, 0, 7); x.fill(); x.fillStyle = "#fff"; x.beginPath(); x.moveTo(L + 0.62, Y + H / 2 - 0.21); x.lineTo(L + 0.97, Y + H / 2); x.lineTo(L + 0.62, Y + H / 2 + 0.21); x.fill(); print(x, time, L + W - 0.62, Y + H / 2 + 0.1, 0.19, { color: PAL.black }); } });
  const n = Math.floor((w - 2.6) / 0.158), bars = Array.from({ length: n }, (_, i) => mesh(new THREE.PlaneGeometry(0.1, 1), mat.flat(PAL.black), at(-w / 2 + 1.42 + i * 0.158, 0.17, 0.03))), g = group(nb, ...bars);
  g.userData = { run(T, v, played = 0) { bars.forEach((m, i) => { const e = 0.25 + 0.75 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6 + 1)); m.scale.y = 0.12 + (0.24 + 0.6 * v * Math.abs(Math.sin(T * 11 + i * 0.9))) * e; m.material.color.set(i / n < played ? PAL.lav : PAL.black); }); } }; return g;
}
/** the parents: two grey pointers with reading glasses */
export const parents = () => [0, 1].map(() => { const c = cursor("#8E8580"), g = glasses(); g.position.set(0.36, -0.72, 0.3); g.scale.setScalar(0.92); g.rotation.z = -0.1; c.children[0].children[0].add(g); return c; });
/** a bowl of tomato soup, with steam. Origin on the floor */
export function soup() {
  const P = [[0.0001, 0], [0.62, 0], [0.62, 0.12], [1.15, 0.42], [1.42, 0.92], [1.5, 1.12], [1.4, 1.12], [1.28, 0.9], [0.0001, 0.86]].map((p) => new THREE.Vector2(...p)), s = mesh(new THREE.CylinderGeometry(1.33, 1.33, 0.05, 48), mat.brick(), at(0, 0.97, 0)), puffs = Array.from({ length: 7 }, () => mesh(new THREE.SphereGeometry(0.17, 14, 10), mat.flat(PAL.white, { transparent: true })));
  const g = group(mesh(new THREE.LatheGeometry(P, 56), mat.black({ side: THREE.DoubleSide })), s, ...[[-0.5, 0.3], [0.3, 0.55], [0.5, -0.1]].map(([x, z]) => { const l = mesh(new THREE.SphereGeometry(0.14, 12, 8), mat.white(), at(x, 1.0, z)); l.scale.y = 0.35; return l; }), ...puffs);
  g.userData = { steam(T) { puffs.forEach((p, i) => { const u = (T * 0.75 + i / 7) % 1; p.position.set(-0.6 + 0.2 * i + 0.14 * Math.sin(T * 3 + i * 2), 1.1 + 1.35 * u, 0); p.scale.setScalar(0.5 + 0.8 * u); p.material.opacity = 0.9 * Math.sin(Math.PI * u); }); } }; return g;
}
export { chatgpt, claude, whatsapp } from "./logos.js";
export { label, blob, decal, print, rr, rng };
