// This round's own things: the AI tags, Gamma's screen, the scanner, the Theme Picker, the boarding pass with its stamp, the security cap.
import { THREE, PAL, E, seg, mix, clamp, ring, mat, mesh, group, rbox, decal, print, rr, card, roundRect, extrude, em, cap as capOf, tint, drop } from "./lib.js";
import * as O from "./objects.js";
import { loud } from "./voice.js";

const at = (x, y, z = 0) => ({ x, y, z });
export const PINK = "#F1C3C7", PAINT = "#EFA3B0"; // the bubblegum theme on a slide, and the same paint when it's wet on a roller
const headH = (t, w, k) => Math.min(k, (capOf("head") * w) / em(t, "head"));

/** something printed that appears from left to right: wipe(w, h, draw).userData.to(0..1). Origin at its left edge, middle */
export function wipe(w, h, draw, ppu = 170) { const d = decal(w, h, draw, { ppu }); d.geometry.translate(w / 2, 0, 0); d.renderOrder = 4; d.userData.to = (p) => { p = clamp(p, 0.004, 1); d.visible = p > 0.005; d.scale.x = p; d.material.map.repeat.x = p; }; return d; }

// ------------------------------------------------------------------ the AI tags
/** a luggage tag that says AI on the front and has a question mark on the back. It hangs from its string: origin at the top of the loop.
 *  turn(0..1) shows the back */
export function tag(k = 1) {
  const s = new THREE.Shape(), w = 1.0, h = 0.66, c = 0.2; s.moveTo(-w / 2, -h); s.lineTo(w / 2, -h); s.lineTo(w / 2, -c); s.lineTo(w / 2 - c, 0); s.lineTo(-w / 2 + c, 0); s.lineTo(-w / 2, -c); s.closePath(); const hole = new THREE.Path(); hole.absarc(0, -0.13, 0.055, 0, Math.PI * 2, true); s.holes.push(hole);
  const m = mat.lav(), body = group(mesh(extrude(s, { depth: 0.1, bevel: 0.025, seg: 2 }), m)), side = (t, z) => { const d = decal(0.9, 0.48, (x) => print(x, t, 0.45, 0.41, 0.34, { set: "head", color: PAL.black }), { ppu: 260 }); d.position.set(0, -0.4, z); if (z < 0) d.rotation.y = Math.PI; body.add(d); }; side("AI", 0.058); side("?", -0.058);
  const loop = mesh(new THREE.TorusGeometry(0.13, 0.02, 8, 24), mat.flat(PAL.black)); body.position.y = -0.24; loop.position.y = -0.13; const g = group(group(body, loop)); g.children[0].scale.setScalar(k);
  g.userData = { turn: (p) => { body.rotation.y = Math.PI * p; }, swing: (a) => { g.children[0].rotation.z = a; } }; return g;
}

// ------------------------------------------------------------------ Gamma's screen
/** the screen everything happens on: a white window with a black edge and three thick buttons on it. Origin on the floor, the middle of
 *  the window at MID. parts = the buttons, paint(0..1) turns it pink from one corner */
export function app({ y = 3.12 } = {}) {
  const W = 6.3, H = 3.3, b = card(W, H, 0.34, (x) => { x.fillStyle = "#EFE8EC"; x.fillRect(0, 0, W, 0.52); [0, 1, 2].forEach((i) => { x.fillStyle = PAL.black; x.beginPath(); x.arc(0.4 + i * 0.32, 0.26, 0.085, 0, 7); x.fill(); }); rr(x, W / 2 - 1.1, 0.14, 2.2, 0.24, 0.12); x.fillStyle = PAL.white; x.fill(); }, { edge: 0.12, rim: 0.0001, gap: 0.0001, depth: 0.42 });
  b.position.y = y; const pink = wipe(W, H - 0.52, (x, w, h) => { x.beginPath(); x.roundRect(0, 0, w, h, [0, 0, 0.34, 0.34]); x.fillStyle = PINK; x.fill(); }); pink.position.set(-W / 2, -0.26, 0.02); b.add(pink); pink.userData.to(0);
  const legs = [-1, 1].map((q) => mesh(rbox(0.4, y - H / 2 + 0.3, 0.3, 0.06, 3), mat.black(), at(q * 2.2, (y - H / 2 + 0.1) / 2, -0.3)));
  const parts = ["GENERATE", "EDIT WITH AI", "THEMES"].map((t, i) => { const k = O.keycap(t, { w: 1.86, h: 1.12, d: 0.6 }); k.position.set((i - 1) * 2.02, -0.02, 0.28); b.add(k); return k; });
  const g = group(b, ...legs); g.userData = { W, H, MID: y, board: b, parts, legs, paint: pink.userData.to }; return g;
}
/** a thick question mark on a tile, dark until it is lit: light(0..1). Origin in the middle */
export function quest(w = 1.12) {
  const m = mat.black(), k = mesh(rbox(w, w, 0.44, 0.24, 5), m), f = [PAL.white, PAL.black].map((c) => { const d = decal(w, w, (x) => print(x, "?", w / 2, w / 2 + 0.33, 0.66, { set: "head", color: c }), { ppu: 220 }); d.position.z = 0.232; return d; }), g = group(k, ...f);
  g.userData = { light: (p) => { tint(m.color, "#3A343C", "#A083C2", p); f[0].material.opacity = 1 - p; f[1].material.opacity = p; } }; g.userData.light(0); return g;
}

// ------------------------------------------------------------------ the scanner
/** a security scanner: a tall frame with a window you look into, a belt running through it from right to left, a sign that turns, three lamps.
 *  Origin on the floor, middle of the window. The belt's top is BELT, the window reaches from there up to WIN.
 *  light(p, colour), sign(T, [[when, "ask" | "ai" | "you" | "off"], ...]), lamp(i, 0..1, "ai" | "you") */
export const BELT = 1.04, WIN = 3.96, GW = 3.9;
export function gate({ belt = 24 } = {}) {
  const g = new THREE.Group(), k = mat.black(), w = mat.white(), P = GW / 2 + 0.24, back = mat.flat("#2A252C"), top = mat.flat("#2A252C"), Z = 1.0;
  const post = (x, z) => mesh(rbox(0.5, WIN + 0.92, 0.46, 0.16, 4), k, at(x, (WIN + 0.92) / 2, z)); g.add(post(-P, Z), post(P, Z), post(-P, -Z), post(P, -Z));
  g.add(mesh(rbox(GW + 1.1, 0.34, 2.6, 0.15, 4), w, at(0, WIN + 1.0, 0)), mesh(new THREE.PlaneGeometry(GW + 0.3, WIN - BELT + 0.5), back, at(0, (WIN + BELT) / 2, -Z - 0.05)), mesh(rbox(GW + 1.3, 0.3, 2.9, 0.13, 4), w, at(0, 0.15, 0)));
  if (belt) { g.add(mesh(rbox(belt, 0.5, 1.72, 0.24, 5), k, at(0, BELT - 0.25, 0)), mesh(rbox(belt - 0.3, 0.09, 0.05, 0.02, 2), w, at(0, BELT - 0.25, 0.87))); for (let i = -4; i <= 4; i += 1) if (Math.abs(i) > 1) g.add(mesh(rbox(0.34, BELT - 0.4, 1.1, 0.08, 3), k, at(i * 2.4, (BELT - 0.4) / 2, 0))); }
  const base = mesh(rbox(GW + 0.2, 0.56, 1.5, 0.06, 3), k, at(0, 0.5, 0)); g.add(base);
  // the light: a tube round the window, a beam from above, a bright patch on the belt
  const tube = mat.flat("#4A434C"), F = Z + 0.24, T = 0.07; g.add(mesh(new THREE.BoxGeometry(T, WIN - BELT, T), tube, at(-GW / 2 - 0.0, (WIN + BELT) / 2, F)), mesh(new THREE.BoxGeometry(T, WIN - BELT, T), tube, at(GW / 2 + 0.0, (WIN + BELT) / 2, F)), mesh(new THREE.BoxGeometry(GW + T, T, T), tube, at(0, WIN, F)));
  const cone = new THREE.Shape(); cone.moveTo(-0.95, 0); cone.lineTo(0.95, 0); cone.lineTo(1.78, BELT - WIN); cone.lineTo(-1.78, BELT - WIN); cone.closePath(); const beam = mat.flat(PAL.white, { transparent: true, opacity: 0, depthWrite: false }), bm = mesh(new THREE.ShapeGeometry(cone), beam, at(0, WIN, -Z + 0.05)); g.add(bm);
  const patch = mat.flat(PAL.white, { transparent: true, opacity: 0, depthWrite: false }), pm = mesh(new THREE.PlaneGeometry(GW - 0.2, 1.5), patch, at(0, BELT + 0.012, 0)); pm.rotation.x = -Math.PI / 2; g.add(pm);
  // the sign: a square bar that turns a quarter for every new answer
  const SW = GW + 0.02, SH = 0.8, bar = group(mesh(rbox(SW, SH, SH, 0.07, 3), k)), INK = { off: ["", PAL.black, PAL.white], ask: ["WHO DID THE WORK?", PAL.white, PAL.black], ai: ["THE AI DID", "#B79CD6", PAL.black], you: ["YOU DID", PAL.brick, PAL.white] }, faces = [0, 1, 2, 3].map((q) => { const f = group(); f.rotation.x = (-Math.PI / 2) * q; bar.add(f); const S = {}; Object.entries(INK).forEach(([n, [t, bg, ink]]) => { const c = headH(t || "A", SW - 0.5, 0.4), d = decal(SW - 0.12, SH - 0.12, (x, a, b) => { rr(x, 0, 0, a, b, 0.1); x.fillStyle = bg; x.fill(); if (t) print(x, t, a / 2, b / 2 + c / 2, c, { set: "head", color: ink }); }, { ppu: 200 }); d.position.z = SH / 2 + 0.012; f.add(d); S[n] = d; }); return S; }); bar.position.set(0, WIN + 0.43, 0.86); g.add(bar);
  // three lamps on the roof
  const lamps = [-1.5, -0.65, 0.2].map((x) => { const m = mat.flat("#6B626C"), b = mesh(new THREE.SphereGeometry(0.27, 28, 20), m, at(x, WIN + 1.42, 0.7)), rim = mesh(new THREE.CylinderGeometry(0.31, 0.36, 0.22, 32), k, at(x, WIN + 1.2, 0.7)), edge = mesh(new THREE.SphereGeometry(0.31, 28, 20), mat.flat(PAL.black, { side: THREE.BackSide }), at(x, WIN + 1.42, 0.7)), glow = decal(2, 2, (c) => { const q = c.createRadialGradient(1, 1, 0.15, 1, 1, 1); q.addColorStop(0, "rgba(255,255,255,.95)"); q.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = q; c.fillRect(0, 0, 2, 2); }); glow.position.set(x, WIN + 1.42, 0.35); g.add(b, rim, edge, glow); return { b, m, edge, glow, y: WIN + 1.42 }; });
  g.userData = { lamps, bar, ROOF: WIN + 1.17,
    light(p, color) { const c = { ai: "#B697DA", you: "#FFFFFF" }[color] || "#FFFFFF"; tint(back.color, "#2A252C", color === "ai" ? "#9F80C4" : "#F3ECE8", p); tint(tube.color, "#4A434C", c, p); beam.color.set(color === "ai" ? "#D9C6F0" : "#FFFFFF"); patch.color.set(c); beam.opacity = 0.5 * p; patch.opacity = 0.45 * p; },
    sign(t, list) { let n = 0; list.forEach(([a], i) => { if (t >= a) n = i; }); const p = n ? E.back(1.5)(clamp((t - list[n][0]) / 0.32)) : 1, c = n ? n - 1 + p : 0; bar.rotation.x = (Math.PI / 2) * c; const near = Math.round(c); faces.forEach((S, q) => { let i = near + (((q - near) % 4) + 4) % 4; if (i > near + 1) i -= 4; const now = list[clamp(i, 0, list.length - 1)][1]; Object.entries(S).forEach(([k2, d]) => { d.visible = k2 === now; }); }); },
    lamp(i, p, color) { const l = lamps[i]; tint(l.m.color, "#6B626C", color === "ai" ? "#C3A5E6" : "#FFFFFF", p); l.glow.material.color.set(color === "ai" ? "#C3A5E6" : "#FFFFFF"); l.glow.material.opacity = 0.9 * p; l.glow.scale.setScalar(0.4 + 0.5 * p); } };
  g.userData.light(0); return g;
}
/** what rides through: a plank with its name, and a slide standing on it. GENERATE: write(0..1) lets the outline come. Origin at the bottom */
export function generated() {
  const p = O.plank("GENERATE", { w: 3.1, h: 0.66, d: 1.15, m: mat.white(), ink: PAL.black }), w = 2.95, h = 1.72, c = card(w, h, 0.14, null, { edge: 0.06, rim: 0.0001, gap: 0.0001, depth: 0.14 }); c.position.y = 0.66 + h / 2 + 0.07;
  const t = wipe(w - 0.4, 0.36, (x) => print(x, "AI IN DESIGN", 0.02, 0.29, 0.25, { set: "head", align: "left", color: PAL.black }), 220), rows = [[2.0], [1.6], [2.2]].map(([l], i) => { const r = wipe(l + 0.32, 0.2, (x) => { x.fillStyle = "#A98CC7"; x.beginPath(); x.arc(0.1, 0.1, 0.09, 0, 7); x.fill(); rr(x, 0.3, 0.02, l, 0.16, 0.08); x.fillStyle = "#1D191E"; x.fill(); }, 220); r.position.set(-w / 2 + 0.24, 0.2 - i * 0.33, 0.02); return r; }); t.position.set(-w / 2 + 0.22, 0.54, 0.02); c.add(t, ...rows);
  const pen = mesh(rbox(0.13, 0.36, 0.13, 0.06, 3), mat.lav()); c.add(pen); const all = [t, ...rows], len = [2.1, 2.3, 1.9, 2.5], sum = len.reduce((a, b) => a + b);
  const g = group(p, c); g.userData = { write(u) { let left = u * sum, row = 0; all.forEach((r, i) => { const v = clamp(left / len[i]); left -= len[i]; r.userData.to(v); if (v > 0) row = i; }); const r = all[row], v = r.scale.x; pen.visible = u > 0.001 && u < 1; pen.position.set(r.position.x + r.userData.w * v * (row ? 1 : 0.86) + 0.08, r.position.y, 0.13); } }; g.userData.write(0); return g;
}
/** EDIT WITH AI: three slides on the plank, and only the one in front turns over: turn(0..1). Origin at the bottom */
export function edited() {
  const p = O.plank("EDIT WITH AI", { w: 3.3, h: 0.66, d: 1.25, m: mat.white(), ink: PAL.black }), behind = [["photo", -0.72, 0.42, 0.07], ["chart", 0.72, 0.42, -0.07]].map(([k, x, y, r], i) => { const s = O.slide(k, { w: 1.75, thin: 0.8 }); s.position.set(x, 0.66 + 0.6 + y + 0.3, -0.38 - 0.1 * i); s.rotation.z = r; return s; });
  const a = O.slide("bullets", { w: 2.3 }), b = O.slide("diagram", { w: 2.3 }), y = 0.66 + 0.75; b.rotation.y = Math.PI; b.position.z = -0.16; const mid = group(a, b); mid.position.set(0, y, 0.34);
  const g = group(p, ...behind, mid); g.userData = { turn(u) { mid.rotation.y = Math.PI * u; mid.position.y = y + 0.28 * Math.sin(Math.PI * u); a.visible = u < 0.5; b.visible = u >= 0.5; mid.position.z = 0.34 + 0.16 * u; } }; g.userData.turn(0); return g;
}

// ------------------------------------------------------------------ the Theme Picker
/** our own small paint roller, with a palette in one hand. About 2.2 high and 1.9 wide, origin on the floor.
 *  roll(angle) turns the sleeve, wave(0..1) lifts the free hand, tilt(angle) leans its head, talk(T) */
export function picker(k = 1) {
  const pink = mat.solid(PAINT, { roughness: 0.5 }), white = mat.white(), black = mat.black(), tube = (pts, r) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q)), false, "catmullrom", 0.35), 48, r, 10, false), black), b = new THREE.Group();
  // a stubby handle on two feet
  const hp = [[0.0001, 0], [0.2, 0.01], [0.31, 0.08], [0.33, 0.24], [0.27, 0.5], [0.25, 0.72], [0.2, 0.84], [0.0001, 0.86]].map((q) => new THREE.Vector2(...q)); const handle = mesh(new THREE.LatheGeometry(new THREE.SplineCurve(hp).getPoints(40).map((v) => new THREE.Vector2(Math.max(0.0001, v.x), v.y)), 36), white, at(0, 0.12, 0)); b.add(handle, mesh(new THREE.CylinderGeometry(0.17, 0.225, 0.16, 28), black, at(0, 0.98, 0)));
  [-0.17, 0.17].forEach((x) => { const f = mesh(new THREE.SphereGeometry(0.16, 20, 14), black, at(x, 0.09, 0.1)); f.scale.set(1, 0.65, 1.35); b.add(f); });
  // the head: the wire, and the fluffy sleeve on it, wet with paint
  const head = new THREE.Group(); head.position.y = 1.02; b.add(head); head.add(tube([[0, 0, 0], [0, 0.16, 0], [0.12, 0.2, 0], [0.88, 0.2, 0], [0.98, 0.28, 0], [0.98, 0.66, 0], [0.9, 0.74, 0], [0.6, 0.74, 0]], 0.062));
  const R = 0.47, L = 1.52, prof = [new THREE.Vector2(0.0001, -L / 2)], n = 8, r = 0.2; for (let i = 0; i <= n; i += 1) { const a = -Math.PI / 2 + (Math.PI / 2) * (i / n); prof.push(new THREE.Vector2(R - r + r * Math.cos(a), -L / 2 + r + r * Math.sin(a))); } for (let i = 0; i <= n; i += 1) { const a = (Math.PI / 2) * (i / n); prof.push(new THREE.Vector2(R - r + r * Math.cos(a), L / 2 - r + r * Math.sin(a))); } prof.push(new THREE.Vector2(0.0001, L / 2));
  const sleeve = new THREE.Group(), fluff = mesh(new THREE.LatheGeometry(prof, 48), white), coat = mesh(new THREE.CylinderGeometry(R + 0.022, R + 0.022, L - 0.52, 48), pink); [fluff, coat].forEach((m) => { m.rotation.z = Math.PI / 2; }); sleeve.add(fluff, coat);
  [-1, 1].forEach((q) => { const rim = mesh(new THREE.TorusGeometry(R - 0.008, 0.035, 10, 44), pink, at(q * (L / 2 - 0.26), 0, 0)); rim.rotation.y = Math.PI / 2; const hub = mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.05, 24), black, at(q * (L / 2 + 0.005), 0, 0)); hub.rotation.z = Math.PI / 2; sleeve.add(rim, hub); });
  for (let i = 0; i < 14; i += 1) { const a = i * 2.4, x = -0.42 + 0.84 * ((i * 0.618) % 1), d = mesh(new THREE.SphereGeometry(0.05 + 0.03 * ((i * 0.37) % 1), 12, 8), pink, at(x, Math.sin(a) * (R + 0.01), Math.cos(a) * (R + 0.01))); d.scale.y = 0.8; sleeve.add(d); }
  sleeve.position.set(-0.05, 0.74, 0); head.add(sleeve);
  // the palette on one arm, a small white hand on the other
  const arm = new THREE.Group(); arm.position.set(-0.2, 0.68, 0.08); b.add(arm); arm.add(tube([[0, 0, 0], [-0.16, -0.03, 0.08], [-0.3, 0.02, 0.18]], 0.045));
  const ps = new THREE.Shape(); ps.moveTo(-0.5, -0.04); ps.bezierCurveTo(-0.5, 0.36, 0.48, 0.42, 0.5, 0.05); ps.bezierCurveTo(0.51, -0.12, 0.28, -0.08, 0.22, -0.18); ps.bezierCurveTo(0.14, -0.34, -0.5, -0.4, -0.5, -0.04); const pal = group(mesh(extrude(ps, { depth: 0.09, bevel: 0.025, seg: 2, curve: 20 }), white)); [[-0.33, 0.0, "#1D191E"], [-0.17, 0.16, "#A083C2"], [0.07, 0.2, PAINT], [0.3, 0.12, "#A5443D"]].forEach(([x, y, c]) => { const d = mesh(new THREE.SphereGeometry(0.085, 18, 12), mat.solid(c), at(x, y, 0.045)); d.scale.z = 0.5; pal.add(d); }); pal.position.set(-0.46, 0.06, 0.26); pal.rotation.set(-0.15, 0.12, 0.12); pal.scale.setScalar(1.08); arm.add(pal);
  const hand = new THREE.Group(); hand.position.set(0.2, 0.68, 0.08); b.add(hand); hand.add(tube([[0, 0, 0], [0.18, -0.04, 0.05], [0.36, 0.02, 0.08]], 0.045), mesh(new THREE.SphereGeometry(0.105, 20, 14), white, at(0.42, 0.04, 0.09)));
  const g = group(b); b.scale.setScalar(k); g.userData = { body: b, head, H: 2.25 * k, SLEEVE: 1.76 * k, roll: (a) => { sleeve.rotation.x = a; }, tilt: (a) => { head.rotation.z = a; }, wave: (p, T = 0) => { hand.rotation.z = p * (0.95 + 0.38 * Math.sin(T * 13)); }, talk(T, q = 1) { const v = loud("theme", T); b.scale.set(k * (1 + 0.04 * v * q), k * (1 + 0.1 * v * q), k); sleeve.rotation.x = 0.5 * Math.sin(T * 2) + 0.3 * v; return v; } }; g.userData.wave(-0.4); return g;
}

// ------------------------------------------------------------------ the security cap, for our own Old Computer only
/** a peaked cap. Origin where it sits, in the middle. About 3 wide */
export function secCap() {
  const k = mat.black(), P = [[0.0001, 1.2], [0.8, 1.19], [1.4, 1.1], [1.62, 0.93], [1.55, 0.74], [1.22, 0.5], [1.16, 0.44], [0.0001, 0.44]].map((p) => new THREE.Vector2(...p)), crown = mesh(new THREE.LatheGeometry(new THREE.SplineCurve(P.slice(0, 6)).getPoints(36).map((v) => new THREE.Vector2(Math.max(0.0001, v.x), v.y)).concat(P.slice(6)), 56), mat.white({ side: THREE.DoubleSide })), band = mesh(new THREE.CylinderGeometry(1.24, 1.28, 0.5, 56), mat.lav(), at(0, 0.25, 0)); crown.scale.z = 0.82; band.scale.z = 0.82;
  const v = new THREE.Shape(); v.absarc(0, 0, 1.36, Math.PI * 1.12, Math.PI * 1.88, false); v.absarc(0, 0.62, 1.36, Math.PI * 1.77, Math.PI * 1.23, true); v.closePath(); const visor = mesh(extrude(v, { depth: 0.09, bevel: 0.03, seg: 2, curve: 24 }), k); visor.rotation.x = Math.PI / 2 - 0.36; visor.rotation.order = "XYZ"; visor.position.set(0, 0.1, 0.02); visor.scale.y = -1.0; visor.scale.y = 1.18;
  const badge = decal(0.62, 0.62, (x) => { x.fillStyle = PAL.black; x.strokeStyle = PAL.black; x.lineWidth = 0.045; x.beginPath(); x.moveTo(0.31, 0.05); x.lineTo(0.56, 0.14); x.quadraticCurveTo(0.56, 0.45, 0.31, 0.58); x.quadraticCurveTo(0.06, 0.45, 0.06, 0.14); x.closePath(); x.fill(); x.stroke(); }, { ppu: 260 }); badge.position.set(0, 0.74, 1.36); badge.rotation.x = 0.3; crown.rotation.x = -0.1; badge.scale.setScalar(1.15);
  return group(crown, band, visor, badge);
}
/** Old Computer on duty: with its cap on. wear(T, t) = it drops onto its head at t */
export function guard(screens = {}, { on = true } = {}) {
  const pc = O.computer(screens), c = secCap(); c.scale.setScalar(1.12); pc.userData.mon.add(c); pc.userData.cap = c; c.position.set(0, 1.3, 0.1); c.rotation.z = -0.07; c.visible = on;
  pc.userData.wear = (T, t) => { const d = drop(T, t, 5, { fall: 0.26, bounce: 0.12 }); c.visible = T > t - 0.26; c.position.y = 1.3 + d.y; c.scale.set(1.12 * (1 - 0.5 * d.s), 1.12 * (1 + d.s), 1.12 * (1 - 0.5 * d.s)); }; return pc;
}
/** the heart on its screen, in square dots like it's 1985 */
export const heart = (x, w, h) => { const M = ["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"], s = 0.215, X = (w - 7 * s) / 2, Y = (h - 6 * s) / 2; rr(x, 0, 0, w, h, 0.12); x.fillStyle = PAL.black; x.fill(); x.fillStyle = PAINT; M.forEach((r, j) => [...r].forEach((c, i) => { if (+c) x.fillRect(X + i * s, Y + j * s, s - 0.025, s - 0.025); })); };

// ------------------------------------------------------------------ the boarding pass
export const PASS = { W: 7.0, H: 4.5, ROW: [1.72, 2.68, 3.64] };
/** a boarding pass as big as a car. mark(i, on) puts step i on it. Lies in the xy plane, origin in the middle */
export function pass() {
  const { W, H, ROW } = PASS, CX = 0.62, b = card(W, H, 0.3, (x) => { x.fillStyle = PAL.black; x.fillRect(0, 0, W, 0.98); print(x, "BOARDING PASS", 0.42, 0.68, 0.36, { set: "head", align: "left" }); print(x, "ANY APP", W - 0.42, 0.65, 0.24, { align: "right", track: 0.04, color: "#C9AEE8" });
    ROW.forEach((y) => { x.lineWidth = 0.035; x.strokeStyle = "#CDBBA6"; x.setLineDash([0.13, 0.1]); rr(x, 0.32, y - 0.4, W - 0.64, 0.8, 0.14); x.stroke(); x.setLineDash([]); }); }, { edge: 0.12, rim: 0.0001, gap: 0.0001, depth: 0.2, ppu: 150 });
  const pic = [(x, X, y) => { rr(x, X - 0.42, y - 0.24, 0.84, 0.48, 0.06); x.fillStyle = PAL.white; x.fill(); rr(x, X - 0.33, y - 0.13, 0.34, 0.09, 0.04); x.fillStyle = PAL.black; x.fill(); rr(x, X - 0.33, y + 0.04, 0.26, 0.07, 0.03); x.fill(); x.fillStyle = PAL.lav; x.fillRect(X + 0.08, y - 0.15, 0.25, 0.3); }, (x, X, y) => { [0, 1, 2].forEach((i) => { rr(x, X - 0.5 + i * 0.35, y - 0.15, 0.3, 0.3, 0.07); x.fillStyle = PAL.white; x.fill(); }); }, (x, X, y) => { [0, 1, 2].forEach((i) => { rr(x, X - 0.5 + i * 0.35, y - 0.15, 0.3, 0.3, 0.07); x.fillStyle = i < 2 ? "#6E4C93" : PAL.white; x.fill(); }); }];
  const marks = ["SERVICE", "FEATURES", "WHERE THE AI WORKS"].map((t, i) => { const w = W - 0.6, h = 0.86, bg = [PAL.black, PAL.black, "#B79CD6"][i], ink = i === 2 ? PAL.black : PAL.white, d = decal(w, h, (x) => { rr(x, 0, 0.02, w, h - 0.04, 0.16); x.fillStyle = bg; x.fill(); x.fillStyle = ink; x.beginPath(); x.arc(CX - 0.1, h / 2, 0.29, 0, 7); x.fill(); print(x, String(i + 1), CX - 0.1, h / 2 + 0.155, 0.31, { set: "head", color: bg }); print(x, t, 1.0, h / 2 + 0.15, i === 2 ? 0.245 : 0.31, { set: "head", align: "left", color: ink }); pic[i](x, w - 0.72, h / 2); }, { ppu: 170 }); d.position.set(0, H / 2 - ROW[i], 0.02 + i * 0.004); d.renderOrder = 4 + i; b.add(d); d.visible = false; return d; });
  const nums = ROW.map((y, i) => { const d = decal(0.66, 0.66, (x) => { x.lineWidth = 0.04; x.strokeStyle = PAL.black; x.beginPath(); x.arc(0.33, 0.33, 0.29, 0, 7); x.stroke(); print(x, String(i + 1), 0.33, 0.485, 0.31, { set: "head", color: PAL.black }); }, { ppu: 200 }); d.position.set(-W / 2 + 0.3 + CX - 0.1, H / 2 - y, 0.018); d.renderOrder = 3; b.add(d); return d; });
  b.userData.marks = marks; b.userData.nums = nums; return b;
}
/** the stamp that does it. It points down, origin on its rubber */
export function stamper() {
  const k = mat.black(), P = [[0.0001, 0.62], [0.42, 0.62], [0.3, 0.8], [0.2, 1.15], [0.26, 1.5], [0.46, 1.85], [0.46, 2.15], [0.26, 2.38], [0.0001, 2.42]].map((p) => new THREE.Vector2(...p));
  return group(mesh(rbox(3.0, 0.16, 0.9, 0.05, 2), mat.lav(), at(0, 0.08, 0)), mesh(rbox(3.15, 0.5, 1.05, 0.16, 4), k, at(0, 0.4, 0)), mesh(new THREE.LatheGeometry(new THREE.SplineCurve(P).getPoints(44).map((v) => new THREE.Vector2(Math.max(0.0001, v.x), v.y)), 40), mat.white()));
}
/** the small one in your hand. Origin at the bottom */
export function ticket() { const w = 1.5, h = 0.92, c = card(w, h, 0.1, (x) => { x.fillStyle = PAL.black; x.fillRect(0, 0, w, 0.34); print(x, "BOARDING", 0.12, 0.24, 0.13, { set: "head", align: "left" }); print(x, "YOU", 0.12, 0.72, 0.25, { set: "head", align: "left", color: PAL.brick }); x.fillStyle = PAL.black; [0, 0.07, 0.17, 0.22, 0.33, 0.38].forEach((d, i) => x.fillRect(0.95 + d, 0.45, i % 2 ? 0.07 : 0.035, 0.34)); }, { edge: 0.06, rim: 0.0001, gap: 0.0001, depth: 0.08, ppu: 220 }); c.position.y = h / 2; return group(c); }
