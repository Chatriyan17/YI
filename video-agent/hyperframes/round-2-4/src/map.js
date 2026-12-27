// The app as a map with three levels, each a tenth the size of the one before: a country, two cities, five streets. Both map scenes use it.
// Units: the country is about 10 wide. Cities and streets are written at their own size (as if the camera stood 34 away) and then made small.
import { THREE, PAL, E, seg, mix, clamp, hash, rng, pop, drop, mat, mesh, group, rbox, extrude, text3, decal, print, rr, blob, tint, size, em, cap } from "./lib.js";
import * as O from "./objects.js";

export const TOP = 0.5, D0 = 34; // the country's surface; the distance at which a thing has its own size
export const CITY = [[-0.98, -0.8], [0.98, -0.8]], CK = 0.4, SK = 0.105, SZ = 1.98; // where the cities are, how small a city is, a street, and the streets' middle
export const FIRST = [0.12, -2.15];
/** street i: its place in street units, and the side its house stands on */
export const LANE = [0, 1, 2, 3, 4].map((i) => ({ z: 12.6 - 6.4 * i, s: i % 2 ? 1 : -1, x: (i % 2 ? 1 : -1) * 2.1 })), HX = (i) => LANE[i].x + (LANE[i].s < 0 ? -2.0 : 0.7), SX = (i) => LANE[i].x + (LANE[i].s < 0 ? 0.9 : -2.05);
/** 1 while the camera falls from a to b */
export const calm = (T, a, b) => seg(T, a - 0.12, a + 0.1) * (1 - seg(T, b - 0.12, b + 0.2, E.out2));
/** from street units to country units */
export const street = (x, z, y = 0) => [x * SK, TOP + y * SK, SZ + z * SK];

// ------------------------------------------------------------------ the camera's fall
/** a fall that stops with weight: a touch too deep, then back */
export const fall = (p) => (p < 0.74 ? 1.045 * E.io3(p / 0.74) : mix(1.045, 1, E.sine((p - 0.74) / 0.26)));
/** path(X, keys): keys = [second, { g: [x, z] on the country, d, yaw, pitch }, ease, { dip }]. Distances shrink by a factor, not by steps, so a
 *  fall looks as it does on a map. Gives the film its views and tells everything else where the camera is */
export function path(X, keys) {
  const at = (T) => {
    let i = keys.length - 1; while (i > 0 && keys[i][0] > T) i -= 1; const a = keys[i][1], n = keys[i + 1]; if (!n) return { x: a.g[0], z: a.g[1], d: a.d, yaw: a.yaw || 0, pitch: a.pitch, k: a.d / D0 };
    const b = n[1], raw = clamp((T - keys[i][0]) / (n[0] - keys[i][0])), p = (n[2] || E.sine)(raw), d = a.d * (b.d / a.d) ** p, q = Math.abs(a.d - b.d) > 0.25 * Math.min(a.d, b.d) ? (a.d - d) / (a.d - b.d) : p;
    return { x: mix(a.g[0], b.g[0], q), z: mix(a.g[1], b.g[1], q), d, k: d / D0, yaw: mix(a.yaw || 0, b.yaw || 0, p), pitch: mix(a.pitch, b.pitch, p) + ((n[3] || {}).dip || 0) * Math.sin(Math.PI * raw) };
  };
  const view = (T) => { const c = at(T); return { look: [X + c.x, TOP + 2.3 * c.k, -82 + c.z], d: c.d, yaw: c.yaw, pitch: c.pitch }; };
  const t0 = keys[0][0], t1 = keys.at(-1)[0], n = Math.ceil((t1 - t0) * 60);
  return { at, views: Array.from({ length: n + 1 }, (_, i) => { const t = mix(t0, t1, i / n); return [t, view(t), i ? E.lin : E.io4]; }) };
}
/** the cast falls with the camera: they stand on whatever level it looks at, as large on screen as ever.
 *  rider(add, object, { k, sh }).put(cam now, [x, y, z] in units at 34, { s: stretch, tilt, yaw, lean, k }) */
export function rider(X, add, o, { k = 0.5, sh = 2.6, deep = 0.42 } = {}) {
  add(o); const s = add(blob(sh, sh * deep, 0.36)), g = [0, 0, 0];
  const R = { o, s, u: o.userData, k, show(v) { o.visible = s.visible = !!v; return !!v; },
    put(c, [x, y, z], { s: st = 0, tilt = 0.72, yaw = 0, lean = 0, k: kk = k, shade = 1 } = {}) {
      g[0] = X + c.x + x * c.k; g[1] = TOP + y * c.k; g[2] = -82 + c.z + z * c.k; o.position.set(...g); const m = kk * c.k; o.scale.set(m * (1 - 0.5 * st), m * (1 + st), m * (1 - 0.5 * st)); o.rotation.set(-tilt * c.pitch, yaw, lean, "YXZ");
      const l = clamp(y / 5); s.position.set(g[0], TOP + 0.012 * c.k, g[2] + 0.1 * c.k); s.scale.setScalar(Math.max(0.001, c.k * shade * (1 + 0.5 * l))); s.material.opacity = 0.36 * (1 - 0.9 * l); return R;
    } }; return R;
}

// ------------------------------------------------------------------ the country
const COAST = [[-4.9, -0.6], [-4.55, -2.3], [-3.2, -3.5], [-1.7, -3.35], [-0.5, -4.15], [1.3, -4.35], [2.9, -3.75], [4.25, -3.3], [4.75, -1.9], [4.35, -0.5], [4.95, 0.8], [4.5, 2.3], [3.1, 2.75], [2.35, 3.75], [0.6, 4.25], [-1.1, 3.8], [-2.1, 4.1], [-3.55, 3.35], [-3.75, 2.1], [-4.75, 1.2]];
const smooth = (P, k = 1) => new THREE.CatmullRomCurve3(P.map(([x, z]) => new THREE.Vector3(x * k, 0, z * k)), true, "centripetal").getPoints(160).slice(0, -1);
const shapeOf = (P, k, grow = 0) => { const q = smooth(P, k), s = new THREE.Shape(); q.forEach((p, i) => { const a = q[(i + q.length - 1) % q.length], b = q[(i + 1) % q.length], tx = b.x - a.x, tz = b.z - a.z, l = Math.hypot(tx, tz) || 1, x = p.x - (tz / l) * -grow, z = p.z - (tx / l) * grow; if (i) s.lineTo(x, -z); else s.moveTo(x, -z); }); s.closePath(); return s; };
const trace = (x, P, k = 1, grow = 0) => { const s = shapeOf(P, k, grow).getPoints(); x.beginPath(); s.forEach((p, i) => (i ? x.lineTo(p.x, -p.y) : x.moveTo(p.x, -p.y))); x.closePath(); };
const flat = (o, y) => { o.rotation.x = -Math.PI / 2; o.position.y = y; return o; };
const ISLES = [[[5.35, 2.95], 0.42], [[-5.2, -3.1], 0.36], [[4.2, 4.1], 0.24]];
const islet = ([cx, cz], r) => Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * Math.PI * 2, q = r * (0.8 + 0.4 * hash(i + cx * 7)); return [cx + Math.cos(a) * q * 1.3, cz + Math.sin(a) * q]; });
const curve = (x, P, w, c, dash) => { x.strokeStyle = c; x.lineWidth = w; x.lineCap = x.lineJoin = "round"; x.setLineDash(dash || []); x.beginPath(); x.moveTo(...P[0]); for (let i = 1; i < P.length - 1; i += 1) { const m = i === P.length - 2 ? P[i + 1] : [(P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2]; x.quadraticCurveTo(...P[i], ...m); } x.stroke(); x.setLineDash([]); };
const LAND = mat.solid("#D5C8DB", { roughness: 0.9 });
export const PIT = [0.1, 0.72], PR = 1.75;
/** the ground opens: terraces that slide down like a telescope, each darker than the one above. open(p): 0 = flat land, 1 = as deep as it goes */
function pit() {
  const g = new THREE.Group(), n = 11, R = (j) => PR * 0.8 ** j, a = new THREE.Color("#D5C8DB"), b = new THREE.Color("#7F5DA8"), deep = [[0, "#D5C8DB"], [0.3, "#A083C2"], [0.68, "#4B3A5E"], [1, "#120E14"]], tone = (u) => { let i = 1; while (i < 3 && u > deep[i][0]) i += 1; const [u0, c0] = deep[i - 1], [u1, c1] = deep[i]; return new THREE.Color(c0).lerp(new THREE.Color(c1), clamp((u - u0) / (u1 - u0))); };
  const steps = Array.from({ length: n }, (_, j) => { const m = mat.solid("#D5C8DB", { roughness: 0.9 }), w = mat.solid("#D5C8DB", { roughness: 0.9, side: THREE.BackSide }), top = mesh(j === n - 1 ? new THREE.CircleGeometry(R(j), 80) : new THREE.RingGeometry(R(j + 1), R(j), 96), m), wall = mesh(new THREE.CylinderGeometry(R(j), R(j), 1, 96, 1, true), w); top.rotation.x = -Math.PI / 2; g.add(top, wall); return { m, w, top, wall, c: tone(j / (n - 1)) }; });
  g.position.set(PIT[0], TOP, PIT[1]);
  g.userData = { open(p) { let y = 0; steps.forEach((s, j) => { const h = Math.max(0.0001, 0.42 * E.io2(clamp(p * 2.1 - 1.1 * (j / n)))); y -= h; s.top.position.y = y; s.wall.scale.y = h; s.wall.position.y = y + h / 2; s.wall.visible = h > 0.001; const q = clamp(p * 2.4 - 0.6 * (j / n)); s.m.color.copy(a).lerp(s.c, q); s.w.color.copy(s.m.color).multiplyScalar(mix(1, 0.86, q)).lerp(b, 0.5 * q); }); } }; g.userData.open(0); return g;
}
export function country({ pit: open } = {}) {
  const g = new THREE.Group(), cut = (s, r) => { if (open && r) { const h = new THREE.Path(); for (let i = 0; i <= 120; i += 1) { const u = -(i / 120) * Math.PI * 2; h[i ? "lineTo" : "moveTo"](PIT[0] + Math.cos(u) * r, -PIT[1] + Math.sin(u) * r); } s.holes.push(h); } return s; }, land = (P, h, r) => { const a = mesh(new THREE.ExtrudeGeometry(cut(shapeOf(P, 1, 0.13), r && r + 0.55), { depth: h * 0.62, bevelEnabled: false }), mat.black()), b = mesh(extrude(cut(shapeOf(P, 1), r), { depth: h, bevel: 0.07, seg: 4, crease: 0.9 }), LAND); a.rotation.x = b.rotation.x = -Math.PI / 2; b.position.y = h / 2; g.add(a, b); };
  land(COAST, TOP, PR - 0.075); const well = open ? pit() : null; if (well) g.add(well); ISLES.forEach(([c, r]) => land(islet(c, r), 0.3));
  // the sea: lines that follow the coast
  const sea = flat(decal(17, 15, (x) => { x.translate(8.5, 7.5); [1.25, 0.85, 0.48].forEach((w, i) => { trace(x, COAST, 1, w); x.strokeStyle = PAL.line; x.lineWidth = 0.05 - 0.01 * i; x.stroke(); }); ISLES.forEach(([c, r]) => { trace(x, islet(c, r), 1, 0.3); x.lineWidth = 0.035; x.stroke(); }); if (open) { x.globalCompositeOperation = "destination-out"; x.beginPath(); x.arc(PIT[0], PIT[1], PR + 0.5, 0, 7); x.fill(); } }, { ppu: 110 }), 0.016); g.add(sea);
  const shade = blob(13.5, 12, 0.42); g.add(shade);
  // what is printed on the land: parks, a river, regions, pale roads
  const print2 = flat(decal(10.4, 9.2, (x) => {
    x.translate(5.2, 4.6); x.save(); trace(x, COAST, 1, -0.05); x.clip(); const park = (cx, cy, a, b, r) => { x.fillStyle = "#CDBBDD"; x.beginPath(); x.ellipse(cx, cy, a, b, r, 0, 7); x.fill(); };
    park(-3.5, 1.3, 0.95, 0.62, 0.3); park(3.4, -2.3, 0.85, 0.6, -0.3); park(3.3, 1.55, 0.8, 0.55, 0.5); park(-2.7, -2.55, 0.7, 0.42, 0); park(-1.7, 3.1, 0.6, 0.36, 0.2);
    curve(x, [[-5, -1.3], [-3.6, -1.0], [-2.9, -0.1], [-3.2, 1.0], [-2.3, 1.9], [-2.6, 3.0], [-2.7, 4.6]], 0.17, "#F7E8D5");
    const R = "#FBF8FC"; [[[-4.6, 0.3], [-2.4, 0.25], [0, 0.15], [2.4, 0.2], [4.8, 0.5]], [[0, -4.4], [0.1, -2.4], [-0.05, -0.8], [0, 0.6], [0, 4.2]], [[-1.2, -3.4], [-1.3, -2], [-1.1, -0.4], [-1.9, 0.8], [-3.9, 2.4]], [[2.6, -3.8], [1.6, -2.3], [1.1, -0.5], [2.0, 1.0], [3.4, 2.6]]].forEach((p) => curve(x, p, 0.1, R));
    curve(x, [[-4.2, -2.7], [-2, -1.9], [0.8, -2.1], [4.6, -1.3]], 0.03, "#A898B2", [0.12, 0.1]); curve(x, [[-4.4, 1.9], [-1.4, 1.25], [1.6, 1.3], [4.7, 1.7]], 0.03, "#A898B2", [0.12, 0.1]); x.restore();
  }, { ppu: 230 }), TOP + 0.006); print2.renderOrder = 1; g.add(print2);
  // a few hills
  const hills = [[-3.35, -2.2, 0.42], [-3.8, -1.95, 0.3], [-2.95, -2.05, 0.26], [3.75, 0.55, 0.42], [3.3, 0.75, 0.3], [-3.0, 2.7, 0.28]].map(([x, z, h]) => { const c = group(mesh(new THREE.ConeGeometry(h * 0.85, h * 1.5, 5), mat.solid("#2A252B", { flatShading: true })), mesh(new THREE.ConeGeometry(h * 0.36, h * 0.63, 5), mat.solid("#F3EFF2", { flatShading: true }))); c.children[1].position.y = h * 0.445; c.position.set(x, TOP + h * 0.75, z); c.rotation.y = x * 3; c.userData.y = h * 0.75; g.add(c); return c; });
  // trees, tiny: the closer you come, the more of them you notice
  const n = 70, r = rng(11), spots = []; for (let i = 0; spots.length < n && i < 900; i += 1) { const x = -4.2 + 8.4 * r(), z = -3.6 + 7.2 * r(); if (Math.abs(x) < 0.95 && z > 0.35) continue; if (Math.abs(z + 0.75) < 0.75 && Math.abs(x) < 2.2) continue; if (Math.abs(x) < 0.3 || Math.abs(z - 0.25) < 0.3 || (x / 4.5) ** 2 + (z / 3.8) ** 2 > 0.8) continue; if (Math.abs(z + 0.5) < 0.8 && Math.abs(x) < 4.6) continue; spots.push([x, z, 0.06 + 0.05 * r()]); }
  const crowns = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 14, 10), mat.solid("#FFFFFF"), spots.length), trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.2, 1.2, 6), mat.black(), spots.length), q = new THREE.Object3D(), tone = new THREE.Color(); const plant = (v) => { spots.forEach(([x, z, k0], i) => { const k = Math.max(0.0001, k0 * v); q.scale.set(k, k * 1.2, k); q.position.set(x, TOP + k * 2.1, z); q.updateMatrix(); crowns.setMatrixAt(i, q.matrix); q.position.y = TOP + k * 0.6; q.updateMatrix(); trunks.setMatrixAt(i, q.matrix); }); crowns.instanceMatrix.needsUpdate = trunks.instanceMatrix.needsUpdate = true; crowns.visible = trunks.visible = v > 0.01; }; plant(1); spots.forEach((_, i) => crowns.setColorAt(i, tone.set(i % 3 ? "#A083C2" : "#2A252B"))); crowns.frustumCulled = trunks.frustumCulled = false; g.add(crowns, trunks);
  // the name of the country, letter by letter
  const m = mat.solid("#0B090B", { roughness: 0.95 }), name = text3("PRESENTATION", m, { size: 0.92, depth: 0.2, bevel: 0.03, track: 0.0 }); name.position.set(-0.05, TOP + 0.05, -0.55); g.add(name); name.userData.letters.forEach((l) => { l.userData.mesh.position.y = 0.46; });
  /** sink(p): the name goes into the ground, letter by letter, 0 = stands, 1 = gone */
  g.userData = { name, /** the ground opens under the cast, see pit() */ open(p) { well.userData.open(p); shade.visible = p <= 0.02; print2.visible = p <= 0.12; }, /** while the camera falls, small and striped things are away: 0 = all there, 1 = bare land. Flying past them would flicker */ calm(q) { plant(1 - q); hills.forEach((h) => { h.visible = q < 0.99; h.scale.setScalar(Math.max(0.001, 1 - q)); h.position.y = TOP + h.userData.y * (1 - q); }); print2.material.opacity = 1 - 0.92 * q; }, /** the evening's colours on the land */ dusk(q) { LAND.color.set("#D5C8DB").lerp(new THREE.Color("#B79BD0"), q); print2.material.color.set("#FFFFFF").lerp(new THREE.Color("#8E7BA0"), q); sea.material.color.copy(print2.material.color); }, sink(p, tilt = 0) { name.userData.letters.forEach((l, i) => { const q = E.in2(clamp(p * 1.5 - 0.5 * (i / 11))); l.visible = q < 1; l.scale.y = Math.max(0.001, 1 - q); l.rotation.x = -tilt; }); }, hills };
  return g;
}

/** a flag for the count: black for Old AI, lavender for New AI, white for a question. It keeps its size on screen: k = how large now. Origin at the foot of the pole */
export function flag(t, { m = "black", w = 1.5 } = {}) {
  const ink = m === "black" ? PAL.white : PAL.black, cloth = group(mesh(rbox(w, 1.08, 0.13, 0.1, 3), mat[m](), at(w / 2, 0, 0)), decal(w - 0.1, 1.0, (x, a, b) => print(x, t, a / 2, b / 2 + 0.34, 0.68, { set: "head", color: ink }), { ppu: 150 })); cloth.children[1].position.set(w / 2, 0, 0.078); cloth.position.set(0.03, 2.0, 0);
  if (m === "white") cloth.add(mesh(rbox(w + 0.16, 1.24, 0.09, 0.14, 3), mat.black(), at(w / 2, 0, -0.03)));
  const pole = mesh(new THREE.CylinderGeometry(0.065, 0.065, 2.62, 12), mat.black(), at(0, 1.31, 0)), ball = mesh(new THREE.SphereGeometry(0.13, 16, 12), m === "lav" ? mat.lav() : mat.white(), at(0, 2.68, 0)), g = group(pole, ball, cloth);
  /** plant(T, t, k, tilt): falls from above and stands at t; k = its size */
  g.userData = { cloth, plant(T, t, k, tilt = 0, hop = 0) { const d = drop(T, t, 5, { fall: 0.2, bounce: 0.05, amp: 0.2 }); g.visible = T > t - 0.2; g.scale.set(k, k * (1 + d.s), k); g.rotation.set(-tilt, 0, T > t ? 0.16 * Math.exp(-5 * (T - t)) * Math.sin(24 * (T - t)) : 0); cloth.rotation.y = 0.13 * Math.sin(T * 4 + t); return (d.y + hop) * k; } };
  return g;
}
const at = (x, y, z = 0) => ({ x, y, z });

// ------------------------------------------------------------------ level two: the cities
const windows = (w, h, nx, ny, ink) => decal(w, h, (x) => { x.fillStyle = ink; for (let i = 0; i < nx; i += 1) for (let j = 0; j < ny; j += 1) { rr(x, ((i + 0.5) * w) / nx - 0.075, ((j + 0.5) * h) / ny - 0.075, 0.15, 0.15, 0.03); x.fill(); } }, { ppu: 120 });
/** the city OUTLINE: every building is a line of an outline, a point and a bar, some of them indented */
function outline() {
  const rows = [[0.55, 1.7], [0.55, 2.15], [0, 2.75], [0.55, 1.5], [0, 2.35]], g = new THREE.Group(), parts = rows.map(([x, w], i) => { const big = x === 0, dot = mesh(big ? rbox(0.4, 0.4, 0.5, 0.1, 3) : new THREE.SphereGeometry(0.17, 18, 14), big ? mat.lav() : mat.black(), at(x - 1.6, 0.24, 0)), b = mesh(rbox(w, 0.44, 0.95, 0.1, 3), big ? mat.black() : mat.white(), at(x - 1.25 + w / 2, 0.24, 0)), n = Math.round(w / 0.32), f = windows(w - 0.15, 0.3, n, 1, big ? PAL.white : PAL.black); f.position.set(x - 1.25 + w / 2, 0.24, 0.485); const p = group(dot, b, f); p.position.y = i * 0.49; g.add(p); return p; });
  g.userData = { parts }; return g;
}
/** the city SLIDES: every tower carries its slide */
function slides() {
  const g = new THREE.Group(), parts = [["title", -1.0, 0.35, 1.0, 1.5], ["chart", 0.75, 0.45, 0.65, 1.5], ["timeline", -0.35, -0.7, 2.1, 1.55], ["photo", 1.2, -0.75, 1.75, 1.4]].map(([k, x, z, h, w]) => { const c = O.slide(k, { w, thin: 0.9 }), sh = (w * 9) / 16; c.position.set(0, h + sh / 2, 0.36); const p = group(mesh(rbox(w * 0.7, h + sh * 0.5, 0.6, 0.08, 3), mat.black(), at(0, (h + sh * 0.5) / 2, 0)), c), f = windows(w * 0.6, h * 0.8, 4, Math.max(1, Math.round(h * 2.2)), PAL.white); f.position.set(0, h * 0.46, 0.315); p.add(f); p.position.set(x, 0, z); g.add(p); return p; });
  g.userData = { parts }; return g;
}
export function cities() {
  const g = new THREE.Group(), C = [[outline(), "OUTLINE", 2.9], [slides(), "SLIDES", 2.5]].map(([c, t, w], i) => { const b = O.plank(t, { w, h: 0.82, d: 0.4 }), sh = blob(4.4, 3.2, 0.34), q = group(c, b, sh); b.position.set(-0.05, 0, 1.45); q.position.set(CITY[i][0], TOP + 0.004, CITY[i][1]); q.scale.setScalar(CK); g.add(q); return { q, c, b, sh, parts: c.userData.parts }; });
  /** grow(T, [t0, t1], tilt): each city comes out of the ground at its moment, building by building */
  g.userData = { C, grow(T, ts, tilt = 0) { C.forEach(({ q, b, sh, parts }, i) => { const t = ts[i]; q.visible = T > t - 0.32; parts.forEach((p, j) => { const s = pop(T, t - 0.3 + 0.06 * j, 1e9, 0.3); p.visible = s > 0; p.scale.set(1, Math.max(0.001, s), 1); }); size(b, pop(T, t - 0.05)); b.rotation.x = -0.6 * tilt; sh.scale.setScalar(Math.max(0.001, seg(T, t - 0.3, t))); }); } };
  return g;
}

// ------------------------------------------------------------------ level three: five streets, a house on each
const NAMES = [["PROMPT", "IDEAS"], ["HOW MANY", "SLIDES"], ["LANGUAGE"], ["THEME"], ["INTO A", "TIMELINE"]];
function sign(lines) {
  const n = lines.length, h = n > 1 ? 1.5 : 1.0, w = 2.75, k = Math.min(0.42, ...lines.map((t) => (cap("head") * (w - 0.45)) / em(t, "head"))), b = group(mesh(rbox(w, h, 0.2, 0.16, 4), mat.black()), decal(w - 0.12, h - 0.12, (x, a, c) => { rr(x, 0.06, 0.06, a - 0.12, c - 0.12, 0.1); x.strokeStyle = "#fff"; x.lineWidth = 0.04; x.stroke(); lines.forEach((t, i) => print(x, t, a / 2, c / 2 + k / 2 + (i - (n - 1) / 2) * 0.62, k, { set: "head" })); }, { ppu: 190 })); b.children[1].position.z = 0.112; b.position.y = 1.35 + h / 2;
  return group(mesh(new THREE.CylinderGeometry(0.075, 0.075, 1.5, 12), mat.black(), at(-0.8, 0.75, 0)), mesh(new THREE.CylinderGeometry(0.075, 0.075, 1.5, 12), mat.black(), at(0.8, 0.75, 0)), b);
}
let haloTex; const halo = (r) => { if (!haloTex) { const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"), q = x.createRadialGradient(64, 64, 0, 64, 64, 64); [[0, 0.95], [0.25, 0.6], [0.55, 0.2], [1, 0]].forEach(([o, a]) => q.addColorStop(o, `rgba(246,232,255,${a})`)); x.fillStyle = q; x.fillRect(0, 0, 128, 128); haloTex = new THREE.CanvasTexture(c); } const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), new THREE.MeshBasicMaterial({ map: haloTex, transparent: true, depthWrite: false, opacity: 0, blending: THREE.AdditiveBlending })); m.renderOrder = 6; return m; };
/** a small house with a door that opens and a lamp that can go on. body = your own walls. Origin on the ground, front to the lens */
export function house({ wall = mat.white(), roof = mat.black(), body, H: h = 1.55 } = {}) {
  const w = 2.3, d = 1.7, s = new THREE.Shape(); s.moveTo(-w / 2 - 0.22, 0); s.lineTo(w / 2 + 0.22, 0); s.lineTo(0, 1.12); s.closePath();
  const walls = body || mesh(rbox(w, h, d, 0.09, 3), wall, at(0, h / 2, 0)), top = group(mesh(extrude(s, { depth: d + 0.3, bevel: 0.06, seg: 3, crease: 0.5 }), roof)), attic = mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.04, 24).rotateX(Math.PI / 2), mat.flat(PAL.white), at(0, 0.44, d / 2 + 0.17)); top.add(attic); top.position.y = h;
  const z = d / 2, glass = [], pane = (x, y, a, b) => { const f = mesh(rbox(a + 0.14, b + 0.14, 0.06, 0.05, 2), mat.black(), at(x, y, z + 0.02)), q = mesh(new THREE.PlaneGeometry(a, b), mat.flat("#4A434C"), at(x, y, z + 0.058)), cross = [mesh(new THREE.PlaneGeometry(0.05, b), mat.flat(PAL.black), at(x, y, z + 0.064)), mesh(new THREE.PlaneGeometry(a, 0.05), mat.flat(PAL.black), at(x, y, z + 0.064))]; glass.push(q); return [f, q, ...cross]; };
  const hole = mesh(new THREE.PlaneGeometry(0.62, 1.02), mat.flat("#2A252B"), at(-0.52, 0.53, z + 0.03)), frame = mesh(rbox(0.78, 1.14, 0.05, 0.05, 2), mat.black(), at(-0.52, 0.56, z)), leaf = group(mesh(rbox(0.6, 1.0, 0.07, 0.04, 2), mat.lav(), at(0.3, 0, 0)), mesh(new THREE.SphereGeometry(0.05, 12, 8), mat.white(), at(0.5, 0, 0.06))); leaf.position.set(-0.82, 0.52, z + 0.07);
  const glow = halo(1.6), glow2 = halo(4.2), pool = halo(3.2); glow.position.set(0.5, 0.92, z + 0.12); glow2.position.set(0, 1.1, z + 0.02); pool.rotation.x = -Math.PI / 2; pool.position.set(0.2, 0.03, z + 1.0);
  const g = group(walls, top, frame, hole, leaf, ...pane(0.5, 0.92, 0.72, 0.62), glow, glow2, pool, blob(4.0, 2.8, 0.34)), a = new THREE.Color("#4A434C"), b = new THREE.Color("#FFF6E6"), c0 = new THREE.Color("#B7A7B8");
  g.userData = { walls, top, roof, wall, H: h, w, d, peak: h + 1.12, door(p) { leaf.rotation.y = -1.9 * p; hole.material.color.copy(a).lerp(b, 0.9 * p); }, /** the lamp: 0 off, 1 on; q = how much of an evening it is */ lamp(v, q) { glass.forEach((m) => m.material.color.copy(a).lerp(b, v)); attic.material.color.copy(c0).lerp(b, v).lerp(new THREE.Color(PAL.white), 1 - q); [glow, glow2, pool].forEach((m, i) => { m.visible = v > 0; m.material.opacity = v * q * [1, 0.85, 1][i]; }); } }; g.userData.lamp(0, 0);
  return g;
}
const tree = (x, z, s = 1, c) => { const t = group(mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.6, 8), mat.black(), at(0, 0.3, 0)), mesh(new THREE.SphereGeometry(0.42, 20, 14), c === "lav" ? mat.solid("#C9B6DC") : mat.black(), at(0, 0.9, 0))); t.children[1].scale.y = 1.2; t.position.set(x, 0, z); t.userData.s = s; return t; };
export function streets() {
  const g = new THREE.Group(); g.position.set(0, TOP + 0.002, SZ); g.scale.setScalar(SK);
  const GH = 44, ground = flat(decal(20, GH, (x) => { const R = "#FBF8FC", y = (z) => z + GH / 2; LANE.forEach(({ z, s }, i) => { curve(x, [[0.4, y(z + 2.0) + 0.3 * s], [6, y(z + 1.75)], [13, y(z + 1.95)], [19.6, y(z + 2.0) - 0.3 * s]], 0.95, R); if (i < 4) { const a = s < 0 ? 13.6 : 6.4; curve(x, [[a, y(z + 1.9)], [a + 0.5 * s, y(z - 1.2)], [a, y(z - 4.4)]], 0.8, R); } }); const v = x.createLinearGradient(0, 0, 20, 0); [[0, 1], [0.16, 0], [0.84, 0], [1, 1]].forEach(([o, a]) => v.addColorStop(o, `rgba(0,0,0,${a})`)); x.globalCompositeOperation = "destination-out"; x.fillStyle = v; x.fillRect(0, 0, 20, GH); }, { ppu: 50 }), 0.01); ground.renderOrder = 1; g.add(ground);
  const own = [], H = LANE.map(({ z, s }, i) => {
    let h, extra = new THREE.Group();
    if (i === 0) { h = house(); const b = [["TRY THIS", PAL.lav, 0.95], ["OR THIS", PAL.white, 0.8]].map(([t, c, k]) => O.bubble(t, { h: k, fill: c, edge: 0.05, side: -1 })); b[0].position.set(-0.5, 3.0, 0.75); b[1].position.set(2.9, 0.72, 1.0); b.forEach((q) => { q.renderOrder = 5; }); extra.add(...b); own[0] = b; }
    if (i === 1) { const plates = Array.from({ length: 8 }, (_, j) => mesh(rbox(2.4, 0.17, 1.75, 0.05, 2), j % 2 ? mat.white() : mat.solid("#CFC6D6"), at(0, 0.1 + 0.194 * j, 0))); h = house({ body: group(...plates) }); own[1] = plates; }
    if (i === 2) { h = house(); const b = [["HELLO", PAL.white, 1], ["HOLA", PAL.lav, -1], ["CIAO", PAL.lav, 1]].map(([t, c, q]) => O.bubble(t, { h: 0.82, fill: c, edge: 0.05, side: q })); b[0].position.set(-0.6, 3.1, 0.75); b[1].position.set(2.9, 0.72, 1.0); b[2].position.set(-0.95, 2.2, 0.95); b.forEach((q) => { q.renderOrder = 5; }); extra.add(...b); own[2] = b; }
    if (i === 3) { h = house({ wall: mat.white(), roof: mat.black() }); own[3] = h; }
    if (i === 4) { h = house(); const line = mesh(rbox(5.2, 0.1, 0.1, 0.04, 2), mat.black(), at(1.3, 0.62, 0)), dots = [0, 1, 2, 3].map((j) => group(mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.16, 28).rotateX(Math.PI / 2), mat.black()), mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.18, 28).rotateX(Math.PI / 2), j % 2 ? mat.white() : mat.lav()), mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.6, 8), mat.black(), at(0, -0.4, 0)))); dots.forEach((d, j) => { d.position.set(-0.7 + j * 1.34, 0.62, 0); extra.add(d); }); extra.add(line); own[4] = { line, dots }; }
    const lot = group(h, extra), si = sign(NAMES[i]), trees = [tree(-4.2, 0.2, 1, "lav"), tree(3.6, -0.4, 0.9), tree(s < 0 ? 5.0 : -5.4, 0.9, 0.7, "lav")]; h.position.x = extra.position.x = 0; lot.position.set(HX(i), 0, z); si.position.set(SX(i), 0, z + 0.2); const all = group(lot, si, ...trees.map((t) => { t.position.z += z; t.position.x += LANE[i].x; return t; })); if (i === 4) extra.position.set(-0.6, 0, 1.25); g.add(all); return { h, lot, si, trees, extra };
  });
  /** grow(T, ts): street i comes out of the ground at ts[i] (its sign), with whatever it does. tilt: how steep the camera looks */
  g.userData = { H, own, dusk(q) { ground.material.color.set("#FFFFFF").lerp(new THREE.Color("#9C8AAE"), q); }, grow(T, ts, tilt = 0) {
    ground.material.opacity = seg(T, ts[0] - 0.7, ts[0] - 0.3); ground.visible = T > ts[0] - 0.7;
    H.forEach(({ h, si, trees, extra }, i) => { const t = ts[i], a = pop(T, t - 0.42, 1e9, 0.32), v = T > t - 0.42; h.visible = extra.visible = v; h.scale.set(1, Math.max(0.001, a), 1); size(si, pop(T, t - 0.3)); si.rotation.x = -0.35 * tilt; trees.forEach((q, j) => size(q, pop(T, t - 0.36 + 0.07 * j) * q.userData.s)); });
    own[0].forEach((b, i) => { size(b, pop(T, ts[0] - 0.1 + 0.22 * i)); b.position.y = [3.0, 0.72][i] + 0.08 * Math.sin(T * 3 + i); b.rotation.x = -tilt; });
    own[1].forEach((p, j) => { const t = ts[1] - 0.42 + 0.055 * j; p.visible = T > t; p.position.x = 0.05 * Math.sin(j * 2.3) + 1.2 * (1 - seg(T, t, t + 0.14, E.out3)); });
    own[2].forEach((b, i) => { size(b, pop(T, ts[2] - 0.12 + 0.16 * i)); b.position.y = [3.1, 0.72, 2.2][i] + 0.07 * Math.sin(T * 3.3 + 2 * i); b.rotation.x = -tilt; });
    const { line, dots } = own[4], L = seg(T, ts[4] - 0.4, ts[4] - 0.02, E.out2); line.scale.x = Math.max(0.001, L); line.position.x = -1.3 + 2.6 * L; dots.forEach((d, j) => size(d, pop(T, ts[4] - 0.32 + 0.08 * j)));
  } };
  return g;
}

// ------------------------------------------------------------------ weather
/** clouds that the camera falls through: [the moment it passes, how far to the side, up or down in the picture, size]. They wait there from the start */
export function clouds(X, p, list) {
  const m = new THREE.MeshLambertMaterial({ color: "#FFFFFF", emissive: "#8F8592" }), v = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), g = new THREE.Group();
  const all = list.map(([t, sx, sy, r], n) => {
    const c = p.at(t), k = Math.cos(c.pitch), dir = new THREE.Vector3(-Math.sin(c.yaw) * k, -Math.sin(c.pitch), -Math.cos(c.yaw) * k), eye = new THREE.Vector3(X + c.x, TOP + 2.3 * c.k, -82 + c.z).addScaledVector(dir, -c.d), right = v.clone().crossVectors(dir, up).normalize(), high = v.clone().crossVectors(right, dir), a = c.d * 0.22, q = new THREE.Group();
    [[0, 0, 1], [-0.95, -0.12, 0.68], [0.98, -0.1, 0.74], [-0.42, 0.42, 0.66], [0.5, 0.45, 0.58], [-1.6, -0.22, 0.42], [1.62, -0.2, 0.45]].forEach(([x, y, s]) => q.add(mesh(new THREE.SphereGeometry(s, 24, 18), m, at(x, y, 0.1 * s)))); q.scale.set(r * a, r * a * 0.72, r * a * 0.7); q.position.copy(eye).addScaledVector(dir, a).addScaledVector(right, sx * a).addScaledVector(high, sy * a); q.lookAt(eye); g.add(q); q.userData.s = q.scale.clone(); return { q, home: q.position.clone(), right, a, n, t };
  });
  g.userData = { run(T, until = 1e9) { all.forEach(({ q, home, right, a, n, t }) => { q.scale.copy(q.userData.s).multiplyScalar(Math.max(0.001, seg(T, t - 0.34, t - 0.06, E.out2))); q.visible = T > t - 0.34; q.position.copy(home).addScaledVector(right, 0.05 * a * Math.sin(T * 0.7 + n * 2)); }); g.visible = T < until; } };
  return g;
}
export { tint };
