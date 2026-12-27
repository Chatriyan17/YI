// The things made for this round: the night light, the museum's hall, its glass cases and stands, the light cones, the guard's cap and keys, the little shop,
// the trolley of groceries, the chest of drawers, the reel on the phone, the cloth, the giant steps.
import { THREE, PAL, E, seg, mix, clamp, rng, mat, mesh, group, rbox, decal, sheet, print, rr, em, cap, tint, text3, FOV } from "./lib.js";
import * as O from "./objects.js";
import { DURATION, NIGHT, dusk } from "./script.js";
import { WORDS, printTelugu } from "./telugu.js";

const at = (x, y, z = 0) => ({ x, y, z }), WARM = "#FFF1DC";
/** the light in the room follows dusk() in script.js. The things keep most of their light at night, only the space goes dark: so the logos keep their colours */
export function room(scene) {
  const L = scene.children.filter((o) => o.isLight).map((o) => [o, o.intensity]), lines = scene.children.find((o) => o.isLineSegments);
  return { root: new THREE.Group(), from: -9, to: DURATION + 9, views: [], update(T) { const d = dusk(T); L.forEach(([o, v]) => { o.intensity = v * (1 - (o.isHemisphereLight ? 0.24 : 0.06) * d); }); tint(scene.background, PAL.bg, NIGHT, d); scene.fog.color.copy(scene.background); scene.fog.near = mix(48, 44, d); if (lines) tint(lines.material.color, PAL.line, "#55464F", d); } };
}

// ------------------------------------------------------------------ light you can see
/** a cone of light from above. on(p 0..1). Origin on the floor, H high, R wide at the floor */
export function cone(H, R, { r = 0.35, o = 0.5 } = {}) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, R, H, 72, 1, true), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(WARM) }, p: { value: 0 } },
    vertexShader: "varying vec3 n, v; varying float h; void main(){ h = uv.y; vec4 q = modelViewMatrix * vec4(position, 1.0); n = normalize(normalMatrix * normal); v = normalize(-q.xyz); gl_Position = projectionMatrix * q; }",
    fragmentShader: "uniform vec3 c; uniform float p; varying vec3 n, v; varying float h; void main(){ float e = pow(abs(dot(normalize(n), normalize(v))), 2.2); float a = e * p * mix(0.18, 1.0, h * h) * smoothstep(0.0, 0.12, h); gl_FragColor = vec4(c * a, 1.0); }" }));
  m.position.y = H / 2; m.renderOrder = 12; const g = group(m); g.userData = { on(p) { m.visible = p > 0.004; m.material.uniforms.p.value = p * o; } }; g.userData.on(0); return g;
}
/** a pale pool of light on the floor. on(p) */
export function pool(R, color = WARM, o = 0.75) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(R, 72), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, uniforms: { c: { value: new THREE.Color(color) }, p: { value: 0 } },
    vertexShader: "varying vec2 q; void main(){ q = position.xy / " + R.toFixed(3) + "; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: "uniform vec3 c; uniform float p; varying vec2 q; void main(){ float r = length(q); gl_FragColor = vec4(c, p * (1.0 - smoothstep(0.45, 1.0, r))); \n#include <colorspace_fragment>\n }" }));
  m.rotation.x = -Math.PI / 2; m.position.y = 0.006; m.userData = { on(p) { m.visible = p > 0.004; m.material.uniforms.p.value = p * o; } }; m.userData.on(0); return m;
}
/** a lamp's light on one spot: the cone and its pool. on(p) */
export function spot(H, R, opt = {}) { const c = cone(H, R, opt), p = pool(R * 1.12, WARM, opt.floor ?? 0.6), g = group(c, p); g.userData = { on(v) { c.userData.on(v); p.userData.on(v); } }; return g; }
/** dust that hangs in the light: slow, small, never falling in lines */
export function specks(n, w, h, seed = 3) {
  const r = rng(seed), im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), mat.flat("#FFF6E6", { transparent: true, opacity: 0.85 }), n), P = Array.from({ length: n }, () => [r() * 7, r(), r(), 0.014 + 0.026 * r() ** 2, r()]), o = new THREE.Object3D(); im.frustumCulled = false; im.renderOrder = 13;
  im.userData.run = (T, k = 1) => { im.visible = k > 0.01; if (!im.visible) return; P.forEach(([a, b, c, s, q], i) => { const y = ((b * h - 0.12 * T * (0.5 + q)) % h + h) % h, R = w * Math.sqrt(c) * (1 - 0.55 * y / h), e = Math.min(1, 5 * Math.min(y, h - y) / h); o.position.set(R * Math.cos(a + 0.12 * T), y, R * Math.sin(a + 0.12 * T)); o.scale.setScalar(s * e * k + 1e-5); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.instanceMatrix.needsUpdate = true; };
  return im;
}

// ------------------------------------------------------------------ the museum
/** two rows of columns that run away from you, with an arch at the end. Origin on the floor at the front, the hall runs to -z */
export function hall({ n = 9, gap = 8, half = 7.4, H = 30, z0 = 2, rug: carpet = true } = {}) {
  const stone = mat.solid("#8E7780", { roughness: 0.9 }), g = new THREE.Group(), d = new THREE.Object3D(), add = (geo, y, f = 1) => { const im = new THREE.InstancedMesh(geo, stone, n * 2); im.frustumCulled = false; for (let i = 0; i < n * 2; i += 1) { d.position.set((i % 2 ? 1 : -1) * half, y, z0 - Math.floor(i / 2) * gap); d.updateMatrix(); im.setMatrixAt(i, d.matrix); } g.add(im); };
  add(new THREE.CylinderGeometry(0.78, 0.92, H, 28), H / 2); add(rbox(2.5, 0.5, 2.5, 0.12, 2), 0.25); add(new THREE.TorusGeometry(0.98, 0.2, 10, 32).rotateX(Math.PI / 2), 0.66);
  const L = n * gap, run = mat.solid("#5E4B56", { roughness: 1 }), rug = mesh(new THREE.PlaneGeometry(4.6, L + 8), run, at(0, 0.004, z0 - L / 2 + 2)); rug.rotation.x = -Math.PI / 2; if (carpet) g.add(rug); return g;
}
/** lines of letters on a small board, for the plates */
export function plate(lines, { w = 2.6, h = 0.62, k = 0.24, bg = PAL.white, ink = PAL.black, gap = 1.5 } = {}) {
  const s = Math.min(k, ...lines.map((t) => (cap("head") * (w - 0.36)) / em(t, "head"))), b = decal(w, h, (x) => { rr(x, 0, 0, w, h, 0.09); x.fillStyle = bg; x.fill(); lines.forEach((t, i) => print(x, t, w / 2, h / 2 + s / 2 + (i - (lines.length - 1) / 2) * s * gap, s, { set: "head", color: ink })); }, { ppu: 260 }); b.renderOrder = 3; return b;
}
/** a glass case on a black foot with a plate. The thing inside stands at y = foot. light(p) turns its lamp on. Origin on the floor */
export function glassCase(thing, lines, { w = 2.8, h = 2.7, d = 1.8, foot = 1.55, lamp = 9, glow, cone: withCone = true } = {}) {
  const g = group(mesh(rbox(w + 0.2, foot, d + 0.2, 0.12, 4), mat.black(), at(0, foot / 2, 0)), mesh(rbox(w + 0.3, 0.12, d + 0.3, 0.05, 2), mat.white(), at(0, foot, 0))), p = plate(lines, { w: w - 0.2, h: 0.86, k: 0.4 }); p.visible = lines.length > 0; p.position.set(0, foot - 0.62, d / 2 + 0.115); g.add(p);
  if (thing) { thing.position.y += foot + 0.07; g.add(thing); }
  const edge = mat.flat(PAL.white), e = 0.05, bar = (a, b, c, x, y, z) => g.add(mesh(new THREE.BoxGeometry(a, b, c), edge, at(x, foot + y, z))); [-1, 1].forEach((s) => { [-1, 1].forEach((q) => { bar(e, h, e, s * w / 2, h / 2, q * d / 2); bar(w, e, e, 0, s > 0 ? h : 0.06, q * d / 2); bar(e, e, d, s * w / 2, q > 0 ? h : 0.06, 0); }); });
  const pane = mesh(new THREE.PlaneGeometry(w, h), mat.flat(PAL.white, { transparent: true, opacity: 0.07, depthWrite: false }), at(0, foot + h / 2, d / 2)), sh = decal(w, h, (x) => { x.fillStyle = "rgba(255,255,255,.2)"; [[0.12, 0.2], [0.4, 0.07]].forEach(([a, b]) => { x.beginPath(); x.moveTo(w * a + 0.5, 0); x.lineTo(w * (a + b) + 0.5, 0); x.lineTo(w * (a + b) - 0.35, h); x.lineTo(w * a - 0.35, h); x.fill(); }); }, { ppu: 60 }); sh.position.set(0, foot + h / 2, d / 2 + 0.005); pane.renderOrder = 9; sh.renderOrder = 10; g.add(pane, sh);
  g.userData.better = (v) => { tint(pane.material.color, PAL.white, PAL.lav, v); pane.material.opacity = mix(0.07, 0.3, v); tint(edge.color, PAL.white, "#8F6DB5", v); }; const s = withCone ? spot(lamp, w * 0.95, { o: 0.42 }) : null; if (s) g.add(s); if (glow) { const q = pool(w * 1.05, PAL.lav, 0.95); g.add(q); q.userData.on(1); g.userData.glow = q; }
  g.userData.light = (v) => { if (s) s.userData.on(v); }; g.userData.TOP = foot + h; return g;
}
/** an empty stand: a white column with a black top and a plate on its front. Origin on the floor; things stand at TOP */
export function stand(lines, { w = 3.0, h = 2.1, d = 1.7, k = 0.3, ropes = false, ph = h * 0.52, light = mat.white() } = {}) {
  const g = group(mesh(rbox(w, h, d, 0.12, 4), light, at(0, h / 2, 0)), mesh(rbox(w + 0.34, 0.2, d + 0.34, 0.08, 3), mat.black(), at(0, h, 0)), mesh(rbox(w + 0.4, 0.26, d + 0.4, 0.08, 3), mat.black(), at(0, 0.13, 0)));
  if (lines) { const p = plate(lines, { w: w - 0.3, h: ph, k, bg: PAL.black, ink: PAL.white }); p.position.set(0, h - 0.3 - ph / 2, d / 2 + 0.012); g.add(p); g.userData.plate = p; }
  if (ropes) [-1, 1].forEach((s) => { const X = s * (w / 2 + 1.0), pole = (z) => g.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.35, 16), mat.black(), at(X, 0.68, z)), mesh(new THREE.SphereGeometry(0.14, 18, 12), mat.white(), at(X, 1.4, z)), mesh(new THREE.CylinderGeometry(0.34, 0.36, 0.09, 24), mat.black(), at(X, 0.05, z))); pole(1.3); pole(-1.3); g.add(O.cord([[X, 1.25, 1.3], [X, 0.82, 0.4], [X, 0.82, -0.4], [X, 1.25, -1.3]], { r: 0.06, color: PAL.brick, seg: 30 })); });
  g.userData.TOP = h + 0.1; return g;
}

// ------------------------------------------------------------------ the guard
/** Old Computer as the guard of the museum: a peaked cap on top and a ring of keys on its side. keys(T, t) lets them jingle */
export function guard(screens) {
  const pc = O.computer(screens), { mon } = pc.userData, blk = mat.black(), cp = group(mesh(new THREE.CylinderGeometry(0.98, 0.84, 0.42, 48), blk, at(0, 0.34, 0)), mesh(new THREE.CylinderGeometry(0.86, 0.86, 0.22, 48), mat.lav(), at(0, 0.1, 0)));
  const top = mesh(new THREE.CylinderGeometry(1.12, 1.0, 0.16, 48), blk, at(0, 0.58, -0.04)), peak = mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.07, 40, 1, false, -Math.PI / 2, Math.PI), blk, at(0, 0.0, 0.34)), star = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.08, 28).rotateX(Math.PI / 2), mat.white(), at(0, 0.36, 0.93)); peak.scale.z = 0.95; peak.rotation.x = 0.16; cp.add(top, peak, star); cp.position.set(-0.35, 1.38, 0.15); cp.rotation.z = 0.09; mon.add(cp);
  const steel = mat.solid("#D9D2D6", { roughness: 0.35, metalness: 0.2 }), bunch = group(mesh(new THREE.TorusGeometry(0.32, 0.05, 10, 32), steel, at(0, -0.32, 0))), ks = [-0.42, 0, 0.42].map((a, i) => { const k = group(mesh(new THREE.TorusGeometry(0.13, 0.055, 8, 20), steel, at(0, -0.12, 0)), mesh(rbox(0.085, 0.62, 0.07, 0.02, 1), steel, at(0, -0.54, 0)), ...[0, 0.13].map((y) => mesh(rbox(0.2, 0.075, 0.07, 0.015, 1), steel, at(0.1, -0.8 + y, 0)))); k.position.set(0.3 * Math.sin(a), -0.32 - 0.3 * Math.cos(a), 0.03 * i); k.userData.a = a; bunch.add(k); return k; }); bunch.position.set(1.62, -0.35, 1.0); mon.add(bunch);
  pc.userData.cap = cp; pc.userData.keys2 = (T, amp = 0.3) => { bunch.rotation.z = amp * 0.6 * Math.sin(T * 9); ks.forEach((k, i) => { k.rotation.z = k.userData.a * 0.75 + amp * Math.sin(T * 11 + i * 1.4); }); }; pc.userData.keys2(0, 0.1); return pc;
}

// ------------------------------------------------------------------ what already existed
/** a little shop with an awning. Origin on the floor, 2.2 wide */
export function shop() {
  const g = group(mesh(rbox(2.0, 1.75, 1.05, 0.08, 3), mat.white(), at(0, 0.88, 0)), mesh(rbox(2.2, 0.44, 0.26, 0.08, 3), mat.black(), at(0, 1.86, 0.44)), mesh(rbox(0.52, 1.0, 0.06, 0.03, 2), mat.black(), at(-0.56, 0.5, 0.54)), mesh(rbox(0.86, 0.6, 0.06, 0.04, 2), mat.black(), at(0.38, 0.72, 0.54))), t = decal(2.0, 0.36, (x, w, h) => print(x, "SHOP", w / 2, h / 2 + 0.12, 0.24, { set: "head" }), { ppu: 240 }); t.position.set(0, 1.86, 0.576); g.add(t);
  for (let i = 0; i < 7; i += 1) { const a = mesh(rbox(0.3, 0.48, 0.07, 0.03, 2), i % 2 ? mat.white() : mat.brick(), at((i - 3) * 0.3, 1.46, 0.72)); a.rotation.x = -0.65; g.add(a); }
  const goods = decal(0.74, 0.48, (x) => { ["#C65A4C", "#E2C08A", "#8FA66E"].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(0.16 + i * 0.21, 0.3, 0.1, 0, 7); x.fill(); }); }, { ppu: 200 }); goods.position.set(0.38, 0.72, 0.58); g.add(goods); return g;
}
const RED = "#C4584B", LEAF = "#7F9A62", BREAD = "#D6A867";
/** groceries: milk, bread, tomatoes, a leek and a carrot-free bag. Origin on the floor of whatever they lie in */
export function groceries() {
  const milk = group(mesh(rbox(0.6, 0.9, 0.6, 0.05, 2), mat.white(), at(0, 0.45, 0)), mesh(new THREE.CylinderGeometry(0.03, 0.42, 0.36, 4).rotateY(Math.PI / 4), mat.lav(), at(0, 1.07, 0)), mesh(rbox(0.56, 0.12, 0.05, 0.02, 1), mat.white(), at(0, 1.27, 0))), word = decal(0.54, 0.3, (x, w, h) => print(x, "MILK", w / 2, h / 2 + 0.07, 0.14, { set: "head", color: PAL.black }), { ppu: 300 }); word.position.set(0, 0.5, 0.306); milk.add(word); milk.position.set(-0.72, 0, 0.1); milk.rotation.y = 0.16;
  const loaf = mesh(new THREE.CapsuleGeometry(0.24, 1.25, 8, 20), mat.solid(BREAD), at(0.02, 0.86, -0.12)); loaf.rotation.z = -0.32; const cuts = [-0.3, 0, 0.3].map((y) => { const c = mesh(rbox(0.3, 0.06, 0.05, 0.02, 1), mat.solid("#F0D7AC"), at(0, y, 0.225)); c.rotation.z = 0.5; loaf.add(c); return c; });
  const tom = [[0.5, 0.3, 0.26], [0.92, 0.28, 0.14], [0.7, 0.66, 0.16]].map(([x, y, z]) => group(mesh(new THREE.SphereGeometry(0.28, 24, 18), mat.solid(RED), at(x, y, z)), mesh(new THREE.ConeGeometry(0.1, 0.1, 6), mat.solid(LEAF), at(x, y + 0.29, z)))), leek = group(mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.9, 16), mat.white(), at(0, 0.45, 0)), ...[-0.25, 0, 0.25].map((a) => { const l = mesh(rbox(0.15, 0.85, 0.05, 0.04, 2), mat.solid(LEAF), at(a * 1.1, 1.22, 0)); l.rotation.z = -a; return l; })); leek.position.set(0.5, 0.2, -0.3); leek.rotation.z = -0.18; return group(milk, loaf, ...tom, leek);
}
/** a shopping trolley, full. roll(d) turns the wheels. Origin on the floor, 2.7 wide */
export function trolley() {
  const m = mat.white(), g = new THREE.Group(), wire = (a, b, r = 0.035) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), q = mesh(new THREE.CylinderGeometry(r, r, A.distanceTo(B), 8), m); q.position.copy(A).lerp(B, 0.5); q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); g.add(q); };
  const y0 = 0.95, y1 = 1.85, F = [[-1.1, y0], [1.05, y0], [1.35, y1], [-1.35, y1]]; [0.55, -0.55].forEach((z) => { F.forEach((p, i) => { const q = F[(i + 1) % 4]; wire([...p, z], [...q, z], 0.055); }); for (let i = 1; i < 7; i += 1) wire([mix(-1.1, 1.05, i / 7), y0, z], [mix(-1.35, 1.35, i / 7), y1, z]); [0.35, 0.68].forEach((k) => wire([mix(-1.1, -1.35, k), mix(y0, y1, k), z], [mix(1.05, 1.35, k), mix(y0, y1, k), z])); wire([-1.0, y0, z], [-0.85, 0.32, z], 0.055); wire([0.95, y0, z], [0.85, 0.32, z], 0.055); wire([-0.85, 0.32, z], [0.85, 0.32, z], 0.055); });
  F.forEach((p) => wire([...p, 0.55], [...p, -0.55], 0.055)); wire([-1.35, y1, 0.55], [-1.75, y1 + 0.3, 0.55], 0.055); wire([-1.35, y1, -0.55], [-1.75, y1 + 0.3, -0.55], 0.055); const grip = mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.35, 14).rotateX(Math.PI / 2), mat.lav(), at(-1.77, y1 + 0.31, 0)); g.add(grip, mesh(new THREE.BoxGeometry(2.1, 0.05, 1.0), mat.solid("#BFB3B8"), at(0, y0, 0)));
  const wh = [-0.85, 0.85].flatMap((x) => [0.5, -0.5].map((z) => { const w = group(mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.12, 20).rotateX(Math.PI / 2), mat.black()), mesh(new THREE.BoxGeometry(0.2, 0.05, 0.14), m)); w.position.set(x, 0.17, z); g.add(w); return w; })), food = groceries(); food.position.set(0, y0 + 0.04, 0); g.add(food); g.userData = { roll(d) { wh.forEach((w) => { w.rotation.z = -d / 0.17; }); }, food }; return g;
}
/** a sheet over something, that flies off. shape(p, T): 0 = lies over a thing w wide and h high, 1 = gone upwards. Origin on the floor under the thing */
export function cloth(w, h, d = 1.2, color = "#A083C2") {
  const nx = 26, ny = 22, q = new THREE.PlaneGeometry(1, 1, nx, ny), P = q.attributes.position, m = new THREE.Mesh(q, new THREE.MeshStandardMaterial({ color, side: THREE.DoubleSide, roughness: 0.9 })); m.frustumCulled = false; const base = Array.from({ length: P.count }, (_, i) => [P.getX(i) * 2, P.getY(i) * 2]);
  m.userData = { shape(p, T) { m.visible = p < 1; if (!m.visible) return; base.forEach(([u, v], i) => {
    const W = w / 2 + 0.12, D = d / 2 + 0.12, a = u * (W + h * 0.92), b = v * (D + h * 0.92), ox = Math.max(0, Math.abs(a) - W), oz = Math.max(0, Math.abs(b) - D), fall = Math.min(h * 0.95, Math.hypot(ox, oz)), flare = 0.13 * fall * (1 + 0.6 * Math.sin((a - b) * 5)), x = Math.sign(a) * (Math.min(Math.abs(a), W) + (ox ? flare : 0)), z = Math.sign(b) * (Math.min(Math.abs(b), D) + (oz ? flare : 0)), y = h + 0.06 - fall - 0.05 * Math.sin(u * 3) ** 2;
    const k = E.io2(clamp(p * 1.6)), fx = u * w * 0.62 + 2.4 * p * p, fy = h + 0.4 + 6.5 * p * p + v * 0.9 * (1 - p) + 0.35 * Math.sin(u * 4 + T * 13), fz = v * 0.6 + 0.35 * Math.sin(v * 4 + T * 11) + 0.6; P.setXYZ(i, mix(x, fx, k), mix(y, fy, k), mix(z, fz, k)); }); P.needsUpdate = true; q.computeVertexNormals(); } };
  m.userData.shape(0, 0); return m;
}

// ------------------------------------------------------------------ the reel
const TW = (p) => (typeof p === "string" ? em(p) : p.w * 0.86), T1 = [WORDS[0], "design"], T2 = [WORDS[1], WORDS[2]], GAP = 0.28, wide = (l) => l.reduce((a, p) => a + TW(p), 0) + GAP * (l.length - 1), ALL = wide([...T1, ...T2]);
/** the Telugu line in two rows, centred on px: the same print as printTelugu, only broken after "design" */
export function telugu2(x, px, y1, y2, h, color) { const s = h / cap("head"), off = (from) => (from ? (ALL - wide(T2)) / 2 : -(ALL - wide(T1)) / 2) * s; printTelugu(x, px - off(0), y1, h, { color, from: 0, to: 2 }); printTelugu(x, px - off(1), y2, h, { color, from: 2, to: 4 }); }
export const telugu2Width = (h) => (Math.max(wide(T1), wide(T2)) * h) / cap("head");
export const REEL = { w: 3.25, h: 5.7 };
const heart = (x, a, b, r) => { x.beginPath(); x.moveTo(a, b + r * 0.9); x.bezierCurveTo(a - r * 1.5, b - r * 0.1, a - r * 0.8, b - r * 1.1, a, b - r * 0.35); x.bezierCurveTo(a + r * 0.8, b - r * 1.1, a + r * 1.5, b - r * 0.1, a, b + r * 0.9); x.fill(); };
const icons = (x, w, h) => { x.fillStyle = x.strokeStyle = PAL.black; heart(x, w - 0.36, h * 0.47, 0.17); rr(x, w - 0.54, h * 0.56, 0.36, 0.28, 0.1); x.fill(); x.beginPath(); x.moveTo(w - 0.45, h * 0.56 + 0.24); x.lineTo(w - 0.45, h * 0.56 + 0.4); x.lineTo(w - 0.3, h * 0.56 + 0.25); x.fill(); x.lineWidth = 0.07; x.lineJoin = x.lineCap = "round"; x.beginPath(); x.moveTo(w - 0.53, h * 0.69); x.lineTo(w - 0.19, h * 0.67); x.lineTo(w - 0.37, h * 0.73); x.closePath(); x.stroke(); x.fillStyle = "rgba(11,9,11,.25)"; rr(x, 0.25, h - 0.2, w - 0.5, 0.06, 0.03); x.fill(); };
const pill = (x, w, y, H) => { rr(x, 0.18, y, w - 0.36, H, 0.24); x.fillStyle = PAL.black; x.fill(); };
/** what the phone shows: one of the host's reels (the coin itself is a real thing in front of the glass). telugu: captions in Telugu; none: without; english: in letters you can read */
const DRAW = {
  none: (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#F7E8D5"); g.addColorStop(1, "#D9C9E8"); x.fillStyle = g; x.fillRect(0, 0, w, h); icons(x, w, h); },
  telugu: (x, w, h) => { DRAW.none(x, w, h); pill(x, w, h * 0.715, 1.02); const k = Math.min(0.25, (0.25 * (w - 0.6)) / telugu2Width(0.25)); telugu2(x, w / 2, h * 0.715 + 0.42, h * 0.715 + 0.83, k, PAL.white); },
  english: (x, w, h) => { DRAW.none(x, w, h); pill(x, w, h * 0.715, h * 0.18); const k = Math.min(0.27, (w - 0.6) * cap("head") / em("chala bagundi")), y = h * 0.715 + h * 0.09; print(x, "Ee design", w / 2, y - 0.05, k, { set: "head" }); print(x, "chala bagundi", w / 2, y + k + 0.09, k, { set: "head" }); },
};

/** the same screens on a phone of any size */
export const SCREENS = Object.fromEntries(Object.entries(DRAW).map(([n, f]) => [n, (x, w, h) => { const k = w / (REEL.w - 0.22); x.save(); x.scale(k, k); f(x, w / k, h / k); x.restore(); }]));

// ------------------------------------------------------------------ the tools that aren't there
/** a chest of four drawers for Old Computer to stand on. pull(i, p): 0 shut, 1 wide open. Nothing is in them. Origin on the floor */
export const CHEST = { w: 3.4, h: 3.3, d: 2.2, out: 2.0 };
export function chest(names) {
  const { w, h, d, out } = CHEST, n = names.length, H = (h - 0.3) / n, wall = mat.solid("#4A414A"), g = group(mesh(rbox(w, h, d, 0.16, 4), mat.black(), at(0, h / 2, -0.1)), mesh(rbox(w + 0.24, 0.16, d + 0.24, 0.06, 2), mat.white(), at(0, h, -0.05)));
  const D = names.map((t, i) => { const y = h - 0.22 - H * (i + 0.5), a = w - 0.3, b = H - 0.09, front = mesh(rbox(a, b, 0.16, 0.07, 3), mat.white()), l = decal(a - 0.3, b - 0.1, (x, p, q) => print(x, t, 0.12, q / 2 + 0.12, 0.24, { set: "head", color: PAL.black, align: "left" }), { ppu: 200 }), knob = mesh(rbox(0.78, 0.13, 0.13, 0.05, 2), mat.black(), at(a / 2 - 0.62, 0, 0.13)); l.position.z = 0.086;
    const L = out + 0.15, bx = group(mesh(new THREE.BoxGeometry(a - 0.16, 0.05, L), mat.solid("#CDC2C8"), at(0, -b / 2 + 0.06, -L / 2)), ...[-1, 1].map((s) => mesh(new THREE.BoxGeometry(0.06, b - 0.16, L), mat.solid("#EFE8EC"), at(s * (a / 2 - 0.11), 0, -L / 2))), mesh(new THREE.PlaneGeometry(a - 0.2, b - 0.1), wall, at(0, 0, -L + 0.02))); const o = group(front, l, knob, bx); o.position.set(0, y, d / 2 - 0.08); g.add(o); return { o, bx, y }; });
  g.userData = { TOP: h + 0.08, D, H, pull(i, p) { D[i].o.position.z = d / 2 - 0.08 + out * (0.42 + 0.19 * i) * p; D[i].bx.visible = p > 0.005; } }; names.forEach((_, i) => g.userData.pull(i, 0)); return g;
}
/** a moth: two pale wings on a small body. fly(T) flaps. Origin in the middle */
export function moth() { const s = new THREE.Shape(); s.moveTo(0, -0.05); s.bezierCurveTo(0.1, 0.3, 0.55, 0.42, 0.62, 0.2); s.bezierCurveTo(0.62, 0.02, 0.4, -0.02, 0.36, -0.1); s.bezierCurveTo(0.4, -0.34, 0.1, -0.36, 0, -0.05); const m = mat.solid("#E9DCCB", { side: THREE.DoubleSide }), w = [1, -1].map((k) => { const p = group(mesh(new THREE.ShapeGeometry(s, 12), m), mesh(new THREE.CircleGeometry(0.07, 18), mat.flat("#8E8580", { side: THREE.DoubleSide }), at(0.4, 0.17, 0.01))); p.scale.x = k; return p; }), g = group(...w, mesh(new THREE.CapsuleGeometry(0.055, 0.3, 6, 12), mat.black(), at(0, -0.02, 0.02))); g.userData = { fly(T) { const a = 0.25 + 0.9 * Math.abs(Math.sin(T * 13)); w[0].rotation.y = -a; w[1].rotation.y = a; } }; return g; }

/** one of four giant steps, with its number on the front. Origin on the floor, in the middle of its front edge; it reaches L back */
export function step(n, { w = 6.4, h = 1.3, face = h, l = 12 } = {}) { const top = mat.white(), g = group(mesh(rbox(w, h, l, 0.12, 4), top, at(0, h / 2, -l / 2)), mesh(rbox(w + 0.06, 0.16, l, 0.05, 2), mat.lav(), at(0, h - 0.06, -l / 2 + 0.03))), t = text3(String(n), mat.black(), { size: face * 0.6, depth: 0.2, bevel: 0.03 }); t.position.set(0, h - face * 0.56, 0.08); g.add(t); return g; }
export { tint, FOV, seg };
