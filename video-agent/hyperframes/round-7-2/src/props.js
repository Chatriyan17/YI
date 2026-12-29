// The things only this round has: thick soup (streams, puddles, a wave), the pizza box, the three boxes with a front that folds down, and what's in the kitchen.
import { THREE, PAL, E, seg, mix, clamp, mat, mesh, group, rbox, extrude, decal, print, rr, em, cap, blob, card, label } from "./lib.js";
import { powerBox, GROUPS } from "./powers.js";

const at = (x, y, z = 0) => ({ x, y, z }), TAU = Math.PI * 2;
export const RED = "#A5443D"; // the soup
export const soupy = (o = {}) => mat.solid(RED, { roughness: 0.34, emissive: new THREE.Color(RED), emissiveIntensity: 0.12, side: THREE.DoubleSide, ...o });

// ------------------------------------------------------------------ soup. Everything follows from the film second, nothing is remembered
/** a thick stream: run(place, radius) with place(u) -> [x, y, z] and radius(u), u = 0 to 1 along it. Both ends are round */
export function stream(m = soupy(), n = 30, sides = 14) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array((n + 1) * sides * 3), nor = new Float32Array(pos.length), idx = [], P = Array.from({ length: n + 1 }, () => new THREE.Vector3()), t = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), up = new THREE.Vector3(0.05, 0.09, 0.99);
  for (let i = 0; i < n; i += 1) for (let j = 0; j < sides; j += 1) { const p = i * sides + j, q = i * sides + ((j + 1) % sides); idx.push(p, p + sides, q, q, p + sides, q + sides); }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); geo.setIndex(idx);
  const s = new THREE.Mesh(geo, m); s.frustumCulled = false;
  s.userData.run = (place, radius) => {
    P.forEach((p, i) => p.set(...place(i / n)));
    let len = 0; const at0 = P.map((p, i) => (i ? (len += p.distanceTo(P[i - 1])) : 0));
    for (let i = 0; i <= n; i += 1) {
      t.copy(P[Math.min(n, i + 1)]).sub(P[Math.max(0, i - 1)]); if (t.lengthSq() < 1e-9) t.set(0, -1, 0); t.normalize(); a.crossVectors(t, up).normalize(); b.crossVectors(t, a);
      let r = radius(i / n); const e = Math.min(at0[i], len - at0[i]); if (e < r) r = Math.sqrt(Math.max(0, r * r - (r - e) ** 2)); // the ends are half balls
      for (let j = 0; j < sides; j += 1) { const q = (j / sides) * TAU, c = Math.cos(q), d = Math.sin(q), k = (i * sides + j) * 3, x = a.x * c + b.x * d, y = a.y * c + b.y * d, z = a.z * c + b.z * d; pos[k] = P[i].x + x * r; pos[k + 1] = P[i].y + y * r; pos[k + 2] = P[i].z + z * r; nor[k] = x; nor[k + 1] = y; nor[k + 2] = z; }
    }
    geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true;
  };
  return s;
}
/** a puddle made of round pieces that run together: put(i, x, z, r). Every piece has the same flat top, so they look like one */
export function puddle(n, m = soupy(), h = 0.12) {
  const prof = [[0, h]]; for (let i = 0; i <= 8; i += 1) { const a = (i / 8) * Math.PI * 0.5; prof.push([1 - 0.13 + 0.13 * Math.sin(a), h * Math.cos(a)]); }
  const geo = new THREE.LatheGeometry(prof.map((p) => new THREE.Vector2(Math.max(0.0001, p[0]), p[1])), 56), all = Array.from({ length: n }, () => mesh(geo, m)), g = group(...all);
  g.userData.put = (i, x, z, r) => { const q = all[i]; q.visible = r > 0.02; if (q.visible) { q.position.set(x, 0.002, z); q.scale.set(r, Math.min(1, r * 1.6), r); } }; all.forEach((q) => { q.visible = false; }); return g;
}
/** the low wave: a loaf of soup, steep in front, long behind. run(x, z, h, width) rolls to the left */
export function wave(m = soupy()) {
  const geo = new THREE.SphereGeometry(1, 48, 20, 0, TAU, 0, Math.PI / 2), p = geo.attributes.position, src = p.array.slice(), w = new THREE.Mesh(geo, m); w.frustumCulled = false;
  w.userData.run = (T, x, z, h, wide = 2.2) => { w.visible = h > 0.02; if (!w.visible) return; for (let i = 0; i < p.count; i += 1) { const a = src[i * 3], b = src[i * 3 + 1], c = src[i * 3 + 2], y = b * h * (1 + 0.06 * Math.sin(c * 5 + T * 6)); p.setXYZ(i, x + a * (a < 0 ? 0.85 : 2.6) - 0.42 * y * b, y, z + Math.sign(c) * Math.abs(c) ** 0.7 * wide); } p.needsUpdate = true; geo.computeVertexNormals(); };
  return w;
}
/** the soft ring that runs out from a splash. run(T, t, { to }) */
export function swell(m = soupy()) { const s = mesh(new THREE.TorusGeometry(1, 0.13, 14, 56).rotateX(Math.PI / 2), m); s.userData.run = (T, t, { from = 0.4, to = 2.4, dur = 0.7 } = {}) => { const p = seg(T, t, t + dur, E.out3); s.visible = T >= t && p < 0.98; const r = mix(from, to, p); s.scale.set(r, 2.4 * (1 - p) + 0.05, r); s.position.y = 0.06; }; return s; }
/** one big drop that falls onto (x, 0, z) and lands at t; its puddle is up to you */
export function plop(m = soupy()) { const d = mesh(new THREE.SphereGeometry(1, 28, 20), m); d.userData.run = (T, t, [x, y, z], r = 0.34, fall = 0.42) => { const p = seg(T, t - fall, t); d.visible = T > t - fall && T < t + 0.02; d.position.set(x, mix(y, r * 0.6, p * p), z); d.scale.set(r * (1 - 0.12 * p), r * (1 + 0.3 * p), r * (1 - 0.12 * p)); }; return d; }
/** soup on somebody's head: a cap that runs down. Origin where it sits */
export function dollop(r = 0.6) { const m = soupy(), g = group(mesh(new THREE.SphereGeometry(r, 32, 14, 0, TAU, 0, Math.PI / 2), m)); g.children[0].scale.y = 0.42; [[-0.86, 0.1, 0.42], [-0.4, 0.75, 0.24], [0.15, 0.88, 0.5], [0.66, 0.6, 0.3], [0.9, -0.1, 0.44]].forEach(([x, z, l]) => { g.add(mesh(new THREE.CapsuleGeometry(r * 0.17, r * l * 1.6, 6, 14), m, at(x * r * 0.92, -r * l * 0.7, z * r * 0.92))); }); return g; }
/** a chilli as long as your arm */
export function chilli(l = 0.9) { const c = new THREE.CatmullRomCurve3([[-0.5, 0.1, 0], [-0.2, 0, 0], [0.15, 0.02, 0], [0.5, 0.2, 0]].map((p) => new THREE.Vector3(...p.map((v) => v * l)))), s = stream(mat.solid("#8E2B26", { roughness: 0.3 }), 24, 12); s.userData.run((u) => c.getPoint(u).toArray(), (u) => l * 0.105 * (1 - 0.82 * u ** 1.6)); return group(s, mesh(new THREE.CylinderGeometry(0.018 * l, 0.03 * l, 0.2 * l, 8), mat.solid("#6F7D4E"), Object.assign(at(-0.57 * l, 0.15 * l), {})), mesh(new THREE.SphereGeometry(0.085 * l, 14, 10), mat.solid("#6F7D4E"), at(-0.49 * l, 0.1 * l))); }

// ------------------------------------------------------------------ the pizza box
const CARD = "#D9B78C", CARDIN = "#E8CDA8";
/** pizzaBox(w): cardboard, w wide and deep, origin in the middle of its bottom. lid(p) opens it, bottom(p) lets the floor fall out, soup(p) fills it, soak(p) */
export function pizzaBox(w = 3.9) {
  const h = 0.3, t = 0.07, m = mat.solid(CARD, { roughness: 0.9 }), inn = mat.solid(CARDIN, { roughness: 0.9, side: THREE.DoubleSide }), g = new THREE.Group(), lid = new THREE.Group(), floor = new THREE.Group();
  const wall = (x, z, a) => { const q = mesh(rbox(w, h, t, 0.03, 2), m, at(x, h / 2, z)); q.rotation.y = a; g.add(q); }; wall(0, w / 2 - t / 2, 0); wall(0, -w / 2 + t / 2, 0); wall(w / 2 - t / 2, 0, Math.PI / 2); wall(-w / 2 + t / 2, 0, Math.PI / 2);
  floor.add(mesh(rbox(w, 0.06, w, 0.03, 2), inn, at(0, 0, w / 2))); floor.position.set(0, 0.03, -w / 2); g.add(floor);
  const top = decal(w - 0.1, w - 0.1, (x, a) => { x.strokeStyle = x.fillStyle = RED; x.lineWidth = 0.07; rr(x, 0.16, 0.16, a - 0.32, a - 0.32, 0.12); x.stroke(); x.beginPath(); x.arc(a / 2, a * 0.42, a * 0.25, 0, 7); x.stroke(); [[-0.1, -0.08], [0.09, -0.11], [0.02, 0.07], [-0.13, 0.08], [0.15, 0.06]].forEach(([p, q]) => { x.beginPath(); x.arc(a / 2 + p * a, a * 0.42 + q * a, a * 0.035, 0, 7); x.fill(); }); print(x, "PIZZA", a / 2, a * 0.89, a * 0.12, { set: "head", color: RED }); }, { ppu: 150 }); top.rotation.x = -Math.PI / 2; top.position.set(0, 0.045, w / 2); top.renderOrder = 1;
  lid.add(mesh(rbox(w + 0.05, 0.08, w + 0.05, 0.035, 2), m, at(0, 0, w / 2)), top); lid.position.set(0, h + 0.03, -w / 2); g.add(lid);
  [0, 1, 2, 3].forEach((k) => { const q = group(); const d = decal(1.7, h, (x, a, b) => print(x, "PIZZA", a / 2, b / 2 + 0.085, 0.17, { set: "head", color: RED, track: 0.05 }), { ppu: 220 }); d.position.set(0, h / 2, w / 2 + 0.006); q.add(d); q.rotation.y = (k * Math.PI) / 2; g.add(q); });
  const fill = mesh(rbox(w - 0.2, 0.2, w - 0.2, 0.09, 3), soupy(), at(0, 0.1, 0)); g.add(fill);
  g.userData = { w, h, lid(p) { lid.rotation.x = -1.9 * p; }, bottom(p) { floor.rotation.x = 1.75 * p; }, soup(p) { fill.visible = p > 0.02; fill.scale.set(Math.min(1, 0.4 + p), Math.max(0.05, p), Math.min(1, 0.4 + p)); fill.position.y = 0.06 + 0.1 * p; } }; g.userData.lid(0); g.userData.bottom(0); g.userData.soup(0); return g;
}

// ------------------------------------------------------------------ the three boxes, with a front that folds down like a counter
/** openBox(i): closed it looks like powerBox(i) of the kit (same measures). open(p) folds the front down (it lies on the floor then) and writes the name on the lid, lid(p) lifts the lid */
export function openBox(i) {
  const pb = powerBox(i), { W: w, H: h, D: d } = pb.userData, [, under, lid, sign] = pb.children, skin = mat.solid("#F6F1F4", { roughness: 0.85, emissive: new THREE.Color("#FFFFFF"), emissiveIntensity: 0.12 }), room = mat.solid("#E9E0EC", { roughness: 0.95, emissive: new THREE.Color("#FFFFFF"), emissiveIntensity: 0.1 }), t = 0.12, g = new THREE.Group();
  g.add(mesh(rbox(t, h, d, 0.05, 3), skin, at(-w / 2 + t / 2, h / 2, 0)), mesh(rbox(t, h, d, 0.05, 3), skin, at(w / 2 - t / 2, h / 2, 0)), mesh(new THREE.BoxGeometry(w - 0.1, h - 0.04, t), room, at(0, h / 2, -d / 2 + t / 2)), mesh(new THREE.BoxGeometry(w - 0.1, 0.05, d - 0.1), room, at(0, 0.025, 0)), mesh(new THREE.BoxGeometry(w - 0.1, 0.06, d - 0.1), room, at(0, h - 0.4, 0)), under, lid);
  const front = new THREE.Group(), leaf = mesh(rbox(w, h, t, 0.055, 3), mat.solid("#B4AFB2", { roughness: 0.9, emissive: new THREE.Color("#FFFAFD"), emissiveIntensity: 0.48 }), /* it glows a little, or its white would turn grey as it falls: that flickers */ at(0, h / 2, 0)); sign.position.set(0, 1.2, t / 2 + 0.008); front.add(leaf, sign); front.position.set(0, 0, d / 2 - t / 2); g.add(front);
  const name = decal(2.4, 0.5, (x, a, b) => print(x, GROUPS[i][1], a / 2, b / 2 + 0.15, 0.3, { set: "head", color: PAL.black }), { ppu: 300 }); name.position.set(0, 0, d / 2 + 0.108); name.renderOrder = 1; lid.add(name);
  g.userData = { ...pb.userData, front, open(p) { front.rotation.x = (Math.PI / 2) * p; front.position.y = 0.07 * Math.min(1, Math.max(0, p)); name.userData.p = clamp((p - 0.6) * 3); }, far(v, shut = 0) { const q = Math.max(shut, v * (name.userData.p || 0)); name.material.opacity = q; name.visible = q > 0.01; } }; g.userData.lid(0); g.userData.open(0); return g;
}

// ------------------------------------------------------------------ the kitchen
/** the order on its pulley: SOUP, NOT SPICY. Origin at the wire */
export function slip() { const c = card(1.9, 1.25, 0.1, (x, w) => { print(x, "ORDER", w / 2, 0.3, 0.13, { color: "#8E8580", track: 0.08 }); print(x, "SOUP", w / 2, 0.72, 0.3, { set: "head", color: PAL.black }); print(x, "NOT SPICY", w / 2, 1.07, 0.2, { set: "head", color: RED }); }, { edge: 0.045, rim: 0.001, gap: 0.001, depth: 0.06, ppu: 260 }); c.position.y = -1.02; const wheel = mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.12, 24).rotateX(Math.PI / 2), mat.black()), hook = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.34, 8), mat.black(), at(0, -0.2, 0)), body = group(c, hook); return Object.assign(group(wheel, body), { userData: { swing(a) { body.rotation.z = a; }, wheel } }); }
/** a pot as big as a truck, black, with two handles. Origin on the floor, TOP = its rim. level(T) moves the soup */
export function pot(R = 1.2, H = 1.7) {
  const k = mat.black({ side: THREE.DoubleSide, roughness: 0.45 }), w = mat.white(), P = [[0, 0], [R * 0.86, 0], [R, 0.16], [R, H - 0.1], [R + 0.1, H], [R - 0.05, H], [R - 0.08, H - 0.3]].map((p) => new THREE.Vector2(...p)), s = mesh(new THREE.CylinderGeometry(R - 0.07, R - 0.07, 0.06, 56), soupy(), at(0, H - 0.17, 0)), bub = [0, 1, 2, 3].map(() => mesh(new THREE.SphereGeometry(0.17, 18, 12), soupy()));
  const g = group(mesh(new THREE.LatheGeometry(P, 64), k), s, ...bub, ...[-1, 1].map((q) => { const h = mesh(new THREE.TorusGeometry(0.26, 0.08, 12, 28), w, at(q * (R + 0.12), H * 0.72, 0)); return h; })), band = decal(1.5, 0.5, (x, a, b) => print(x, "SOUP", a / 2, b / 2 + 0.17, 0.34, { set: "head", color: PAL.white }), { ppu: 200 }); band.position.set(0, H * 0.46, R + 0.04); g.add(band);
  g.userData = { TOP: H, band, level(T, on = 1) { s.visible = on > 0; bub.forEach((b, i) => { const u = (T * 1.1 + i * 0.27) % 1, a = i * 2.4; b.visible = on > 0; b.position.set(0.62 * R * Math.cos(a), H - 0.2, 0.55 * R * Math.sin(a)); b.scale.setScalar(Math.max(0.01, Math.sin(Math.PI * u))); }); } }; return g;
}
/** a ladle; origin at the end of its handle, the cup hangs 1.5 below */
export function ladle() { const m = mat.white({ side: THREE.DoubleSide, roughness: 0.4 }); return group(mesh(new THREE.CapsuleGeometry(0.065, 1.35, 6, 14), m, at(0, -0.7, 0)), mesh(new THREE.SphereGeometry(0.36, 28, 14, 0, TAU, Math.PI / 2, Math.PI / 2), m, at(0, -1.4, 0.3)), mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.04, 28), soupy(), at(0, -1.44, 0.3))); }
/** a cook's hat for the robot (never for a logo): robot.userData.head.add(cookHat()) */
export function cookHat() { const w = mat.solid("#FFFFFF", { roughness: 0.9 }), g = group(mesh(new THREE.CylinderGeometry(0.47, 0.44, 0.46, 32), w, at(0, 0.22, 0)), mesh(new THREE.SphereGeometry(0.42, 24, 16), w, at(0, 0.66, 0))); for (let k = 0; k < 6; k += 1) g.add(mesh(new THREE.SphereGeometry(0.27, 20, 14), w, at(0.38 * Math.cos(k * 1.047), 0.6, 0.38 * Math.sin(k * 1.047)))); g.position.y = 0.74; return g; }
/** a spoon as tall as you, bowl up. Origin at the end of the handle, 2 high */
export function spoon(m = mat.black({ roughness: 0.35 })) { const s = mesh(new THREE.SphereGeometry(0.34, 28, 18), m, at(0, 1.72, 0)); s.scale.set(0.8, 1.15, 0.3); const hollow = mesh(new THREE.SphereGeometry(0.27, 24, 16), mat.solid("#4A434C", { roughness: 0.5 }), at(0, 1.73, 0.06)), full = mesh(new THREE.SphereGeometry(0.28, 24, 16), soupy(), at(0, 1.73, 0.09)); hollow.scale.set(0.8, 1.15, 0.24); full.scale.set(0.8, 1.12, 0.36); full.visible = false; const g = group(mesh(new THREE.CapsuleGeometry(0.075, 1.3, 6, 14), m, at(0, 0.7, 0)), s, hollow, full); g.userData = { full(v) { full.visible = v; } }; return g; }
/** a stove, cold: white, four black plates' worth of nothing, an empty pan. Origin on the floor. on(p) = the plates glow */
export function stove() {
  const W = 1.7, H = 1.35, g = group(mesh(rbox(W, H, 1.3, 0.1, 4), mat.white(), at(0, H / 2, 0)), mesh(rbox(W + 0.06, 0.1, 1.36, 0.04, 2), mat.black(), at(0, H, 0))), f = decal(W - 0.1, H - 0.1, (x, w) => { x.fillStyle = PAL.black; [0.28, 0.6, 1.0, 1.32].forEach((a) => { x.beginPath(); x.arc(a, 0.2, 0.085, 0, 7); x.fill(); }); rr(x, 0.16, 0.42, w - 0.32, 0.68, 0.08); x.fillStyle = "#3A343B"; x.fill(); rr(x, 0.3, 0.5, w - 0.6, 0.07, 0.035); x.fillStyle = PAL.white; x.fill(); }, { ppu: 220 }); f.position.set(0, H / 2, 0.66); g.add(f);
  const pan = group(mesh(new THREE.LatheGeometry([[0, 0], [0.5, 0], [0.56, 0.08], [0.58, 0.52], [0.53, 0.52], [0.5, 0.1], [0, 0.08]].map((p) => new THREE.Vector2(...p)), 40), mat.solid("#B5ABA8", { side: THREE.DoubleSide, roughness: 0.4 })), ...[-1, 1].map((s) => mesh(new THREE.TorusGeometry(0.12, 0.04, 8, 20), mat.black(), at(s * 0.62, 0.36, 0)))); pan.position.set(0, H + 0.05, 0.05); g.add(pan); g.userData = { TOP: H, pan }; return g;
}
/** the counter's bell. ring(T, t). Origin on the counter */
export function bell() { const dome = mesh(new THREE.SphereGeometry(0.34, 32, 16, 0, TAU, 0, Math.PI / 2), mat.solid("#D8A13C", { roughness: 0.3 }), at(0, 0.1, 0)), knob = mesh(new THREE.SphereGeometry(0.075, 14, 10), mat.black(), at(0, 0.5, 0)), g = group(mesh(new THREE.CylinderGeometry(0.39, 0.42, 0.1, 36), mat.black(), at(0, 0.05, 0)), dome, knob); g.userData = { ring(T, t) { const x = T - t; knob.position.y = 0.5 - (x > -0.06 && x < 0.1 ? 0.07 : 0); dome.rotation.z = x > 0 ? 0.12 * Math.exp(-3.5 * x) * Math.sin(28 * x) : 0; } }; return g; }
/** the bowl as big as a bathtub: black outside, white inside. Origin on the floor, 2R wide, TOP = its rim. fill(p) lets the soup rise */
export function bowl(R = 1.5) {
  const H = R * 0.8, out = [[0, 0], [R * 0.45, 0], [R * 0.48, 0.1], [R * 0.76, H * 0.32], [R * 0.95, H * 0.74], [R, H]], inn = [[R, H], [R * 0.93, H], [R * 0.87, H * 0.72], [R * 0.66, H * 0.36], [R * 0.3, H * 0.2], [0, H * 0.18]], v = (a) => a.map((p) => new THREE.Vector2(Math.max(0.0001, p[0]), p[1])), s = mesh(new THREE.CylinderGeometry(1, 1, 0.05, 64), soupy()), rim = mesh(new THREE.TorusGeometry(R * 0.965, R * 0.037, 12, 64).rotateX(Math.PI / 2), mat.white(), at(0, H, 0));
  const g = group(mesh(new THREE.LatheGeometry(v(out), 72), mat.black({ side: THREE.DoubleSide, roughness: 0.42 })), mesh(new THREE.LatheGeometry(v(inn), 72), mat.white({ side: THREE.DoubleSide })), rim, s); g.userData = { TOP: H, R, soup: s, fill(p, T = 0) { s.visible = p > 0.01; const y = mix(0.24, 0.86, p); s.position.y = H * y; const r = R * mix(0.42, 0.89, p ** 0.6); s.scale.set(r, 1, r); s.rotation.z = 0.02 * Math.sin(T * 7) * p; } }; g.userData.fill(0); return g;
}
/** an ice cream: a waffle cone, two scoops. Origin at the tip of the cone, 1.9 high */
export function cone() { const w = decal(1, 1, () => {}); void w; const waffle = new THREE.MeshStandardMaterial({ color: "#D9A866", roughness: 0.8 }), c = mesh(new THREE.ConeGeometry(0.42, 1.15, 32), waffle, at(0, 0.575, 0)); c.rotation.x = Math.PI; const g = group(c, mesh(new THREE.TorusGeometry(0.4, 0.07, 10, 32).rotateX(Math.PI / 2), waffle, at(0, 1.13, 0)), mesh(new THREE.SphereGeometry(0.46, 28, 20), mat.lav(), at(0, 1.36, 0)), mesh(new THREE.SphereGeometry(0.36, 28, 20), mat.white(), at(0, 1.82, 0))); return g; }
/** two words that belong together: SOUP | BOWL. Origin in the middle */
export function pair(a, b, w = 1.75, h = 0.36) { return decal(w, h, (x) => { rr(x, 0, 0, w, h, 0.07); x.fillStyle = PAL.white; x.fill(); x.save(); x.clip(); x.fillStyle = PAL.black; x.fillRect(w * 0.56, 0, w, h); x.restore(); const c = Math.min(h * 0.46, ((w * 0.5) / em(a, "head")) * cap("head")), d = Math.min(h * 0.46, ((w * 0.38) / em(b, "head")) * cap("head")); print(x, a, w * 0.28, h / 2 + c / 2, c, { set: "head", color: PAL.black }); print(x, b, w * 0.78, h / 2 + d / 2, d, { set: "head", color: PAL.white }); }, { ppu: 300 }); }

// ------------------------------------------------------------------ the microphone and its shelf
/** a microphone taller than Keyboard. Origin at its foot, 2.3 high */
export function mic() { const b = mat.black({ roughness: 0.45 }), g = group(mesh(new THREE.CylinderGeometry(0.24, 0.17, 1.35, 32), b, at(0, 0.68, 0)), mesh(new THREE.CylinderGeometry(0.31, 0.28, 0.16, 32), mat.white(), at(0, 1.4, 0)), mesh(new THREE.SphereGeometry(0.44, 36, 24), mat.solid("#B5ABA8", { roughness: 0.5 }), at(0, 1.84, 0))); [0, 1, 2].forEach((k) => { const r = mesh(new THREE.TorusGeometry(0.44 * Math.cos((k - 1) * 0.5), 0.022, 8, 48).rotateX(Math.PI / 2), b, at(0, 1.84 + 0.44 * Math.sin((k - 1) * 0.5), 0)); g.add(r); }); g.add(mesh(rbox(0.12, 0.26, 0.06, 0.03, 2), mat.brick(), at(0, 0.95, 0.225))); return g; }
/** a stand with a word on its front: 3 wide, TOP high */
export function plinth(word, { w = 3, h = 1.15, m = mat.white(), ink = PAL.black } = {}) { const k = Math.min(0.42, ((w - 0.4) / em(word, "head")) * cap("head")), f = decal(w - 0.1, h - 0.1, (x, a, b) => print(x, word, a / 2, b / 2 + k / 2, k, { set: "head", color: ink }), { ppu: 200 }), g = group(mesh(rbox(w, h, 1.7, 0.12, 4), m, at(0, h / 2, 0)), f); f.position.set(0, h / 2, 0.86); g.userData = { TOP: h }; return g; }
/** two more features: a button and a camera. Origin at the bottom */
export function pushButton() { return group(mesh(new THREE.CylinderGeometry(0.4, 0.44, 0.22, 36), mat.black(), at(0, 0.11, 0)), mesh(new THREE.CylinderGeometry(0.29, 0.31, 0.24, 36), mat.brick(), at(0, 0.3, 0))); }
export function photoCam() { const l = (r, d, m, z) => { const q = mesh(new THREE.CylinderGeometry(r, r, d, 36).rotateX(Math.PI / 2), m, at(0, 0.34, z)); return q; }; return group(mesh(rbox(1.05, 0.68, 0.42, 0.09, 3), mat.black(), at(0, 0.34, 0)), mesh(rbox(0.36, 0.16, 0.3, 0.05, 2), mat.black(), at(0, 0.73, 0)), l(0.27, 0.24, mat.white(), 0.26), l(0.2, 0.06, mat.solid("#4A434C"), 0.38), l(0.08, 0.02, mat.flat(PAL.white), 0.42)); }

// ------------------------------------------------------------------ the end
/** a question on a white board with a box to tick, 2.6 wide. tick(p) draws the tick. Origin at the bottom */
export function ask(l1, l2) {
  const w = 2.55, h = 1.42, c = card(w, h, 0.14, (x) => { const k = Math.min(0.3, ...[l1, l2].map((t) => ((w - 0.3) / em(t, "head")) * cap("head"))); print(x, l1, w / 2, 0.36, Math.min(0.24, k), { set: "head", color: PAL.black }); print(x, l2, w / 2, 0.74, k, { set: "head", color: PAL.black }); rr(x, w / 2 - 0.21, 0.88, 0.42, 0.42, 0.07); x.lineWidth = 0.05; x.strokeStyle = PAL.black; x.stroke(); }, { edge: 0.05, rim: 0.001, gap: 0.001, depth: 0.1, ppu: 300 }); c.position.y = h / 2 + 0.05;
  const T = decal(0.8, 0.8, (x) => { x.strokeStyle = "#8D68B5"; x.lineWidth = 0.12; x.lineCap = x.lineJoin = "round"; x.beginPath(); x.moveTo(0.2, 0.42); x.lineTo(0.36, 0.58); x.lineTo(0.68, 0.16); x.stroke(); }, { ppu: 300 }); T.position.set(0.03, h / 2 + 0.05 + (h / 2 - 1.05), 0.03); T.renderOrder = 3; const g = group(c, T); g.userData = { H: h, box: [0, T.position.y], tick(p) { T.visible = p > 0.01; T.scale.setScalar(Math.max(0.01, p)); } }; g.userData.tick(0); return g;
}
/** an ice cream in an envelope, with a stamp on it: 2.5 wide. Origin in the middle of its bottom edge */
export function letter() {
  const w = 2.6, h = 1.55, m = mat.solid("#FFFDFB", { roughness: 0.9, side: THREE.DoubleSide }), g = new THREE.Group(), ice = cone(); ice.position.set(-0.1, 0.35, -0.02); ice.scale.setScalar(1.12); ice.rotation.z = 0.12;
  const fr = card(w, h, 0.07, (x) => { x.strokeStyle = "#CDBFC8"; x.lineWidth = 0.03; x.beginPath(); x.moveTo(0, h); x.lineTo(w * 0.42, h * 0.42); x.moveTo(w, h); x.lineTo(w * 0.58, h * 0.42); x.stroke(); print(x, "DESSERT", 0.24, 0.95, 0.24, { set: "head", color: PAL.black, align: "left" }); x.fillStyle = PAL.lav; x.fillRect(w - 0.72, 0.16, 0.54, 0.64); x.strokeStyle = PAL.white; x.lineWidth = 0.05; x.setLineDash([0.05, 0.05]); x.strokeRect(w - 0.72, 0.16, 0.54, 0.64); x.setLineDash([]); x.fillStyle = PAL.white; x.beginPath(); x.arc(w - 0.45, 0.4, 0.13, 0, 7); x.fill(); x.beginPath(); x.moveTo(w - 0.56, 0.48); x.lineTo(w - 0.34, 0.48); x.lineTo(w - 0.45, 0.74); x.fill(); }, { edge: 0.035, rim: 0.001, gap: 0.001, depth: 0.05, ppu: 260 }); fr.position.set(0, h / 2, 0.52);
  const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(0.25, 0.85); s.lineTo(-0.25, 0.85); s.closePath(); const flap = mesh(new THREE.ShapeGeometry(s), m, at(0, h, -0.5)); flap.rotation.x = -0.25; g.add(mesh(new THREE.BoxGeometry(w, h, 0.05), m, at(0, h / 2, -0.52)), flap, ice, fr, mesh(new THREE.BoxGeometry(0.05, h, 1), m, at(-w / 2, h / 2, 0)), mesh(new THREE.BoxGeometry(0.05, h, 1), m, at(w / 2, h / 2, 0)), mesh(new THREE.BoxGeometry(w, 0.05, 1), m, at(0, 0.03, 0))); g.userData = { w, h, ice }; return g;
}
/** steam or smoke: a few soft wisps that climb. run(T, k) */
export function steam(n = 9, { h = 1.6, w = 1.4, r = 0.2, color = "#FFFFFF" } = {}) { const all = Array.from({ length: n }, () => mesh(new THREE.SphereGeometry(r, 18, 12), mat.flat(color, { transparent: true, depthWrite: false }))), g = group(...all); g.userData = { run(T, k = 1) { g.visible = k > 0.01; all.forEach((p, i) => { const u = (T * 0.6 + i / n) % 1; p.position.set((((i * 0.618) % 1) - 0.5) * w + 0.14 * Math.sin(T * 2.2 + i * 2), h * u, 0); p.scale.setScalar((0.5 + 1.1 * u) * k); p.material.opacity = 0.5 * Math.sin(Math.PI * u); }); } }; return g; }
void label; void blob;
