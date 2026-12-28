// The ball machine and the cat, exactly as post 25 built them (round-6-6/src/props.js): the last picture here is the first one there.
// Copied, not changed: if they change over there, copy them again.
import { THREE, PAL, E, seg, mix, clamp, hash, mat, mesh, group, rbox, roundRect, extrude, decal, print, rr, em, cap } from "./lib.js";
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
