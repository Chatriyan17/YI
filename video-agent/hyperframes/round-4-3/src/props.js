// This round's own things: the lamp in three parts, the pitch stage, the judge's paddle, the stopwatch, twelve things from a list, the fridge,
// the cart that counts, Claude's three rooms and the empty stand. And the light in the room.
import { THREE, PAL, E, seg, mix, clamp, mat, mesh, group, rbox, extrude, decal, sheet, print, rr, text3, tint, em, cap, roundRect, card } from "./lib.js";
import * as O from "./objects.js";
import { DURATION, NIGHT, dusk } from "./script.js";

const P = (x, y, z = 0) => ({ x, y, z }), DARK = "#3A3140", V2 = (a) => a.map(([x, y]) => new THREE.Vector2(Math.max(0.0001, x), y));
export const WARM = "#FFE3AE", GLOW = "#FFC873";
const lathe = (pts, m, n = 56) => mesh(new THREE.LatheGeometry(V2(pts), n), m);
/** print that lies round a cylinder, readable from the front. r = its radius, h = its height, a = how far it goes round (radians) */
function band(t, r, h, { ink = PAL.white, k = 0.52, a = 1.9 } = {}) {
  const w = r * a, c = Math.min(h * k, ((w - 0.1) * cap("head")) / em(t, "head"));
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 40, 1, true, -a / 2, a), new THREE.MeshBasicMaterial({ map: sheet(w, h, (x) => print(x, t, w / 2, h / 2 + c / 2, c, { set: "head", color: ink }), 260), transparent: true, depthWrite: false })); m.renderOrder = 4; return m;
}
const glowTex = (() => { let t; return () => { if (t) return t; const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"), g = x.createRadialGradient(128, 128, 0, 128, 128, 128); for (let i = 0; i <= 16; i += 1) { const u = i / 16; g.addColorStop(u, `rgba(255,255,255,${((1 - u) ** 2.1).toFixed(4)})`); } x.fillStyle = g; x.fillRect(0, 0, 256, 256); return (t = new THREE.CanvasTexture(c)); }; })();
/** a soft light in the air, always facing the lens. set(v) */
export function halo(size, color = GLOW) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.scale.setScalar(size); s.renderOrder = 6; s.userData.set = (v) => { s.visible = v > 0.004; s.material.opacity = v; }; s.userData.set(0); return s; }
/** a pool of light on the floor (or flat on anything). run(how strong 0 to 1) */
export function pool(R, color = "#FFE9C4") { const m = new THREE.Mesh(new THREE.PlaneGeometry(R * 2, R * 2), new THREE.MeshBasicMaterial({ map: glowTex(), color, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, fog: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.007; m.userData.run = (v) => { m.visible = v > 0.004; m.material.opacity = v; }; m.userData.run(0); return m; }

// ------------------------------------------------------------------ the lamp: three real parts
/** thick glass: dark at its edge, clear in the middle, with the window's reflection. glow = the warm light inside */
function glass(side) {
  return new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side, uniforms: { g: { value: 0 }, rim: { value: new THREE.Color("#4B4058") }, body: { value: new THREE.Color("#CFC2DA") }, hot: { value: new THREE.Color("#FFD48A") }, bk: { value: side === THREE.BackSide ? 1 : 0 } },
    vertexShader: "varying vec3 n, v; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.0); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }",
    fragmentShader: `uniform float g, bk; uniform vec3 rim, body, hot; varying vec3 n, v; void main(){ vec3 N = normalize(n) * (bk > 0.5 ? -1.0 : 1.0); float f = 1.0 - clamp(dot(N, normalize(v)), 0.0, 1.0);
      float edge = smoothstep(0.52, 0.98, f), line = smoothstep(0.60, 0.68, f) * (1.0 - smoothstep(0.70, 0.80, f));
      float w = smoothstep(0.80, 0.90, dot(N, normalize(vec3(-0.52, 0.50, 0.69)))), w2 = smoothstep(0.955, 0.985, dot(N, normalize(vec3(0.62, -0.42, 0.66))));
      vec3 c = mix(body, rim, edge); c = mix(c, hot, g * (0.85 - 0.35 * edge)); float a = mix(0.17 + 0.62 * edge, 0.10, bk); a = max(a, g * mix(0.62, 0.3, bk));
      if (bk < 0.5) { c = mix(c, vec3(1.0), line * 0.75); a = max(a, line * 0.4); c = mix(c, vec3(1.0), max(w * 0.9, w2 * 0.7)); a = max(a, max(w * 0.72, w2 * 0.6)); }
      gl_FragColor = vec4(c, a); \n#include <colorspace_fragment>\n }` });
}
const GR = 1.5, GY = 3.0;
/** the third part, 4.55 high: thread, lavender collar, thick glass, a wire that can glow. capless = without its thread and collar.
 *  glow(v) 0 dark to 1 warm. Origin at the tip of its thread; the glass has its middle at MID */
export const BULB = { MID: GY, H: GY + GR, R: GR };
export function bulb({ capless = false, word = "WITH AI" } = {}) {
  const metal = mat.solid("#B9B0BC", { roughness: 0.35, metalness: 0.25 }), g = new THREE.Group(), capG = new THREE.Group(); g.add(capG);
  capG.add(lathe([[0, 0], [0.16, 0], [0.24, 0.1], [0.44, 0.16], [0.44, 0.72], [0, 0.72]], metal)); [0.24, 0.38, 0.52, 0.66].forEach((y) => { const t = mesh(new THREE.TorusGeometry(0.45, 0.055, 10, 44), metal, P(0, y, 0)); t.rotation.set(Math.PI / 2 + 0.05, 0, 0); capG.add(t); });
  capG.add(lathe([[0, 0.7], [0.62, 0.7], [0.7, 0.76], [0.7, 1.22], [0.62, 1.3], [0, 1.3]], mat.lav())); const lb = band(word, 0.712, 0.46, { ink: PAL.black, a: 2.1, k: 0.6 }); lb.position.y = 0.99; capG.add(lb); capG.visible = !capless;
  const a0 = Math.asin(0.56 / GR), pts = [[0.5, 1.12], [0.52, 1.3]]; const yN = GY - GR * Math.cos(a0); for (let i = 0; i <= 44; i += 1) { const a = mix(a0 + 0.42, Math.PI, i / 44); pts.push([GR * Math.sin(a), GY - GR * Math.cos(a)]); }
  const curve = new THREE.SplineCurve(V2(pts)).getPoints(110).map((p) => [p.x, p.y]), geo = new THREE.LatheGeometry(V2(curve), 72), back = new THREE.Mesh(geo, glass(THREE.BackSide)), front = new THREE.Mesh(geo, glass(THREE.FrontSide)); back.renderOrder = 7; front.renderOrder = 10; void yN;
  // the wire: a glass stalk, two arms, and a coil between them
  const wire = mat.flat("#5B5062"), arm = (s) => { const c = new THREE.CatmullRomCurve3([[0.1 * s, 1.3, 0], [0.14 * s, 2.0, 0], [0.5 * s, 2.75, 0], [0.58 * s, 3.1, 0]].map((p) => new THREE.Vector3(...p))); return mesh(new THREE.TubeGeometry(c, 24, 0.032, 8), wire); };
  class Coil extends THREE.Curve { getPoint(u, o = new THREE.Vector3()) { const a = u * Math.PI * 2 * 7; return o.set(mix(-0.58, 0.58, u), 3.1 + 0.2 * Math.sin(Math.PI * u) + 0.13 * Math.sin(a), 0.13 * Math.cos(a)); } }
  const hot = mat.flat("#5B5062"), coil = mesh(new THREE.TubeGeometry(new Coil(), 200, 0.04, 8), hot), stalk = lathe([[0, 1.2], [0.2, 1.2], [0.16, 1.7], [0.1, 1.95], [0, 1.98]], mat.solid("#D8CEDD", { transparent: true, opacity: 0.7 }), 24);
  const core = halo(3.3, "#FFE2A6"), air = halo(11, GLOW); core.position.set(0, 3.1, 0); air.position.set(0, 3.0, 0); core.renderOrder = 8; air.renderOrder = 5;
  g.add(air, back, stalk, arm(-1), arm(1), coil, core, front);
  g.userData = { cap: capG, glow(v, spread = 1) { tint(hot.color, "#5B5062", "#FFF3CF", v); tint(wire.color, "#5B5062", "#D9A55A", v); [back, front].forEach((m) => { m.material.uniforms.g.value = v; }); core.userData.set(0.95 * v); air.userData.set(0.55 * v * spread); air.scale.setScalar(11 * mix(0.75, 1, v)); } }; g.userData.glow(0); return g;
}
/** the first part: the foot with the socket in it. It's 1.05 high */
export function foot(word = "THE SERVICE") {
  const g = group(lathe([[0, 0], [1.34, 0], [1.42, 0.08], [1.42, 0.62], [1.34, 0.74], [0.8, 0.84], [0.74, 0.92], [0.74, 1.02], [0.68, 1.05], [0.42, 1.05], [0.42, 0.7], [0, 0.7]], mat.black({ side: THREE.DoubleSide }))), r = mesh(new THREE.TorusGeometry(0.58, 0.05, 12, 56), mat.white(), P(0, 1.05, 0)); r.rotation.x = Math.PI / 2; const b = band(word, 1.432, 0.54, { a: 1.75, k: 0.62 }); b.position.y = 0.35; g.add(r, b); return g;
}
/** the second part: the stem, 1.3 high without its plug below. Its cup on top takes the bulb */
export function stem(word = "BY HAND") {
  const metal = mat.solid("#B9B0BC", { roughness: 0.35, metalness: 0.25 }), g = group(lathe([[0, -0.32], [0.3, -0.32], [0.36, -0.26], [0.36, 0.02], [0, 0.02]], metal), lathe([[0, 0], [0.7, 0], [0.76, 0.06], [0.76, 0.62], [0.7, 0.68], [0.4, 0.74], [0.4, 0.86], [0.72, 0.98], [0.76, 1.05], [0.76, 1.22], [0.7, 1.3], [0.5, 1.3], [0.5, 0.9], [0, 0.9]], mat.white({ side: THREE.DoubleSide }))), b = band(word, 0.772, 0.56, { ink: PAL.black, a: 2.1, k: 0.6 }); b.position.y = 0.34; g.add(b); return g;
}
/** the whole lamp. part(i, y, turn) lifts part i (0 foot, 1 stem, 2 bulb) by y above its place and turns it; show(i, on). Origin on the floor. TOP = 6.2 */
export const LAMP = { STEM: 1.05, CAP: 1.05 + 0.62, MID: 1.05 + 0.62 + GY, TOP: 1.05 + 0.62 + GY + GR };
export function lamp() {
  const a = foot(), b = stem(), c = bulb(), g = group(a, b, c), all = [a, b, c], Y = [0, LAMP.STEM, LAMP.CAP];
  g.userData = { all, bulb: c, glow: c.userData.glow, part(i, y = 0, turn = 0) { all[i].position.y = Y[i] + y; all[i].rotation.y = turn; }, show(i, v) { all[i].visible = !!v; } }; [0, 1, 2].forEach((i) => g.userData.part(i)); return g;
}
/** the lamp as a dashed outline in the air, its three parts one after the other: show(i, p). Same size as the lamp */
export function plan() {
  const L = [[[-1.42, 0], [-1.42, 0.7], [-0.74, 0.9], [-0.74, 1.05], [0.74, 1.05], [0.74, 0.9], [1.42, 0.7], [1.42, 0], [-1.42, 0]], [[-0.76, 1.12], [-0.76, 1.75], [-0.4, 1.85], [-0.76, 2.05], [-0.76, 2.35], [0.76, 2.35], [0.76, 2.05], [0.4, 1.85], [0.76, 1.75], [0.76, 1.12], [-0.76, 1.12]], [[-0.62, 2.45], [-0.62, 2.95], ...Array.from({ length: 29 }, (_, i) => { const a = 0.42 + ((Math.PI * 2 - 0.84) * i) / 28; return [-1.5 * Math.sin(a), 4.67 - 1.5 * Math.cos(a)]; }), [0.62, 2.95], [0.62, 2.45], [-0.62, 2.45]]];
  const parts = L.map((pts, k) => { const q = decal(3.4, 6.6, (x) => { x.translate(1.7, 6.5); x.scale(1, -1); x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.fillStyle = "rgba(255,255,255,.42)"; x.fill(); x.setLineDash([0.2, 0.14]); x.lineWidth = 0.075; x.lineCap = x.lineJoin = "round"; x.strokeStyle = PAL.black; x.stroke(); x.scale(1, -1); const y = [-0.35, -1.42, -4.4][k]; print(x, String(k + 1), 0, y + [0.17, 0.17, 0.5][k], [0.34, 0.34, 1.0][k], { set: "head", color: PAL.black }); }, { ppu: 120 }); q.position.y = 3.2; return q; }), g = group(...parts);
  g.userData = { show(i, p) { parts[i].visible = p > 0.01; parts[i].material.opacity = clamp(p); parts[i].scale.setScalar(mix(0.8, 1, clamp(p))); } }; return g;
}

// ------------------------------------------------------------------ the pitch
/** the stage: boards, a lavender curtain, a row of small lamps, and the light on whoever stands there. light(v), aim(x). Origin on the floor */
export const TOP = 0.62;
export function theatre() {
  const g = new THREE.Group(), W = 6.9, H = 5.5, bk = mat.black(), wall = mat.solid("#2A242E", { roughness: 0.9 });
  g.add(mesh(rbox(W + 0.3, TOP, 3.5, 0.14, 4), bk, P(0, TOP / 2, 0)), mesh(rbox(W + 0.05, 0.1, 3.2, 0.05, 2), mat.white(), P(0, TOP, -0.04)), mesh(rbox(W - 0.4, H - 0.4, 0.22, 0.05, 2), wall, P(0, H / 2, -1.52)));
  [-1, 1].forEach((s) => g.add(mesh(rbox(0.42, H, 0.5, 0.12, 4), bk, P(s * (W / 2 - 0.12), H / 2, -1.2)))); g.add(mesh(rbox(W + 0.5, 0.52, 0.72, 0.16, 4), bk, P(0, H, -1.15)));
  const lampM = mat.flat("#FFF3DC"), geo = new THREE.SphereGeometry(0.105, 18, 12); for (let i = 0; i < 9; i += 1) g.add(mesh(geo, lampM, P((i - 4) * 0.79, TOP - 0.29, 1.76)));
  const cw = W - 0.7, ch = H - 0.86, cg = new THREE.PlaneGeometry(cw, ch, 140, 10), q = cg.attributes.position; cg.translate(0, ch / 2, 0); for (let i = 0; i < q.count; i += 1) { const x = q.getX(i), y = q.getY(i) / ch; q.setZ(i, 0.12 * Math.sin(x * 6.6 + 0.5 * Math.sin(y * 3)) * (0.6 + 0.4 * (1 - y))); } cg.computeVertexNormals(); const cm = mat.solid("#8E74AB", { side: THREE.DoubleSide, roughness: 0.85 }), cloth = mesh(cg, cm, P(0, TOP + 0.04, -0.92)); g.add(cloth);
  const cone = mesh(new THREE.CylinderGeometry(0.3, 2.3, H - 0.7, 56, 1, true), mat.flat("#FFF6E6", { transparent: true, depthWrite: false, side: THREE.BackSide })); cone.position.set(0, TOP + (H - 0.7) / 2, 0.1); cone.renderOrder = 3; const spot = pool(2.5, "#FFF6E6"); spot.scale.y = 0.62; spot.position.set(0, TOP + 0.062, 0.1); g.add(cone, spot);
  g.userData = { light(v) { cone.material.opacity = 0.2 * v; cone.visible = v > 0.01; spot.userData.run(v); tint(lampM.color, DARK, "#FFF3DC", v); }, aim(x) { cone.position.x = spot.position.x = x; } }; g.userData.light(1); return g;
}
/** the judge's paddle: brick with a white X, and on its back lavender with a tick. turn(p) 0 to 1 turns it round. Origin at the foot of its stick */
export function paddle(r = 0.72) {
  const mark = (tick) => decal(r * 2, r * 2, (x) => { const c = r; x.strokeStyle = tick ? PAL.black : PAL.white; x.lineCap = x.lineJoin = "round"; x.lineWidth = r * 0.27; x.beginPath(); if (tick) { x.moveTo(c - r * 0.44, c + r * 0.04); x.lineTo(c - r * 0.1, c + r * 0.38); x.lineTo(c + r * 0.48, c - r * 0.36); } else { const q = r * 0.38; x.moveTo(c - q, c - q); x.lineTo(c + q, c + q); x.moveTo(c + q, c - q); x.lineTo(c - q, c + q); } x.stroke(); }, { ppu: 200 });
  const half = (m, s) => { const d = mesh(new THREE.CylinderGeometry(r, r, 0.1, 56), m, P(0, 0, s * 0.055)); d.rotation.x = Math.PI / 2; return d; }, rim = mesh(new THREE.TorusGeometry(r, 0.07, 12, 64), mat.white()), f = mark(0), b = mark(1); f.position.z = 0.115; b.position.z = -0.115; b.rotation.y = Math.PI;
  const head = group(half(mat.brick(), 1), half(mat.lav(), -1), rim, f, b); head.position.y = 1.55 + r * 0.2; const g = group(mesh(new THREE.CylinderGeometry(0.075, 0.075, 1.25, 16), mat.black(), P(0, 0.62, 0)), head); g.userData = { turn(p) { head.rotation.y = Math.PI * p; } }; return g;
}
/** the judge's table, 1.05 high */
export function desk(w = 2.5) { return group(mesh(rbox(w, 0.2, 1.1, 0.09, 4), mat.white(), P(0, 0.95, 0)), mesh(rbox(w - 0.25, 0.85, 0.85, 0.1, 3), mat.black(), P(0, 0.43, 0))); }
/** a stopwatch as big as you. set(seconds left): the hand turns, the number changes. Origin at the bottom */
export function stopwatch(R = 0.95) {
  const g = new THREE.Group(), y = R + 0.1, ring = mesh(new THREE.CylinderGeometry(R, R, 0.42, 64), mat.black(), P(0, y, 0)), crown = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.24, 24), mat.black(), P(0, y + R + 0.1, 0)); ring.rotation.x = Math.PI / 2; const r = R * 0.86, dial = decal(r * 2, r * 2, (x) => { x.translate(r, r); x.fillStyle = "#fff"; x.beginPath(); x.arc(0, 0, r - 0.01, 0, 7); x.fill(); for (let i = 0; i < 10; i += 1) { const a = (i / 10) * Math.PI * 2 - Math.PI / 2; x.strokeStyle = PAL.black; x.lineWidth = 0.05; x.lineCap = "round"; x.beginPath(); x.moveTo(Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8); x.lineTo(Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9); x.stroke(); } }, { ppu: 220 }); dial.position.set(0, y, 0.215);
  const N = Array.from({ length: 11 }, (_, n) => { const d = decal(1.2, 0.9, (x) => print(x, String(n), 0.6, 0.7, 0.52, { set: "head", color: PAL.black }), { ppu: 220 }); d.position.set(0, y, 0.225); g.add(d); return d; }), hand = group(mesh(rbox(0.09, r * 0.3, 0.05, 0.03, 2), mat.flat(PAL.brick), P(0, r * 0.7, 0))); hand.position.set(0, y, 0.25);
  const btn = mesh(rbox(0.42, 0.16, 0.36, 0.07, 3), mat.brick(), P(0, y + R + 0.27, 0)); g.add(ring, dial, crown, btn, hand); g.userData = { set(s) { s = clamp(s, 0, 10); N.forEach((d, n) => { d.visible = n === Math.ceil(s - 1e-6); }); hand.rotation.z = (s / 10) * Math.PI * 2; } }; g.userData.set(10); return g;
}

// ------------------------------------------------------------------ twelve things
export const NAMES = ["MILK", "EGGS", "BREAD", "TEA", "BANANAS", "ONIONS", "RICE", "SOAP", "CHEESE", "CARROTS", "SALT", "OIL"];
const tag = (t, w, h, ink = PAL.black, bg) => decal(w, h, (x) => { if (bg) { rr(x, 0, 0, w, h, h * 0.2); x.fillStyle = bg; x.fill(); } const c = Math.min(h * 0.62, ((w * 0.86) * cap("head")) / em(t, "head")); print(x, t, w / 2, h / 2 + c / 2, c, { set: "head", color: ink }); }, { ppu: 300 });
const put = (o, x, y, z) => { o.position.set(x, y, z); return o; };
/** a carton of milk, 1.15 high */
export function milk() { const s = new THREE.Shape(); s.moveTo(-0.32, 0); s.lineTo(0.32, 0); s.lineTo(0.06, 0.26); s.lineTo(-0.06, 0.26); s.closePath(); const roof = mesh(extrude(s, { depth: 0.62, bevel: 0.015, seg: 1, crease: 0.3 }), mat.white(), P(0, 0.78, 0)); roof.rotation.y = Math.PI / 2; return group(mesh(rbox(0.64, 0.8, 0.64, 0.04, 2), mat.white(), P(0, 0.4, 0)), roof, mesh(rbox(0.64, 0.14, 0.07, 0.02, 1), mat.white(), P(0, 1.08, 0)), mesh(rbox(0.66, 0.3, 0.66, 0.02, 1), mat.lav(), P(0, 0.42, 0)), put(tag("MILK", 0.62, 0.28), 0, 0.42, 0.338)); }
const GOODS = [milk,
  () => { const w = mat.white(), g = group(mesh(rbox(1.08, 0.3, 0.74, 0.08, 3), mat.solid("#8E8580"), P(0, 0.15, 0))); [-0.33, 0, 0.33].forEach((x) => [-0.17, 0.17].forEach((z) => { const e = mesh(new THREE.SphereGeometry(0.155, 22, 16), w, P(x, 0.36, z)); e.scale.y = 1.3; g.add(e); })); return g; },
  () => { const s = new THREE.Shape(); s.moveTo(-0.34, 0); s.lineTo(0.34, 0); s.lineTo(0.34, 0.38); s.bezierCurveTo(0.52, 0.5, 0.42, 0.78, 0.2, 0.78); s.lineTo(-0.2, 0.78); s.bezierCurveTo(-0.42, 0.78, -0.52, 0.5, -0.34, 0.38); s.closePath(); const c = mesh(extrude(s, { depth: 1.0, bevel: 0.06, seg: 3, crease: 0.9 }), mat.solid("#A9683F")), f = mesh(new THREE.ShapeGeometry(s, 12), mat.solid("#F0D9B5"), P(0, 0.05, 0.505)); f.scale.set(0.87, 0.87, 1); const g = group(group(c, f)); g.children[0].rotation.y = 0.5; return g; },
  () => group(mesh(rbox(0.66, 0.78, 0.5, 0.07, 3), mat.black(), P(0, 0.39, 0)), mesh(rbox(0.7, 0.18, 0.54, 0.06, 3), mat.lav(), P(0, 0.85, 0)), put(tag("TEA", 0.5, 0.34, PAL.black, PAL.white), 0, 0.4, 0.262)),
  () => { const y = mat.solid("#E3B548"), k = mat.black(), g = new THREE.Group(); [-1, 0, 1].forEach((i) => { const c = new THREE.CatmullRomCurve3([[-0.5, 0.62, 0], [-0.34, 0.26, 0], [0, 0.12, 0], [0.34, 0.24, 0], [0.5, 0.5, 0]].map((p) => new THREE.Vector3(p[0], p[1] + 0.12 * Math.abs(i), i * 0.17))), t = mesh(new THREE.TubeGeometry(c, 26, 0.125, 14), y), a = c.getPoint(1), b = c.getPoint(0); g.add(t, mesh(new THREE.SphereGeometry(0.125, 14, 10), y, a), mesh(new THREE.SphereGeometry(0.075, 12, 8), k, P(a.x + 0.05, a.y + 0.09, a.z)), mesh(new THREE.SphereGeometry(0.125, 14, 10), y, b)); }); g.add(mesh(rbox(0.16, 0.24, 0.42, 0.06, 2), k, P(-0.53, 0.8, 0))); return g; },
  () => { const m = mat.solid("#9C4F63", { roughness: 0.4 }), o = (k) => { const a = lathe([[0, 0], [0.2, 0.02], [0.4, 0.18], [0.44, 0.38], [0.34, 0.58], [0.14, 0.7], [0.07, 0.86], [0.03, 0.98], [0, 0.98]], m, 36); a.scale.setScalar(k); return a; }, b = o(0.72); b.position.set(0.46, 0, 0.16); b.rotation.z = -0.25; const a = o(0.95); a.position.x = -0.16; return group(a, b); },
  () => { const g = group(lathe([[0, 0], [0.4, 0], [0.5, 0.12], [0.5, 0.6], [0.4, 0.78], [0.17, 0.88], [0.17, 0.95], [0.3, 1.12], [0.24, 1.14], [0, 1.0]], mat.white({ side: THREE.DoubleSide }), 40)), t = mesh(new THREE.TorusGeometry(0.18, 0.05, 10, 30), mat.lav(), P(0, 0.91, 0)), b = band("RICE", 0.51, 0.36, { ink: PAL.black, a: 1.7, k: 0.72 }); t.rotation.x = Math.PI / 2; b.position.y = 0.4; g.add(t, b); return g; },
  () => { const w = mat.white({ roughness: 0.3 }), g = group(mesh(rbox(1.0, 0.42, 0.62, 0.18, 6), mat.lav(), P(0, 0.21, 0)), put(tag("SOAP", 0.72, 0.25, PAL.white), 0, 0.21, 0.318)); [[-0.28, 0.5, 0.13], [0.0, 0.56, 0.19], [0.29, 0.49, 0.11], [0.16, 0.82, 0.08]].forEach(([x, y, r]) => g.add(mesh(new THREE.SphereGeometry(r, 18, 14), w, P(x, y, 0)))); return g; },
  () => { const s = new THREE.Shape(); s.moveTo(-0.55, 0); s.lineTo(0.55, 0); s.lineTo(0.55, 0.62); s.closePath(); const g = group(mesh(extrude(s, { depth: 0.6, bevel: 0.04, seg: 2, crease: 0.4 }), mat.solid("#E9BE62"))); [[0.3, 0.3, 0.1], [0.02, 0.15, 0.07], [0.42, 0.12, 0.06]].forEach(([x, y, r]) => { const c = mesh(new THREE.CircleGeometry(r, 24), mat.solid("#B98937"), P(x, y, 0.304)); g.add(c); }); return g; },
  () => { const o = mat.solid("#D0713A"), l = mat.solid("#66764E"), g = new THREE.Group(); [-0.24, 0.24].forEach((x, i) => { const c = group(lathe([[0, 0], [0.05, 0.02], [0.17, 0.5], [0.21, 0.78], [0.12, 0.88], [0, 0.88]], o, 28), ...[-0.09, 0, 0.09].map((q) => { const f = mesh(new THREE.CapsuleGeometry(0.045, 0.26, 4, 10), l, P(q, 1.02, 0)); f.rotation.z = -q * 4; return f; })); c.position.x = x; c.rotation.z = i ? -0.16 : 0.12; g.add(c); }); return g; },
  () => { const b = band("SALT", 0.335, 0.3, { ink: PAL.black, a: 1.9, k: 0.68 }); b.position.y = 0.36; const g = group(lathe([[0, 0], [0.33, 0], [0.33, 0.7], [0, 0.7]], mat.white(), 36), lathe([[0, 0.68], [0.36, 0.68], [0.36, 0.82], [0.28, 0.96], [0.1, 1.03], [0, 1.03]], mat.black(), 36), b); return g; },
  () => { const b = band("OIL", 0.312, 0.34, { ink: PAL.black, a: 1.8, k: 0.72 }), g = group(lathe([[0, 0], [0.28, 0], [0.3, 0.04], [0.3, 0.66], [0.2, 0.84], [0.11, 0.92], [0.11, 1.06], [0, 1.06]], mat.solid("#D9A43E", { roughness: 0.35 }), 36), lathe([[0, 0], [0.306, 0], [0.306, 0.36], [0, 0.36]], mat.white(), 36), lathe([[0, 1.02], [0.14, 1.02], [0.14, 1.2], [0, 1.2]], mat.black(), 24), b); g.children[1].position.y = 0.17; b.position.y = 0.35; return g; },
];
/** thing number i of the twelve, about 1 high. Origin at the bottom */
export const thing = (i) => GOODS[i]();

/** the list on paper, written with a pen in our own letters: two columns of six. mark(i, p) ticks a line and lets it go pale. at(i) = where line i is on the paper. Origin in the middle */
export function list12(w = 4.1, h = 3.7) {
  const pap = group(mesh(rbox(w, h, 0.07, 0.03, 2), mat.solid("#FFFFFF", { emissive: "#3A3638" }))), ROW = (i) => [-w / 2 + 0.24 + (i > 5 ? w * 0.5 : 0), h / 2 - 1.12 - (i % 6) * 0.435], face = decal(w, h, (x) => { print(x, "FROM THE SHOP", w / 2, 0.55, 0.27, { set: "head", color: PAL.black }); x.fillStyle = PAL.black; x.fillRect(0.3, 0.7, w - 0.6, 0.04); NAMES.forEach((_, i) => { const [a, b] = ROW(i); x.lineWidth = 0.035; x.strokeStyle = PAL.black; rr(x, w / 2 + a, h / 2 - b - 0.13, 0.25, 0.25, 0.05); x.stroke(); }); }, { ppu: 230 }); face.position.z = 0.04; pap.add(face);
  const ink = NAMES.map((t, i) => { const c = Math.min(0.2, ...NAMES.map((q) => (1.3 * cap("head")) / em(q, "head"))), W = em(t, "head") * (c / cap("head")) + 0.1, d = decal(W, 0.4, (x) => print(x, t, 0.04, 0.31, c, { set: "head", align: "left", color: PAL.black }), { ppu: 260 }), [a, b] = ROW(i); d.position.set(a + 0.36 + W / 2, b, 0.045); d.rotation.z = 0.035 * Math.sin(i * 2.3 + 1); d.renderOrder = 3; pap.add(d); return d; });
  const tick = NAMES.map((_, i) => { const d = decal(0.42, 0.42, (x) => { x.strokeStyle = PAL.lav; x.lineWidth = 0.085; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(0.09, 0.22); x.lineTo(0.18, 0.32); x.lineTo(0.35, 0.08); x.stroke(); }, { ppu: 240 }), [a, b] = ROW(i); d.position.set(a + 0.14, b + 0.03, 0.05); d.renderOrder = 4; pap.add(d); return d; });
  pap.userData = { w, h, at: (i) => [ROW(i)[0] + 0.7, ROW(i)[1], 0.3], mark(i, p) { tick[i].visible = p > 0.01; tick[i].scale.setScalar(Math.max(0.01, mix(1.9, 1, clamp(p)))); ink[i].material.opacity = mix(1, 0.32, clamp(p)); } }; NAMES.forEach((_, i) => pap.userData.mark(i, 0)); return pap;
}
/** a fridge as tall as a house. The list hangs on its door: userData.list. Origin on the floor */
export function fridge() {
  const W = 5.0, H = 9, m = mat.solid("#D5CAD0", { roughness: 0.5 }), dk = mat.black(), g = group(mesh(rbox(W, H, 2.2, 0.3, 6), m, P(0, H / 2 + 0.15, -1.1)), mesh(rbox(W - 0.1, 5.55, 0.24, 0.12, 4), m, P(0, 3.05, 0.1)), mesh(rbox(W - 0.1, 3.2, 0.24, 0.12, 4), m, P(0, 7.5, 0.1)), mesh(rbox(0.2, 2.2, 0.34, 0.1, 4), dk, P(-W / 2 + 0.3, 3.4, 0.4)), mesh(rbox(W - 0.5, 0.2, 1.6, 0.05, 2), dk, P(0, 0.1, -1))), l = list12(); l.position.set(0.27, 3.42, 0.3);
  [[-1.8, 1.66], [1.8, 1.66]].forEach(([x, y]) => { const c = mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 28), mat.brick(), P(x, y, 0.08)); c.rotation.x = Math.PI / 2; l.add(c); }); g.add(l); g.userData = { list: l }; return g;
}
/** the cart: a basket on four wheels with a counter in its front. set(n) = the number, roll(d) = how far it has gone, slot(i) = where thing i lies. Origin on the floor */
export function cart() {
  const W = 2.9, D = 1.7, Y = 0.62, H = 1.25, bk = mat.black(), wh = mat.white(), wall = (w, h, d, x, y, z) => mesh(rbox(w, h, d, 0.07, 3), bk, P(x, y, z)), g = group(wall(W, 0.16, D, 0, Y, 0), wall(W, H, 0.16, 0, Y + H / 2, D / 2), wall(W, H, 0.16, 0, Y + H / 2, -D / 2), wall(0.16, H, D, -W / 2, Y + H / 2, 0), wall(0.16, H, D, W / 2, Y + H / 2, 0));
  g.add(mesh(rbox(W + 0.24, 0.16, 0.26, 0.08, 4), wh, P(0, Y + H, D / 2)), mesh(rbox(W + 0.24, 0.16, 0.26, 0.08, 4), wh, P(0, Y + H, -D / 2)), mesh(rbox(0.26, 0.16, D, 0.08, 4), wh, P(-W / 2, Y + H, 0)), mesh(rbox(0.26, 0.16, D, 0.08, 4), wh, P(W / 2, Y + H, 0)));
  const bar = mesh(new THREE.CylinderGeometry(0.1, 0.1, D + 0.2, 20), mat.lav(), P(-W / 2 - 0.55, Y + H + 0.42, 0)); bar.rotation.x = Math.PI / 2; g.add(bar); [-1, 1].forEach((s) => { const a = mesh(rbox(0.12, 0.72, 0.12, 0.05, 2), bk, P(-W / 2 - 0.27, Y + H + 0.18, s * D * 0.42)); a.rotation.z = 0.95; g.add(a); });
  const wheels = [-1, 1].flatMap((x) => [-1, 1].map((z) => { const w = group(mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.2, 32).rotateX(Math.PI / 2), bk), mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.22, 24).rotateX(Math.PI / 2), wh), mesh(rbox(0.05, 0.34, 0.225, 0.01, 1), bk)); w.position.set(x * 1.05, 0.27, z * 0.66); g.add(w); return w; }));
  const win = [0, 1].map((k) => Array.from({ length: 10 }, (_, n) => { const d = decal(0.94, 0.94, (x, w, h) => { rr(x, 0, 0, w, h, 0.12); x.fillStyle = "#fff"; x.fill(); print(x, String(n), w / 2, h / 2 + 0.33, 0.66, { set: "head", color: PAL.black }); }, { ppu: 190 }); d.position.set(k ? 0.52 : -0.52, Y + H / 2 - 0.02, D / 2 + 0.092); g.add(d); return d; }));
  g.userData = { RIM: Y + H, set(n) { const v = [Math.floor(n / 10), n % 10]; win.forEach((l, k) => l.forEach((d, i) => { d.visible = i === v[k]; })); }, roll(d) { wheels.forEach((w) => { w.rotation.z = -d / 0.27; }); }, slot: (i) => [-1.0 + (i % 5) * 0.5 + (i > 4 ? 0.12 : 0), Y + H - 0.5 + (i > 4 ? 0.4 : 0) + (i > 9 ? 0.3 : 0), (i % 2 ? 0.28 : -0.3)] }; g.userData.set(0); return g;
}
/** a magnifying glass. Origin in the middle of its lens */
export function lens(r = 0.52) { const rim = mesh(new THREE.TorusGeometry(r, 0.09, 14, 56), mat.black()), gl = mesh(new THREE.CircleGeometry(r, 48), mat.flat("#FFFFFF", { transparent: true, opacity: 0.32, depthWrite: false })), h = mesh(rbox(0.19, 0.85, 0.19, 0.09, 4), mat.black(), P(0, -r - 0.44, 0)), shine = mesh(new THREE.RingGeometry(r * 0.62, r * 0.75, 30, 1, 2.0, 0.9), mat.flat("#FFFFFF", { transparent: true, opacity: 0.9 }), P(0, 0, 0.02)); return group(rim, gl, shine, h); }
/** the endless shelf: a back wall and boards, all in quiet colours, so that nothing flickers when you run past. y = the height of the board you take from. Origin on the floor, at its left end */
export const BOARD = 2.35;
export function shelf(len) {
  const g = group(mesh(rbox(len, 6.6, 0.3, 0.1, 2), mat.solid("#CDB9A6", { roughness: 0.95 }), P(len / 2, 3.3, -0.75))), b = mat.solid("#BFA893", { roughness: 0.9 }); [0.35, BOARD - 0.1, 4.35].forEach((y) => g.add(mesh(rbox(len, 0.2, 1.5, 0.06, 2), b, P(len / 2, y, 0))));
  // a few wide boxes nobody wants (many narrow ones flicker when you run past), almost the colour of the shelf
  const q = mat.solid("#C3AD99", { roughness: 0.95 }), sizes = [[3.4, 0.9], [4.2, 1.2], [3.0, 0.75], [3.8, 1.05], [4.6, 0.85]]; [0.45, 4.45].forEach((y, r) => { let x = 0.8 + r; for (let i = 0; x < len - 1; i += 1) { const [w, h] = sizes[(i + r * 2) % 5]; g.add(mesh(rbox(w, h, 0.9, 0.08, 2), q, P(x + w / 2, y + h / 2, 0))); x += w + 2.2; } }); return g;
}
/** four corners that close round something: set(w, h, p) */
export function corners(color = PAL.black) { const m = mat.flat(color), C = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([x, y]) => { const c = group(mesh(new THREE.PlaneGeometry(0.72, 0.13), m, P(-x * 0.3, 0, 0)), mesh(new THREE.PlaneGeometry(0.13, 0.72), m, P(0, -y * 0.3, 0))); c.userData = { x, y }; return c; }), g = group(...C); C.forEach((c) => { c.traverse((o) => { o.renderOrder = 12; }); }); g.userData = { set(w, h) { C.forEach((c) => c.position.set((c.userData.x * w) / 2, (c.userData.y * h) / 2, 0)); } }; return g; }

// ------------------------------------------------------------------ Claude's rooms
/** a lamp that hangs from above: on(v). Its light falls on the floor below. Origin on the floor, y = how high it hangs */
export function pendant(y = 4.55, R = 2.6) {
  const sh = lathe([[0.12, 0.62], [0.2, 0.55], [0.3, 0.4], [0.82, 0], [0.78, -0.02], [0.2, 0.38]], mat.black({ side: THREE.DoubleSide }), 48), b = mat.flat("#8A7F86"), ball = mesh(new THREE.SphereGeometry(0.25, 28, 20), b, P(0, 0.02, 0)), top = group(mesh(new THREE.CylinderGeometry(0.035, 0.035, 9, 8), mat.flat("#8A6F5D"), P(0, 5.1, 0)), sh, ball), h = halo(4.4), cone = mesh(new THREE.CylinderGeometry(0.75, R * 0.82, y, 56, 1, true), mat.flat("#FFE9BE", { transparent: true, depthWrite: false, side: THREE.BackSide }), P(0, y / 2, 0)), p = pool(R * 1.35, "#FFE7BC"); cone.renderOrder = 3; top.position.y = y; h.position.y = y; p.scale.y = 0.72; const g = group(top, h, cone, p);
  g.userData = { y, top, on(v) { tint(b.color, "#8A7F86", "#FFF4D6", v); h.userData.set(0.8 * v); cone.visible = v > 0.01; cone.material.opacity = 0.2 * v; p.userData.run(0.95 * v); } }; g.userData.on(0); return g;
}
/** a wall of bags whose labels nobody wants to read, and the one you're looking for: find(p) brings it forward. Origin on the floor */
export function labels() {
  const g = group(mesh(rbox(4.5, 3.95, 0.3, 0.1, 2), mat.black(), P(0, 2.0, -0.6))), bag = (hit) => { const b = group(mesh(rbox(1.0, 1.02, 0.5, 0.12, 4), hit ? mat.lav() : mat.solid("#CFC4C9"), P(0, 0.51, 0)), mesh(rbox(0.8, 0.16, 0.3, 0.05, 2), hit ? mat.lav() : mat.solid("#CFC4C9"), P(0, 1.06, 0))), d = decal(0.8, 0.68, (x) => { rr(x, 0, 0, 0.8, 0.68, 0.06); x.fillStyle = "#fff"; x.fill(); if (hit) { print(x, "GLUTEN", 0.4, 0.31, 0.135, { set: "head", color: PAL.black }); print(x, "FREE", 0.4, 0.55, 0.16, { set: "head", color: PAL.black }); } else for (let i = 0; i < 7; i += 1) { x.fillStyle = "#8E8580"; x.fillRect(0.09, 0.09 + i * 0.075, [0.6, 0.52, 0.62, 0.46, 0.58, 0.5, 0.36][i], 0.032); } }, { ppu: 300 }); d.position.set(0, 0.5, 0.262); b.add(d); return b; };
  let star; for (let r = 0; r < 3; r += 1) { g.add(mesh(rbox(4.4, 0.12, 0.95, 0.04, 2), mat.white(), P(0, 0.2 + r * 1.27, -0.05))); for (let i = 0; i < 4; i += 1) { const hit = r === 1 && i === 2, b = bag(hit); b.position.set((i - 1.5) * 1.08, 0.26 + r * 1.27, 0); g.add(b); if (hit) star = b; } }
  const ok = O.badge("check", 0.3); ok.position.set(0.5, 1.12, 0.6); star.add(ok); g.userData = { star, find(p) { star.position.z = 1.15 * p; star.scale.setScalar(1 + 0.5 * p); star.position.y = 0.26 + 1.27 - 0.1 * p; ok.scale.setScalar(Math.max(0.001, p)); ok.visible = p > 0.02; } }; g.userData.find(0); return g;
}
/** a carton of milk as tall as a door that fills itself: fill(0 to 1). Origin on the floor, 3.9 high */
export function refill() {
  const c = milk(), g = group(c); c.scale.setScalar(3.3); const w = 1.35, h = 1.0, win = decal(w + 0.16, h + 0.16, (x, a, b) => { rr(x, 0, 0, a, b, 0.12); x.fillStyle = PAL.black; x.fill(); }, { ppu: 160 }), lv = mesh(new THREE.PlaneGeometry(w, 1), mat.flat("#FFFFFF")), top = mesh(new THREE.PlaneGeometry(w, 0.07), mat.flat(PAL.lav)); c.children[3].scale.y = 0.62; c.children[3].position.y = 0.62; c.children[4].position.y = 0.62; c.children[4].scale.setScalar(0.72); win.position.set(0, 0.92, 1.075); lv.position.z = 1.085; top.position.z = 1.09; g.add(win, lv, top);
  g.userData = { fill(p) { const q = h * clamp(p, 0.04, 1); lv.scale.y = q; lv.position.y = 0.42 + q / 2; top.position.y = 0.42 + q; } }; g.userData.fill(0); return g;
}
/** a long table with fifteen chairs: seat(i, p). Origin on the floor */
export function table15() {
  const RX = 1.95, RZ = 0.95, g = new THREE.Group(), s = roundRect(RX * 2, RZ * 2, RZ), top = mesh(extrude(s, { depth: 0.2, bevel: 0.07, seg: 3, crease: 0.9 }), mat.white(), P(0, 1.18, 0)); top.rotation.x = -Math.PI / 2; g.add(top, mesh(rbox(2.2, 1.1, 0.6, 0.1, 3), mat.black(), P(0, 0.55, 0)));
  // the way round the table, walked in even steps
  const run = (d, off) => { const L = 2 * (RX - RZ), R = RZ + off, C = Math.PI * R, tot = 2 * L + 2 * C; let u = ((d % 1) + 1) % 1 * tot; const A = RX - RZ; if (u < L) return [-A + u, R, 0]; u -= L; if (u < C) { const a = u / R; return [A + R * Math.sin(a), R * Math.cos(a), a]; } u -= C; if (u < L) return [A - u, -R, Math.PI]; u -= L; const a = u / R; return [-A - R * Math.sin(a), -R * Math.cos(a), Math.PI + a]; };
  const seats = Array.from({ length: 15 }, (_, i) => { const m = i % 2 ? mat.lav() : mat.black(), c = group(mesh(rbox(0.52, 0.12, 0.5, 0.05, 2), m, P(0, 0.68, 0)), mesh(rbox(0.52, 0.78, 0.1, 0.05, 2), m, P(0, 1.08, 0.24)), ...[-1, 1].flatMap((x) => [-1, 1].map((z) => mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.66, 8), m, P(x * 0.2, 0.33, z * 0.19))))), [x, z, a] = run((i + 0.5) / 15, 0.62); c.position.set(x, 0, z); c.rotation.y = a; g.add(c); const pl = mesh(new THREE.CylinderGeometry(0.21, 0.17, 0.05, 28), mat.solid("#E4DAE8"), P(0, 1.32, 0)), [px, pz] = run((i + 0.5) / 15, -0.28); pl.position.set(px, 1.31, pz); g.add(pl); return [c, pl]; });
  g.userData = { seat(i, p) { seats[i].forEach((o, k) => { const q = Math.max(0.001, k ? clamp(p * 1.4 - 0.4) : p); o.visible = p > 0.01; o.scale.setScalar(q); }); } }; return g;
}
/** the empty corner: two walls, a stand with nothing on it, and a question mark. Origin on the floor */
export function corner() {
  const w = mat.solid("#5A4C52", { roughness: 0.95 }), a = mesh(rbox(5.0, 4.5, 0.3, 0.06, 2), w, P(-1.72, 2.25, -2.0)), b = mesh(rbox(5.0, 4.5, 0.3, 0.06, 2), w, P(1.72, 2.25, -2.0)); a.rotation.y = Math.PI / 4; b.rotation.y = -Math.PI / 4;
  const st = group(mesh(rbox(1.7, 0.22, 1.7, 0.08, 3), mat.black(), P(0, 0.11, 0)), mesh(rbox(1.25, 1.35, 1.25, 0.1, 4), mat.black(), P(0, 0.85, 0)), mesh(rbox(1.6, 0.2, 1.6, 0.08, 3), mat.white(), P(0, 1.6, 0))), q = text3("?", mat.lav({ emissive: "#A98CC7", emissiveIntensity: 0.38 }), { size: 2.1, depth: 0.5, bevel: 0.06 }); const g = group(a, b, st, q); g.userData = { q, TOP: 1.7 }; return g;
}

// ------------------------------------------------------------------ the light in the room
/** follows dusk() in script.js in every second of the film. lamps(T) says where warm light burns: up to three [x, y, z, how strong] */
export const room = (lamps) => (scene) => {
  const L = scene.children.filter((o) => o.isLight).map((o) => [o, o.intensity]), lines = scene.children.find((o) => o.isLineSegments), pts = [0, 1, 2].map(() => { const p = new THREE.PointLight("#FFD08A", 0, 16, 1.6); scene.add(p); return p; });
  return { root: new THREE.Group(), from: -9, to: DURATION + 9, views: [], update(T) { const d = dusk(T), on = lamps(T); L.forEach(([o, v]) => { o.intensity = v * (1 - 0.52 * d); }); tint(scene.background, PAL.bg, NIGHT, d); scene.fog.color.copy(scene.background); if (lines) tint(lines.material.color, PAL.line, "#957A66", d); pts.forEach((p, i) => { const q = on[i]; p.intensity = q ? 13 * q[3] : 0; if (q) p.position.set(q[0], q[1], q[2]); }); } };
};
export { card, seg, E };
