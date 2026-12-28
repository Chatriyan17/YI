// The things of this round. The two stars first: the ball machine and the cat.
import { THREE, PAL, E, seg, mix, clamp, hash, mat, mesh, group, rbox, roundRect, extrude, decal, print, rr, em, cap, card } from "./lib.js";
const P = (x, y, z = 0) => ({ x, y, z });

// ------------------------------------------------------------------ the ball machine
// TO COPY IT: take BM, ballMachine(), way() and ball(). Origin on the floor, in the middle of the board, 5.8 wide, BM.TOP high (things stand on it there).
// A BALL: const w = way([1, -1, 1, 1, -1, 1], t0) is one ball let go at second t0; six times left (-1) or right (1). w.at(T) = { x, y, z, s, row } in the
// machine's own units (add the ball to the machine, then position.set(x, y, z)); w.hits = the seconds it lands on each peg, w.end = when it's in its cup,
// w.cup = which cup. THE CUPS: 0 to 4 from the left. The sum of the six steps decides: -4 or less = 0, -2 = 1, 0 = 2, 2 = 3, 4 or more = 4.
export const BM = { rows: 6, h: 0.53, gap: 0.74, y0: 5.42, z: 0.62, r: 0.29, peg: 0.155, TOP: 6.95, START: 6.32, W: 5.8, cupTop: 0.92 };
const pegY = (r) => BM.y0 - r * BM.gap, cupX = (c) => (c - 2) * 2 * BM.h;
/** one ball: dirs = six times -1 or 1, t0 = let go. hop = seconds from peg to peg (a number, or a list of six), fall = until it touches the first peg,
 *  rest = which part of every hop it spends wobbling on the peg. Everything follows from T alone */
export function way(dirs, t0, { hop = 0.2, fall = 0.26, rest = 0.3, up = 0.2 } = {}) {
  const H = dirs.map((_, i) => (Array.isArray(hop) ? hop[i] : hop)), hits = [t0 + fall]; H.forEach((d) => hits.push(hits[hits.length - 1] + d)); const end = hits.pop();
  const p = [0]; dirs.forEach((d) => { let q = p[p.length - 1] + d; if (Math.abs(q) > 5) q -= 2 * d; p.push(q); }); const last = clamp(Math.round(p[6] / 2) * 2, -4, 4), sit = BM.r + BM.peg, X = (i) => (i < 6 ? p[i] : last) * BM.h, Y = (i) => (i < 6 ? pegY(i) + sit : BM.cupTop - 0.02), out = { hits, end, cup: last / 2 + 2, p };
  out.at = (T) => {
    if (T <= t0) return { x: 0, y: BM.START, z: BM.z, s: 0, row: -1 };
    if (T < hits[0]) return { x: 0, y: mix(BM.START, Y(0), ((T - t0) / fall) ** 2), z: BM.z, s: 0.1 * (T - t0) / fall, row: -1 };
    if (T >= end) { const e = T - end, b = clamp(e / 0.24); return { x: X(6), y: Y(6) + 0.5 * b * (1 - b), z: BM.z, s: -0.2 * Math.exp(-10 * e) * Math.cos(20 * e), row: 6 }; }
    let i = 5; while (i > 0 && T < hits[i]) i -= 1; const u = (T - hits[i]) / H[i], d = Math.sign(X(i + 1) - X(i)) || 1, x0 = X(i), y0 = Y(i);
    if (u < rest) { const v = u / rest, lean = (0.06 * Math.sin(v * Math.PI * (H[i] > 0.6 ? 5 : 2)) * (1 - v) + 0.1 * d * v ** 3); return { x: x0 + lean, y: y0 - 0.02 * v ** 3, z: BM.z, s: -0.18 * Math.exp(-9 * v) * Math.cos(9 * v), row: i }; }
    const v = (u - rest) / (1 - rest), a = x0 + 0.1 * d, y1 = Y(i + 1), k = up * 4; return { x: mix(a, X(i + 1), v), y: mix(y0 - 0.02, y1, v * v) + k * 0.32 * v * (1 - v), z: BM.z, s: 0.07 * v, row: i };
  };
  return out;
}
/** the thing that is dropped: your question, always the same brick ball. Put it into the machine with machine.add(ball()) and set(w, T) */
export function ball(m = mat.brick({ roughness: 0.42 }), sign = "?") {
  const b = mesh(new THREE.SphereGeometry(BM.r, 36, 24), m), g = group(b); if (sign) { const f = decal(0.44, 0.44, (x) => print(x, sign, 0.22, 0.35, 0.26, { set: "head" }), { ppu: 320 }); f.position.z = BM.r + 0.012; f.renderOrder = 6; g.add(f); }
  g.userData = { skin: m, set(w, T) { const q = w.at(T); g.position.set(q.x, q.y, q.z); g.scale.set(1 - 0.5 * q.s, 1 + q.s, 1 - 0.5 * q.s); g.rotation.z = -0.5 * Math.sin(q.x * 2.4); return q; } }; return g;
}
/** the machine: a white board in a lavender frame, six rows of thick round pegs, five cups. names = what the tags on the cups say, one or two short lines each.
 *  hit(T, [ways]) lets the pegs that were touched jiggle and light up; mark(0 to 1) = the dashed ring where every ball starts, with SAME PLACE next to it */
export function ballMachine(names = [["MOCHI"], ["BISCUIT"], ["WAFFLES"], ["PROF.", "PAWS"], ["SIR", "MEOWS"]]) {
  const { W, TOP, rows, h, z } = BM, lav = mat.lav(), white = mat.white(), g = new THREE.Group(), F = 0.34, y0 = 0.3;
  g.add(mesh(rbox(W - 0.2, TOP - 0.3, 0.36, 0.1, 3), mat.white({ color: "#F8F4F6", emissive: "#FFFFFF", emissiveIntensity: 0.13 }), P(0, TOP / 2 + 0.05, 0)), ...[-1, 1].map((s) => mesh(rbox(F, TOP, 0.86, 0.14, 4), lav, P(s * (W - F) / 2, TOP / 2, 0.16))), mesh(rbox(W, F, 0.96, 0.14, 4), lav, P(0, TOP - F / 2, 0.16)), mesh(rbox(W + 0.5, y0, 2.0, 0.12, 4), lav, P(0, y0 / 2, 0.4)));
  const pegs = []; for (let r = 0; r < rows; r += 1) for (let p = -4 + (r % 2 ? -1 : 0); p <= 5; p += 2) { if (Math.abs(p) > 4 + (r % 2)) continue; if (r % 2 && Math.abs(p) === 5) continue; const m = (r % 2 ? mat.lav() : mat.white({ color: "#FFFFFF" })), q = group(mesh(new THREE.CylinderGeometry(BM.peg, BM.peg, 0.72, 28).rotateX(Math.PI / 2), m, P(0, 0, 0.36)), mesh(new THREE.SphereGeometry(BM.peg, 24, 12).scale(1, 1, 0.4), m, P(0, 0, 0.72)), mesh(new THREE.CylinderGeometry(BM.peg + 0.07, BM.peg + 0.07, 0.07, 28).rotateX(Math.PI / 2), r % 2 ? white : lav, P(0, 0, 0.03))); q.position.set(p * h, pegY(r), 0.18); q.userData = { r, p, m, base: m.color.clone() }; g.add(q); pegs.push(q); }
  const prof = [[0.0001, 0], [0.33, 0], [0.37, 0.03], [0.46, 0.6], [0.47, 0.63], [0.43, 0.63], [0.34, 0.08], [0.0001, 0.08]].map((q) => new THREE.Vector2(...q)), cups = names.map((t, i) => {
    const c = group(mesh(new THREE.LatheGeometry(prof, 44), mat.white({ side: THREE.DoubleSide }))), k = Math.min(0.2, ...t.map((l) => (cap("head") * 0.8) / em(l, "head"))), tw = 0.94, th = 0.44, f = group(mesh(rbox(tw, th, 0.06, 0.05, 2), lav), decal(tw - 0.04, th - 0.04, (x, a, b) => t.forEach((l, j) => print(x, l, a / 2, b / 2 + k * (t.length > 1 ? 0.41 : 0.5) + (j - (t.length - 1) / 2) * k * 1.25, k * (t.length > 1 ? 0.82 : 1), { set: "head", color: PAL.black })), { ppu: 330 })); f.children[1].position.z = 0.034; f.position.set(0, 0.29, 0.47); c.add(f); c.position.set(cupX(i), y0, z); g.add(c); return c; });
  const ring = decal(0.92, 0.92, (x) => { x.strokeStyle = PAL.brick; x.lineWidth = 0.055; x.setLineDash([0.15, 0.1]); x.beginPath(); x.arc(0.46, 0.46, 0.39, 0, 7); x.stroke(); }, { ppu: 240 }), word = decal(2.0, 0.42, (x) => { rr(x, 0.02, 0.02, 1.96, 0.38, 0.19); x.fillStyle = PAL.brick; x.fill(); print(x, "SAME PLACE", 1.0, 0.285, 0.165, { track: 0.05 }); }, { ppu: 260 }); ring.position.set(0, BM.START, 0.2); word.position.set(1.52, BM.START, 0.22); g.add(ring, word);
  g.userData = { TOP, pegs, cups, cupX, START: [0, BM.START, z], ring, word,
    mark(v) { [ring, word].forEach((o) => { o.visible = v > 0.01; o.scale.setScalar(Math.max(0.01, v)); }); },
    hit(T, ways = [], keep = 0) { pegs.forEach((q) => { const { r, p, m, base } = q.userData; let v = 0, on = 0; ways.forEach((w) => { if (w.p[r] !== p) return; const e = T - w.hits[r]; if (e < 0) return; v += 0.09 * Math.exp(-8 * e) * Math.cos(26 * e); on = Math.max(on, keep, Math.exp(-3.5 * e)); }); q.position.y = pegY(r) - Math.max(-0.04, v); m.color.copy(base).lerp(GLOW, on * 0.75); }); cups.forEach((c, i) => { let v = 0; ways.forEach((w) => { const e = T - w.end; if (w.cup === i && e > 0) v += 0.16 * Math.exp(-8 * e) * Math.cos(20 * e); }); c.scale.set(1 + 0.5 * v, 1 - v, 1 + 0.5 * v); }); } };
  g.userData.mark(0); g.userData.hit(-9); return g;
}
const GLOW = new THREE.Color("#7A4FA8");

// ------------------------------------------------------------------ the cat
/** TO COPY IT: cat() needs nothing else. A very large white cat, bored. It sits and looks at the lens. Origin on the floor, in the middle of its body;
 *  about 4 wide with its tail, 5.2 high to the tips of its ears. eyes(0 shut to 1 wide; 0.55 = bored), head(yaw, tilt, nod), ear(left, right) 0 to 1 = a twitch,
 *  tail(T, how lively 0 to 1), breathe(T), paw(x, y, z) = where its right front paw is, away from its place on the floor (0, 0, 0 = it stands there) */
export function cat() {
  const fur = mat.white({ color: "#F6F1F3", roughness: 0.95 }), ball3 = (x, y, z, a, b, c) => mesh(new THREE.SphereGeometry(1, 48, 32).scale(a, b, c), fur, P(x, y, z)), pink = mat.lav({ roughness: 0.9 }), g = new THREE.Group(), body = new THREE.Group(), head = new THREE.Group();
  const lathe = [[0.0001, 0.02], [1.2, 0.02], [1.62, 0.2], [1.78, 0.62], [1.72, 1.2], [1.5, 1.95], [1.2, 2.6], [0.95, 3.05], [0.6, 3.4], [0.0001, 3.5]], prof = new THREE.SplineCurve(lathe.map((q) => new THREE.Vector2(...q))).getPoints(60).map((q) => new THREE.Vector2(Math.max(0.0001, q.x), q.y));
  body.add(mesh(new THREE.LatheGeometry(prof, 64).scale(1, 1, 0.92), fur), ball3(-1.25, 0.75, 0.35, 0.72, 0.78, 1.0), ball3(1.25, 0.75, 0.35, 0.72, 0.78, 1.0), ball3(0, 1.75, 0.5, 1.0, 1.35, 0.78)); g.add(body);
  const toe = mat.solid("#D9CBD2"), leg = (s) => { const l = group(mesh(new THREE.CapsuleGeometry(0.42, 1.0, 8, 24), fur, P(0, 1.0, -0.13)), ball3(0, 0.33, 0.14, 0.5, 0.34, 0.66), ...[-0.17, 0.17].map((x) => mesh(rbox(0.045, 0.26, 0.06, 0.02, 2), toe, P(x, 0.27, 0.755)))); l.children[3].rotation.x = l.children[2].rotation.x = -0.35; l.position.set(s * 0.52, 0, 1.28); g.add(l); return l; }, legs = [leg(-1), leg(1)];
  head.position.set(0, 3.55, 0.5); g.add(head); head.add(ball3(0, 0.42, 0, 1.4, 1.1, 1.08), ball3(-0.5, 0.1, 0.42, 0.72, 0.58, 0.68), ball3(0.5, 0.1, 0.42, 0.72, 0.58, 0.68), ball3(-0.2, 0.12, 0.96, 0.3, 0.23, 0.25), ball3(0.2, 0.12, 0.96, 0.3, 0.23, 0.25));
  const nose = new THREE.Shape(); nose.moveTo(-0.15, 0.08); nose.quadraticCurveTo(0, 0.13, 0.15, 0.08); nose.quadraticCurveTo(0.1, -0.05, 0, -0.1); nose.quadraticCurveTo(-0.1, -0.05, -0.15, 0.08); head.add(mesh(extrude(nose, { depth: 0.12, bevel: 0.035, seg: 3, curve: 8 }), mat.brick({ color: "#B4655E" }), P(0, 0.3, 1.17)));
  const mouth = decal(0.7, 0.3, (x) => { x.strokeStyle = "#5A4A50"; x.lineWidth = 0.04; x.lineCap = "round"; x.beginPath(); x.moveTo(0.35, 0.02); x.lineTo(0.35, 0.12); x.moveTo(0.1, 0.24); x.quadraticCurveTo(0.27, 0.22, 0.35, 0.12); x.quadraticCurveTo(0.43, 0.22, 0.6, 0.24); x.stroke(); }, { ppu: 260 }); mouth.position.set(0, 0.08, 1.24); mouth.renderOrder = 5; head.add(mouth);
  const wh = mat.flat("#A99CA2"); [-1, 1].forEach((s) => [0.1, -0.08, -0.26].forEach((a, i) => { const w = mesh(new THREE.CylinderGeometry(0.014, 0.022, 1.15, 8), wh, P(s * 1.05, 0.12 - i * 0.11, 1.0)); w.rotation.set(0.0, s * -0.35, s * (Math.PI / 2 - a - 0.02)); head.add(w); }));
  const earShape = (k) => { const s = new THREE.Shape(); s.moveTo(-0.52 * k, 0); s.quadraticCurveTo(-0.4 * k, 0.62 * k, -0.07 * k, 1.02 * k); s.quadraticCurveTo(0, 1.08 * k, 0.07 * k, 1.02 * k); s.quadraticCurveTo(0.4 * k, 0.62 * k, 0.52 * k, 0); s.quadraticCurveTo(0, -0.24 * k, -0.52 * k, 0); return s; };
  const ears = [-1, 1].map((s) => { const e = group(mesh(extrude(earShape(1), { depth: 0.42, bevel: 0.16, seg: 6, curve: 14, crease: 1.2 }), fur), mesh(extrude(earShape(0.62), { depth: 0.1, bevel: 0.04, seg: 3, curve: 14 }), pink, P(0, 0.09, 0.2))); e.position.set(s * 0.82, 1.08, 0.05); e.rotation.set(-0.08, s * 0.2, -s * 0.34); head.add(e); return e; });
  // the eyes: nine drawings from shut to wide, on a small dome in front of the fur
  const N = 9, EW = 0.96, EH = 0.78, draw = (o) => (x) => { const cx = EW / 2, cy = EH / 2, a = 0.4, b = 0.31; x.lineCap = "round"; x.lineJoin = "round"; const top = mix(cy + 0.1, cy - b * 1.25, o), low = cy + b * 0.86; const lens = () => { x.beginPath(); x.moveTo(cx - a, cy + 0.05); x.quadraticCurveTo(cx - a * 0.45, top - 0.04, cx, top + 0.01); x.quadraticCurveTo(cx + a * 0.55, top - 0.03, cx + a, cy + 0.01); x.quadraticCurveTo(cx, mix(cy + 0.22, low + 0.16, o), cx - a, cy + 0.05); x.closePath(); };
    if (o > 0.03) { x.save(); lens(); x.fillStyle = "#C9B4DE"; x.fill(); x.clip(); x.fillStyle = PAL.black; x.beginPath(); x.ellipse(cx, cy + 0.03, 0.115, 0.29, 0, 0, 7); x.fill(); x.fillStyle = "#fff"; x.beginPath(); x.arc(cx - 0.09, cy - 0.04, 0.05, 0, 7); x.fill(); x.restore(); x.strokeStyle = PAL.black; x.lineWidth = 0.035; lens(); x.stroke(); }
    x.strokeStyle = PAL.black; x.lineWidth = 0.085; x.beginPath(); if (o > 0.03) { x.moveTo(cx - a, cy + 0.05); x.quadraticCurveTo(cx - a * 0.45, top - 0.04, cx, top + 0.01); x.quadraticCurveTo(cx + a * 0.55, top - 0.03, cx + a, cy + 0.01); } else { x.moveTo(cx - a, cy + 0.02); x.quadraticCurveTo(cx, cy + 0.3, cx + a, cy + 0.02); } x.stroke(); };
  const eyes = [-1, 1].map((s) => { const e = group(...Array.from({ length: N }, (_, i) => { const d = decal(EW, EH, draw(i / (N - 1)), { ppu: 260 }); d.geometry = new THREE.PlaneGeometry(EW, EH, 12, 8); const q = d.geometry.attributes.position; for (let j = 0; j < q.count; j += 1) q.setZ(j, 0.05 - q.getX(j) ** 2 / 2.1 - q.getY(j) ** 2 / 2.4); d.scale.x = s < 0 ? 1 : -1; d.material.side = THREE.DoubleSide; d.renderOrder = 4; return d; })); e.position.set(s * 0.58, 0.62, 1.08); e.rotation.set(-0.16, s * 0.5, 0); e.scale.setScalar(0.93); head.add(e); return e; });
  const TN = 64, bits = Array.from({ length: TN }, (_, i) => { const r = mix(0.36, 0.25, i / (TN - 1)), m = mesh(new THREE.SphereGeometry(r, 22, 16), fur); g.add(m); return m; });
  const u = g.userData = { body, headGroup: head, legs, ears, TOP: 5.2,
    eyes(o) { const k = Math.round(clamp(o) * (N - 1)); eyes.forEach((e) => e.children.forEach((d, i) => { d.visible = i === k; })); },
    head(yaw = 0, tilt = 0, nod = 0) { head.rotation.set(nod, yaw, tilt); }, ear(l = 0, r = 0) { ears[0].rotation.set(-0.08 + 0.35 * l, -0.2, 0.34 + 0.4 * l); ears[1].rotation.set(-0.08 + 0.35 * r, 0.2, -0.34 - 0.4 * r); },
    tail(T, v = 0.5) { bits.forEach((m, i) => { const q = i / (TN - 1), a = -0.5 + 1.9 * q, lift = E.in2(clamp((q - 0.55) / 0.45)); m.position.set(1.1 + 1.25 * Math.sin(a * 1.05 + 0.4) + 0.25 * lift, 0.36 + (0.95 + 0.25 * v * Math.sin(T * 1.9)) * lift, -0.7 + 2.2 * q + 0.3 * v * lift * Math.sin(T * 1.9 + 1)); }); },
    breathe(T) { const b = Math.sin(T * 1.5); body.scale.set(1 + 0.008 * b, 1 + 0.014 * b, 1 + 0.01 * b); head.position.y = 3.55 + 0.035 * b; }, paw(x = 0, y = 0, z = 0) { legs[1].position.set(0.52 + x, y, 1.28 + z); legs[1].rotation.set(-0.5 * clamp(z / 2), 0, 0.35 * clamp(x / 2, -1, 1)); } };
  u.eyes(0.55); u.head(); u.ear(); u.tail(0); u.breathe(0); return g;
}

// ------------------------------------------------------------------ names and signs
const LAVP = "#A083C2";
/** lines of print that always fit: draws them in the middle of a w x h sheet, k = height of the capitals at most */
const lines = (x, t, w, h, k, color = PAL.black, pad = 0.3) => { const s = Math.min(k, ...t.map((l) => (cap("head") * (w - pad)) / em(l, "head"))), g = s * 1.42; t.forEach((l, i) => print(x, l, w / 2, h / 2 + s / 2 + (i - (t.length - 1) / 2) * g, s, { set: "head", color })); };
/** a thick plate with a word on it. Origin at the bottom edge */
export function plate(t, { w = 3.2, h = 0.95, d = 0.34, k = 0.42, m = mat.lav(), ink = PAL.black, r = 0.13 } = {}) {
  const f = decal(w - 0.06, h - 0.06, (x, a, b) => lines(x, t, a, b, k, ink), { ppu: 230 }); f.position.set(0, h / 2, d / 2 + 0.012); f.renderOrder = 4; const g = group(mesh(rbox(w, h, d, r, 4), m, P(0, h / 2, 0)), f); g.userData = { w, h, d, face: f, skin: m }; return g;
}
/** OUT OF ORDER on two strings. Origin at the nail it hangs on, so turn it by rotation.z */
export function sign(t = "OUT OF ORDER", w = 4.3, h = 1.25) {
  const y = -0.62 - h / 2, b = mat.brick(), str = [-1, 1].map((s) => { const l = Math.hypot(w * 0.38, 0.66), m = mesh(new THREE.CylinderGeometry(0.03, 0.03, l, 8), mat.black(), P(s * w * 0.19, -0.33, 0)); m.rotation.z = s * Math.atan2(w * 0.38, 0.66); return m; }), f = decal(w - 0.24, h - 0.24, (x, a, c) => { rr(x, 0, 0, a, c, 0.1); x.fillStyle = PAL.white; x.fill(); lines(x, [t], a, c, 0.5, "#A5443D"); }, { ppu: 210 }); f.position.set(0, y, 0.115); f.renderOrder = 7;
  const g = group(mesh(rbox(w, h, 0.2, 0.14, 4), b, P(0, y, 0)), f, ...str, mesh(new THREE.SphereGeometry(0.09, 16, 12), mat.black())); g.userData = { y, w, h }; return g;
}

// ------------------------------------------------------------------ money: Old Computer's rail
/** RAIL: a steel ruler that slopes down in one dead straight line into one big cup. Origin on the floor. roll(T, lands at) = where a ball is */
export const RL = { a: [-3.5, 4.55], b: [1.75, 2.15], cup: 2.75, top: 1.35 };
export function rail() {
  const { a, b } = RL, L = Math.hypot(b[0] - a[0], b[1] - a[1]), q = Math.atan2(b[1] - a[1], b[0] - a[0]), steel = mat.solid("#C3BBB9", { roughness: 0.4 }), beam = group(mesh(rbox(L, 0.42, 0.9, 0.06, 3), steel, P(0, -0.21, 0)), mesh(rbox(L, 0.16, 0.12, 0.04, 2), steel, P(0, 0.06, -0.38))), f = decal(L - 0.1, 0.36, (x, w) => { x.fillStyle = PAL.black; for (let i = 0; i <= 28; i += 1) { const big = i % 4 === 0; x.fillRect(0.08 + (i * (w - 0.2)) / 28, 0, big ? 0.05 : 0.03, big ? 0.22 : 0.12); } }, { ppu: 200 });
  f.position.set(0, -0.2, 0.462); beam.add(f); beam.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0); beam.rotation.z = q; const leg = (x, y) => group(mesh(rbox(0.26, y, 0.3, 0.06, 2), mat.white(), P(x, y / 2, -0.2)), mesh(rbox(0.9, 0.2, 0.9, 0.08, 3), mat.black(), P(x, 0.1, -0.2))), on = (x) => mix(a[1], b[1], (x - a[0]) / (b[0] - a[0])) - 0.4;
  const prof = [[0.0001, 0], [0.62, 0], [0.7, 0.05], [0.88, 1.26], [0.9, 1.35], [0.82, 1.35], [0.64, 0.12], [0.0001, 0.12]].map((c) => new THREE.Vector2(...c)), cup = group(mesh(new THREE.LatheGeometry(prof, 56), mat.white({ side: THREE.DoubleSide }))), tag = plate(["500"], { w: 1.15, h: 0.6, d: 0.1, k: 0.34, m: mat.black(), ink: PAL.white }); tag.position.set(0, 0.36, 0.86); cup.add(tag); cup.position.set(RL.cup, 0, 0);
  const g = group(beam, leg(-3.0, on(-3.0)), leg(1.2, on(1.2)), cup), n = [-Math.sin(q), Math.cos(q)], r = 0.42, S = [a[0] + 0.5 + n[0] * r, a[1] - 0.22 + n[1] * r], F = [b[0] + n[0] * r, b[1] + n[1] * r];
  g.userData = { cup, r, START: S, roll(T, t) { const p = clamp((T - t + 0.68) / 0.5), v = clamp((T - t + 0.18) / 0.18), k = p ** 1.6; if (v <= 0) return [mix(S[0], F[0], k), mix(S[1], F[1], k), 0, -k * L / r]; return [mix(F[0], RL.cup, v), mix(F[1], 0.75, v * v), 0, -L / r]; }, hit(T, ts) { let s = 0; ts.forEach((t) => { if (T > t) s += 0.12 * Math.exp(-9 * (T - t)) * Math.cos(22 * (T - t)); }); cup.scale.set(1 + s / 2, 1 - s, 1 + s / 2); } }; return g;
}
/** the ball with an amount on it */
export function money(r = 0.42) { const s = mesh(new THREE.SphereGeometry(r, 36, 24), mat.brick({ roughness: 0.42 })), f = decal(r * 1.8, r, (x, w, h) => lines(x, ["500"], w, h, 0.27, PAL.white, 0.1), { ppu: 300 }); f.position.z = r + 0.01; f.renderOrder = 6; return group(s, f); }
/** a shop bell on a column. ring(T, t). Origin on the floor */
export function bell(h = 1.5) { const b = mat.black({ roughness: 0.35 }), dome = mesh(new THREE.SphereGeometry(0.72, 40, 18, 0, Math.PI * 2, 0, Math.PI / 2), b, P(0, h + 0.2, 0)), knob = mesh(new THREE.SphereGeometry(0.17, 18, 12), mat.brick(), P(0, h + 1.0, 0)); const g = group(mesh(rbox(1.7, h, 1.5, 0.12, 4), mat.white(), P(0, h / 2, 0)), mesh(new THREE.CylinderGeometry(0.82, 0.9, 0.18, 44), mat.lav(), P(0, h + 0.09, 0)), dome, knob); g.userData = { ring(T, t) { const x = T - t; knob.position.y = h + 1.0 - 0.14 * (x > -0.06 && x < 0.12 ? 1 : 0); dome.rotation.z = x > 0 ? 0.1 * Math.exp(-3.5 * x) * Math.sin(28 * x) : 0; } }; return g; }
/** the receipt: three lines that all say the same. Its top edge is at the origin, it hangs down; w wide, h long */
export function receipt(w = 2.7, h = 3.5) {
  const s = new THREE.Shape(), n = 11; s.moveTo(-w / 2, 0); s.lineTo(-w / 2, -h); for (let i = 0; i < n; i += 1) { s.lineTo(-w / 2 + ((i + 0.5) * w) / n, -h - 0.16); s.lineTo(-w / 2 + ((i + 1) * w) / n, -h); } s.lineTo(w / 2, 0); s.closePath();
  const f = decal(w, h, (x) => { print(x, "RECEIPT", w / 2, 0.55, 0.3, { set: "head", color: PAL.black }); x.strokeStyle = PAL.black; x.lineWidth = 0.035; const dash = (y) => { x.setLineDash([0.12, 0.08]); x.beginPath(); x.moveTo(0.25, y); x.lineTo(w - 0.25, y); x.stroke(); x.setLineDash([]); }; dash(0.8); [0, 1, 2].forEach((i) => { const y = 1.35 + i * 0.6; print(x, "500", 0.3, y, 0.36, { set: "head", color: PAL.black, align: "left" }); x.lineWidth = 0.1; x.strokeStyle = LAVP; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(w - 0.75, y - 0.17); x.lineTo(w - 0.58, y); x.lineTo(w - 0.28, y - 0.36); x.stroke(); x.strokeStyle = PAL.black; x.lineWidth = 0.035; x.lineCap = "butt"; }); dash(2.86); print(x, "ALL THE SAME", w / 2, 3.24, 0.2, { set: "head", color: PAL.black }); }, { ppu: 230 });
  f.position.set(0, -h / 2, 0.075); f.renderOrder = 4; return group(mesh(new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: false }).translate(0, 0, -0.06), mat.white({ emissive: "#FFFFFF", emissiveIntensity: 0.12 })), f);
}

// ------------------------------------------------------------------ Mom's birthday
/** a small cake with n candles that burn. Origin at its foot. light(T) lets the flames move */
export function yearCake(n) {
  const g = new THREE.Group(), lav = mat.lav(), w = mat.white(), R = 0.78; g.add(mesh(new THREE.CylinderGeometry(R + 0.2, R + 0.12, 0.08, 48), mat.black(), P(0, 0.04, 0)), mesh(new THREE.CylinderGeometry(R, R, 0.62, 56), w, P(0, 0.39, 0)), mesh(new THREE.CylinderGeometry(R + 0.03, R + 0.03, 0.14, 56), lav, P(0, 0.72, 0)), mesh(new THREE.TorusGeometry(R - 0.02, 0.09, 12, 56).rotateX(Math.PI / 2), lav, P(0, 0.72, 0)));
  for (let i = 0; i < 16; i += 1) { const a = (i / 16) * Math.PI * 2, l = 0.08 + 0.22 * hash(i + n); g.add(mesh(new THREE.CapsuleGeometry(0.075, l, 4, 10), lav, P(Math.sin(a) * R, 0.66 - l / 2, Math.cos(a) * R))); }
  const fl = Array.from({ length: n }, (_, i) => { const x = (i - (n - 1) / 2) * 0.42; g.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.46, 14), mat.brick(), P(x, 1.02, 0.1))); const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(0.15, 0.02, 0.13, 0.17, 0, 0.36); s.bezierCurveTo(-0.13, 0.17, -0.15, 0.02, 0, 0); const f = mesh(new THREE.ShapeGeometry(s, 12), mat.flat("#E9A15B"), P(x, 1.27, 0.1)); g.add(f); return f; });
  g.userData = { light(T) { fl.forEach((f, i) => { f.scale.set(1 + 0.1 * Math.sin(T * 9 + i * 2), 1 + 0.16 * Math.sin(T * 7.3 + i * 3 + n), 1); f.rotation.z = 0.1 * Math.sin(T * 5 + i); }); } }; return g;
}
/** what a card shows: "same" = the words Old Computer always prints, or a picture. Drawn in a box from 0 to 1 */
const ART = {
  star: (x) => { x.fillStyle = LAVP; x.beginPath(); for (let i = 0; i < 10; i += 1) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 0.19 : 0.42; x.lineTo(0.5 + r * Math.cos(a), 0.52 + r * Math.sin(a)); } x.closePath(); x.lineJoin = "round"; x.lineWidth = 0.07; x.strokeStyle = LAVP; x.stroke(); x.fill(); },
  flower: (x) => { x.strokeStyle = PAL.black; x.lineWidth = 0.05; x.beginPath(); x.moveTo(0.5, 0.5); x.lineTo(0.5, 0.97); x.stroke(); x.fillStyle = "#A5443D"; for (let i = 0; i < 6; i += 1) { const a = (i * Math.PI) / 3; x.beginPath(); x.arc(0.5 + 0.2 * Math.cos(a), 0.38 + 0.2 * Math.sin(a), 0.135, 0, 7); x.fill(); } x.fillStyle = PAL.white; x.beginPath(); x.arc(0.5, 0.38, 0.11, 0, 7); x.fill(); },
  moon: (x) => { x.fillStyle = PAL.black; x.beginPath(); x.arc(0.48, 0.5, 0.38, 0, 7); x.fill(); x.fillStyle = PAL.white; x.beginPath(); x.arc(0.64, 0.42, 0.32, 0, 7); x.fill(); },
  tea: (x) => { x.fillStyle = LAVP; x.beginPath(); x.moveTo(0.16, 0.42); x.lineTo(0.72, 0.42); x.quadraticCurveTo(0.7, 0.88, 0.44, 0.88); x.quadraticCurveTo(0.18, 0.88, 0.16, 0.42); x.fill(); x.strokeStyle = LAVP; x.lineWidth = 0.07; x.beginPath(); x.arc(0.74, 0.58, 0.12, -1.7, 1.7); x.stroke(); x.strokeStyle = PAL.black; x.lineWidth = 0.045; x.lineCap = "round"; [0.34, 0.54].forEach((a) => { x.beginPath(); x.moveTo(a, 0.32); x.quadraticCurveTo(a + 0.08, 0.24, a, 0.17); x.quadraticCurveTo(a - 0.07, 0.11, a + 0.01, 0.04); x.stroke(); }); },
  heart: (x) => { x.fillStyle = "#A5443D"; x.beginPath(); x.moveTo(0.5, 0.88); x.bezierCurveTo(-0.06, 0.5, 0.08, 0.1, 0.33, 0.12); x.quadraticCurveTo(0.45, 0.13, 0.5, 0.27); x.quadraticCurveTo(0.55, 0.13, 0.67, 0.12); x.bezierCurveTo(0.92, 0.1, 1.06, 0.5, 0.5, 0.88); x.fill(); },
};
/** a birthday card, standing. kind = "same" or a picture from ART. Origin at the bottom edge */
export function birthday(kind, w = 1.7, h = 1.95) {
  const f = decal(w, h, (x) => { rr(x, 0, 0, w, h, 0.12); x.fillStyle = PAL.white; x.fill(); if (kind === "same") lines(x, ["HAPPY", "BIRTHDAY"], w, h, 0.26); else { const k = Math.min(w, h) * 0.66; x.save(); x.translate((w - k) / 2, h * 0.09); x.scale(k, k); ART[kind](x); x.restore(); [0, 1].forEach((i) => { rr(x, w * (0.2 + 0.08 * i), h * (0.79 + 0.09 * i), w * (0.6 - 0.16 * i), 0.075, 0.04); x.fillStyle = "#CFC3CC"; x.fill(); }); } }, { ppu: 220 });
  f.position.set(0, h / 2, 0.062); f.renderOrder = 4; const edge = mesh(rbox(w + 0.1, h + 0.1, 0.1, 0.1, 3), kind === "same" ? mat.black() : mat.lav(), P(0, h / 2, 0)); return group(edge, f);
}
/** a white table with one drawer in its front, at the right. drawer(0 to 1) pulls it out. Origin on the floor, top at TB.h */
export const TB = { w: 5.5, h: 1.75, d: 2.6, x: 1.72 };
export function table() {
  const { w, h, d } = TB, k = mat.black(), wht = mat.white(), box = group(mesh(rbox(1.75, 0.62, 0.14, 0.06, 3), wht, P(0, 0, 0)), mesh(rbox(0.5, 0.1, 0.12, 0.04, 2), k, P(0, 0.1, 0.1)), mesh(new THREE.BoxGeometry(1.55, 0.06, 1.3), mat.solid("#CDC2C8"), P(0, -0.27, -0.7)), ...[-1, 1].map((s) => mesh(new THREE.BoxGeometry(0.07, 0.5, 1.3), mat.solid("#E3D9DE"), P(s * 0.76, -0.05, -0.7))));
  const g = group(mesh(rbox(w, 0.2, d, 0.08, 3), wht, P(0, h - 0.1, 0)), mesh(rbox(w - 0.3, 0.72, d - 0.4, 0.05, 2), k, P(0, h - 0.54, -0.05)), ...[-1, 1].flatMap((s) => [-1, 1].map((q) => mesh(rbox(0.26, h - 0.2, 0.26, 0.06, 2), k, P(s * (w / 2 - 0.35), (h - 0.2) / 2, q * (d / 2 - 0.4))))), box); box.position.set(TB.x, h - 0.54, d / 2 - 0.2); g.userData = { box, drawer(p) { box.position.z = d / 2 - 0.2 + 1.25 * p; } }; return g;
}
/** an armchair for Mom, lavender and black. Origin on the floor; you sit at SEAT */
export function armchair() { const k = mat.black(), l = mat.lav(), g = group(mesh(rbox(1.9, 0.6, 1.5, 0.24, 5), k, P(0, 0.5, 0)), mesh(rbox(1.35, 0.26, 1.2, 0.12, 4), l, P(0, 0.86, 0.12)), mesh(rbox(1.7, 1.5, 0.42, 0.2, 5), k, P(0, 1.1, -0.6)), ...[-1, 1].map((q) => mesh(rbox(0.38, 0.85, 1.5, 0.18, 5), k, P(q * 0.88, 0.82, 0.05)))); g.userData = { SEAT: 1.0 }; return g; }

// ------------------------------------------------------------------ the test
/** Old Computer's checklist: a clipboard with one single box. tick(0 to 1) */
export function checklist(w = 2.1, h = 2.7) {
  const f = decal(w - 0.24, h - 0.4, (x, a, b) => { rr(x, 0, 0, a, b, 0.06); x.fillStyle = PAL.white; x.fill(); print(x, "TEST", a / 2, 0.62, 0.38, { set: "head", color: PAL.black }); x.strokeStyle = PAL.black; x.lineWidth = 0.09; rr(x, a / 2 - 0.42, 1.0, 0.84, 0.84, 0.08); x.stroke(); }, { ppu: 220 }); f.position.set(0, h / 2 - 0.08, 0.075); f.renderOrder = 3;
  return group(mesh(rbox(w, h, 0.12, 0.1, 3), mat.black(), P(0, h / 2, 0)), f, mesh(rbox(0.8, 0.26, 0.2, 0.06, 3), mat.lav(), P(0, h - 0.06, 0.06)));
}
/** the one perfect answer in a glass case with a golden frame, on a white column. Origin on the floor, 4.3 high */
export function perfect() {
  const gold = mat.solid("#C9A05A", { roughness: 0.38, metalness: 0.25 }), w = 2.3, h = 2.1, d = 1.7, y0 = 1.65, e = 0.1, g = group(mesh(rbox(w + 0.3, y0, d + 0.3, 0.12, 4), mat.white(), P(0, y0 / 2, 0)), mesh(rbox(w + 0.44, 0.16, d + 0.44, 0.06, 2), gold, P(0, y0, 0)), mesh(rbox(w + 0.12, 0.14, d + 0.12, 0.05, 2), gold, P(0, y0 + h, 0)), ...[-1, 1].flatMap((s) => [-1, 1].map((q) => mesh(new THREE.BoxGeometry(e, h, e), gold, P((s * w) / 2, y0 + h / 2, (q * d) / 2))))), b = ball(); b.scale.setScalar(2.1); b.position.set(0, y0 + 0.08 + 0.29 * 2.1, 0);
  const cush = mesh(rbox(1.3, 0.24, 1.1, 0.12, 4), mat.lav(), P(0, y0 + 0.16, 0)); b.position.y += 0.16; const pane = decal(w, h, (x) => { x.fillStyle = "rgba(255,255,255,.12)"; x.fillRect(0, 0, w, h); x.fillStyle = "rgba(255,255,255,.4)"; [[0.12, 0.16], [0.36, 0.06]].forEach(([a, c]) => { x.beginPath(); x.moveTo(w * a + 0.5, 0); x.lineTo(w * (a + c) + 0.5, 0); x.lineTo(w * (a + c) - 0.3, h); x.lineTo(w * a - 0.3, h); x.fill(); }); }, { ppu: 80 }); pane.position.set(0, y0 + h / 2, d / 2 + 0.02); pane.renderOrder = 9;
  const f = plate(["THE PERFECT", "ANSWER"], { w: 2.3, h: 0.95, d: 0.08, k: 0.29, m: mat.black(), ink: PAL.white }); f.position.set(0, 0.34, d / 2 + 0.19); g.add(cush, b, pane, f); return g;
}
/** a bucket. Origin in the middle, its opening upwards: tip it with rotation.z */
export function bucket() {
  const prof = [[0.0001, -0.6], [0.6, -0.6], [0.86, 0.6], [0.9, 0.66], [0.8, 0.64], [0.55, -0.5], [0.0001, -0.5]].map((q) => new THREE.Vector2(...q)), band = mesh(new THREE.CylinderGeometry(0.815, 0.725, 0.4, 48, 1, true), mat.lav({ side: THREE.DoubleSide }), P(0, 0.14, 0)); band.scale.set(1.02, 1, 1.02); const hd = mesh(new THREE.TorusGeometry(0.88, 0.045, 10, 40, Math.PI), mat.black(), P(0, 0.6, 0)); hd.rotation.x = 1.0; return group(mesh(new THREE.LatheGeometry(prof, 48), mat.white({ side: THREE.DoubleSide })), band, hd);
}
/** one of the three big buttons, its face tilted to you. press(0 to 1). Origin on the floor, things land on it at TOP */
export function bigButton(t, R = 1.08) {
  const lav = mat.lav(), cp = group(mesh(new THREE.CylinderGeometry(R * 0.86, R * 0.92, 0.5, 64), lav), mesh(new THREE.TorusGeometry(R * 0.78, 0.09, 12, 64).rotateX(Math.PI / 2), lav, P(0, 0.215, 0))), f = decal(R * 1.74, R * 1.74, (x, w, h) => lines(x, t, w, h, 0.36, PAL.black, 0.24), { ppu: 230 }); f.rotation.x = -Math.PI / 2; f.position.y = 0.3; f.renderOrder = 5; cp.add(f);
  const base = group(mesh(new THREE.CylinderGeometry(R * 1.1, R * 1.2, 0.5, 64), mat.black()), mesh(new THREE.TorusGeometry(R * 1.02, 0.06, 10, 64).rotateX(Math.PI / 2), mat.white(), P(0, 0.24, 0)), cp), g = group(base, mesh(new THREE.CylinderGeometry(0.4, 0.7, 0.9, 36), mat.black(), P(0, 0.42, -0.15))); base.position.set(0, 1.12, 0); base.rotation.x = 1.02; g.userData = { TOP: 1.95, press(d) { cp.position.y = 0.4 - 0.22 * d; } }; g.userData.press(0); return g;
}

// ------------------------------------------------------------------ the shelf
/** a long white shelf on black legs, for the names. Origin on the floor, top at SH.h */
export const SH = { w: 8.2, h: 1.75, d: 1.15 };
export function shelf() { const { w, h, d } = SH; return group(mesh(rbox(w, 0.24, d, 0.08, 3), mat.white(), P(0, h - 0.12, 0)), mesh(rbox(w - 0.2, 0.12, d - 0.2, 0.03, 2), mat.lav(), P(0, h - 0.29, 0)), ...[-1, 1].map((s) => mesh(rbox(0.28, h - 0.3, 0.7, 0.07, 3), mat.black(), P(s * (w / 2 - 0.6), (h - 0.3) / 2, 0)))); }
/** the cat's arm, from its shoulder to wherever its paw is: reach([x, y, z], [x, y, z]) */
export function arm() {
  const fur = mat.white({ color: "#F6F1F3", roughness: 0.95 }), tube = mesh(new THREE.CapsuleGeometry(0.36, 1, 8, 24), fur), pw = group(mesh(new THREE.SphereGeometry(1, 32, 24).scale(0.5, 0.42, 0.56), fur), ...[-0.17, 0.17].map((x) => mesh(rbox(0.045, 0.24, 0.06, 0.02, 2), mat.solid("#D9CBD2"), P(x, 0.0, 0.53)))), g = group(tube, pw), a = new THREE.Vector3(), b = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  g.userData = { reach(p, q) { a.set(...p); b.set(...q); const l = a.distanceTo(b); tube.position.copy(a).lerp(b, 0.5); tube.scale.set(1, Math.max(0.1, l / 1.72), 1); tube.quaternion.setFromUnitVectors(up, b.clone().sub(a).normalize()); pw.position.copy(b); } }; return g;
}

// ------------------------------------------------------------------ from post 26: the square wheel. The same code as in round-6-7, copied without a change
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
