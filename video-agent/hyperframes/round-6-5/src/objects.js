// The cast and props of "AI vs AI" as physical objects. The four brands are their real logos (logos.js); everything else is our own design.
// Old AI's things are black, New AI's are lavender, the referee is both black and white, and you are the small brick cursor.
import { THREE, PAL, E, seg, mix, clamp, hash, rng, mat, mesh, group, rbox, extrude, text3, decal, print, rr, blob, label, card, em, cap } from "./lib.js";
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
  const n = text3("1", mat.white(), { size: 0.85, depth: 0.12, bevel: 0.02 }); n.position.set(0, 2.72, 1.25); n.rotation.x = -0.12; g.add(n); return g;
}
// ------------------------------------------------------------------ since post two
/** Old Computer: a black monitor with a white frame. Its screen shows lines of text: computer({ name: ["C:\\>copy", "..."] }) adds screens
 *  to "idle", show("name") changes to one. Up to four lines of 12 letters. Origin on the floor */
export function computer(screens = {}) {
  const mon = group(mesh(rbox(3.6, 2.75, 1.9, 0.3, 6), mat.black()), mesh(rbox(3.16, 2.31, 0.12, 0.14, 4), mat.white(), at(0, 0.02, 0.95))), g = group(mesh(rbox(2.6, 0.34, 1.9, 0.12, 4), mat.black(), at(0, 0.17, 0)), mesh(rbox(1.1, 0.34, 0.9, 0.08, 3), mat.white(), at(0, 0.45, 0)), mon), S = {}; mon.position.y = 1.96;
  Object.entries({ idle: ["C:\\>_"], ...screens }).forEach(([k, l]) => { const big = l.length === 1 && l[0].length < 7; const d = decal(2.84, 1.99, (x, w, h) => { rr(x, 0, 0, w, h, 0.12); x.fillStyle = PAL.black; x.fill(); if (typeof l === "function") l(x, w, h); else l.forEach((t, i) => print(x, t, 0.18, (big ? 0.56 : 0.46) + i * 0.44, big ? 0.36 : 0.235, { align: "left" })); }, { ppu: 220 }); d.position.set(0, 0.02, 1.025); mon.add(d); S[k] = d; });
  g.userData = { mon, TOP: 3.34, show(k) { if (!S[k]) throw new Error("the computer has no screen " + k); Object.entries(S).forEach(([q, d]) => { d.visible = q === k; }); }, talk(T, k = 1) { const v = loud("pc", T); mon.scale.set(1 + 0.02 * v * k, 1 + 0.06 * v * k, 1); mon.rotation.z = 0.018 * v * Math.sin(T * 38); return v; } }; g.userData.show("idle"); return g;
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

// ------------------------------------------------------------------ since post three
/** a slab with a word on it, for stacks: commands, jobs, services. Origin at the bottom edge */
export function plank(t, { w = 3.5, h = 0.62, d = 1.3, m = mat.black(), ink = PAL.white } = {}) {
  const g = group(mesh(rbox(w, h, d, 0.12, 4), m, at(0, h / 2, 0))), k = Math.min(h * 0.37, (cap("head") * (w - 0.4)) / em(t, "head")), f = decal(w - 0.1, h - 0.06, (x, a, b) => print(x, t, a / 2, b / 2 + k / 2, k, { set: "head", color: ink }), { ppu: 200 }); f.position.set(0, h / 2, d / 2 + 0.012); g.add(f); g.userData = { w, h, face: f, skin: m }; return g;
}
/** one key of a keyboard, as big as you like, its face to the lens. Origin in the middle; push it in with position.z */
export function keycap(t, { w = 1.5, h = 1.5, d = 0.8, m = mat.white(), ink = PAL.black } = {}) {
  const k = Math.min(h * 0.42, (cap("head") * (w - 0.45)) / em(t, "head")), f = decal(w - 0.12, h - 0.12, (x, a, b) => print(x, t, a / 2, b / 2 + k / 2, k, { set: "head", color: ink }), { ppu: 200 }); f.position.z = d / 2 + 0.012; const g = group(mesh(rbox(w, h, d, 0.2, 5), m), f); g.userData = { w, h, skin: m, face: f }; return g;
}
/** a number (or a word) that counts: values[i] stands there from beats[i] on. run(T, beats); nothing is there before the first beat. Origin on the floor */
export function tally(values, size, o) {
  const all = values.map((v) => standing(String(v), size, o)), g = group(...all);
  g.userData = { all, run(T, beats) { let n = -1; beats.forEach((t, i) => { if (T >= t) n = i; }); all.forEach((a, i) => { a.visible = i === n; if (i === n) { const x = T - beats[i], k = 0.2 * Math.exp(-9 * x) * Math.cos(21 * x); a.scale.set(1 + k, 1 + k, 1); } }); return n; } }; return g;
}

/** the card that names the book's term: term("Term 03/70", "Command based", "interaction"). The third line is optional. Origin in the middle */
export function term(no, one, two) { const w = Math.max(3.6, ...[one, two || ""].map((t) => em(t, "head") * (0.44 / cap("head")) + 0.9)), h = two ? 2.75 : 2.15; return card(w, h, 0.32, (x) => { print(x, no, w / 2, 0.74, 0.3, { color: PAL.black }); print(x, one, w / 2, 1.45, 0.44, { set: "head", color: PAL.black }); if (two) print(x, two, w / 2, 2.08, 0.44, { set: "head", color: PAL.black }); }); }
/** what can be on a slide. Every drawing takes (x, w, h) and a theme; the slides are 16 to 9. Grey bars stand for text, so nobody reads made-up words */
export const THEME = { plain: { bg: PAL.white, ink: PAL.black, pic: PAL.lav, soft: "#E6DFE4", two: PAL.brick }, dark: { bg: "#1D191E", ink: PAL.white, pic: PAL.lav, soft: "#4A434C", two: "#F7E8D5" }, bubblegum: { bg: "#F1C3C7", ink: PAL.black, pic: PAL.white, soft: "#DFA3AA", two: PAL.brick } };
const bar = (x, a, b, w, h, c) => { rr(x, a, b, w, h, h / 2); x.fillStyle = c; x.fill(); }, head = (x, w, t, c, k = 0.24) => { print(x, c, w * 0.07, 0.28 + k, k, { set: "head", align: "left", color: t.ink }); };
const picture = (x, a, b, w, h, t) => { x.save(); rr(x, a, b, w, h, 0.12); x.fillStyle = t.pic; x.fill(); x.clip(); x.fillStyle = t.bg; x.beginPath(); x.arc(a + w * 0.72, b + h * 0.3, h * 0.13, 0, 7); x.fill(); x.fillStyle = t.ink; x.beginPath(); x.moveTo(a - 0.1, b + h + 0.1); x.lineTo(a + w * 0.36, b + h * 0.42); x.lineTo(a + w * 0.6, b + h * 0.8); x.lineTo(a + w * 0.76, b + h * 0.6); x.lineTo(a + w + 0.1, b + h + 0.1); x.fill(); x.restore(); };
export const SLIDES = {
  empty: (x, w, h, t) => { x.strokeStyle = "#CDBBA6"; x.lineWidth = 0.035; x.setLineDash([0.13, 0.09]); x.strokeRect(0.32, 0.28, w - 0.64, h * 0.24); x.strokeRect(0.32, h * 0.42, w - 0.64, h * 0.48); x.setLineDash([]); print(x, "TITLE", w / 2, 0.28 + h * 0.12 + 0.08, 0.16, { color: "#B7A48F" }); print(x, "TEXT", w / 2, h * 0.66 + 0.08, 0.16, { color: "#B7A48F" }); },
  title: (x, w, h, t) => { print(x, "AI IN", w * 0.07, h * 0.42, 0.36, { set: "head", align: "left", color: t.ink }); print(x, "DESIGN", w * 0.07, h * 0.66, 0.36, { set: "head", align: "left", color: t.ink }); bar(x, w * 0.07, h * 0.8, w * 0.3, 0.12, t.soft); picture(x, w * 0.58, 0.28, w * 0.35, h - 0.56, t); },
  bullets: (x, w, h, t) => { head(x, w, t, "WHY AI ?"); [0, 1, 2].forEach((i) => { const y = h * (0.42 + i * 0.18); x.fillStyle = t.pic === PAL.white ? t.two : t.pic; x.beginPath(); x.arc(w * 0.1, y + 0.1, 0.13, 0, 7); x.fill(); bar(x, w * 0.17, y, w * [0.66, 0.5, 0.6][i], 0.2, t.soft); }); },
  photo: (x, w, h, t) => { picture(x, w * 0.07, 0.26, w * 0.46, h - 0.52, t); bar(x, w * 0.6, 0.42, w * 0.3, 0.24, t.ink); [0, 1, 2].forEach((i) => bar(x, w * 0.6, h * (0.45 + i * 0.14), w * [0.33, 0.27, 0.3][i], 0.15, t.soft)); },
  timeline: (x, w, h, t) => { head(x, w, t, "TIMELINE"); const y = h * 0.62; x.strokeStyle = t.ink; x.lineWidth = 0.07; x.beginPath(); x.moveTo(w * 0.08, y); x.lineTo(w * 0.92, y); x.stroke(); [0, 1, 2, 3].forEach((i) => { const q = w * (0.17 + i * 0.22); x.fillStyle = i % 2 ? t.two : t.pic; x.strokeStyle = t.ink; x.beginPath(); x.arc(q, y, 0.19, 0, 7); x.fill(); x.stroke(); bar(x, q - 0.33, i % 2 ? y - 0.52 : y + 0.35, 0.66, 0.15, t.soft); }); },
  diagram: (x, w, h, t) => { head(x, w, t, "DIAGRAM"); const P = [[0.2, 0.66], [0.5, 0.55], [0.8, 0.66]].map(([a, b]) => [a * w, b * h]); x.strokeStyle = t.ink; x.lineWidth = 0.06; x.beginPath(); P.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.stroke(); P.forEach(([a, b], i) => { x.fillStyle = [t.pic, t.two, t.pic][i]; x.beginPath(); x.arc(a, b, 0.44, 0, 7); x.fill(); x.stroke(); print(x, String(i + 1), a, b + 0.15, 0.3, { set: "head", color: i === 1 ? PAL.white : PAL.black }); }); },
  chart: (x, w, h, t) => { head(x, w, t, "RESULTS"); [0.3, 0.45, 0.4, 0.68, 0.9].forEach((v, i) => { const H = h * 0.52 * v, a = w * (0.1 + i * 0.165); rr(x, a, h * 0.9 - H, w * 0.11, H, 0.06); x.fillStyle = i === 4 ? t.two : i % 2 ? t.ink : t.pic; x.fill(); }); },
  quote: (x, w, h, t) => { print(x, "\"", w * 0.07, h * 0.5, 0.9, { set: "head", align: "left", color: t.pic === PAL.white ? t.two : t.pic }); [0, 1].forEach((i) => bar(x, w * 0.25, h * (0.36 + i * 0.18), w * [0.62, 0.45][i], 0.26, t.ink)); bar(x, w * 0.25, h * 0.76, w * 0.22, 0.14, t.soft); },
  end: (x, w, h, t) => { print(x, "THANK YOU", w / 2, h / 2 + 0.2, 0.42, { set: "head", color: t.ink }); bar(x, w * 0.36, h * 0.68, w * 0.28, 0.13, t.soft); },
};
/** a presentation in eight cards, in this order */
export const DECK = ["title", "bullets", "photo", "chart", "quote", "timeline", "diagram", "end"];
/** a slide as a white card with a black edge. kind = a name from SLIDES or a drawing of your own. Origin in the middle */
export function slide(kind, { w = 4.2, theme = "plain", thin = 1 } = {}) { const t = THEME[theme], f = SLIDES[kind] || kind, h = (w * 9) / 16, k = w / 4.2; return card(w, h, 0.18 * k, (x) => { x.scale(k, k); f(x, 4.2, 4.2 * 9 / 16, t); }, { fill: t.bg, edge: 0.07 * k * thin, rim: 0.05 * k, gap: 0.05 * k, depth: 0.14, ppu: Math.min(170, 560 / w) }); }

/** the box you type a wish into: white, rounded, with a send button. lines = what is typed, up to three lines of about 24 letters.
 *  type(T, from, to) lets the letters come, press(T, t) sends it. It grows with the longest line. Origin in the middle */
export function promptBox(lines, { w = 5.6, size = 0.3, hint = "" } = {}) {
  const n = lines.length, lh = size * 1.75, h = n * lh + 1.28; w = Math.max(w, ...lines.map((t) => em(t, "head") * (size / cap("head")) + 0.95)); const bx = card(w, h, 0.42, null, { edge: 0.08, rim: 0.0001, gap: 0.0001, depth: 0.2 }), g = group(bx), L = -w / 2 + 0.42, long = [], ink = lines.map((t, i) => {
    const W = em(t, "head") * (size / cap("head")) + 0.08, d = decal(W, size * 1.7, (x) => print(x, t, 0.02, size * 1.25, size, { set: "head", align: "left", color: PAL.black }), { ppu: 170 }); d.geometry.translate(W / 2, 0, 0); d.position.set(L, h / 2 - 0.36 - lh * (i + 0.5), 0.03); g.add(d); long.push(W); return d; });
  const send = group(mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.2, 40).rotateX(Math.PI / 2), mat.lav()), decal(0.8, 0.8, (x) => { x.strokeStyle = PAL.black; x.lineWidth = 0.1; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(0.4, 0.6); x.lineTo(0.4, 0.2); x.moveTo(0.22, 0.38); x.lineTo(0.4, 0.2); x.lineTo(0.58, 0.38); x.stroke(); }, { ppu: 200 })); send.children[1].position.z = 0.112; send.position.set(w / 2 - 0.62, -h / 2 + 0.6, 0.12); g.add(send);
  const caret = mesh(new THREE.PlaneGeometry(0.07, size * 1.35), mat.flat(PAL.black)); g.add(caret); let ghost; if (hint) { ghost = decal(w - 1.4, size * 1.6, (x) => print(x, hint, 0.02, size * 1.2, size * 0.8, { set: "head", align: "left", color: "#B5ABB0" })); ghost.position.set(L + (w - 1.4) / 2, h / 2 - 0.36 - lh * 0.5, 0.03); g.add(ghost); }
  const total = long.reduce((a, b) => a + b, 0);
  g.userData = { w, h, send, type(T, a, b) { let left = total * seg(T, a, b), row = 0; ink.forEach((d, i) => { const p = clamp(left / long[i], 0, 1); left -= long[i]; d.visible = p > 0.004; d.scale.x = Math.max(0.004, p); d.material.map.repeat.x = Math.max(0.004, p); if (p > 0) row = i; if (d.visible) caret.position.set(L + long[i] * p + 0.06, d.position.y, 0.04); }); if (T <= a) caret.position.set(L + 0.05, ink[0].position.y, 0.04); caret.visible = (T > a && T < b) || Math.sin(T * 7) > 0; if (ghost) ghost.visible = T <= a; return row; }, press(T, t) { const x = T - t, p = x > -0.08 ? seg(x, -0.08, 0) * (1 - seg(x, 0.06, 0.22)) : 0; send.position.z = 0.12 - 0.13 * p; send.scale.setScalar(1 + (x > 0 ? 0.2 * Math.exp(-7 * x) * Math.cos(18 * x) : 0)); } }; return g;
}

/** the running score of the series on two cards with rings, like at a table tennis match: Old AI black, New AI lavender.
 *  scoreboard([old, new] before, [old, new] after, { legs }). flip(T, t) turns the card of whoever won; on a draw both only shiver.
 *  legs = how high it stands, so there is room for the cast in front of it. Origin on the floor */
export function scoreboard(before, after, { legs = 1.5 } = {}) {
  const CW = 2.35, CH = 2.95, X = 1.36, Y0 = legs, g = group(mesh(rbox(5.7, 3.95, 0.5, 0.3, 6), mat.white(), at(0, Y0 + 1.86, -0.32)), ...[-1, 1].flatMap((q) => [mesh(rbox(0.42, legs + 0.7, 0.34, 0.06, 3), mat.black(), at(q * 1.9, (legs + 0.7) / 2, -0.62)), mesh(rbox(0.8, 0.24, 1.7, 0.1, 3), mat.black(), at(q * 1.9, 0.12, -0.5))]));
  const leaf = (n, neu) => { const c = group(mesh(rbox(CW, CH, 0.09, 0.09, 3), neu ? mat.lav() : mat.black(), at(0, -CH / 2, 0)), decal(CW - 0.1, CH - 0.1, (x, w, h) => { const ink = neu ? PAL.black : PAL.white; print(x, String(n), w / 2, h * 0.68, 1.45, { set: "head", color: ink }); print(x, neu ? "NEW AI" : "OLD AI", w / 2, h * 0.9, 0.25, { color: ink, track: 0.04 }); }, { ppu: 190 })); c.children[1].position.set(0, -CH / 2, 0.052); return c; };
  const sides = [0, 1].map((i) => { const x = i ? X : -X, top = Y0 + 1.86 + CH / 2 - 0.02, now = leaf(before[i], i), then = before[i] === after[i] ? null : leaf(after[i], i); [then, now].forEach((c, k) => { if (c) { c.position.set(x, top, k ? 0.06 : 0); g.add(c); } }); [-0.62, 0.62].forEach((dx) => { const r = mesh(new THREE.TorusGeometry(0.17, 0.045, 10, 28), mat.black(), at(x + dx, top + 0.06, 0)); r.rotation.y = Math.PI / 2; g.add(r); }); return { now, then }; });
  const dots = decal(0.3, 1.2, (x, w, h) => { x.fillStyle = PAL.black; [0.32, 0.88].forEach((y) => { x.beginPath(); x.arc(w / 2, y, 0.11, 0, 7); x.fill(); }); }); dots.position.set(0, Y0 + 1.95, -0.05); g.add(dots);
  g.userData = { TOP: Y0 + 3.85, won: Math.sign(after[1] - before[1] - after[0] + before[0]), flip(T, t) { const won = sides.some((s) => s.then); sides.forEach(({ now, then }, i) => { const x = T - t; if (then) { const p = seg(T, t - 0.3, t, E.in2); now.rotation.x = -Math.PI * 1.02 * p; now.visible = p < 1; then.scale.setScalar(1 + (x > 0 ? 0.05 * Math.exp(-9 * x) * Math.cos(22 * x) : 0)); } else now.rotation.x = -0.02 - (x > 0 ? (won ? 0.1 : 0.35) * Math.exp(-5 * x) * Math.abs(Math.sin(9 * x + i)) : 0); }); } };
  g.userData.flip(-9, 0); return g;
}
// ------------------------------------------------------------------ since post eighteen
/** Robot: our own wind-up tin robot, the eager intern of New AI who never asks. No face. Origin at its feet, 3.1 high, the key on its back turns by itself.
 *  walk(T, 1) = tin steps on the spot (you move it along), arms(left, right) in radians: 0 hangs down, 1.6 points to the side, 2.7 is up,
 *  reach(left, right) swings them forwards, look(yaw, tilt) turns the head, wind(T, turns a second) the key, for when it gets going */
export function robot() {
  const tin = mat.solid("#B5ABA8", { roughness: 0.5 }), k = mat.black(), w = mat.white(), g = new THREE.Group(), body = new THREE.Group(), head = new THREE.Group(), part = (to, geo, m, x, y, z = 0) => { const q = mesh(geo, m, at(x, y, z)); to.add(q); return q; }, HIP = 0.62;
  const legs = [-0.36, 0.36].map((x) => { const l = new THREE.Group(); part(l, rbox(0.5, 0.26, 0.8, 0.09, 3), k, 0, 0.13, 0.08); part(l, new THREE.CylinderGeometry(0.15, 0.15, 0.62, 18), w, 0, 0.5); l.position.x = x; g.add(l); return l; });
  body.position.y = HIP; head.position.y = 1.4; body.add(head); g.add(body); part(body, rbox(1.5, 1.25, 0.95, 0.14, 4), tin, 0, 0.63); part(body, new THREE.CylinderGeometry(0.17, 0.17, 0.24, 18), k, 0, 1.33);
  part(head, rbox(1.08, 0.74, 0.82, 0.14, 4), tin, 0, 0.36); part(head, rbox(0.82, 0.2, 0.1, 0.05, 2), k, 0, 0.38, 0.39); part(head, new THREE.CylinderGeometry(0.035, 0.035, 0.34, 10), k, 0, 0.88); const bulb = part(head, new THREE.SphereGeometry(0.1, 16, 12), mat.brick(), 0, 1.06);
  part(body, new THREE.CylinderGeometry(0.33, 0.33, 0.08, 32).rotateX(Math.PI / 2), w, -0.3, 0.7, 0.49); const dial = new THREE.Group(); dial.position.set(-0.3, 0.7, 0.55); part(dial, new THREE.BoxGeometry(0.05, 0.27, 0.03), mat.brick(), 0, 0.07); body.add(dial); [0, 1].forEach((i) => part(body, new THREE.SphereGeometry(0.09, 14, 10), k, 0.42, 0.88 - i * 0.32, 0.47));
  const arms = [-1, 1].map((q) => { const a = new THREE.Group(); part(a, new THREE.SphereGeometry(0.17, 16, 12), k, 0, 0); part(a, new THREE.CapsuleGeometry(0.13, 0.62, 4, 14), w, q * 0.04, -0.4); part(a, new THREE.SphereGeometry(0.2, 16, 12), k, q * 0.05, -0.86); a.position.set(q * 0.84, 1.08, 0); body.add(a); return a; });
  const key = new THREE.Group(); part(key, new THREE.CylinderGeometry(0.07, 0.07, 0.5, 14).rotateX(Math.PI / 2), k, 0, 0, -0.2); [-1, 1].forEach((q) => { const r = part(key, new THREE.TorusGeometry(0.2, 0.075, 10, 26), mat.brick(), q * 0.27, 0, -0.44); r.scale.y = 0.8; }); key.position.set(0, 0.75, -0.45); body.add(key);
  const u = g.userData = { body, head, legs, key, bulb, hand: arms, TOP: 3.1,
    walk(T, on = 1, rate = 9) { const s = Math.sin(T * rate); legs.forEach((l, i) => { const q = i ? s : -s; l.position.y = 0.2 * Math.max(0, q) * on; l.rotation.x = -0.3 * Math.max(0, q) * on; }); body.rotation.z = 0.05 * s * on; body.position.y = HIP + 0.05 * Math.abs(s) * on; },
    arms(l = 0.2, r = 0.2) { arms[0].rotation.z = -l; arms[1].rotation.z = r; }, reach(l = 0, r = l) { arms[0].rotation.x = -l; arms[1].rotation.x = -r; }, look(yaw = 0, tilt = 0) { head.rotation.set(0, yaw, tilt); }, wind(T, turns = 0.25) { key.rotation.z = -T * turns * Math.PI * 2; },
    talk(T, j = 1) { const v = loud("robot", T); body.scale.set(1 + 0.03 * v * j, 1 + 0.05 * v * j, 1); head.position.y = 1.4 + 0.14 * v * j; dial.rotation.z = -0.7 + 1.5 * v + 0.05 * Math.sin(T * 5); bulb.scale.setScalar(1 + 0.6 * v); return v; } };
  u.arms(); u.wind(0); return g;
}
export { chatgpt, claude, pin, youtube, whatsapp, gamma, powerpoint, swiggy, gemini, photos, relit } from "./logos.js";
export { label, blob, decal, print, rr, rng };
