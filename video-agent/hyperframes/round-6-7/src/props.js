// The things of this round: the square wheel (post 25 ends on it, so it's the same code there), the plate that tips, the signs, the chairs, the parcel, the cup.
import { THREE, PAL, E, seg, mix, clamp, mat, mesh, group, rbox, roundRect, extrude, decal, print, rr, em, cap, card, text3 } from "./lib.js";
const P = (x, y, z = 0) => ({ x, y, z });

// ------------------------------------------------------------------ the star
export const WOOD = "#E3C49C", WOOD2 = "#CFA978";
/** THE SQUARE WHEEL: a black tyre, a light wooden rim, four thick spokes and a white hub, and all of it is square. S = its height (you are about 1 high),
 *  D = how thick it is. Origin at the middle of its bottom edge, standing on one flat side, its face to the lens. userData: S, D, R (the corner), and
 *  turn = the wheel itself: turn it by its middle, turn.rotation.z, or let rolling() below do it. Needs only lib.js */
export function squareWheel(S = 3.4, D = S * 0.27) {
  const R = S * 0.13, hole = (s, path) => { s.holes.push(new THREE.Path(path)); return s; }, circle = (r) => Array.from({ length: 49 }, (_, i) => new THREE.Vector2(r * Math.cos((-i / 48) * Math.PI * 2), r * Math.sin((-i / 48) * Math.PI * 2)));
  const wood = mat.solid(WOOD, { roughness: 0.8 }), dark = mat.solid(WOOD2, { roughness: 0.85 }), black = mat.black(), white = mat.white(), turn = new THREE.Group(), add = (geo, m, p) => { const o = mesh(geo, m, p); turn.add(o); return o; }, disc = (r, d) => new THREE.CylinderGeometry(r, r, d, 48).rotateX(Math.PI / 2);
  add(extrude(hole(roundRect(S, S, R), roundRect(S * 0.79, S * 0.79, S * 0.07).getPoints(10).reverse()), { depth: D, bevel: S * 0.022, seg: 4, curve: 12, crease: 0.6 }), black);
  // the rim is square outside and round inside, so it's a wheel and not a window
  add(extrude(hole(roundRect(S * 0.8, S * 0.8, S * 0.072), circle(S * 0.325)), { depth: D * 0.84, bevel: S * 0.015, seg: 3, curve: 10, crease: 0.6 }), wood);
  for (let i = 0; i < 4; i += 1) { // four spokes, each held by two dark pegs, and a pale nut on the hub between them
    const q = group(mesh(rbox(S * 0.115, S * 0.27, D * 0.56, S * 0.03, 4), wood, P(0, S * 0.215, 0)), ...[-1, 1].map((z) => mesh(disc(S * 0.022, 0.05), dark, P(0, S * 0.385, z * D * 0.42)))); q.rotation.z = Math.PI / 4 + (i * Math.PI) / 2; turn.add(q);
    [-1, 1].forEach((z) => { const a = (i * Math.PI) / 2; add(new THREE.CylinderGeometry(S * 0.017, S * 0.017, D * 0.06, 6).rotateX(Math.PI / 2), black, P(Math.cos(a) * S * 0.092, Math.sin(a) * S * 0.092, z * D * 0.5)); });
  }
  add(disc(S * 0.128, D * 0.98), white); [-1, 1].forEach((z) => { const o = add(new THREE.TorusGeometry(S * 0.12, S * 0.012, 10, 48), white, P(0, 0, z * D * 0.485)); o.renderOrder = 0; }); add(disc(S * 0.052, D * 1.16), black);
  // the tread: grooves across the tyre, so you see it turn
  const cut = mat.solid("#4A434C", { roughness: 0.7 }); for (let i = 0; i < 4; i += 1) for (let k = -2; k <= 2; k += 1) { const m = mesh(rbox(S * 0.035, S * 0.012, D * 0.8, S * 0.005, 2), cut); const h = group(m); m.position.set(k * S * 0.145, S * 0.4995, 0); h.rotation.z = (i * Math.PI) / 2; turn.add(h); }
  turn.position.y = S / 2; const g = group(turn); g.userData = { S, D, R, turn }; return g;
}
/** where a square wheel is after q quarter turns to the right (any number, 1.5 = on its corner): { x, y, a } = how far its middle has come, how high its middle is,
 *  and its angle. It really rolls over its soft corner, so nothing slides and nothing sinks into the floor */
export function rolling(q, S, R = S * 0.13) {
  const n = Math.floor(q), f = (q - n) * Math.PI / 2, a = S / 2 - R, step = 2 * a + (R * Math.PI) / 2, c = Math.cos(f), s = Math.sin(f);
  return { x: n * step + a + R * f + (-a * c + a * s), y: R + a * s + a * c, a: -q * Math.PI / 2, step };
}
/** puts the wheel there: x0 = where its middle was at q = 0 */
export const rollTo = (w, q, x0 = 0, y0 = 0) => { const { S, R, turn } = w.userData, r = rolling(q, S, R); w.position.x = x0 + r.x; w.position.y = y0; turn.position.y = r.y; turn.rotation.z = r.a; return r; };
/** quarter turns by the clock: falls = [[starts to lift, lands, +1 or -1], ...]. Slow up to the corner, fast down, a tiny bounce back when it lands */
export const tumble = (T, falls, q0 = 0) => falls.reduce((q, [a, b, d = 1]) => { const p = clamp((T - a) / (b - a)), x = T - b; return q + d * (p < 1 ? (p < 0.62 ? 0.5 * E.io2(clamp(p / 0.62) * 0.5) * 2 * 0.98 : mix(0.49, 1, ((p - 0.62) / 0.38) ** 2)) : 1 - (x < 0.2 ? 0.035 * Math.sin((Math.PI * x) / 0.2) : 0)); }, q0);

// ------------------------------------------------------------------ the plate
const spring = (x, f, z) => { if (x <= 0) return 0; const w = 2 * Math.PI * f, wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * x) * (Math.cos(wd * x) + ((z * w) / wd) * Math.sin(wd * x)); };
/** how far something leans when it's pushed again and again: steps = [[when, how much more, swings a second, damping], ...]. Plus = the right side goes down */
export const leaning = (T, steps) => steps.reduce((v, [t, d, f = 0.85, z = 0.36]) => v + d * spring(T - t, f, z), 0);
/** the whole stage as one round plate on a ball. rise(p): 0 = it lies on the floor, 1 = the ball below it is as big as it gets. tip(a): plus = the right side
 *  goes down. Everything that stands on it goes into userData.deck, whose floor is y = 0. Origin on the floor, in the middle */
export const PLATE = { R: 5.4, H: 0.46, BALL: 0.82 };
export function plate() {
  const { R, H, BALL } = PLATE, b = 0.1, prof = [[0.0001, -H], [R - b, -H], [R, -H + b], [R, -b], [R - b * 0.3, -b * 0.3], [R - b, 0], [0.0001, 0]].map(([x, y]) => new THREE.Vector2(x, y)), deck = new THREE.Group(), ball = mesh(new THREE.SphereGeometry(BALL, 40, 28), mat.lav());
  const top = mesh(new THREE.CircleGeometry(R - 0.16, 96).rotateX(-Math.PI / 2), mat.white(), P(0, 0.004, 0)), line = (r, w, m) => { const o = mesh(new THREE.RingGeometry(r - w, r, 96).rotateX(-Math.PI / 2), m, P(0, 0.008, 0)); return o; }; top.receiveShadow = false;
  deck.add(mesh(new THREE.LatheGeometry(prof, 96), mat.black()), top, line(R * 0.72, 0.09, mat.solid("#E3D2C0")), line(R * 0.38, 0.09, mat.solid("#E3D2C0"))); const cone = mesh(new THREE.CylinderGeometry(0.95, 0.5, 0.2, 40), mat.black(), P(0, -H - 0.06, 0)); deck.add(cone);
  const g = group(ball, deck), u = g.userData = { deck, ball, top: 0, rise(p) { const r = Math.max(0.001, BALL * p); ball.scale.setScalar(r / BALL); ball.position.y = r; ball.visible = p > 0.02; cone.visible = p > 0.3; u.top = 2 * r + H + 0.02; deck.position.y = u.top; }, tip(a) { deck.rotation.z = -a; ball.rotation.z = -a * 2; } }; u.rise(1); return g;
}
/** a board on a post: sign(["GOOD ?"]) or two lines. Origin on the floor, y = how high the middle of the board hangs. userData.hang = the group with the board in it */
export function sign(lines, { w = 3.1, h = 1.2, y = 4.5, k = 0.52, fill = PAL.white, ink = PAL.black, post = true, shift = 0 } = {}) {
  const m = fill === PAL.white ? mat.white() : fill === PAL.lav ? mat.lav() : mat.black(), size = Math.min(k, ...lines.map((t) => ((w - 0.5 - 2 * shift) * cap("head")) / em(t, "head"))), lh = size * 1.5, f = decal(w - 0.16, h - 0.16, (x, a, b) => lines.forEach((t, i) => print(x, t, a / 2 + shift, b / 2 + size / 2 + (i - (lines.length - 1) / 2) * lh, size, { set: "head", color: ink })), { ppu: 200 }); f.position.z = 0.135;
  const hang = group(mesh(rbox(w + 0.16, h + 0.16, 0.18, 0.2, 5), mat.black(), P(0, 0, -0.04)), mesh(rbox(w, h, 0.2, 0.15, 5), m, P(0, 0, 0.02)), f); hang.position.y = y; const g = group(hang); if (post) g.add(mesh(rbox(0.24, y, 0.2, 0.06, 3), mat.black(), P(0, y / 2, -0.16)), mesh(rbox(1.5, 0.2, 1.0, 0.09, 3), mat.black(), P(0, 0.1, -0.16))); g.userData = { hang, w, h, print: f }; return g;
}
/** the card with both terms: lit(0) = neither, 1 = sycophancy, 2 = bias. Origin in the middle */
export const CARD = [4.7, 2.9];
export function terms() {
  const [w, h] = CARD, make = (on) => card(w, h, 0.32, (x) => { print(x, "Terms 19-20/70", w / 2, 0.68, 0.29, { color: PAL.black }); ["Bias", "Sycophancy"].forEach((t, i) => { const y = 1.52 + i * 0.86, k = 0.44, W = em(t, "head") * (k / cap("head")), lit = on === 2 - i; if (lit) { rr(x, w / 2 - W / 2 - 0.26, y - 0.62, W + 0.52, 0.86, 0.2); x.fillStyle = PAL.lav; x.fill(); } print(x, t, w / 2, y, k, { set: "head", color: on && !lit ? "#A39A9F" : PAL.black }); }); }, { ppu: 200 });
  const all = [0, 1, 2].map(make), g = group(...all); g.userData = { lit(n) { all.forEach((c, i) => { c.visible = i === n; }); } }; g.userData.lit(0); return g;
}

// ------------------------------------------------------------------ the parcel that went home
/** a belt along x, its top at BELT. go(d) moves its marks */
export const BELT = 1.0;
export function belt(l = 15) {
  const g = group(mesh(rbox(l, 0.42, 2.3, 0.2, 5), mat.black(), P(0, BELT - 0.21, 0)), mesh(rbox(l - 0.3, 0.04, 1.9, 0.02, 2), mat.solid("#3A343B"), P(0, BELT - 0.005, 0))); [-6, -3, 0, 3, 6].forEach((x) => g.add(mesh(rbox(0.34, BELT - 0.3, 1.5, 0.1, 3), mat.white(), P(x, (BELT - 0.3) / 2, 0)))); // wide marks, so they don't flicker
  const marks = Array.from({ length: 6 }, () => { const m = mesh(rbox(0.7, 0.13, 0.08, 0.05, 2), mat.lav(), P(0, BELT - 0.21, 1.15)); g.add(m); return m; }); g.userData = { go(d) { marks.forEach((m, i) => { m.position.x = ((((i * l) / 6 + d) % l) + l) % l - l / 2; m.visible = Math.abs(m.position.x) < l / 2 - 0.5; }); } }; g.userData.go(0); return g;
}
/** the parcel: white with a lavender ribbon and a big bow, and a label with two lines. lift(p) opens the lid by a finger's width. Origin at its foot */
export function parcel(l1, l2) {
  const w = 3.0, h = 2.0, d = 2.0, L = mat.lav(), W = mat.white(), lid = group(mesh(rbox(w + 0.26, 0.5, d + 0.26, 0.13, 4), W, P(0, 0.25, 0)), mesh(rbox(0.56, 0.54, d + 0.32, 0.06, 3), L, P(0, 0.25, 0))), lobe = (s) => { const m = mesh(new THREE.TorusGeometry(0.44, 0.17, 16, 36), L, P(s * 0.52, 0.84, 0)); m.rotation.z = s * 0.45; m.scale.set(1.2, 0.85, 1.4); return m; }; lid.add(lobe(-1), lobe(1), mesh(new THREE.SphereGeometry(0.27, 22, 16), L, P(0, 0.68, 0)));
  const tag = group(mesh(rbox(2.5, 1.12, 0.1, 0.12, 4), mat.black(), P(0, 0, 0)), decal(2.4, 1.02, (x, a, b) => { print(x, l1, a / 2, 0.48, 0.33, { set: "head" }); print(x, l2, a / 2, 0.86, 0.19, { color: PAL.white, track: 0.04 }); }, { ppu: 220 })); tag.children[1].position.z = 0.062; tag.position.set(0, h * 0.5, d / 2 + 0.08);
  const g = group(mesh(rbox(w, h, d, 0.12, 4), W, P(0, h / 2, 0)), mesh(rbox(0.56, h, d + 0.06, 0.03, 2), L, P(0, h / 2, 0)), mesh(rbox(w - 0.1, 0.3, d - 0.1, 0.05, 2), mat.lav(), P(0, h - 0.05, 0)), tag, lid); g.userData = { TOP: h + 0.5, lift(p) { lid.position.y = h - 0.02 + 0.32 * p; lid.rotation.z = 0.1 * p; } }; g.userData.lift(0); return g;
}
/** a soft lavender heart that stands upright. Origin in the middle */
export function heart(k = 0.4, m = mat.lav()) { const s = new THREE.Shape(); s.moveTo(0, -1); s.bezierCurveTo(-0.5, -0.55, -1.1, -0.1, -1.1, 0.42); s.bezierCurveTo(-1.1, 1.0, -0.3, 1.15, 0, 0.55); s.bezierCurveTo(0.3, 1.15, 1.1, 1.0, 1.1, 0.42); s.bezierCurveTo(1.1, -0.1, 0.5, -0.55, 0, -1); const o = mesh(extrude(s, { depth: 0.6, bevel: 0.16, seg: 4, curve: 14, crease: 1.1 }), m); o.scale.setScalar(k); return group(o); }

// ------------------------------------------------------------------ the question
/** Old Computer's question, as big as a garage door: ARE YOU SURE? It lies flat and swings up: up(p). Origin at its foot, where the hinge is */
export const DOOR = { W: 4.6, H: 4.95 };
export function door() {
  const { W, H } = DOOR, k = mat.black(), w = mat.white(), a = text3("ARE YOU", k, { size: 0.56, depth: 0.16, bevel: 0.022, track: 0.02 }), b = text3("SURE ?", k, { size: 0.8, depth: 0.16, bevel: 0.025, track: 0.03 }); a.position.set(0, 3.72, 0.4); b.position.set(0, 2.66, 0.4);
  const bar = decal(W - 0.3, 0.6, (x, c, d) => { x.fillStyle = PAL.white; [0, 1, 2].forEach((i) => { x.beginPath(); x.arc(c - 0.42 - i * 0.42, d / 2, 0.13, 0, 7); x.fill(); }); }, { ppu: 150 }); bar.position.set(0, H - 0.36, 0.32);
  const leaf = group(mesh(rbox(W, H, 0.6, 0.2, 5), k, P(0, H / 2, 0)), mesh(rbox(W - 0.34, H - 0.88, 0.2, 0.1, 3), w, P(0, (H - 0.62) / 2, 0.24)), a, b, bar), g = group(leaf, mesh(new THREE.CylinderGeometry(0.2, 0.2, W + 0.2, 24).rotateZ(Math.PI / 2), mat.white(), P(0, 0.12, 0))); g.userData = { leaf, up(p) { leaf.rotation.x = (-Math.PI / 2) * (1 - p); leaf.position.y = 0.32 * (1 - p) + 0.02; } }; g.userData.up(1); return g;
}

// ------------------------------------------------------------------ what everybody does
/** the chair everybody has: one black shell on a thick foot, few parts, so forty of them don't flicker. Origin on the floor */
export function chair(m = mat.black(), pad = mat.solid("#3A343B")) {
  return group(mesh(rbox(1.7, 0.36, 1.6, 0.17, 5), m, P(0, 1.15, 0)), mesh(rbox(1.7, 1.75, 0.34, 0.17, 5), m, P(0, 1.95, -0.68)), mesh(rbox(1.36, 0.16, 1.2, 0.08, 3), pad, P(0, 1.35, 0.08)), mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.9, 20), m, P(0, 0.6, 0)), mesh(new THREE.CylinderGeometry(0.72, 0.8, 0.2, 40), m, P(0, 0.1, 0)));
}
/** the chair you wanted: a round lavender ball that is open in front, with a white cushion. Origin on the floor */
export function roundChair() {
  const R = 1.15, prof = [], L = mat.lav({ side: THREE.DoubleSide }), a0 = 0.62; for (let i = 0; i <= 30; i += 1) { const a = a0 + (Math.PI - a0) * (i / 30); prof.push(new THREE.Vector2(Math.max(0.0001, R * Math.sin(a)), R * Math.cos(a))); } for (let i = 30; i >= 0; i -= 1) { const a = a0 + (Math.PI - a0) * (i / 30); prof.push(new THREE.Vector2(Math.max(0.0001, (R - 0.16) * Math.sin(a)), (R - 0.16) * Math.cos(a))); }
  const shell = mesh(new THREE.LatheGeometry(prof, 56), L); shell.rotation.x = Math.PI / 2 - 0.28; const lip = mesh(new THREE.TorusGeometry((R - 0.08) * Math.sin(a0), 0.1, 14, 56), mat.lav()); lip.position.z = (R - 0.08) * Math.cos(a0); const lipG = group(lip); lipG.rotation.x = -0.28;
  const ball = group(shell, lipG, mesh(new THREE.SphereGeometry(0.78, 32, 22), mat.white(), P(0, -0.42, 0.05))); ball.children[2].scale.set(1, 0.42, 0.9); ball.position.y = 1.55; return group(ball, mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.5, 20), mat.white(), P(0, 0.4, 0)), mesh(new THREE.CylinderGeometry(0.72, 0.8, 0.18, 40), mat.white(), P(0, 0.09, 0)));
}
/** the machine you order from: a white house of a thing with a round window, a slot for the order and a wide gate. Things come out at z = its front. shake it when it works.
 *  open(p) lifts the gate. Origin on the floor */
export const SHOP = { W: 4.0, H: 3.9, D: 2.4 };
export function maker() {
  const { W, H, D } = SHOP, k = mat.black(), w = mat.white(), s = roundRect(W, H, 0.35), p = new THREE.Path(), gx = 1.15, gy = 2.65; p.moveTo(-gx, -H / 2 + 0.12); p.lineTo(-gx, -H / 2 + gy); p.lineTo(gx, -H / 2 + gy); p.lineTo(gx, -H / 2 + 0.12); p.closePath(); s.holes.push(p);
  const front = mesh(extrude(s, { depth: 0.4, bevel: 0.05, seg: 3, curve: 10, crease: 0.4 }), w, P(0, H / 2, D / 2 - 0.2)), gate = mesh(rbox(gx * 2 + 0.1, gy, 0.12, 0.05, 2), mat.lav(), P(0, gy / 2 + 0.08, D / 2 - 0.42)), name = decal(3.2, 0.7, (x, a, b) => { rr(x, 0, 0, a, b, 0.2); x.fillStyle = PAL.black; x.fill(); print(x, "ANY CHAIR", a / 2, 0.49, 0.32, { set: "head" }); }, { ppu: 200 }); name.position.set(0, H - 0.62, D / 2 + 0.02);
  const body = group(mesh(rbox(W, H, D - 0.4, 0.3, 4), w, P(0, H / 2, -0.25)), front, mesh(rbox(gx * 2 + 0.2, gy, 0.3, 0.04, 2), mat.solid("#2A252B"), P(0, gy / 2 + 0.08, D / 2 - 0.62)), gate, name), g = group(body, mesh(rbox(W + 0.3, 0.2, D + 0.2, 0.09, 3), k, P(0, 0.1, 0))); body.children[0].position.z = -0.45; g.userData = { body, open(q) { gate.position.y = gy / 2 + 0.08 + q * 0; gate.scale.y = Math.max(0.03, 1 - q * 0.97); gate.position.y = 0.08 + gy - (gy / 2) * gate.scale.y; } }; g.userData.open(0); return g;
}

// ------------------------------------------------------------------ both sides, and the table
/** an iron block with a word on it, flat on top so something can rest on it. Origin at its foot */
export const BLOCK = { w: 1.52, h: 1.0, d: 1.5 };
export function weight(word, m = mat.black(), ink = PAL.white) {
  const { w, h, d } = BLOCK, k = Math.min(0.38, ((w - 0.32) * cap("head")) / em(word, "head")), f = decal(w - 0.08, h - 0.1, (x, a, b) => print(x, word, a / 2, b / 2 + k / 2, k, { set: "head", color: ink }), { ppu: 260 }); f.position.set(0, h / 2, d / 2 + 0.012);
  const g = group(mesh(rbox(w, h, d, 0.16, 5), m, P(0, h / 2, 0)), f); g.userData = { h }; return g;
}
/** a white cup with a brick stripe and tea in it. Origin at its foot */
export function cup() {
  const prof = [[0.0001, 0], [0.34, 0], [0.4, 0.05], [0.5, 0.5], [0.53, 0.86], [0.49, 0.9], [0.44, 0.84], [0.42, 0.72], [0.0001, 0.72]].map(([x, y]) => new THREE.Vector2(x, y)), h = mesh(new THREE.TorusGeometry(0.23, 0.07, 12, 30), mat.white(), P(0.6, 0.47, 0)), saucer = [[0.0001, 0], [0.5, 0], [0.85, 0.12], [0.83, 0.17], [0.46, 0.07], [0.0001, 0.07]].map(([x, y]) => new THREE.Vector2(x, y));
  const c = group(mesh(new THREE.LatheGeometry(prof, 44), mat.white()), mesh(new THREE.CylinderGeometry(0.475, 0.455, 0.14, 44, 1, true), mat.brick(), P(0, 0.42, 0)), mesh(new THREE.CylinderGeometry(0.44, 0.44, 0.02, 40), mat.solid("#8A5236"), P(0, 0.75, 0)), h); c.children[1].scale.set(1.05, 1, 1.05); c.position.y = 0.06; const g = group(mesh(new THREE.LatheGeometry(saucer, 44), mat.white({ side: THREE.DoubleSide })), c); g.userData = { cup: c }; return g;
}
