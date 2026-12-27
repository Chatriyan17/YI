// This round's own things: the list with the stickers that peel, the four heavy blocks, the torch, the AI with an arm, the YES button, the
// trolley with the milk, the arrow that turns round, the steps and the sparkle. The list, the tea and the round sticker come from round 3.3,
// the arrow's outline from 1.5, the light in the room and the fan of slides from 1.4.
import { THREE, PAL, E, seg, mix, clamp, hash, rng, mat, mesh, group, rbox, decal, print, rr, em, cap, extrude, tint, text3 } from "./lib.js";
import * as O from "./objects.js";
import { DURATION, NIGHT, dusk } from "./script.js";

const at = (x, y, z = 0) => ({ x, y, z });
/** the one picture that comes back all through the film: eight slides like a peacock's fan. Place of slide i: [x, y, turn] */
export const fan = (i, R, wide = 1.4, n = 8) => { const a = mix(-wide, wide, i / (n - 1)); return [R * Math.sin(a), R * Math.cos(a), -a * 0.72]; };
/** a polygon with round corners: [x, y, radius] */
const soft = (pts, S = THREE.Shape) => { const s = new S(), n = pts.length; pts.forEach(([x, y, r = 0.1], i) => { const p = pts[(i + n - 1) % n], q = pts[(i + 1) % n], a = Math.hypot(p[0] - x, p[1] - y), b = Math.hypot(q[0] - x, q[1] - y), u = Math.min(r / a, 0.49), v = Math.min(r / b, 0.49), A = [x + (p[0] - x) * u, y + (p[1] - y) * u], B = [x + (q[0] - x) * v, y + (q[1] - y) * v]; if (i) s.lineTo(...A); else s.moveTo(...A); s.quadraticCurveTo(x, y, ...B); }); s.closePath(); return s; };
/** a cup of tea with steam. Origin on the floor */
export function tea() {
  const cup = mesh(new THREE.LatheGeometry([[0.0001, 0], [0.24, 0], [0.33, 0.1], [0.42, 0.52], [0.38, 0.52], [0.0001, 0.44]].map((p) => new THREE.Vector2(...p)), 36), mat.white({ side: THREE.DoubleSide })), ear = mesh(new THREE.TorusGeometry(0.15, 0.045, 10, 24), mat.white(), at(0.46, 0.3, 0)), t = mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.02, 30), mat.brick(), at(0, 0.45, 0)), sau = mesh(new THREE.CylinderGeometry(0.62, 0.5, 0.07, 36), mat.black(), at(0, 0.03, 0)), puffs = Array.from({ length: 4 }, () => mesh(new THREE.SphereGeometry(0.09, 12, 8), mat.flat(PAL.white, { transparent: true })));
  const g = group(sau, cup, ear, t, ...puffs); g.userData = { steam(T) { puffs.forEach((p, i) => { const u = (T * 0.6 + i / 4) % 1; p.position.set(0.1 * Math.sin(T * 2.4 + i * 2), 0.55 + 0.75 * u, 0); p.scale.setScalar(0.6 + 0.9 * u); p.material.opacity = 0.85 * Math.sin(Math.PI * u); }); } }; return g;
}
/** a sheet of paper on a table: an ordinary shopping list, written line by line: write(i, p). Origin on the floor; the paper leans against nothing, it lies tilted to the lens */
export function shopping(lines = ["MILK", "EGGS", "BREAD", "TEA"], w = 4.0, h = 4.6) {
  const g = new THREE.Group(), pap = group(mesh(rbox(w, h, 0.1, 0.06, 2), mat.white()), decal(w - 0.1, h - 0.1, (x, a, b) => { print(x, "SHOPPING LIST", a / 2, 0.68, 0.32, { set: "head", color: PAL.black }); x.fillStyle = PAL.black; x.fillRect(0.4, 0.92, a - 0.8, 0.05); lines.forEach((_, i) => { const y = 1.5 + i * 0.8; x.lineWidth = 0.055; x.strokeStyle = PAL.black; rr(x, 0.45, y - 0.24, 0.42, 0.42, 0.08); x.stroke(); }); }, { ppu: 200 })); pap.children[1].position.z = 0.062; g.add(pap);
  const ink = lines.map((t, i) => { const W = em(t, "head") * (0.36 / cap("head")) + 0.1, d = decal(W, 0.56, (x) => print(x, t, 0.03, 0.46, 0.36, { set: "head", align: "left", color: PAL.black }), { ppu: 200 }); d.geometry.translate(W / 2, 0, 0); d.position.set(-w / 2 + 1.2, h / 2 - 0.05 - (1.5 + i * 0.8) + 0.1, 0.07); d.renderOrder = 4; pap.add(d); return d; });
  g.userData = { pap, w, h, row: (i) => [-w / 2 + 2.9, h / 2 - 0.05 - (1.5 + i * 0.8)], write(i, p) { const d = ink[i]; d.visible = p > 0.004; d.scale.x = Math.max(0.004, p); d.material.map.repeat.x = Math.max(0.004, p); } }; return g;
}
/** a round sticker that says AI */
export function sticker(r = 0.62) { const d = decal(r * 2.2, r * 2.2, (x) => { const c = r * 1.1; x.beginPath(); x.arc(c, c, r, 0, 7); x.fillStyle = PAL.white; x.fill(); x.beginPath(); x.arc(c, c, r * 0.87, 0, 7); x.fillStyle = PAL.lav; x.fill(); print(x, "AI", c, c + r * 0.33, r * 0.66, { set: "head", color: PAL.black }); }, { ppu: 220 }); const b = mesh(new THREE.CylinderGeometry(r, r, 0.06, 48).rotateX(Math.PI / 2), mat.white(), at(0, 0, -0.04)); d.position.z = 0.01; d.renderOrder = 8; return group(b, d); }

/** a four-pointed sparkle as an outline, r = half its height */
const starPath = (x, cx, cy, r) => { const q = 0.16 * r; x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx + q, cy - q, cx + r * 0.78, cy); x.quadraticCurveTo(cx + q, cy + q, cx, cy + r); x.quadraticCurveTo(cx - q, cy + q, cx - r * 0.78, cy); x.quadraticCurveTo(cx - q, cy - q, cx, cy - r); x.closePath(); };
/** the three stickers. Each: size, the outline (inset e), what's printed on it */
const pill = (x, e, w, h, r) => rr(x, e, e, w - 2 * e, h - 2 * e, r - e), shine = (x, w, y, l) => { x.save(); x.globalAlpha = 0.5; x.fillStyle = PAL.white; rr(x, w, y, l, 0.09, 0.045); x.fill(); rr(x, w + l + 0.1, y, 0.12, 0.09, 0.045); x.fill(); x.restore(); };
const fit = (x, t, cx, y, max, w) => { const k = Math.min(max, (cap("head") * w) / em(t, "head")); print(x, t, cx, y + k / 2, k, { set: "head", color: PAL.black }); };
export const KINDS = {
  button: { w: 3.9, h: 1.5, out: (x, e, w, h) => pill(x, e, w, h, 0.75), ink: (x, w, h) => { fit(x, "AI BUTTON", w / 2, h / 2 + 0.03, 0.5, w - 0.9); shine(x, 0.62, 0.24, 1.3); } },
  chat: { w: 3.7, h: 1.75, out: (x, e, w, h) => { const b = h - 0.36; x.beginPath(); x.roundRect(e, e, w - 2 * e, b - 2 * e, 0.42 - e * 0.6); x.moveTo(0.62 + e, b - e - 0.02); x.lineTo(0.55 + e * 0.8, h - e * 2.1); x.lineTo(1.35 - e, b - e - 0.02); x.closePath(); }, ink: (x, w) => { fit(x, "AI CHAT", w / 2, 0.72, 0.52, w - 0.9); shine(x, 0.4, 0.21, 1.0); } },
  sparkles: { w: 3.95, h: 1.6, out: (x, e, w, h) => pill(x, e, w, h, 0.3), ink: (x, w, h) => { fit(x, "AI SPARKLES", w / 2, h / 2 + 0.24, 0.42, w - 0.6); x.fillStyle = PAL.white; [[0.55, 0.42, 0.27], [w / 2, 0.38, 0.22], [w - 0.55, 0.42, 0.27]].forEach(([a, b, r]) => { starPath(x, a, b, r); x.fill(); }); } },
};
/** a sticker that's really thin: lavender with a white edge in front, white behind. peel(p, dir) rolls it up from one side: p = 0 flat, 1 all
 *  the way, dir = the side it starts from. dim(d) for the dark. Origin in the middle */
export function peeler(kind) {
  const { w, h, out, ink } = KINDS[kind], ppu = 190, canvas = (f) => { const c = document.createElement("canvas"); c.width = w * ppu; c.height = h * ppu; const x = c.getContext("2d"); x.scale(ppu, ppu); f(x); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const front = canvas((x) => { out(x, 0.01, w, h); x.fillStyle = PAL.white; x.fill(); out(x, 0.1, w, h); x.fillStyle = PAL.lav; x.fill(); x.save(); x.clip(); ink(x, w, h); x.restore(); }), back = canvas((x) => { out(x, 0.01, w, h); x.fillStyle = "#EDE6EE"; x.fill(); });
  const g = new THREE.PlaneGeometry(w, h, 56, 22), P = g.attributes.position, base = Array.from({ length: P.count }, (_, i) => [P.getX(i), P.getY(i)]), C = new THREE.BufferAttribute(new Float32Array(P.count * 3).fill(1), 3); g.setAttribute("color", C);
  const mk = (map, side) => new THREE.MeshBasicMaterial({ map, side, transparent: true, alphaTest: 0.35, vertexColors: true }), a = new THREE.Mesh(g, mk(front, THREE.FrontSide)), b = new THREE.Mesh(g, mk(back, THREE.BackSide)); a.frustumCulled = b.frustumCulled = false; a.renderOrder = b.renderOrder = 6; let was = -1;
  const o = group(a, b); o.userData = { w, h, dim(d) { const v = 1 - 0.72 * d; a.material.color.setScalar(v); b.material.color.setScalar(v); }, peel(p, dir = [-1, -0.45], r = 0.34) { if (p === was) return; was = p; const l = Math.hypot(...dir), n = [dir[0] / l, dir[1] / l], R = (Math.abs(n[0]) * w + Math.abs(n[1]) * h) / 2, d0 = mix(R, -R, p); base.forEach(([x, y], i) => { const q = x * n[0] + y * n[1] - d0; if (q <= 0 || p <= 0) { P.setXYZ(i, x, y, 0); C.setXYZ(i, 1, 1, 1); return; } const f = q / r, c = r * (1 - 0.022 * f), al = c * Math.sin(f), z = r - c * Math.cos(f), s = 0.86 + 0.14 * Math.cos(f); P.setXYZ(i, x + n[0] * (al - q), y + n[1] * (al - q), z + 0.01); C.setXYZ(i, s, s, s); }); P.needsUpdate = C.needsUpdate = true; } }; return o;
}

/** print that the torch can light: letters on a dark thing. Its uniforms: d = how dark the room is, spot = where the light falls, r = how wide */
const LIGHT = { d: { value: 0 }, on: { value: 0 }, spot: { value: new THREE.Vector3() }, r: { value: 1.7 } };
export const torchlight = (dark, on, x, y, z, r) => { LIGHT.d.value = dark; LIGHT.on.value = on; LIGHT.spot.value.set(x, y, z); LIGHT.r.value = r; };
function litPrint(w, h, draw) {
  const d = decal(w, h, draw, { ppu: 200 }), ink = { value: new THREE.Color(PAL.white) };
  d.material = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...LIGHT, map: { value: d.material.map }, ink, cream: { value: new THREE.Color("#FFF3DC") } },
    vertexShader: "varying vec2 u; varying vec3 q; void main(){ u = uv; q = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(q, 1.0); }",
    fragmentShader: "uniform sampler2D map; uniform vec3 ink, cream, spot; uniform float d, on, r; varying vec2 u; varying vec3 q; void main(){ float t = texture2D(map, u).a, e = length((q.xy - spot.xy) * vec2(0.78, 1.0)) / r, s = on * (1.0 - smoothstep(0.35, 1.0, e)), g = 0.42 * s * d; vec3 c = ink * mix(1.0, mix(0.13, 1.0, s), d); float a = t + (1.0 - t) * g; gl_FragColor = vec4((c * t + cream * (1.0 - t) * g) / max(a, 0.001), a);\n#include <colorspace_fragment>\n}" });
  d.userData.ink = ink.value; return d;
}
/** one job as a block as big as a fridge. lav(p) = the AI has it now. Origin at the bottom */
export const BL = { w: 5.3, h: 1.08, d: 2.0 };
export function block(t) {
  const { w, h, d } = BL, m = mat.black(), body = mesh(rbox(w, h - 0.03, d, 0.17, 5), m, at(0, h / 2)), k = (cap("head") * (w - 0.62)) / em("WRITE IT DOWN", "head"), f = litPrint(w - 0.24, h - 0.2, (x, a, b) => print(x, t, a / 2, b / 2 + k / 2, k, { set: "head" })); f.position.set(0, h / 2, d / 2 + 0.012); f.renderOrder = 5;
  const g = group(body, f), A = new THREE.Color("#1D191E"), B = new THREE.Color("#A083C2"), W = new THREE.Color(PAL.white), K = new THREE.Color(PAL.black); g.userData = { lav(p) { m.color.copy(A).lerp(B, p); f.userData.ink.copy(W).lerp(K, p); } }; return g;
}
/** sweat: brick drops that swell at the top of a face and run down it. run(T, t0): starts at t0. Origin = middle of the face, w wide, h high */
export function sweat(n, w, h, seed = 4, own) {
  const r = rng(seed), g = new THREE.Group(), shape = new THREE.LatheGeometry([[0.0001, -0.5], [0.24, -0.44], [0.37, -0.24], [0.34, -0.04], [0.19, 0.2], [0.07, 0.42], [0.0001, 0.56]].map((p) => new THREE.Vector2(...p)), 20), D = Array.from({ length: n }, (_, i) => { const m = group(mesh(shape, own || mat.solid("#C0584F", { emissive: "#A5443D", emissiveIntensity: 0.55, roughness: 0.25 })), mesh(new THREE.SphereGeometry(0.075, 10, 8), mat.flat(PAL.white), at(-0.13, -0.16, 0.3))); g.add(m); return { m, x: ((i + 0.5) / n - 0.5) * w + 0.25 * (r() - 0.5), t: r() * 1.1, s: 0.3 + 0.2 * r(), v: 0.5 + 0.35 * r() }; });
  g.userData = { run(T, t0, end = 1e9, low = -99) { D.forEach((d) => { const per = h / d.v + 1.1, x = T - t0 - d.t, u = x < 0 ? -1 : x % per; d.m.visible = u > 0 && T < end; if (!d.m.visible) return; const grow = clamp(u / 0.45), run = Math.max(0, u - 0.45), y = h * 0.42 - d.v * run * (0.7 + 0.3 * run), fall = y < -h * 0.5 ? 3.5 * (-h * 0.5 - y) ** 1.4 : 0; if (y - fall < low) { d.m.visible = false; return; } d.m.position.set(d.x, y - fall, 0.08); d.m.scale.set(d.s * grow, d.s * grow * (1 + 0.35 * clamp(run * 2)), d.s * grow * 0.7); }); } }; return g;
}
/** a torch: black, with a white rim. Its light leaves along +z from the origin. on(p) */
export function torch() {
  const lens = mat.flat("#6A5F58"), g = group(mesh(new THREE.CylinderGeometry(0.2, 0.2, 1.25, 28).rotateX(Math.PI / 2), mat.black(), at(0, 0, -0.95)), mesh(new THREE.CylinderGeometry(0.42, 0.22, 0.5, 32).rotateX(Math.PI / 2), mat.black(), at(0, 0, -0.22)), mesh(new THREE.TorusGeometry(0.4, 0.06, 10, 36), mat.white()), mesh(new THREE.CircleGeometry(0.38, 32), lens, at(0, 0, 0.01)), mesh(rbox(0.12, 0.1, 0.3, 0.04, 2), mat.lav(), at(0, 0.2, -0.85)));
  const L = 1, cone = new THREE.Mesh(new THREE.CylinderGeometry(1, 0.08, L, 48, 1, true).rotateX(Math.PI / 2).translate(0, 0, L / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { o: { value: 0 }, c: { value: new THREE.Color("#FFF3DC") } }, vertexShader: "varying float z; void main(){ z = position.z; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: "uniform vec3 c; uniform float o; varying float z; void main(){ gl_FragColor = vec4(c, o * mix(0.42, 0.05, z));\n#include <colorspace_fragment>\n}" })); cone.renderOrder = 7; g.add(cone);
  const a = new THREE.Color("#6A5F58"), b = new THREE.Color("#FFFAF0"); g.userData = { on(p, len, r) { lens.color.copy(a).lerp(b, p); cone.visible = p > 0.01; cone.material.uniforms.o.value = p; cone.scale.set(r, r, len); } }; return g;
}

/** the AI, grown up: the round sticker as a thick lavender disc that stands on the floor, with one strong arm. No logo, no face.
 *  arm(hand [x, y], bend 1 or -1, grip 0 open to 1 shut, turn) reaches there, in the disc's own units. Origin on the floor */
export const AIR = 1.34;
export function helper() {
  const R = AIR, lav = mat.lav(), white = mat.white(), dark = mat.solid("#8C6EB0", { roughness: 0.62 }), disc = group(mesh(new THREE.CylinderGeometry(R, R, 0.62, 72).rotateX(Math.PI / 2), white), mesh(new THREE.CylinderGeometry(R * 0.87, R * 0.87, 0.7, 72).rotateX(Math.PI / 2), lav)), t = text3("AI", mat.black(), { size: R * 0.7, depth: 0.14, bevel: 0.02 }); t.position.z = 0.4; disc.add(t); disc.position.y = R;
  const L = 1.95, bone = (r0, r1) => { const g = group(mesh(new THREE.CylinderGeometry(r1, r0, L, 28).translate(0, L / 2, 0), lav), mesh(new THREE.SphereGeometry(r0, 28, 18), lav), mesh(new THREE.SphereGeometry(r1, 28, 18), lav, at(0, L, 0))); return g; }, up = bone(0.3, 0.25), low = bone(0.25, 0.19), ringm = mesh(new THREE.TorusGeometry(0.25, 0.07, 10, 28).rotateX(Math.PI / 2), white, at(0, L - 0.32, 0)), cuff = mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.16, 28), white, at(0, L - 0.12, 0)); up.add(ringm); low.add(cuff);
  const finger = (s) => { const c = new THREE.CatmullRomCurve3([[0, 0, 0], [0.12, 0.3 * s, 0], [0.42, 0.4 * s, 0], [0.7, 0.3 * s, 0]].map((p) => new THREE.Vector3(...p))), f = group(mesh(new THREE.TubeGeometry(c, 24, 0.14, 14), lav), mesh(new THREE.SphereGeometry(0.14, 16, 12), lav, at(0.7, 0.3 * s, 0))); return f; }, f1 = finger(1), f2 = finger(-1), hand = group(mesh(new THREE.SphereGeometry(0.31, 24, 18), lav), f1, f2);
  const g = group(disc, up, low, hand), S = [R * 0.86, R * 0.72, 0.5], elbow = new THREE.Vector3(); [up, low, hand].forEach((o) => { o.position.z = S[2]; });
  g.userData = { disc, hand, S, arm([hx, hy], bend = 1, grip = 0, turn = 0) { const dx = hx - S[0], dy = hy - S[1], D = Math.min(Math.hypot(dx, dy), 2 * L - 0.02) || 0.01, A = Math.atan2(dy, dx), b = Math.acos(clamp(D / (2 * L), -1, 1)) * bend, a1 = A + b; elbow.set(S[0] + L * Math.cos(a1), S[1] + L * Math.sin(a1), S[2]); const wx = S[0] + D * Math.cos(A), wy = S[1] + D * Math.sin(A), a2 = Math.atan2(wy - elbow.y, wx - elbow.x); up.position.set(...S); up.rotation.z = a1 - Math.PI / 2; low.position.copy(elbow); low.rotation.z = a2 - Math.PI / 2; hand.position.set(wx, wy, S[2]); hand.rotation.z = turn; f1.rotation.z = mix(0.3, -0.12, grip); f2.rotation.z = mix(-0.3, 0.12, grip); } }; g.userData.arm([2.2, 1.6]); return g;
}
/** the last job as a round button on a stand: YES. press(d) sinks it. Origin on the floor */
export function yes(R = 0.98) {
  const cap3 = group(mesh(new THREE.CylinderGeometry(R * 0.86, R * 0.92, 0.55, 64), mat.brick()), mesh(new THREE.TorusGeometry(R * 0.78, 0.09, 12, 64).rotateX(Math.PI / 2), mat.brick(), at(0, 0.24, 0))), f = decal(R * 1.7, R * 1.7, (x, w, h) => print(x, "YES", w / 2, h / 2 + 0.24, 0.48, { set: "head" }), { ppu: 230 }); f.rotation.x = -Math.PI / 2; f.position.y = 0.3; f.renderOrder = 5; cap3.add(f);
  const base = group(mesh(new THREE.CylinderGeometry(R * 1.1, R * 1.2, 0.5, 64), mat.black()), mesh(new THREE.TorusGeometry(R * 1.02, 0.06, 10, 64).rotateX(Math.PI / 2), mat.white(), at(0, 0.24, 0)), cap3), g = group(base, mesh(new THREE.CylinderGeometry(0.34, 0.62, 0.95, 36), mat.black(), at(0, 0.45, 0))); base.position.set(0, 1.05, 0); base.rotation.x = 1.0; g.userData = { TOP: 1.9, press(d) { cap3.position.y = 0.4 - 0.24 * d; } }; g.userData.press(0); return g;
}
/** a carton of milk with a gable. Origin at the bottom */
export function milk() {
  const w = 0.95, h = 1.2, d = 0.8, roof = new THREE.Shape(); roof.moveTo(-d / 2, 0); roof.lineTo(d / 2, 0); roof.lineTo(0.03, 0.42); roof.lineTo(-0.03, 0.42); roof.closePath(); const g = group(mesh(rbox(w, h, d, 0.04, 2), mat.white(), at(0, h / 2)), mesh(new THREE.ExtrudeGeometry(roof, { depth: w - 0.02, bevelEnabled: false }).rotateY(Math.PI / 2).translate(-w / 2 + 0.01, 0, 0), mat.lav(), at(0, h - 0.01)), mesh(rbox(w, 0.2, 0.09, 0.03, 2), mat.white(), at(0, h + 0.46)));
  const f = decal(w, h, (x) => { x.fillStyle = PAL.black; x.fillRect(0, 0.36, w, 0.5); print(x, "MILK", w / 2, 0.72, 0.23, { set: "head" }); }, { ppu: 230 }); f.position.set(0, h / 2, d / 2 + 0.008); g.add(f); g.userData = { H: h + 0.56 }; return g;
}
/** a shopping trolley from the side, black wire. Origin on the floor; things lie at FLOOR */
export const TR = { w: 2.1, h: 1.05, y: 0.78 };
export function trolley() {
  const k = mat.black(), { w, h, y } = TR, d = 1.15, g = new THREE.Group(), bar = (a, b, r = 0.045, m = k) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), q = mesh(new THREE.CylinderGeometry(r, r, A.distanceTo(B), 10), m); q.position.copy(A).lerp(B, 0.5); q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.sub(A).normalize()); g.add(q); }, X = (s, v) => s * (w / 2 - 0.16 * (1 - v)), z = d / 2;
  [-1, 1].forEach((s) => { const Z = s * z; [0, 0.34, 0.67, 1].forEach((v) => bar([X(-1, v), y + h * v, Z], [X(1, v), y + h * v, Z], v === 1 || !v ? 0.06 : 0.035)); for (let i = 0; i <= 6; i += 1) { const u = i / 3 - 1; bar([X(u, 0), y, Z], [X(u, 1), y + h, Z], 0.035); } bar([X(-1, 0) + 0.1, y, Z], [-w / 2 + 0.3, 0.3, Z], 0.05); bar([X(1, 0) - 0.1, y, Z], [w / 2 - 0.3, 0.3, Z], 0.05); bar([-w / 2 + 0.3, 0.3, Z], [w / 2 - 0.3, 0.3, Z], 0.05); bar([w / 2, y + h, Z], [w / 2 + 0.42, y + h + 0.24, Z], 0.05); });
  [-1, 1].forEach((s) => { bar([X(s, 1), y + h, -z], [X(s, 1), y + h, z], 0.06); bar([X(s, 0), y, -z], [X(s, 0), y, z], 0.05); }); bar([w / 2 + 0.42, y + h + 0.24, -z - 0.08], [w / 2 + 0.42, y + h + 0.24, z + 0.08], 0.09, mat.lav()); g.add(mesh(rbox(w - 0.36, 0.06, d, 0.02, 1), mat.solid("#4A434C"), at(0, y)));
  const wh = [-1, 1].flatMap((s) => [-1, 1].map((q) => { const m = group(mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.12, 24).rotateX(Math.PI / 2), k), mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.14, 16).rotateX(Math.PI / 2), mat.white())); m.position.set(s * (w / 2 - 0.3), 0.2, q * z); g.add(m); return m; })); g.userData = { roll(v) { wh.forEach((m) => { m.rotation.z = -v / 0.2; }); } }; return g;
}

/** the signpost: an arrow as long as a lorry on a post. aim(turn) swings it round: 0 = to the right, 1 = to the left. say(1) gives its first side the
 *  new word while nobody can see it. Origin on the floor */
export const ARM = { Y: 4.3, TIP: 3.5 };
export function arrow() {
  const { Y, TIP } = ARM, a = 0.78, X0 = -3.5, X1 = 1.35, hh = 1.55, sh = (e) => soft([[X0 - e, -a - e, 0.16], [X1 - e, -a - e, 0.02], [X1 - e, -hh - e * 2, 0.2], [TIP + e * 1.5, 0, 0.26], [X1 - e, hh + e * 2, 0.2], [X1 - e, a + e, 0.02], [X0 - e, a + e, 0.16]]), fm = mat.black(), half = (m, z) => mesh(extrude(sh(0), { depth: 0.56, bevel: 0.08, seg: 4, crease: 0.5 }), m, at(0, 0, z));
  const say = (t, ink, back) => { const s = 0.6, w = em(t, "head") * (s / cap("head")) + 0.2, d = decal(w, 1.0, (x) => print(x, t, w / 2, 0.8, s, { set: "head", color: ink }), { ppu: 200 }); d.position.set(back ? -0.5 : -0.5, 0, back ? -0.603 : 0.603); if (back) d.rotation.y = Math.PI; return d; }, s0 = say("SO FAR", PAL.white), s1 = say("NOW", PAL.black), s2 = say("NOW", PAL.black, 1), jib = group(half(fm, 0.32), half(mat.lav(), -0.32), mesh(extrude(sh(0.09), { depth: 0.16, bevel: 0.03, seg: 2, crease: 0.5 }), mat.white()), s0, s1, s2), slew = group(jib); slew.position.y = Y;
  const k = mat.black(), mh = Y - a - 0.3, hub = group(mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.34, 40), k)); hub.position.y = mh + 0.2; for (let i = 0; i < 6; i += 1) hub.add(mesh(new THREE.SphereGeometry(0.08, 12, 8), mat.white(), at(0.62 * Math.sin(i * 1.047), 0, 0.62 * Math.cos(i * 1.047))));
  const g = group(mesh(new THREE.CylinderGeometry(1.0, 1.15, 0.36, 48), k, at(0, 0.18, 0)), mesh(new THREE.CylinderGeometry(0.88, 0.88, 0.1, 48), mat.white(), at(0, 0.4, 0)), mesh(new THREE.CylinderGeometry(0.36, 0.5, mh, 36), k, at(0, mh / 2, 0)), mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.16, 40), mat.lav(), at(0, mh, 0)), hub, slew);
  const A = new THREE.Color("#1D191E"), B = new THREE.Color("#A083C2"); g.userData = { aim(turn, tilt = 0) { slew.rotation.y = -Math.PI * turn; hub.rotation.y = -Math.PI * turn; jib.rotation.z = tilt; }, now(v) { fm.color.copy(v ? B : A); fm.emissive.copy(B).multiplyScalar(v ? 0.22 : 0); s0.visible = !v; s1.visible = !!v; } }; g.userData.now(0); return g;
}
/** a place at the end of the road: a sign on two legs that can be read from both sides. Origin on the floor */
export function place(lines, dark) {
  const w = 2.95, h = 0.42 + 0.62 * lines.length, y = 0.55, m = dark ? mat.black() : mat.lav(), g = group(...[-1, 1].map((s) => mesh(rbox(0.24, y + 0.3, 0.24, 0.05, 2), dark ? mat.white() : mat.black(), at(s * 0.95, (y + 0.3) / 2, 0))), mesh(rbox(w, h, 0.44, 0.2, 5), m, at(0, y + h / 2)));
  [1, -1].forEach((s) => { const d = decal(w - 0.2, h - 0.1, (x, a) => lines.forEach((t, i) => print(x, t, a / 2, 0.64 + i * 0.62, 0.36, { set: "head", color: dark ? PAL.white : PAL.black })), { ppu: 200 }); d.position.set(0, y + h / 2, s * 0.23); if (s < 0) d.rotation.y = Math.PI; g.add(d); }); g.userData = { TOP: y + h }; return g;
}
/** one step of the stairs: a wide block with its word on both sides. Origin on the floor */
export function step(n, lines, h, m, ink) {
  const w = 2.62; m.emissive.copy(m.color).multiplyScalar(0.25); const g = group(mesh(rbox(w, h, 1.9, 0.14, 4), m, at(0, h / 2))), d = decal(w - 0.1, 1.5, (x, a) => { print(x, n, a / 2, 0.3, 0.2, { color: ink }); const k = Math.min(0.36, ...lines.map((t) => (cap("head") * (a - 0.3)) / em(t, "head"))); lines.forEach((t, i) => print(x, t, a / 2, 0.46 + k + i * (k + 0.1), k, { set: "head", color: ink })); }, { ppu: 220 }); d.position.set(0, h - 0.83, -0.962); d.rotation.y = Math.PI; g.add(d); g.userData = { TOP: h }; return g;
}
/** one sparkle as a solid thing, r = half its height. Origin in the middle */
export function spark(r = 0.6, m = mat.lav({ emissive: "#A083C2", emissiveIntensity: 0.35 })) { const q = 0.16 * r, s = new THREE.Shape(); s.moveTo(0, r); s.quadraticCurveTo(q, q, r * 0.78, 0); s.quadraticCurveTo(q, -q, 0, -r); s.quadraticCurveTo(-q, -q, -r * 0.78, 0); s.quadraticCurveTo(-q, q, 0, r); return group(mesh(extrude(s, { depth: 0.2 * r + 0.06, bevel: 0.03, seg: 2, curve: 14, offset: false }), m)); }
/** glitter thrown by the handful: small sparkles that fly in a bow and then trickle down slowly. run(T, t0, from, to [x, y, z], spread) */
export function glitter(n = 40, seed = 6) {
  const r = rng(seed), g0 = spark(1).children[0].geometry, im = new THREE.InstancedMesh(g0, mat.flat(PAL.white), n), o = new THREE.Object3D(), c = new THREE.Color(), P = Array.from({ length: n }, (_, i) => { im.setColorAt(i, c.set([PAL.white, PAL.lav, "#CDB9E0"][i % 3])); return { d: r() * 0.18, x: r() - 0.5, z: r() - 0.5, y: r(), s: 0.07 + 0.09 * r(), v: 0.7 + 0.7 * r(), a: r() * 6 }; }); im.frustumCulled = false; im.visible = false;
  im.userData.run = (T, t0, A, B, sp = 5, life = 2.6) => { const u = T - t0; im.visible = u > 0 && u < life; if (!im.visible) return; P.forEach((p, i) => { const x = Math.max(0, u - p.d), f = clamp(x / 0.5), e = E.out2(f), q = Math.max(0, x - 0.42), y = mix(A[1], B[1] + 1.1 * p.y, e) + 0.9 * f * (1 - f) - p.v * q * 1.15; o.position.set(mix(A[0], B[0] + p.x * sp, e) + 0.14 * Math.sin(T * 2.2 + p.a) * f, Math.max(0.06, y), mix(A[2], B[2] + p.z * 2, e)); o.rotation.set(0, 0.7 * Math.sin(T * 1.7 + p.a), p.a + 0.6 * T); o.scale.setScalar(p.s * clamp(x / 0.1) * clamp((life - u) / 0.5) + 1e-4); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.instanceMatrix.needsUpdate = true; }; return im;
}
/** the light in the room follows dusk() in script.js, in every second of the film */
export function room(scene) {
  const L = scene.children.filter((o) => o.isLight).map((o) => [o, o.intensity]), lines = scene.children.find((o) => o.isLineSegments);
  return { root: new THREE.Group(), from: -9, to: DURATION + 9, views: [], update(T) { const d = dusk(T); L.forEach(([o, v]) => { o.intensity = v * (1 - 0.5 * d); }); tint(scene.background, PAL.bg, NIGHT, d); scene.fog.color.copy(scene.background); if (lines) tint(lines.material.color, PAL.line, "#A28672", d); } };
}
