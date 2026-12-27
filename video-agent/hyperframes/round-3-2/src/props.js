// The things made for this round: the switch, the boxes, the sign, PowerPoint's panels, the light on the floor, the chair and the desk.
import { THREE, PAL, E, seg, mix, clamp, mat, mesh, group, rbox, text3, decal, print, rr, card, em, cap, tint, size } from "./lib.js";
import * as O from "./objects.js";

const at = (x, y, z = 0) => ({ x, y, z }), GREY = "#CFC4C9";
/** the wall switch, five times as tall as you. set(v): 0 = OFF, lever up; 1 = ON, lever down. knob(v) = where its end is. Origin on the floor */
export const SW = { w: 3.1, h: 4.55, y: 2.2, reach: 1.75, tilt: 0.62 };
export function wallSwitch() {
  const { w, h, y, reach, tilt } = SW, g = new THREE.Group(), skin = mat.black(), knob = mat.white(), z = 0.3;
  g.add(mesh(rbox(w, h, 0.6, 0.3, 6), mat.white(), at(0, h / 2, 0)), mesh(rbox(w - 0.36, h - 0.36, 0.1, 0.2, 4), mat.white(), at(0, h / 2, 0.29)), mesh(rbox(1.24, 2.3, 0.12, 0.3, 5), mat.black(), at(0, y, z + 0.03)));
  [-1, 1].forEach((s) => { const sc = mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.08, 24), mat.solid("#B9AEB4"), at(s * 1.08, y, z + 0.06)), slot = mesh(rbox(0.19, 0.04, 0.02, 0.008, 1), mat.flat(PAL.black), at(s * 1.08, y, z + 0.105)); sc.rotation.x = Math.PI / 2; slot.rotation.z = 0.5 * s; g.add(sc, slot); });
  const word = (t, yy) => { const m = mat.black(), o = text3(t, m, { size: 0.46, depth: 0.12, bevel: 0.02, track: 0.05 }); o.position.set(0, yy, z + 0.1); g.add(o); return m; }, off = word("OFF", 3.98), on = word("ON", 0.46);
  const lever = group(mesh(new THREE.CylinderGeometry(0.3, 0.36, reach, 32).rotateX(Math.PI / 2), skin, at(0, 0, reach / 2)), mesh(new THREE.SphereGeometry(0.47, 32, 20), skin, at(0, 0, reach)), mesh(new THREE.TorusGeometry(0.335, 0.07, 10, 32), knob, at(0, 0, reach * 0.62))); lever.position.set(0, y, z); g.add(lever);
  g.userData = { set(v) { lever.rotation.x = mix(-tilt, tilt, v); const p = clamp(v); tint(skin.color, "#1D191E", "#A083C2", p); tint(off.color, "#1D191E", GREY, p); tint(on.color, GREY, "#1D191E", p); }, knob(v) { const a = mix(-tilt, tilt, v); return [0, y - Math.sin(a) * reach, z + Math.cos(a) * reach]; } };
  g.userData.set(0); return g;
}
/** how far the lever is, with the hard stop and a small bounce: flips = [[second, to 0 or 1], ...] */
export const lever = (T, flips, start = 0) => { let v = start; flips.forEach(([t, to]) => { const x = T - t; if (x > -0.1) { const from = 1 - to; v = x < 0 ? mix(from, to, E.in3((x + 0.1) / 0.1)) : to + (to ? -1 : 1) * 0.1 * Math.exp(-11 * x) * Math.abs(Math.sin(17 * x)); } }); return v; };

/** text that writes itself from the left: set(0 to 1) */
export function typed(t, s, { color = PAL.black, left = 0, max = 99 } = {}) {
  const k = Math.min(s, (cap("head") * max) / em(t, "head")), W = em(t, "head") * (k / cap("head")) + 0.04, d = decal(W, k * 1.6, (x) => print(x, t, 0.02, k * 1.3, k, { set: "head", align: "left", color }), { ppu: 260 }); d.geometry.translate(W / 2, 0, 0); d.position.x = left;
  d.userData.set = (p) => { d.visible = p > 0.01; d.scale.x = Math.max(0.01, p); d.material.map.repeat.x = Math.max(0.01, p); }; return d;
}
/** the inside of a box: four walls that run back to a smaller, dark end, each in its own shade, so it reads as a hole and not as a screen */
function hollow(w, h, d) {
  const g = new THREE.Group(), a = [[-1, -1], [1, -1], [1, 1], [-1, 1]], f = (k, z) => a.map(([x, y]) => [(x * w * k) / 2, (y * h * k) / 2, z]), F = f(1, d / 2 - 0.01), B = f(0.62, -d / 2 + 0.04);
  const quad = (p, c) => { const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute([p[0], p[1], p[2], p[0], p[2], p[3]].flat(), 3)); g.add(new THREE.Mesh(q, mat.flat(c, { side: THREE.DoubleSide }))); };
  ["#A79CA4", "#6E636C", "#4A414A", "#857A82"].forEach((c, i) => { const j = (i + 1) % 4; quad([F[i], F[j], B[j], B[i]], c); }); quad(B, "#1D191E"); return g;
}
/** an empty box on its side, its mouth to the lens. gape(0 shut to 1 wide open); fill(heading 0..1, points 0..1, out 0..1 = how far the card leans out). Origin in the middle */
export const BOX = { w: 1.42, h: 1.2, d: 0.8 };
export function emptyBox(heading = "", { w = BOX.w, h = BOX.h, d = BOX.d, lens = [0.9, 0.7, 0.8], flap = 0.34 } = {}) {
  const g = new THREE.Group(), out = mat.white(), th = 0.07, inside = hollow(w - th, h - th, d); g.add(inside);
  [[0, h / 2, w, th], [0, -h / 2, w, th], [-w / 2, 0, th, h], [w / 2, 0, th, h]].forEach(([x, y, a, b]) => g.add(mesh(rbox(a + (b === th ? th : 0), b, d, 0.03, 2), out, at(x, y, 0)))); g.add(mesh(new THREE.PlaneGeometry(w, h), mat.flat(PAL.black), at(0, 0, -d / 2 - 0.01)));
  const flaps = [[0, h / 2, 0], [0, -h / 2, Math.PI], [-w / 2, 0, Math.PI / 2], [w / 2, 0, -Math.PI / 2]].map(([x, y, r], i) => { const p = new THREE.Group(), q = group(mesh(rbox((i < 2 ? w : h) - 0.06, 0.05, flap, 0.02, 2), out, at(0, 0, flap / 2))); p.position.set(x, y, d / 2); p.rotation.z = r; p.add(q); g.add(p); return q; });
  let pg, hd, bars = []; if (heading) { pg = group(mesh(rbox(w - 0.16, h - 0.16, 0.06, 0.06, 3), mat.flat(PAL.white))); hd = typed(heading, 0.155, { left: -w / 2 + 0.2, max: w - 0.42 }); hd.position.y = h / 2 - 0.34; hd.position.z = 0.04; pg.add(hd); bars = [0, 1, 2].map((i) => { const L = (w - 0.6) * lens[i], b = mesh(new THREE.PlaneGeometry(L, 0.085).translate(L / 2, 0, 0), mat.flat("#A98CC7"), at(-w / 2 + 0.2, h / 2 - 0.55 - i * 0.16, 0.04)); pg.add(b); return b; }); g.add(pg); }
  g.userData = { page: pg, skin: out,
    gape(a) { const t = mix(1.5, -0.95, a); flaps.forEach((q) => { q.rotation.x = t; }); },
    fill(a, b, o = 0) { if (!pg) return; pg.visible = a > 0.003; pg.position.z = mix(-d / 2 + 0.12, d / 2 - 0.02, E.out3(clamp(a * 2.2))) + 0.5 * o; hd.userData.set(clamp(a * 1.5 - 0.3)); bars.forEach((m, i) => { const p = clamp(b * 1.8 - i * 0.4); m.visible = p > 0.01; m.scale.x = Math.max(0.01, p); }); } };
  g.userData.gape(0.8); g.userData.fill(0, 0); return g;
}
/** the sign that never changes: a black board, white letters, on two posts. y = how high its middle is, legs = where the posts stand. Origin on the floor */
export function sign(t, { w = 5.2, h = 0.92, y = 4.4, legs = w / 2 - 0.5 } = {}) {
  const k = Math.min(h * 0.5, (cap("head") * (w - 0.8)) / em(t, "head")), b = group(mesh(rbox(w, h, 0.34, 0.14, 5), mat.black()), decal(w - 0.12, h - 0.12, (x, a, c) => { x.strokeStyle = PAL.white; x.lineWidth = 0.035; rr(x, 0.05, 0.05, a - 0.1, c - 0.1, 0.1); x.stroke(); print(x, t, a / 2, c / 2 + k / 2, k, { set: "head", color: PAL.white, track: 0.03 }); }, { ppu: 190 })); b.children[1].position.z = 0.185; b.position.y = y;
  const g = group(b, ...[-1, 1].flatMap((s) => [mesh(rbox(0.2, y, 0.2, 0.06, 3), mat.black(), at(s * legs, y / 2, -0.1)), mesh(rbox(0.7, 0.16, 0.7, 0.07, 3), mat.black(), at(s * legs, 0.08, -0.1))])); g.userData = { board: b, w, h }; return g;
}
/** a pale pool of light on the floor. run(p 0..1, strength) */
export function pool(R, color = PAL.lav) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(R, 96), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, uniforms: { c: { value: new THREE.Color(color) }, p: { value: 0 }, o: { value: 0 } },
    vertexShader: "varying vec2 q; void main(){ q = position.xy / " + R.toFixed(2) + "; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: "uniform vec3 c; uniform float p, o; varying vec2 q; void main(){ float r = length(q); float a = (1.0 - smoothstep(p * 0.72, p, r)) * (1.0 - smoothstep(0.55, 1.0, r)); gl_FragColor = vec4(c, a * o); \n#include <colorspace_fragment>\n }" }));
  m.rotation.x = -Math.PI / 2; m.position.y = 0.006; m.userData = { run(p, o = 0.5) { m.visible = p > 0.01 && o > 0.005; m.material.uniforms.p.value = Math.max(0.01, p); m.material.uniforms.o.value = o; }, color(c) { m.material.uniforms.c.value.set(c); } }; return m;
}
/** a black cord on the floor in which lavender light can run: run(from 0..1, to 0..1) */
export function lightCord(points, r = 0.085) {
  const s = 220, sides = 7, c = O.cord(points, { r, seg: s }), l = O.cord(points, { r: r * 1.75, seg: s, color: PAL.lav }), g = group(c, l); l.position.y = 0.012;
  g.userData = { curve: c.userData.curve, run(a, b) { const i = Math.floor(s * clamp(a)), n = Math.floor(s * clamp(b)) - i; l.visible = n > 0; l.geometry.setDrawRange(i * sides * 6, Math.max(0, n) * sides * 6); } }; return g;
}
/** a slider with a knob. set(0..1) */
function slider(w, ink = mat.black()) { const k = mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.2, 24).rotateX(Math.PI / 2), ink, at(0, 0, 0.12)), ring = mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.12, 24).rotateX(Math.PI / 2), mat.white(), at(0, 0, 0.09)), g = group(mesh(rbox(w, 0.09, 0.06, 0.03, 2), mat.black(), at(0, 0, 0.03)), ring, k); g.userData.set = (p) => { k.position.x = ring.position.x = (p - 0.5) * (w - 0.3); }; return g; }
/** one of PowerPoint's walls of options, our own drawing: FONT, BACKGROUND, ALIGN, TEMPLATES. Origin in the middle. play(T) = everything on it fidgets */
export function panel(kind, w, h) {
  const bar = 0.46, g = card(w, h, 0.16, (x, a) => { x.fillStyle = PAL.black; x.fillRect(0, 0, a, bar); print(x, kind, 0.2, bar / 2 + 0.1, 0.2, { set: "head", align: "left", color: PAL.white }); if (kind.length < 8) [0, 1, 2].forEach((i) => { x.fillStyle = PAL.white; x.beginPath(); x.arc(a - 0.2 - i * 0.14, bar / 2, 0.04, 0, 7); x.fill(); }); }, { edge: 0.07, rim: 0.0001, gap: 0.0001, depth: 0.22 }), top = h / 2 - bar, moves = [], add = (o, x, y, z = 0.02) => { o.position.set(x, y, z); g.add(o); return o; }, key = (t, x, y, W, H, m) => { const k = O.keycap(t, { w: W, h: H, d: 0.24, m: m || mat.white(), ink: m ? PAL.white : PAL.black }); add(k, x, y, 0.08); return k; };
  const slide = (y, ph, ink) => { const s = add(slider(w - 0.5, ink), 0, y); moves.push((T) => s.userData.set(0.5 + 0.42 * Math.sin(T * 2.3 + ph))); };
  if (kind === "FONT") { ["Aa", "Aa", "Aa"].forEach((t, i) => { const k = key(t, (i - 1) * (w - 0.4) / 3, top - 0.48, (w - 0.7) / 3, 0.62, i === 1 ? mat.black() : null); moves.push((T) => { k.position.z = 0.08 - 0.07 * Math.max(0, Math.sin(T * 5 + i * 2)); }); }); slide(top - 1.05, 0, mat.brick()); slide(top - 1.42, 2); slide(top - 1.79, 4); }
  if (kind === "BACKGROUND") { const C = ["#FFFFFF", "#1D191E", "#A083C2", "#A5443D", "#E3CDB2", "#8E8580", "#D9C9E8", "#5B4A6B"]; C.forEach((c, i) => { const s = (w - 0.5) / 4, b = add(mesh(rbox(s - 0.1, 0.52, 0.2, 0.09, 3), mat.solid(c)), (i % 4 - 1.5) * s, top - 0.4 - Math.floor(i / 4) * 0.62, 0.1); if (!i) add(mesh(rbox(s - 0.04, 0.58, 0.05, 0.1, 3), mat.black()), b.position.x, b.position.y, 0.02); moves.push((T) => { b.position.z = 0.1 + 0.1 * Math.max(0, Math.sin(T * 4 - i * 0.8)); }); }); slide(top - 1.6, 1, mat.brick()); }
  if (kind === "ALIGN") { for (let i = 0; i < 6; i += 1) { const s = (w - 0.4) / 3, b = group(mesh(rbox(s - 0.1, 0.6, 0.2, 0.09, 3), i === 1 ? mat.black() : mat.white()), decal(s - 0.2, 0.46, (x, a, c) => { [1, 0.6, 0.85].forEach((l, j) => { const L = (a - 0.12) * l, o = i % 3; x.fillStyle = i === 1 ? PAL.white : PAL.black; rr(x, o === 0 ? 0.06 : o === 1 ? (a - L) / 2 : a - 0.06 - L, 0.07 + j * 0.13 + (i > 2 ? 0.02 * j : 0), L, 0.065, 0.03); x.fill(); }); }, { ppu: 200 })); b.children[1].position.z = 0.112; add(b, (i % 3 - 1) * s, top - 0.45 - Math.floor(i / 3) * 0.7, 0.1); moves.push((T) => { b.position.z = 0.1 - 0.07 * Math.max(0, Math.sin(T * 5 + i * 1.3)); }); } slide(top - 1.75, 3); }
  if (kind === "TEMPLATES") ["timeline", "chart", "quote", "diagram"].forEach((k, i) => { const s = (w - 0.2) / 2, o = add(O.slide(k, { w: s - 0.24, thin: 0.6 }), (i % 2 - 0.5) * s, top - 0.48 - Math.floor(i / 2) * 0.8, 0.16); moves.push((T) => { o.rotation.z = 0.05 * Math.sin(T * 4 + i * 1.7); o.position.z = 0.16 + 0.08 * Math.max(0, Math.sin(T * 3 + i)); }); });
  g.userData.play = (T) => moves.forEach((f) => f(T)); return g;
}
/** a slide whose four points can slide from a list onto a line: set(0 list to 1 timeline). Origin in the middle, 5.6 wide */
export const POINTS = ["SKETCH", "TEST", "LAUNCH", "GROW"];
export function planSlide() {
  const w = 5.5, h = 3.09, g = card(w, h, 0.22, (x) => print(x, "OUR PLAN", 0.4, 0.72, 0.34, { set: "head", align: "left", color: PAL.black }), { edge: 0.08, rim: 0.05, gap: 0.05, depth: 0.16 });
  const line = mesh(new THREE.PlaneGeometry(w - 0.8, 0.09), mat.flat(PAL.black), at(0, -0.42, 0.03)); g.add(line);
  const pts = POINTS.map((t, i) => { const dot = mesh(new THREE.SphereGeometry(0.2, 28, 18), i % 2 ? mat.brick() : mat.lav()), tx = decal(1.5, 0.42, (x) => print(x, t, 0.75, 0.31, 0.2, { set: "head", color: PAL.black }), { ppu: 200 }), W = em(t, "head") * (0.2 / cap("head")); dot.scale.z = 0.6; tx.renderOrder = 4; g.add(dot, tx); return { dot, tx, W }; });
  g.userData.set = (T, t0) => { const l = seg(T, t0 - 0.02, t0 + 0.4, E.io2); line.visible = l > 0.01; line.scale.x = Math.max(0.01, l); line.position.x = -(w - 0.8) / 2 * (1 - l);
    pts.forEach(({ dot, tx, W }, i) => { const p = seg(T, t0 + 0.05 * i, t0 + 0.42 + 0.07 * i, E.back(1.3)), y0 = 0.42 - i * 0.5, x1 = -1.89 + i * 1.26, lift = 0.5 * Math.sin(Math.PI * clamp(p)); dot.position.set(mix(-2.1, x1, p), mix(y0, -0.42, p), 0.1 + lift); const big = 1 + 0.35 * clamp(p); dot.scale.set(big, big, 0.6 * big); tx.position.set(mix(-1.72 + W / 2, x1, p), mix(y0, i % 2 ? 0.08 : -0.94, p), 0.05 + lift); }); };
  g.userData.w = w; g.userData.h = h; g.userData.set(0, 9); return g;
}
/** an office chair, far too big for you, its back away from the lens at turn 0. seat = height of the seat. Origin on the floor */
export function chair() {
  const k = mat.black(), wt = mat.white(), top = new THREE.Group(), g = group(top), st = mat.solid("#8E8580", { roughness: 0.4 }); for (let i = 0; i < 5; i += 1) { const a = (i / 5) * Math.PI * 2 + 0.3, leg = mesh(rbox(1.25, 0.16, 0.24, 0.07, 3), k, at(Math.cos(a) * 0.6, 0.3, Math.sin(a) * 0.6)), wh = mesh(new THREE.SphereGeometry(0.16, 16, 12), wt, at(Math.cos(a) * 1.15, 0.16, Math.sin(a) * 1.15)); leg.rotation.y = -a; g.add(leg, wh); }
  g.add(mesh(new THREE.CylinderGeometry(0.13, 0.16, 1.2, 20), st, at(0, 0.95, 0))); top.add(mesh(rbox(2.3, 0.46, 2.1, 0.2, 5), k, at(0, 1.75, 0)), mesh(rbox(2.0, 0.2, 1.8, 0.1, 4), wt, at(0, 1.98, 0.05)), mesh(rbox(0.3, 1.0, 0.2, 0.08, 3), st, at(0, 2.2, -1.05)));
  const back = group(mesh(rbox(2.15, 2.1, 0.36, 0.3, 6), k), mesh(rbox(1.75, 1.7, 0.1, 0.2, 5), wt, at(0, 0, 0.17))); back.position.set(0, 3.2, -1.05); back.rotation.x = -0.1; top.add(back); [-1, 1].forEach((s) => top.add(mesh(rbox(0.2, 0.75, 0.2, 0.06, 3), st, at(s * 1.2, 2.2, -0.1)), mesh(rbox(0.3, 0.18, 1.3, 0.08, 3), k, at(s * 1.2, 2.62, 0))));
  g.userData = { top, SEAT: 2.08 }; return g;
}
/** a desk with what the AI has finished on it. Origin on the floor */
export function desk() {
  const w = 4.6, k = mat.black(), g = group(mesh(rbox(w, 0.26, 2.0, 0.1, 4), k, at(0, 2.55, 0)), ...[-1, 1].map((s) => mesh(rbox(0.24, 2.45, 1.7, 0.08, 3), k, at(s * (w / 2 - 0.3), 1.22, 0)))); return g;
}
/** the key that ends the round: UNDO, with its arrow. Origin in the middle */
export function undoKey(w = 3.5, h = 1.75) {
  const f = decal(w - 0.14, h - 0.14, (x, a, b) => { const c = 0.62, y = b / 2; x.strokeStyle = x.fillStyle = PAL.black; x.lineWidth = 0.15; x.lineCap = "round"; x.beginPath(); x.moveTo(0.5, y - 0.17); x.lineTo(0.78, y - 0.17); x.arc(0.78, y + 0.09, 0.26, -Math.PI / 2, Math.PI / 2); x.lineTo(0.52, y + 0.35); x.stroke(); x.beginPath(); x.moveTo(0.24, y - 0.17); x.lineTo(0.56, y - 0.44); x.lineTo(0.56, y + 0.1); x.closePath(); x.fill(); const k = Math.min(0.62, (cap("head") * (a - 1.6)) / em("UNDO", "head")); print(x, "UNDO", (a + 1.12) / 2, y + k / 2, k, { set: "head", color: PAL.black }); }, { ppu: 200 });
  f.position.z = 0.56; return group(mesh(rbox(w + 0.5, h + 0.42, 0.7, 0.24, 5), mat.black(), at(0, -0.06, -0.18)), mesh(rbox(w, h, 1.08, 0.24, 6), mat.white()), f);
}
