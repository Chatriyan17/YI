// The things only this round has: the plate of biryani (the star), the thought cloud, the lid, the food bag, the live map, the house,
// the restaurant, the calendar, the scanner gate. All our own drawings. Food may keep its warm colours, everything else keeps to the look.
import { THREE, PAL, E, seg, mix, clamp, rng, mat, mesh, group, rbox, extrude, decal, print, rr, card, em, cap, label } from "./lib.js";

const at = (x, y, z = 0) => ({ x, y, z }), WARM = { saffron: "#F6A81C", gold: "#FFC93F", rice: "#FFF4DC", orange: "#EC7A1C", onion: "#6E3310", nut: "#E9C083", leaf: "#4C8F3B", bay: "#6E8B3D", spice: "#5A2C14", chili: "#C9301C", brass: "#D8A13C" };

// ------------------------------------------------------------------ steam: soft white wisps, thick in the middle, that climb and sway
function wisp(n = 26, sides = 8) {
  const geo = new THREE.BufferGeometry(), pos = new Float32Array((n + 1) * sides * 3), nor = new Float32Array(pos.length), idx = [];
  for (let i = 0; i < n; i += 1) for (let j = 0; j < sides; j += 1) { const a = i * sides + j, b = i * sides + ((j + 1) % sides); idx.push(a, a + sides, b, b, a + sides, b + sides); }
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); geo.setIndex(idx);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: "#F4EEF2", emissive: "#FFFFFF", emissiveIntensity: 0.1, roughness: 1, transparent: true, opacity: 0.94, side: THREE.DoubleSide })); m.frustumCulled = false;
  m.userData.run = (T, { h = 1.7, r = 0.13, sway = 0.24, k = 0, speed = 0.55 }) => {
    const u = (T * speed + k) % 1, a = 0.55 * u, b = a + 0.62 * Math.sin(Math.PI * Math.min(1, u * 1.05)) ** 0.7 * 0.75; // the piece of the path that is there now
    for (let i = 0; i <= n; i += 1) { const p = i / n, y = mix(a, b, p), x = sway * Math.sin(y * 7.5 - T * 2.2 + k * 9) * (0.35 + y), w = r * Math.sin(Math.PI * p) ** 0.75 * Math.sin(Math.PI * clamp(u * 1.02, 0, 1)) ** 0.5; for (let j = 0; j < sides; j += 1) { const q = (j / sides) * Math.PI * 2, o = (i * sides + j) * 3; pos[o] = x + Math.cos(q) * w; pos[o + 1] = y * h; pos[o + 2] = Math.sin(q) * w; nor[o] = Math.cos(q); nor[o + 2] = Math.sin(q); } }
    geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true;
  };
  return m;
}
/** steam over something: steam(3, { h, r, w }) with run(T, how much 0 to 1) */
export function steam(n = 3, { h = 1.7, r = 0.13, w = 1.3, speed = 0.55 } = {}) {
  const all = Array.from({ length: n }, () => wisp()), g = group(...all); all.forEach((m, i) => { m.position.x = n > 1 ? (i / (n - 1) - 0.5) * w : 0; m.position.z = 0.12 * (i % 2); });
  g.userData = { run(T, k = 1) { g.visible = k > 0.01; if (g.visible) all.forEach((m, i) => m.userData.run(T, { h, r: r * k, k: i * 0.37 + 0.1, speed })); } }; return g;
}

// ------------------------------------------------------------------ the star
const leafGeo = (l, w, fold = 0.35) => { const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(w, l * 0.25, w * 0.9, l * 0.75, 0, l); s.bezierCurveTo(-w * 0.9, l * 0.75, -w, l * 0.25, 0, 0); const g = new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 1, curveSegments: 10 }), p = g.attributes.position; for (let i = 0; i < p.count; i += 1) { const x = p.getX(i), y = p.getY(i); p.setZ(i, p.getZ(i) + Math.abs(x) * fold - 0.28 * (y / l) ** 2 * l * 0.5); } g.computeVertexNormals(); return g; };
const RIM = 0.98, HR = 1.36, HH = 1.08, heapY = (r) => HH * (1 - clamp(r / HR) ** 2.1) ** 0.72;
/** a deep black pot with a brass rim, heaped with saffron rice. grains = how many (fewer for a small one). Origin on the floor, about 3.3
 *  wide and 2.1 high. steam(T, k), eat(p) takes the rice away, wobble(v) lets the heap jiggle after a landing */
export function biryani({ grains = 1900, seed = 7, wisps = 3 } = {}) {
  const r = rng(seed), brass = mat.solid(WARM.brass, { roughness: 0.32, metalness: 0.35 }), P = [[0.0001, 0], [0.8, 0], [0.86, 0.05], [0.84, 0.13], [1.12, 0.24], [1.4, 0.5], [1.52, 0.78], [1.5, 1.0], [1.42, 1.02], [1.4, 0.8], [1.2, 0.42], [0.0001, 0.3]].map((p) => new THREE.Vector2(...p));
  const lip = mesh(new THREE.TorusGeometry(1.47, 0.075, 12, 72), brass, at(0, 1.02, 0)); lip.rotation.x = Math.PI / 2; const foot = mesh(new THREE.TorusGeometry(0.86, 0.045, 10, 48), brass, at(0, 0.07, 0)); foot.rotation.x = Math.PI / 2;
  const ears = [-1, 1].map((s) => { const h = mesh(new THREE.TorusGeometry(0.24, 0.065, 10, 26), brass, at(s * 1.62, 0.74, 0)); h.rotation.set(0, 0.25 * s, 0); return h; });
  const pot = group(mesh(new THREE.LatheGeometry(P, 64), mat.black({ side: THREE.DoubleSide, roughness: 0.42 })), lip, foot, ...ears), heap = new THREE.Group(); heap.position.y = RIM;
  // the rice: a golden mound under many single grains
  const prof = Array.from({ length: 18 }, (_, i) => new THREE.Vector2(Math.max(0.0001, HR * (1 - i / 17)), heapY(HR * (1 - i / 17)) - 0.05)); heap.add(mesh(new THREE.LatheGeometry(prof, 48), mat.solid(WARM.saffron, { side: THREE.DoubleSide })));
  const im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 7, 5), new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.55, emissive: "#3A2408", emissiveIntensity: 0.5 }), grains), d = new THREE.Object3D(), c = new THREE.Color(), n = new THREE.Vector3(), t = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion();
  const spot = (a, rad, lift = 0) => { const y = heapY(rad), e = 0.03, s = (heapY(Math.min(HR, rad + e)) - heapY(Math.max(0, rad - e))) / (2 * e); n.set(-s * Math.cos(a), 1, -s * Math.sin(a)).normalize(); return [rad * Math.cos(a) + n.x * lift, y + n.y * lift, rad * Math.sin(a) + n.z * lift]; };
  for (let i = 0; i < grains; i += 1) {
    const a = Math.PI / 2 + (r() - 0.5) * Math.PI * 1.55, rad = HR * Math.sqrt(r()) * 0.995, [x, y, z] = spot(a, rad, 0.0 + 0.05 * r()), f = r() * Math.PI * 2; t.set(Math.cos(f), 0, Math.sin(f)).projectOnPlane(n).normalize().addScaledVector(n, 0.5 * (r() - 0.35)).normalize();
    d.position.set(x, y, z); d.quaternion.copy(q.setFromUnitVectors(up, t)); const k = 0.85 + 0.35 * r(); d.scale.set(0.042 * k, 0.105 * k, 0.042 * k); d.updateMatrix(); im.setMatrixAt(i, d.matrix);
    const patch = Math.sin(x * 3.1 + 1) + Math.cos(z * 2.7 - y * 2.2) + 0.9 * (r() - 0.5); im.setColorAt(i, c.set(patch > 0.75 ? WARM.rice : patch > -0.1 ? (r() < 0.55 ? WARM.rice : WARM.gold) : patch > -1.05 ? (r() < 0.7 ? WARM.gold : WARM.rice) : r() < 0.6 ? WARM.saffron : WARM.orange));
  }
  im.frustumCulled = false; heap.add(im);
  const extras = [], lay = (o, a, rad, lift, turn = 0, tilt = 0) => { const p = spot(a, rad, lift), h = group(o); o.rotation.y = turn; o.rotation.x += tilt; h.position.set(...p); h.quaternion.setFromUnitVectors(up, n); heap.add(h); extras.push(h); return h; }; // "up" of the thing looks away from the heap
  const F = Math.PI / 2; // the front
  const onion = mat.solid(WARM.onion, { roughness: 0.4 }); for (let i = 0; i < 22; i += 1) { const R = 0.1 + 0.09 * r(), o = mesh(new THREE.TorusGeometry(R, 0.026, 6, 14, Math.PI * (0.7 + 0.8 * r())), onion); o.rotation.x = Math.PI / 2 + 0.7 * (r() - 0.5); lay(group(o), F + (r() - 0.5) * 4.2, 0.15 + 1.0 * r(), 0.07, r() * 6); }
  const nut = mat.solid(WARM.nut, { roughness: 0.5 }); [[-0.62, 0.72], [0.15, 0.98], [0.85, 0.62], [-1.25, 0.95], [1.35, 1.0]].forEach(([a, b], i) => { const o = mesh(new THREE.TorusGeometry(0.12, 0.062, 9, 16, Math.PI * 1.05), nut); o.rotation.x = Math.PI / 2 - 0.35; lay(group(o), F + a, b, 0.09, i * 1.9); });
  const star = new THREE.Group(), sp = mat.solid(WARM.spice, { roughness: 0.5 }); for (let i = 0; i < 8; i += 1) { const a = (i / 8) * Math.PI * 2, o = mesh(new THREE.SphereGeometry(1, 8, 6), sp, at(Math.cos(a) * 0.13, 0.02, Math.sin(a) * 0.13)); o.scale.set(0.115, 0.04, 0.045); o.rotation.y = -a; star.add(o); } star.add(mesh(new THREE.SphereGeometry(0.045, 8, 6), nut, at(0, 0.05, 0))); star.scale.setScalar(1.25); lay(star, F - 0.32, 0.68, 0.09);
  const stick = mesh(new THREE.CylinderGeometry(0.075, 0.075, 1.1, 14), sp, at(0.62, HH * 0.86, 0.05)); stick.rotation.set(0.2, 0, -0.75); heap.add(stick); extras.push(stick);
  const chili = mat.solid(WARM.chili, { roughness: 0.35 }); [[0.62, 0.95, 0.6], [-1.0, 0.55, 2.2]].forEach(([a, b, tu]) => { const o = mesh(new THREE.CapsuleGeometry(0.05, 0.34, 4, 10), chili); o.rotation.z = Math.PI / 2; lay(group(o), F + a, b, 0.09, tu); });
  // a wedge of lemon on the left, a bay leaf that stands up behind, and mint on top
  const lemon = group(mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.13, 36, 1, false, 0, Math.PI * 2).rotateX(Math.PI / 2), mat.solid("#F2C81E", { roughness: 0.45 })), decal(0.62, 0.62, (x, w) => { const m = w / 2; x.fillStyle = "#FFF6CF"; x.beginPath(); x.arc(m, m, 0.3, 0, 7); x.fill(); x.fillStyle = "#FBDD55"; for (let i = 0; i < 8; i += 1) { const a = (i / 8) * Math.PI * 2; x.beginPath(); x.moveTo(m + 0.04 * Math.cos(a + 0.39), m + 0.04 * Math.sin(a + 0.39)); x.arc(m, m, 0.255, a + 0.06, a + 0.72); x.closePath(); x.fill(); } }, { ppu: 260 })); lemon.children[1].position.z = 0.07; lemon.position.set(-0.86, HH * 0.63, 0.72); lemon.rotation.set(-0.5, -0.5, 0.2); heap.add(lemon); extras.push(lemon);
  const green = mat.solid(WARM.leaf, { side: THREE.DoubleSide, roughness: 0.55 }), bay = mesh(leafGeo(1.0, 0.2, 0.2), mat.solid(WARM.bay, { side: THREE.DoubleSide }), at(-0.38, HH * 0.8, -0.25)); bay.rotation.set(-0.12, 0.2, 0.42); heap.add(bay); extras.push(bay);
  const mint = new THREE.Group(); [[0, 0.62, 0.2], [2.1, 0.56, 0.75], [4.2, 0.56, 0.75], [1.1, 0.42, 1.0], [3.3, 0.42, 1.05], [5.3, 0.4, 0.95]].forEach(([a, l, tilt]) => { const o = mesh(leafGeo(l, l * 0.42), green), h = group(o); o.rotation.x = tilt; h.rotation.y = a; mint.add(h); }); mint.position.set(0.02, HH - 0.03, 0.08); mint.rotation.x = 0.15; heap.add(mint); extras.push(mint);
  [[-0.35, 0.86, 0.4], [0.42, 0.5, 2.4], [1.1, 0.88, 4]].forEach(([a, b, tu]) => { const o = mesh(leafGeo(0.36, 0.15), green); o.rotation.x = -Math.PI / 2 + 0.35; lay(group(o), F + a, b, 0.08, tu); });
  const st = steam(wisps, { h: 2.0, r: 0.16, w: 1.5 }); st.position.y = RIM + HH * 0.86; const g = group(group(pot, heap), st);
  g.userData = { heap, body: g.children[0], TOP: RIM + HH, steam(T, k = 1) { st.userData.run(T, k); }, eat(p) { heap.scale.set(1 - 0.12 * p, mix(1, 0.1, p), 1 - 0.12 * p); heap.position.y = RIM - 0.42 * p; heap.visible = p < 0.99; extras.forEach((o, i) => { o.visible = p < 0.15 + (0.75 * i) / extras.length; }); }, wobble(v) { heap.scale.set(1 - 0.4 * v, 1 + v, 1 - 0.4 * v); }, float(T) { st.userData.run(T, 1); } };
  return g;
}
/** the lid that hides what you want: black, brass knob. Fits over a plate. Origin at its rim */
export function lid() { const P = Array.from({ length: 16 }, (_, i) => { const a = (i / 15) * (Math.PI / 2); return new THREE.Vector2(Math.max(0.0001, 1.72 * Math.cos(a) ** 0.8), 1.62 * Math.sin(a)); }), b = mat.solid(WARM.brass, { roughness: 0.32, metalness: 0.35 }), rim = mesh(new THREE.TorusGeometry(1.72, 0.075, 12, 64), b); rim.rotation.x = Math.PI / 2; return group(mesh(new THREE.LatheGeometry(P, 56), mat.black({ side: THREE.DoubleSide, roughness: 0.38 })), rim, mesh(new THREE.SphereGeometry(0.2, 18, 14), b, at(0, 1.78, 0))); }

// ------------------------------------------------------------------ what you're thinking of
/** a big soft thought cloud, about 6 wide and 2.7 high. Origin in its middle, things belong at z = 1. dots = the small ones that lead to a head: [[x, y, r], ...] */
export function cloud(dots = []) {
  const m = mat.white({ roughness: 0.95, emissive: "#FFFFFF", emissiveIntensity: 0.16 }), s = (x, y, r, z = 0) => { const o = mesh(new THREE.SphereGeometry(r, 36, 26), m, at(x, y, z)); o.scale.z = 0.5; return o; };
  const puffs = [[-2.15, -0.1, 0.92], [-1.25, 0.5, 1.02], [0, 0.62, 1.2], [1.25, 0.5, 1.05], [2.15, -0.05, 0.92], [-1.2, -0.5, 0.92], [0.05, -0.5, 1.05], [1.25, -0.52, 0.95]].map((p) => s(...p)), body = group(...puffs), tail = dots.map((q) => s(...q)), g = group(body, ...tail);
  g.userData = { run(T, amp = 1) { puffs.forEach((p, i) => { const k = 1 + 0.025 * amp * Math.sin(T * 2.1 + i * 1.7); p.scale.set(k, k, 0.5); }); tail.forEach((p, i) => { p.position.y = dots[i][1] + 0.05 * Math.sin(T * 3 + i); }); } }; return g;
}

// ------------------------------------------------------------------ what the apps bring along
/** a paper bag with food in it. Origin on the floor */
export function bag() {
  const s = new THREE.Shape(); [[-0.72, 0], [0.72, 0], [0.8, 1.7], [-0.8, 1.7]].forEach((p, i) => (i ? s.lineTo(...p) : s.moveTo(...p))); s.closePath(); const g = group(mesh(extrude(s, { depth: 0.85, bevel: 0.05, seg: 3 }), mat.white()), mesh(rbox(1.66, 0.4, 0.95, 0.06, 3), mat.black(), at(0, 1.62, 0))), h = mesh(new THREE.TorusGeometry(0.32, 0.05, 10, 30, Math.PI), mat.black(), at(0, 1.8, 0)); g.add(h);
  const d = decal(1.1, 1.1, (x) => { x.fillStyle = x.strokeStyle = PAL.black; x.lineWidth = 0.07; x.lineCap = "round"; x.beginPath(); x.arc(0.55, 0.62, 0.36, 0, Math.PI); x.fill(); [0.36, 0.55, 0.74].forEach((a) => { x.beginPath(); x.moveTo(a, 0.48); x.bezierCurveTo(a - 0.12, 0.36, a + 0.12, 0.28, a, 0.14); x.stroke(); }); }, { ppu: 200 }); d.position.set(0, 0.8, 0.437); g.add(d); return g;
}
const ROUTE = [[0.1, 0.8], [0.3, 0.8], [0.3, 0.5], [0.55, 0.5], [0.55, 0.24], [0.86, 0.24]], LEN = ROUTE.slice(1).map((p, i) => Math.hypot((p[0] - ROUTE[i][0]) * 1.5, p[1] - ROUTE[i][1])), SUM = LEN.reduce((a, b) => a + b);
/** where the dot is on the way, 0 to 1 */
export function routeAt(u) { let l = clamp(u) * SUM, i = 0; while (i < LEN.length - 1 && l > LEN[i]) { l -= LEN[i]; i += 1; } const p = l / LEN[i]; return [mix(ROUTE[i][0], ROUTE[i + 1][0], p), mix(ROUTE[i][1], ROUTE[i + 1][1], p)]; }
const drawMap = (x, w, h) => {
  x.fillStyle = "#F2E3CF"; x.fillRect(0, 0, w, h); x.lineCap = x.lineJoin = "round"; x.strokeStyle = "#FFFFFF"; x.lineWidth = h * 0.075; [[0, 0.8, 1, 0.8], [0, 0.5, 1, 0.5], [0, 0.24, 1, 0.24], [0.3, 0, 0.3, 1], [0.55, 0, 0.55, 1], [0.8, 0, 0.8, 1], [0, 0.1, 0.3, 0.5]].forEach(([a, b, c, d]) => { x.beginPath(); x.moveTo(a * w, b * h); x.lineTo(c * w, d * h); x.stroke(); });
  x.fillStyle = "#D8C9E4"; rr(x, 0.6 * w, 0.58 * h, 0.15 * w, 0.14 * h, h * 0.03); x.fill(); x.fillStyle = "#E3CFB6"; [[0.36, 0.06, 0.13, 0.1], [0.36, 0.58, 0.13, 0.14], [0.06, 0.6, 0.18, 0.1], [0.61, 0.32, 0.13, 0.1], [0.86, 0.34, 0.1, 0.08], [0.86, 0.6, 0.1, 0.3], [0.61, 0.06, 0.13, 0.1]].forEach(([a, b, c, d]) => { rr(x, a * w, b * h, c * w, d * h, h * 0.02); x.fill(); });
  x.strokeStyle = PAL.black; x.lineWidth = h * 0.034; x.beginPath(); ROUTE.forEach(([a, b], i) => (i ? x.lineTo(a * w, b * h) : x.moveTo(a * w, b * h))); x.stroke(); x.fillStyle = PAL.black; x.beginPath(); x.arc(ROUTE[0][0] * w, ROUTE[0][1] * h, h * 0.045, 0, 7); x.fill();
  const [a, b] = ROUTE[5].map((v, i) => v * [w, h][i]), s = h * 0.075; x.fillStyle = PAL.brick; x.beginPath(); x.moveTo(a - s * 1.25, b); x.lineTo(a, b - s * 1.25); x.lineTo(a + s * 1.25, b); x.lineTo(a + s * 0.85, b); x.lineTo(a + s * 0.85, b + s); x.lineTo(a - s * 0.85, b + s); x.lineTo(a - s * 0.85, b); x.closePath(); x.fill();
};
const riderDot = (r) => { const a = mesh(new THREE.CylinderGeometry(r, r, 0.1, 36).rotateX(Math.PI / 2), mat.flat(PAL.white)), b = mesh(new THREE.CylinderGeometry(r * 0.72, r * 0.72, 0.13, 36).rotateX(Math.PI / 2), mat.flat(PAL.black)); return group(a, b); };
/** a live map that rolls down between two posts. roll(p) 0 to 1, go(u) moves the dot. Origin on the floor */
export function mapBoard(w = 5.2, h = 3.0, y0 = 1.35) {
  const top = y0 + h, black = mat.black(), posts = [-1, 1].map((s) => group(mesh(rbox(0.2, top + 0.35, 0.2, 0.08, 3), black, at(s * (w / 2 + 0.24), (top + 0.35) / 2, 0)), mesh(rbox(0.6, 0.16, 1, 0.07, 3), black, at(s * (w / 2 + 0.24), 0.08, 0)))), roller = mesh(new THREE.CylinderGeometry(0.2, 0.2, w + 0.66, 24).rotateZ(Math.PI / 2), black, at(0, top + 0.14, 0));
  const sheet = decal(w, h, drawMap, { ppu: 150 }), back = mesh(new THREE.PlaneGeometry(w + 0.16, h), mat.flat(PAL.black), at(0, 0, -0.02)), foot = mesh(new THREE.CylinderGeometry(0.11, 0.11, w + 0.3, 20).rotateZ(Math.PI / 2), black), dot = riderDot(0.19), pulse = mesh(new THREE.RingGeometry(0.86, 1, 48), new THREE.MeshBasicMaterial({ color: PAL.black, transparent: true })), g = group(...posts, roller, back, sheet, foot, dot, pulse); sheet.material.depthWrite = true; let P = 1;
  g.userData = { roll(p) { P = Math.max(0.002, p); [sheet, back].forEach((o) => { o.scale.y = P; o.position.y = top - (h * P) / 2; }); sheet.material.map.repeat.y = P; sheet.material.map.offset.y = 1 - P; foot.position.set(0, top - h * P, 0); },
    go(T, u) { const [a, b] = routeAt(u), y = top - b * h; dot.visible = pulse.visible = b < P - 0.05; dot.position.set((a - 0.5) * w, y, 0.05); pulse.position.set((a - 0.5) * w, y, 0.03); const q = (T * 1.3) % 1; pulse.scale.setScalar(mix(0.18, 0.48, q)); pulse.material.opacity = 0.8 * (1 - q); } };
  g.userData.roll(1); g.userData.go(0, 0); return g;
}
/** the same map as a small thing that stands: the feature. Origin at the bottom edge */
export function miniMap(w = 2.0) { const h = w * 0.66, c = card(w, h, 0.16, drawMap, { edge: 0.07, rim: 0.0001, gap: 0.0001, depth: 0.22, ppu: 200 }), dot = riderDot(w * 0.05); c.position.y = h / 2 + 0.07; c.add(dot); const g = group(c); g.userData = { h, go(u) { const [a, b] = routeAt(u); dot.position.set((a - 0.5) * w, (0.5 - b) * h, 0.05); } }; g.userData.go(0); return g; }
/** a leaf of a calendar that lands on you. Origin at the bottom edge */
export function calendar(word = "TOMORROW", w = 2.7) { const h = w * 0.72, k = Math.min(0.4, (cap("head") * (w - 0.4)) / em(word, "head")), c = card(w, h, 0.2, (x) => { x.fillStyle = PAL.black; x.fillRect(0, 0, w, h * 0.36); print(x, "DUE", w / 2, h * 0.25, 0.27, { set: "head" }); print(x, word, w / 2, h * 0.68 + k / 2, k, { set: "head", color: PAL.black }); }, { edge: 0.09, rim: 0.0001, gap: 0.0001, depth: 0.3, ppu: 190 }); c.position.y = h / 2 + 0.09; const g = group(c); [-0.6, 0.6].forEach((x) => { const r = mesh(new THREE.TorusGeometry(0.13, 0.04, 8, 22), mat.white(), at(x, h + 0.1, -0.05)); r.rotation.y = Math.PI / 2; g.add(r); }); return g; }

// ------------------------------------------------------------------ houses
/** home: white walls, black roof, a brick-coloured door that's yours. door(p) opens it, light(p) goes on. Origin on the floor, 3.1 wide, 3.4 high */
export function house({ dark = "#2A2429" } = {}) {
  const s = new THREE.Shape(); s.moveTo(-1.72, 0); s.lineTo(1.72, 0); s.lineTo(0, 1.38); s.closePath(); const roof = mesh(extrude(s, { depth: 2.5, bevel: 0.09, seg: 4 }), mat.black(), at(0, 1.92, 0)), glass = new THREE.MeshBasicMaterial({ color: dark });
  const hole = mesh(rbox(0.86, 1.32, 0.05, 0.05, 2), new THREE.MeshBasicMaterial({ color: dark }), at(-0.6, 0.67, 1.08)), door = group(mesh(rbox(0.82, 1.28, 0.1, 0.05, 3), mat.brick(), at(0.41, 0, 0)), mesh(new THREE.SphereGeometry(0.06, 12, 10), mat.white(), at(0.68, -0.02, 0.09))); door.position.set(-1.01, 0.68, 1.12);
  const win = group(mesh(rbox(0.98, 0.98, 0.1, 0.08, 3), mat.black(), at(0, 0, 0)), mesh(new THREE.PlaneGeometry(0.8, 0.8), glass, at(0, 0, 0.056)), mesh(rbox(0.05, 0.82, 0.04, 0.01, 1), mat.black(), at(0, 0, 0.07)), mesh(rbox(0.82, 0.05, 0.04, 0.01, 1), mat.black(), at(0, 0, 0.07))); win.position.set(0.68, 1.08, 1.06);
  const g = group(mesh(rbox(2.7, 2.05, 2.1, 0.1, 4), mat.white(), at(0, 1.02, 0)), roof, mesh(rbox(0.36, 0.9, 0.36, 0.06, 2), mat.white(), at(0.95, 3.0, -0.3)), hole, door, win, mesh(rbox(1.2, 0.12, 0.5, 0.05, 2), mat.black(), at(-0.6, 0.06, 1.25))), c0 = new THREE.Color(dark), c1 = new THREE.Color("#FFD980");
  g.userData = { door(p) { door.rotation.y = -1.75 * p; }, light(p) { glass.color.copy(c0).lerp(c1, clamp(p)); hole.material.color.copy(glass.color); } }; return g;
}
/** a small restaurant with an awning. Origin on the floor, 2.9 wide, 2.7 high */
export function restaurant() {
  const g = group(mesh(rbox(2.6, 2.3, 1.3, 0.12, 4), mat.white(), at(0, 1.15, 0)), mesh(rbox(2.9, 0.62, 0.3, 0.12, 4), mat.black(), at(0, 2.35, 0.6))), t = decal(2.7, 0.5, (x, w, h) => print(x, "RESTAURANT", w / 2, h / 2 + 0.13, 0.26, { set: "head" }), { ppu: 200 }); t.position.set(0, 2.35, 0.765); g.add(t);
  for (let i = 0; i < 7; i += 1) { const a = mesh(rbox(0.4, 0.62, 0.09, 0.04, 2), i % 2 ? mat.white() : mat.black(), at((i - 3) * 0.4, 1.78, 0.9)); a.rotation.x = -0.6; g.add(a); }
  g.add(mesh(rbox(0.72, 1.3, 0.08, 0.04, 2), mat.black(), at(-0.72, 0.65, 0.66)), mesh(rbox(1.15, 0.85, 0.08, 0.06, 2), mat.black(), at(0.5, 0.88, 0.66))); const f = decal(0.9, 0.66, (x) => { x.strokeStyle = x.fillStyle = "#FFFFFF"; x.lineWidth = 0.055; x.lineCap = "round"; x.beginPath(); x.arc(0.45, 0.34, 0.2, 0, 7); x.stroke(); x.beginPath(); x.arc(0.45, 0.34, 0.1, 0, 7); x.stroke(); [[0.12, 1], [0.78, 0]].forEach(([a, fork]) => { x.beginPath(); x.moveTo(a, 0.12); x.lineTo(a, 0.58); x.stroke(); if (fork) { x.beginPath(); x.moveTo(a - 0.07, 0.1); x.lineTo(a - 0.07, 0.22); x.lineTo(a + 0.07, 0.22); x.lineTo(a + 0.07, 0.1); x.stroke(); } }); }, { ppu: 240 }); f.position.set(0.5, 0.88, 0.71); g.add(f); return g;
}
/** the bell on a counter. ring(T, t): the button goes down, the dome hums. Origin at the bottom */
export function bell() { const b = mat.solid(WARM.brass, { roughness: 0.3, metalness: 0.35 }), dome = mesh(new THREE.SphereGeometry(0.42, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), b, at(0, 0.12, 0)), knob = group(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.2, 12), mat.black()), mesh(new THREE.SphereGeometry(0.1, 14, 10), mat.black(), at(0, 0.12, 0))), g = group(mesh(new THREE.CylinderGeometry(0.48, 0.52, 0.13, 36), mat.black(), at(0, 0.065, 0)), dome, knob); knob.position.y = 0.58; g.userData = { H: 0.8, ring(T, t) { const x = T - t; knob.position.y = 0.58 - 0.1 * (x > -0.06 && x < 0.12 ? 1 : 0); dome.rotation.z = x > 0 ? 0.09 * Math.exp(-3.5 * x) * Math.sin(28 * x) : 0; } }; return g; }
/** a luggage tag on a string, lavender: AI ? Origin at the knot; it hangs down */
export function tag(t = "AI ?") { const s = new THREE.Shape(); [[-0.62, -1.0], [0.62, -1.0], [0.62, -0.36], [0.36, -0.12], [-0.36, -0.12], [-0.62, -0.36]].forEach((p, i) => (i ? s.lineTo(...p) : s.moveTo(...p))); s.closePath(); const f = decal(1.16, 0.7, (x, w, h) => { print(x, t, w / 2, h / 2 + 0.2, 0.36, { set: "head", color: PAL.black }); }, { ppu: 230 }); f.position.set(0, -0.64, 0.085); const eye = mesh(new THREE.TorusGeometry(0.075, 0.03, 8, 20), mat.black(), at(0, -0.24, 0.07)); return group(mesh(extrude(s, { depth: 0.14, bevel: 0.03, seg: 2 }), mat.lav()), f, eye, mesh(rbox(0.035, 0.3, 0.035, 0.01, 1), mat.black(), at(0, -0.1, 0.08))); }
/** the scanner gate of the next round, seen from afar. scan(p): the light goes up and down. Origin on the floor, 3.4 wide, 4 high */
export function gate() { const light = mesh(new THREE.PlaneGeometry(2.3, 0.14), mat.flat(PAL.lav), at(0, 1, 0.1)), veil = mesh(new THREE.PlaneGeometry(2.3, 1), new THREE.MeshBasicMaterial({ color: PAL.lav, transparent: true, opacity: 0.35, depthWrite: false }), at(0, 1, 0)), sign = decal(2.6, 0.5, (x, w, h) => print(x, "SCANNER", w / 2, h / 2 + 0.14, 0.28, { set: "head", color: PAL.white, track: 0.04 }), { ppu: 180 }); sign.position.set(0, 3.62, 0.72); const g = group(...[-1, 1].map((s) => mesh(rbox(0.6, 3.4, 1.3, 0.16, 4), mat.white(), at(s * 1.42, 1.7, 0))), mesh(rbox(3.6, 0.8, 1.4, 0.18, 4), mat.black(), at(0, 3.62, 0)), light, veil, sign); g.userData = { scan(p) { const y = mix(0.12, 3.15, p); light.position.y = y; veil.position.y = y / 2; veil.scale.y = Math.max(0.01, y); } }; g.userData.scan(0.3); return g; }
