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

// ------------------------------------------------------------------ the robot, always sure
/** our tin robot with a gauge as big as its chest: SURE, and the needle is always on full. The gauge is a door: door(0 to 1) opens it, and inside there's
 *  a chair for a fact checker, with a cobweb. sure(T) lets the needle press against its end; kick = extra shiver, 0 to 1. Origin at its feet, 3.1 high */
export function sureRobot() {
  const g = robot(), u = g.userData, B = u.body, tin = mat.solid("#B5ABA8", { roughness: 0.5 }), dark = mat.solid("#2B242C", { roughness: 0.9 }), W = 1.5, H = 1.25, iw = 1.24, ih = 1.0, cy = 0.63; [1, 3, 4, 5, 6].forEach((i) => { B.children[i].visible = false; });
  const rrs = (w, h, r, T = THREE.Shape) => { const s = new T(); s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); return s; };
  const ringS = rrs(W, H, 0.16); ringS.holes.push(rrs(iw, ih, 0.1, THREE.Path)); const shell = mesh(extrude(ringS, { depth: 0.95, bevel: 0.03, seg: 3, curve: 8 }), tin, at(0, cy, 0)), room = group(mesh(new THREE.BoxGeometry(W - 0.1, H - 0.1, 0.06), dark, at(0, cy, -0.44)), ...[-1, 1].flatMap((q) => [mesh(new THREE.BoxGeometry(0.02, ih, 0.84), dark, at(q * (iw / 2 - 0.012), cy, -0.04)), mesh(new THREE.BoxGeometry(iw, 0.02, 0.84), dark, at(0, cy + q * (ih / 2 - 0.012), -0.04))]));
  // the empty chair
  const wh = mat.white(), chair = group(mesh(rbox(0.46, 0.06, 0.36, 0.02, 2), wh, at(0, 0.24, 0)), mesh(rbox(0.46, 0.34, 0.05, 0.03, 2), wh, at(0, 0.45, -0.17)), ...[-1, 1].flatMap((x) => [-1, 1].map((z) => mesh(rbox(0.05, 0.24, 0.05, 0.015, 2), wh, at(x * 0.2, 0.12, z * 0.15))))); chair.position.set(0, cy - ih / 2 + 0.02, -0.12);
  const sign = group(mesh(rbox(1.06, 0.33, 0.04, 0.03, 2), mat.flat("#FFFFFF")), decal(1.06, 0.33, (x, a, b) => { x.strokeStyle = PAL.black; x.lineWidth = 0.018; x.strokeRect(0.03, 0.03, a - 0.06, b - 0.06); print(x, "FACT CHECKER", a / 2, b / 2 + 0.043, 0.086, { set: "head", color: PAL.black }); }, { ppu: 700 })); sign.children[1].position.z = 0.024; sign.position.set(0, cy + 0.27, 0.0);
  const web = decal(0.42, 0.42, (x) => { x.strokeStyle = "rgba(255,255,255,0.75)"; x.lineWidth = 0.008; const n = 5; for (let i = 0; i <= n; i += 1) { const a = (i / n) * Math.PI / 2; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(a) * 0.41, Math.sin(a) * 0.41); x.stroke(); } [0.13, 0.22, 0.31, 0.39].forEach((r) => { x.beginPath(); for (let i = 0; i <= n; i += 1) { const a = (i / n) * Math.PI / 2, p = [Math.cos(a) * r, Math.sin(a) * r]; if (!i) x.moveTo(...p); else { const m = ((i - 0.5) / n) * Math.PI / 2; x.quadraticCurveTo(Math.cos(m) * r * 0.86, Math.sin(m) * r * 0.86, ...p); } } x.stroke(); }); }, { ppu: 700 }); web.position.set(-iw / 2 + 0.21, cy + ih / 2 - 0.21, 0.2);
  const web2 = web.clone(); web2.scale.set(-0.7, -0.7, 1); web2.position.set(iw / 2 - 0.15, cy - ih / 2 + 0.15, 0.1); web2.material = web.material.clone(); web2.material.side = THREE.DoubleSide; room.add(chair, sign, web, web2);
  // the gauge is the door
  const R = 0.45, door = new THREE.Group(), leaf = group(mesh(rbox(iw - 0.03, ih - 0.03, 0.09, 0.05, 3), tin), mesh(new THREE.CylinderGeometry(R + 0.045, R + 0.045, 0.1, 56).rotateX(Math.PI / 2), mat.black(), at(0, 0, 0.05))), dial = decal(R * 2, R * 2, (x) => {
    x.translate(R, R); x.fillStyle = "#FFFFFF"; x.beginPath(); x.arc(0, 0, R, 0, 7); x.fill(); const A = (v) => Math.PI * (0.92 + 1.16 * v); x.lineWidth = 0.1; x.strokeStyle = "#E4D9EF"; x.beginPath(); x.arc(0, 0, R - 0.09, A(0), A(0.72)); x.stroke(); x.strokeStyle = "#A5443D"; x.beginPath(); x.arc(0, 0, R - 0.09, A(0.74), A(1)); x.stroke();
    x.strokeStyle = PAL.black; x.lineWidth = 0.018; [0, 0.25, 0.5, 0.75, 1].forEach((v) => { const a = A(v); x.beginPath(); x.moveTo(Math.cos(a) * (R - 0.16), Math.sin(a) * (R - 0.16)); x.lineTo(Math.cos(a) * (R - 0.04), Math.sin(a) * (R - 0.04)); x.stroke(); }); print(x, "SURE", 0, 0.3, 0.155, { set: "head", color: PAL.black }); }, { ppu: 520 }); dial.position.z = 0.105; dial.renderOrder = 4;
  const nd = group(mesh(rbox(0.33, 0.045, 0.03, 0.012, 2), mat.flat(PAL.brick), at(0.145, 0, 0)), mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 24).rotateX(Math.PI / 2), mat.black())); nd.position.z = 0.135; leaf.add(dial, nd); leaf.position.x = iw / 2; door.add(leaf, ...[-0.3, 0.3].map((y) => mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.18, 14), mat.black(), at(0, y, 0.02)))); door.position.set(-iw / 2, cy, 0.46); B.add(shell, room, door);
  const talk = u.talk; u.sure = (T, kick = 0) => { nd.rotation.z = -0.24 + 0.03 * Math.sin(T * 23) + 0.09 * kick * Math.abs(Math.sin(T * 17)); }; u.door = (p) => { door.rotation.y = -2.0 * p; room.visible = p > 0.002; }; u.talk = (T, j = 1) => { const v = talk(T, j); u.sure(T, v); return v; }; u.door(0); u.sure(0); return g;
}
/** dust that rolls out from under the edge of something w by d that has just landed flat. run(T, t0). Origin in its middle, on the floor */
export function dustRing(w, d, n = 30, seed = 4, tall = 1) {
  const m = Array.from({ length: n }, () => mesh(new THREE.SphereGeometry(0.26, 16, 12), mat.flat("#FFF8EF", { transparent: true, depthWrite: false }))), g = group(...m), per = 2 * (w + d);
  const P = m.map((_, i) => { let s = ((i + 0.6 * hash(seed + i)) / n) * per; if (s < w) return [-w / 2 + s, d / 2, 0, 1]; s -= w; if (s < d) return [w / 2, d / 2 - s, 1, 0]; s -= d; if (s < w) return [w / 2 - s, -d / 2, 0, -1]; s -= w; return [-w / 2, -d / 2 + s, -1, 0]; });
  g.userData = { run(T, t0, life = 1.25) { const x = T - t0; g.visible = x > 0 && x < life; if (!g.visible) return; const p = E.out3(x / life); m.forEach((s, i) => { const [a, b, c, e] = P[i], r = (0.7 + 1.1 * hash(seed + i + 40)) * p; s.position.set(a + c * r, 0.12 + tall * (0.25 + 0.75 * hash(seed + i + 70)) * p, b + e * r); s.scale.setScalar(0.5 + (1.3 + 0.9 * hash(seed + i + 9)) * p); s.material.opacity = 0.9 * (1 - E.in2(x / life)); }); } }; return g;
}
/** a map as big as a carpet, ours, with no real street on it. plot = [x, z, w, d]: the empty place. grow(0 to 1) rolls it out from (cx, cz). Origin in its middle, on the floor */
export function carpet(w, d, plot, { seed = 3 } = {}) {
  const f = decal(w, d, (x) => { rr(x, 0, 0, w, d, 0.22); x.fillStyle = PAL.black; x.fill(); rr(x, 0.07, 0.07, w - 0.14, d - 0.14, 0.17); x.save(); x.clip(); x.fillStyle = "#F6F1F4"; x.fillRect(0, 0, w, d);
    const cx = [0.02, 0.24, 0.73, 0.93, 1.05], cz = [-0.03, 0.2, 0.82, 1.05]; x.fillStyle = "#DDD2DA"; for (let i = 0; i < cx.length - 1; i += 1) for (let j = 0; j < cz.length - 1; j += 1) { if (plot && i === 1 && j === 1) continue; const a = cx[i] * w + 0.11, b = cz[j] * d + 0.11, W = (cx[i + 1] - cx[i]) * w - 0.22, H = (cz[j + 1] - cz[j]) * d - 0.22; x.fillStyle = (i * 2 + j) % 5 === 3 ? "#D3C2E6" : "#DDD2DA"; rr(x, a, b, W, H, 0.1); x.fill(); }
    x.strokeStyle = "#FFFFFF"; x.lineWidth = 0.2; x.beginPath(); x.moveTo(-0.2, d * 0.99); x.quadraticCurveTo(w * 0.3, d * 0.86, w * 0.55, d * 0.9); x.quadraticCurveTo(w * 0.8, d * 0.95, w * 1.05, d * 0.62); x.stroke(); x.strokeStyle = "#CBBBD8"; x.lineWidth = 0.03; x.setLineDash([0.14, 0.1]); [0.24, 0.73].forEach((q) => { x.beginPath(); x.moveTo(q * w, 0); x.lineTo(q * w, d); x.stroke(); }); x.beginPath(); x.moveTo(0, 0.2 * d); x.lineTo(w, 0.2 * d); x.stroke(); x.restore();
    if (plot) { const [a, b, W, H] = plot, L = w / 2 + a - W / 2, Y = d / 2 + b - H / 2; rr(x, L, Y, W, H, 0.08); x.fillStyle = PAL.bg; x.fill(); x.strokeStyle = "#A5443D"; x.lineWidth = 0.065; x.setLineDash([0.2, 0.13]); x.stroke(); } }, { ppu: 150 });
  f.rotation.x = -Math.PI / 2; f.position.y = 0.022; f.renderOrder = 0; f.material.polygonOffset = true; f.material.polygonOffsetFactor = -1; f.material.polygonOffsetUnits = -1; const g = group(f); g.userData = { grow(p) { g.visible = p > 0.002; g.scale.setScalar(Math.max(0.002, p)); } }; return g;
}
/** your suitcase, lavender with black straps. Origin at the bottom */
export function suitcase(w = 1.5, h = 1.1) { const k = mat.black(), g = group(mesh(rbox(w, h, 0.62, 0.2, 5), mat.lav(), at(0, h / 2 + 0.08)), ...[-1, 1].flatMap((q) => [mesh(rbox(0.14, h + 0.04, 0.66, 0.05, 2), k, at(q * w * 0.3, h / 2 + 0.08)), mesh(new THREE.SphereGeometry(0.1, 14, 10), k, at(q * w * 0.36, 0.08, 0.12))])), t = mesh(new THREE.TorusGeometry(0.24, 0.07, 12, 28, Math.PI), k, at(0, h + 0.08)); g.add(t); return g; }

// ------------------------------------------------------------------ words you can push
/** a word as a heavy white block, solid all the way through. Origin at the bottom, in the middle */
export function block(t, h = 1.15, { d = 0.8, m = mat.white(), ink = PAL.black, pad = 0.4, k = h * 0.52 } = {}) {
  const w = em(t, "head") * (k / cap("head")) + h * pad, g = group(mesh(rbox(w, h, d, 0.12, 4), m, at(0, h / 2, 0))), f = decal(w - 0.1, h - 0.06, (x, a, b) => print(x, t, a / 2, b / 2 + k / 2, k, { set: "head", color: ink }), { ppu: Math.min(220, 900 / w) }); f.position.set(0, h / 2, d / 2 + 0.012); f.renderOrder = 5; g.add(f); g.userData = { w, h, d, skin: m, face: f }; return g;
}
/** a word that only looks like one: a lavender board as thin as cardboard, with two props behind it. Origin like block() */
export function sham(t, h = 1.15, { d = 0.07, pad = 0.4, k = h * 0.52, shine = false, back = 0.62 } = {}) {
  const w = em(t, "head") * (k / cap("head")) + h * pad, m = mat.lav(), g = group(mesh(rbox(w, h, d, 0.03, 3), m, at(0, h / 2, 0))), f = decal(w - 0.06, h - 0.06, (x, a, b) => { if (shine) { const q = x.createLinearGradient(0, 0, a, b); q.addColorStop(0, "#CDB6E6"); q.addColorStop(0.45, "#A98CC7"); q.addColorStop(1, "#9676BC"); x.fillStyle = q; rr(x, 0, 0, a, b, 0.1); x.fill(); } print(x, t, a / 2, b / 2 + k / 2, k, { set: "head", color: PAL.black }); }, { ppu: Math.min(220, 900 / w) }); f.position.set(0, h / 2, d / 2 + 0.01); f.renderOrder = 5;
  const p = props([-w * 0.32, w * 0.32], h * 0.8, h * back, 0.06); p.position.z = -d / 2; const b = mesh(new THREE.PlaneGeometry(w - 0.08, h - 0.08), mat.solid(WOOD, { roughness: 0.9 }), at(0, h / 2, -d / 2 - 0.006)); b.rotation.y = Math.PI; g.add(f, p, b); g.userData = { w, h, d, skin: m, face: f, props: p }; return g;
}
/** a place that is still empty: a dashed edge and a question mark that breathes. on(T, p) p = 0 to 1. Origin at the bottom */
export function gap(w, h) { const f = decal(w, h, (x) => { rr(x, 0.05, 0.05, w - 0.1, h - 0.1, 0.13); x.fillStyle = "rgba(255,255,255,0.55)"; x.fill(); x.strokeStyle = "#A5443D"; x.lineWidth = 0.075; x.setLineDash([0.24, 0.15]); x.stroke(); }, { ppu: 200 }), q = decal(h, h, (x) => print(x, "?", h / 2, h * 0.76, h * 0.52, { set: "head", color: "#A5443D" }), { ppu: 200 }), g = group(f, q); f.position.y = q.position.y = h / 2; q.position.z = 0.02; g.userData = { w, h, q, on(T, p = 1) { g.visible = p > 0.002; g.scale.setScalar(Math.max(0.002, p)); q.scale.setScalar(1 + 0.12 * Math.sin(T * 6.5)); } }; return g; }
/** a thick black star. Origin in the middle */
export const star = (r = 0.6, m = mat.black()) => mesh(extrude(starShape(r, 0.52), { depth: 0.6, bevel: 0.1, seg: 4, offset: true, crease: 0.4 }), m);
/** a word cut in stone: solid, heavy, as deep as it's high. Origin at the bottom, in the middle */
export function stone(t, h = 1.5, { d = 1.7, k = h * 0.5, pad = 0.5 } = {}) {
  const w = em(t, "head") * (k / cap("head")) + h * pad, m = mat.solid(STONE, { roughness: 0.95 }), g = group(mesh(rbox(w, h, d, 0.09, 3), m, at(0, h / 2, 0)), mesh(rbox(w + 0.3, 0.26, d + 0.3, 0.06, 3), mat.solid("#B4A8A7", { roughness: 0.95 }), at(0, 0.13, 0)));
  const letters = text3(t, mat.black(), { size: k, depth: 0.16, bevel: 0.02 }); letters.position.set(0, h / 2 + 0.1, d / 2 + 0.03); g.add(letters);
  // specks in the stone, on the front and on the side you see when you walk round it
  const speck = (W, H, s) => decal(W, H, (x) => { for (let i = 0; i < W * H * 14; i += 1) { x.fillStyle = hash(i + s) > 0.5 ? "rgba(120,104,106,0.35)" : "rgba(255,255,255,0.6)"; x.beginPath(); x.arc(hash(i * 3 + s) * W, hash(i * 7 + s) * H, 0.012 + 0.022 * hash(i + 5), 0, 7); x.fill(); } }, { ppu: 130 }), a = speck(w - 0.2, h - 0.4, 3), b = speck(d - 0.2, h - 0.4, 9), c = speck(d - 0.2, h - 0.4, 14); a.position.set(0, h / 2 + 0.12, d / 2 + 0.008); b.rotation.y = -Math.PI / 2; b.position.set(-w / 2 - 0.008, h / 2 + 0.12, 0); c.rotation.y = Math.PI / 2; c.position.set(w / 2 + 0.008, h / 2 + 0.12, 0); g.add(a, b, c);
  // it comes up through the floor: whatever is still below isn't drawn
  const cut = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0); g.traverse((o) => { if (o.material) o.material.clippingPlanes = [cut]; });
  g.userData = { w, h, d }; return g;
}
/** a glint that runs over a shining thing. run(T, t0). w, h = the thing's face. Origin in its middle, just in front of it */
export function glint(w, h) { const m = decal(0.7, h * 0.94, (x, a, b) => { x.fillStyle = "rgba(255,255,255,0.75)"; x.beginPath(); x.moveTo(a * 0.45, 0); x.lineTo(a * 0.95, 0); x.lineTo(a * 0.5, b); x.lineTo(0, b); x.closePath(); x.fill(); }, { ppu: 80 }); m.renderOrder = 7; m.userData.run = (T, t0, dur = 0.5) => { const p = (T - t0) / dur; m.visible = p > 0 && p < 1; m.position.x = mix(-w / 2 + 0.4, w / 2 - 0.4, p); m.material.opacity = Math.sin(Math.PI * clamp(p)); }; return m; }
/** a pin (or anything) that comes down from just below the headline and grows while it falls, so nothing ever crosses it */
export const land = (a, T, t, p, h = 2.4) => { a.drop(T, t, p, h); if (T < t) a.o.scale.multiplyScalar(Math.max(0.05, seg(T, t - 0.28, t - 0.1, E.out2))); return a; };

// ------------------------------------------------------------------ the source
const GOLD = "#D9A93E";
/** a golden book as big as a door. It stands upright and shows its cover: SOURCE. open(p) turns the cover to the left, page(i, p) one of five white pages after it.
 *  Origin at the bottom, in the middle of the closed book; w wide, h high, d thick */
export function bigBook(w = 2.7, h = 3.7, d = 0.62) {
  const gold = mat.solid(GOLD, { roughness: 0.45 }), deep = mat.solid("#B98A28", { roughness: 0.5 }), g = group(mesh(rbox(w, h, 0.12, 0.05, 3), gold, at(0, h / 2, -d / 2 + 0.06)), mesh(rbox(0.16, h, d, 0.07, 3), deep, at(-w / 2 + 0.03, h / 2, 0)), mesh(new THREE.BoxGeometry(w - 0.3, h - 0.24, d - 0.26), mat.flat("#FCF8FA"), at(0.02, h / 2, -0.01)));
  const cover = new THREE.Group(), lid = group(mesh(rbox(w, h, 0.12, 0.05, 3), gold), decal(w - 0.1, h - 0.1, (x, a, b) => { x.strokeStyle = PAL.black; x.lineWidth = 0.05; rr(x, 0.16, 0.16, a - 0.32, b - 0.32, 0.12); x.stroke(); x.lineWidth = 0.02; rr(x, 0.25, 0.25, a - 0.5, b - 0.5, 0.08); x.stroke(); print(x, "SOURCE", a / 2, b * 0.36, 0.33, { set: "head", color: PAL.black }); star2(x, a / 2, b * 0.6, 0.42, PAL.black); print(x, "TRUST ME", a / 2, b * 0.86, 0.15, { color: PAL.black, track: 0.08 }); }, { ppu: 200 })); lid.children[1].position.z = 0.068; lid.children[1].renderOrder = 4; lid.position.x = w / 2; cover.add(lid); cover.position.set(-w / 2, h / 2, d / 2 - 0.05); g.add(cover);
  const inner = decal(w - 0.16, h - 0.16, (x, a, b) => { x.fillStyle = "#EFE6EC"; x.fillRect(0, 0, a, b); }); inner.rotation.y = Math.PI; inner.position.z = -0.068; lid.add(inner);
  // the pages: white on both sides, with a thin grey edge, so each one can be seen as it turns
  const pages = Array.from({ length: 5 }, (_, i) => { const p = new THREE.Group(), s = group(mesh(new THREE.BoxGeometry(w - 0.32, h - 0.3, 0.02), mat.flat("#CFC4CB")), decal(w - 0.36, h - 0.34, (x, a, b) => { x.fillStyle = "#FFFFFF"; x.fillRect(0, 0, a, b); }), decal(w - 0.36, h - 0.34, (x, a, b) => { x.fillStyle = "#F7F2F5"; x.fillRect(0, 0, a, b); })); s.children[1].position.z = 0.012; s.children[2].position.z = -0.012; s.children[2].rotation.y = Math.PI; s.position.x = (w - 0.32) / 2; p.add(s); p.position.set(-w / 2 + 0.12, h / 2, d / 2 - 0.14 - i * 0.025); g.add(p); return p; });
  g.userData = { w, h, d, cover, open(p) { cover.rotation.y = -2.65 * p; }, page(i, p) { pages[i].rotation.y = -(2.58 - i * 0.05) * p; } }; g.userData.open(0); return g;
}
/** a moth, grey and dusty. fly(T) beats its wings. Origin in its middle */
export function moth(k = 1) { const wing = (s) => { const q = new THREE.Shape(); q.moveTo(0, 0.05); q.bezierCurveTo(0.2, 0.42, 0.62, 0.46, 0.6, 0.18); q.bezierCurveTo(0.58, 0.0, 0.3, -0.02, 0.2, -0.06); q.bezierCurveTo(0.42, -0.12, 0.42, -0.4, 0.2, -0.36); q.bezierCurveTo(0.08, -0.32, 0.02, -0.16, 0, -0.1); q.closePath(); const h = new THREE.Path(); h.absarc(0.4, 0.2, 0.06, 0, 7); const m = group(mesh(new THREE.ShapeGeometry(q, 12), mat.flat("#A3969B", { side: THREE.DoubleSide })), mesh(new THREE.CircleGeometry(0.075, 18), mat.flat("#F7E8D5", { side: THREE.DoubleSide }), at(0.4, 0.2, 0.004)), mesh(new THREE.CircleGeometry(0.075, 18), mat.flat("#F7E8D5", { side: THREE.DoubleSide }), at(0.4, 0.2, -0.004))); const g = group(m); m.scale.x = s; return g; }, L = wing(-1), R = wing(1), b = mesh(new THREE.CapsuleGeometry(0.055, 0.32, 4, 10), mat.solid("#6E6267")), g = group(L, R, b, ...[-1, 1].map((s) => { const a = mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.24, 6), mat.flat("#6E6267"), at(s * 0.07, 0.31, 0)); a.rotation.z = -s * 0.5; return a; })); g.scale.setScalar(k); g.userData = { fly(T) { const a = 0.25 + 0.95 * Math.abs(Math.sin(T * 13)); L.rotation.y = a; R.rotation.y = -a; } }; return g; }
