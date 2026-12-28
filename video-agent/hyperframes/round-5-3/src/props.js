// This round's own things: the onions, the front door with the garden path, the shopping trolley, the open fridge, the big milk carton,
// the flour, the till, the labels that say why, and the question as big as a garage door.
import { THREE, PAL, E, seg, mix, clamp, mat, mesh, group, rbox, extrude, decal, sheet, print, rr, text3, em, cap, card } from "./lib.js";
import { liveLine } from "./objects.js";

const P = (x, y, z = 0) => ({ x, y, z }), V2 = (a) => a.map(([x, y]) => new THREE.Vector2(Math.max(0.0001, x), y));
const lathe = (pts, m, n = 48) => mesh(new THREE.LatheGeometry(V2(pts), n), m);
const fit = (t, c, w, set = "head") => Math.min(c, (cap(set) * w) / em(t, set));
/** a word on a flat plate of its own, transparent. c = height of the capitals */
export const word = (t, c, { ink = PAL.black, set = "head", w } = {}) => { const W = w || em(t, set) * (c / cap(set)) + 0.1, k = fit(t, c, W - 0.08, set), d = decal(W, c * 1.7, (x) => print(x, t, W / 2, c * 0.85 + k / 2, k, { set, color: ink }), { ppu: 230 }); d.renderOrder = 5; return d; };

// ------------------------------------------------------------------ onions
/** several shapes with one colour for every corner, as one shape */
function weld(parts) {
  const pos = [], nor = [], col = []; parts.forEach(([geo, paint]) => { const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, n = g.attributes.normal, c = new THREE.Color(); for (let i = 0; i < p.count; i += 1) { pos.push(p.getX(i), p.getY(i), p.getZ(i)); nor.push(n.getX(i), n.getY(i), n.getZ(i)); paint(c, p.getX(i), p.getY(i), p.getZ(i)); col.push(c.r, c.g, c.b); } });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); return g;
}
const cL = new THREE.Color("#9A78BE"), cD = new THREE.Color("#7F5CA3"), cW = new THREE.Color("#C79BC4"), cT = new THREE.Color("#C99A63"), cR = new THREE.Color("#EADCC2");
let onionShape;
/** an onion of radius 1, middle at 0: a round belly, fine lines in the skin, a dry tip that bends, little roots */
function onionGeo() {
  if (onionShape) return onionShape;
  const prof = new THREE.SplineCurve(V2([[0.0001, -0.86], [0.22, -0.88], [0.62, -0.72], [0.93, -0.34], [1.0, 0.04], [0.9, 0.42], [0.62, 0.74], [0.32, 0.93], [0.17, 1.12], [0.12, 1.34], [0.15, 1.5], [0.05, 1.56], [0.0001, 1.54]])).getPoints(40).map((v) => new THREE.Vector2(Math.max(0.0001, v.x), v.y));
  const body = new THREE.LatheGeometry(prof, 44), p = body.attributes.position; for (let i = 0; i < p.count; i += 1) { const y = p.getY(i), t = clamp((y - 0.95) / 0.6); if (t > 0) p.setX(i, p.getX(i) + 0.2 * t * t); }
  body.computeVertexNormals(); { const n = body.attributes.normal, m = prof.length; for (let j = 0; j < m; j += 1) { const a = j, b = 44 * m + j, x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1; [a, b].forEach((q) => n.setXYZ(q, x / l, y / l, z / l)); } }
  const skin = (c, x, y, z) => { const a = Math.atan2(z, x), s = 0.5 + 0.5 * Math.sin(a * 11), v = clamp((y + 0.9) / 1.8); c.copy(cL).lerp(cD, 0.55 * s * s * (1 - 0.3 * v)).lerp(cW, 0.5 * v * v); c.lerp(cT, clamp((y - 0.82) / 0.42)); c.lerp(cR, clamp((-0.7 - y) / 0.16) * 0.7); };
  const roots = Array.from({ length: 9 }, (_, i) => { const a = i * 2.4, r = 0.045 + 0.15 * Math.sqrt(i / 9), g = new THREE.CylinderGeometry(0.03, 0.012, 0.26, 6); g.rotateZ(0.5 * Math.cos(a)); g.rotateX(-0.5 * Math.sin(a)); g.translate(Math.cos(a) * r, -0.95, Math.sin(a) * r); return [g, (c) => c.copy(cR)]; });
  return (onionShape = weld([[body, skin], ...roots]));
}
const onionMat = () => { const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.36, side: THREE.DoubleSide }); // a warm light along the edge, as if the skin let a little through
  m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", "float rimW = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 2.6); outgoingLight += vec3(0.34, 0.17, 0.10) * rimW;\n#include <opaque_fragment>"); }; return m; };
/** n onions in one go. put(i, x, y, z, r, quaternion), done(). clip = a height below which nothing is drawn (they fall through a hatch) */
export function onions(n, { clip } = {}) {
  const m = onionMat(); if (clip !== undefined) m.clippingPlanes = [new THREE.Plane(new THREE.Vector3(0, 1, 0), -clip)]; const im = new THREE.InstancedMesh(onionGeo(), m, n), o = new THREE.Object3D(); im.frustumCulled = false; const g = group(im);
  g.userData = { put(i, x, y, z, r, q) { o.position.set(x, y, z); if (q && q.isEuler) o.rotation.copy(q); else if (q) o.quaternion.set(q[0], q[1], q[2], q[3]); else o.rotation.set(0, 0, 0); o.scale.setScalar(Math.max(0.0001, r)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }, done() { im.instanceMatrix.needsUpdate = true; } }; return g;
}
/** one single onion, radius 1, middle at 0 */
export const onion = () => mesh(onionGeo(), onionMat());

// ------------------------------------------------------------------ your front door
export const DOOR = { W: 4.1, H: 6.3 };
/** a house wall with a door as tall as the stage. open(p) 0 to 1 swings it into the room. path = the garden path behind it. Origin on the floor, in the wall */
export function frontDoor({ path, wall = true, room = false, L = 8 } = {}) {
  const { W, H } = DOOR, g = new THREE.Group(), w = mat.white(), k = mat.black(), wm = mat.solid("#F8E6D1", { roughness: 0.95 }), t = 0.34;
  if (wall) { const s = new THREE.Shape(), a = W / 2 + 0.05; [[-L, 0], [-a, 0], [-a, H + 0.05], [a, H + 0.05], [a, 0], [L, 0], [L, 11], [-L, 11]].forEach((q, i) => (i ? s.lineTo(...q) : s.moveTo(...q))); s.closePath(); g.add(mesh(new THREE.ExtrudeGeometry(s, { depth: 0.3, bevelEnabled: false }), wm, P(0, 0, -0.27)), ...[-1, 1].map((q) => mesh(rbox(L - 2.2, 0.36, 0.12, 0.04, 2), w, P(q * (W / 2 + 0.24 + (L - 2.2) / 2), 0.18, 0.08)))); }
  g.add(...[-1, 1].map((s) => mesh(rbox(t, H + t, 0.56, 0.08, 3), w, P(s * (W / 2 + t / 2 - 0.06), (H + t) / 2, 0))), mesh(rbox(W + 2 * t - 0.12, t, 0.56, 0.08, 3), w, P(0, H + t / 2, 0)));
  // outside: a bright morning, the path and a round hedge or two
  const sky = mesh(new THREE.PlaneGeometry(room ? 9 : 46, 26), mat.flat(room ? "#F2D9B4" : "#FFFAF1", { fog: false }), P(0, 13, room ? -6 : -17)); g.add(sky);
  if (room) g.add(mesh(new THREE.PlaneGeometry(9, 6), mat.flat("#E9CDA6"), P(0, 0.004, -3)), mesh(new THREE.CylinderGeometry(0.03, 0.03, 5, 8), k, P(0.2, 6.6, -4)), lathe([[0.1, 0.6], [0.25, 0.5], [0.9, 0]], mat.black({ side: THREE.DoubleSide }), 40), mesh(new THREE.SphereGeometry(0.26, 24, 16), mat.flat("#FFF8E4"), P(0.2, 3.62, -4))); if (room) { g.children.at(-2).position.set(0.2, 3.6, -4); g.children.at(-4).rotation.x = -Math.PI / 2; }
  if (path) { const geo = new THREE.PlaneGeometry(W + 1.4, 1, 1, 40), q = geo.attributes.position, z0 = -0.2, z1 = -14; for (let i = 0; i <= 40; i += 1) for (let j = 0; j < 2; j += 1) { const z = mix(z0, z1, i / 40), n = i * 2 + j; q.setXYZ(n, (j ? 1 : -1) * (W / 2 + 0.7), path(z) + 0.004, z); } geo.computeVertexNormals(); g.add(mesh(geo, mat.solid("#E3CDB4", { side: THREE.DoubleSide, roughness: 1 }))); }
  const leaf = group(mesh(rbox(W - 0.06, H - 0.05, 0.2, 0.06, 3), mat.lav(), P(W / 2, H / 2, 0)), ...[1, -1].flatMap((s) => [[0.74, 2.35], [0.25, 2.2]].flatMap(([y, h]) => [-1, 1].map((c) => mesh(rbox(W * 0.36, h, 0.06, 0.03, 2), mat.solid("#9374B4"), P(W / 2 + c * W * 0.22, H * y, s * 0.1))))), mesh(rbox(1.15, 0.24, 0.1, 0.05, 2), k, P(W / 2, H * 0.505, 0.12)), ...[1, -1].map((s) => mesh(new THREE.SphereGeometry(0.17, 24, 16), k, P(W - 0.36, H * 0.46, s * 0.24)))); leaf.position.set(-W / 2, 0.02, 0.14); g.add(leaf);
  const mt = mesh(rbox(2.9, 0.09, 1.3, 0.04, 2), k, P(0.2, 0.05, 1.05)), hi = word("HOME", 0.5, { ink: PAL.white }); hi.rotation.x = -Math.PI / 2; hi.position.set(0.2, 0.102, 1.05); g.add(mt, hi);
  g.userData = { leaf, open(p) { leaf.rotation.y = -1.72 * p; } }; g.userData.open(0); return g;
}

// ------------------------------------------------------------------ the shopping trolley
/** a trolley of thick wire: you see what's in it. RIM = its upper edge, FLOOR = where things lie, roll(d) turns the wheels, squeak(T) makes one of them wobble. Its handle is on the left. Origin on the floor */
export const CART = { W: 2.7, D: 1.6, FLOOR: 0.78, RIM: 1.95 };
export function trolley() {
  const { W, D, FLOOR: Y, RIM } = CART, k = mat.black(), w = mat.white(), g = new THREE.Group(), H = RIM - Y, rod = (l, r = 0.04) => new THREE.CapsuleGeometry(r, l, 3, 8), bar = (l, x, y, z, ax, m = w, r) => { const b = mesh(rod(l, r), m, P(x, y, z)); if (ax === "x") b.rotation.z = Math.PI / 2; if (ax === "z") b.rotation.x = Math.PI / 2; g.add(b); };
  g.add(mesh(rbox(W, 0.1, D, 0.04, 2), k, P(0, Y - 0.05, 0))); [-1, 1].forEach((s) => { bar(W, 0, RIM, s * D / 2, "x", k, 0.075); bar(D, s * W / 2, RIM, 0, "z", k, 0.075); bar(W, 0, Y + H * 0.48, s * D / 2, "x"); bar(D, s * W / 2, Y + H * 0.48, 0, "z"); for (let i = 0; i < 6; i += 1) bar(H, -W / 2 + (W * (i + 0.5)) / 6, Y + H / 2, s * D / 2); for (let i = 0; i < 4; i += 1) bar(H, s * W / 2, Y + H / 2, -D / 2 + (D * (i + 0.5)) / 4); });
  [-1, 1].forEach((s) => { const a = mesh(rod(0.62, 0.06), k, P(-W / 2 - 0.24, RIM + 0.2, s * D * 0.42)); a.rotation.z = 0.85; g.add(a); bar(0.42, -W / 2 + 0.35, 0.55, s * 0.6, "y", k, 0.06); bar(0.42, W / 2 - 0.35, 0.55, s * 0.6, "y", k, 0.06); }); const h = mesh(rod(D * 0.95, 0.1), mat.lav(), P(-W / 2 - 0.5, RIM + 0.42, 0)); h.rotation.x = Math.PI / 2; g.add(h);
  const wheels = [-1, 1].flatMap((x) => [-1, 1].map((z) => { const q = group(mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.17, 28).rotateX(Math.PI / 2), k), mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.19, 20).rotateX(Math.PI / 2), w), mesh(rbox(0.05, 0.32, 0.195, 0.01, 1), w)), f = group(q); f.position.set(x * (W / 2 - 0.35), 0.26, z * 0.6); g.add(f); return { q, f }; }));
  g.userData = { roll(d) { wheels.forEach((v) => { v.q.rotation.z = -d / 0.25; }); }, squeak(T, on = 1) { wheels[3].f.rotation.y = 0.35 * Math.sin(T * 17) * on; } }; return g;
}

// ------------------------------------------------------------------ groceries
const box = (t, w, h, d, m, ink, band) => { const g = group(mesh(rbox(w, h, d, 0.05, 3), m, P(0, h / 2, 0))), q = word(t, h * 0.26, { ink, w: w * 0.92 }); if (band) g.add(mesh(rbox(w + 0.02, h * 0.42, d + 0.02, 0.03, 2), band, P(0, h * 0.46, 0))); q.position.set(0, h * 0.46, d / 2 + 0.022); g.add(q); return g; };
/** a carton of milk, 1.45 high */
export function milk() { const s = new THREE.Shape(); s.moveTo(-0.38, 0); s.lineTo(0.38, 0); s.lineTo(0.07, 0.32); s.lineTo(-0.07, 0.32); s.closePath(); const roof = mesh(extrude(s, { depth: 0.74, bevel: 0.015, seg: 1, crease: 0.3 }), mat.white(), P(0, 1, 0)); roof.rotation.y = Math.PI / 2; const g = box("MILK", 0.76, 1.02, 0.76, mat.white(), PAL.black, mat.lav()); g.add(roof, mesh(rbox(0.76, 0.16, 0.09, 0.02, 1), mat.white(), P(0, 1.37, 0))); return g; }
/** a paper bag of flour, 1.5 high. sign = a second line on it */
export function flour(sign, { main = mat.white(), ink = PAL.black, dull = false } = {}) {
  const g = group(mesh(rbox(1.05, 1.22, 0.62, 0.13, 4), main, P(0, 0.61, 0)), mesh(rbox(0.96, 0.3, 0.42, 0.06, 3), main, P(0, 1.3, 0)), mesh(rbox(1.0, 0.09, 0.46, 0.03, 2), dull ? main : mat.black(), P(0, 1.2, 0)));
  const f = decal(0.96, 0.95, (x, w, h) => { print(x, "FLOUR", w / 2, sign ? 0.32 : 0.55, 0.17, { set: "head", color: ink }); if (sign) { rr(x, 0.05, 0.43, w - 0.1, 0.44, 0.1); x.fillStyle = PAL.lav; x.fill(); sign.forEach((t, i) => print(x, t, w / 2, 0.62 + i * 0.18, 0.12, { set: "head", color: PAL.black })); } }, { ppu: 330 }); f.position.set(0, 0.6, 0.322); f.renderOrder = 4; g.add(f); return g;
}
/** a loaf of bread, 0.8 high */
export function bread() { const s = new THREE.Shape(); s.moveTo(-0.44, 0); s.lineTo(0.44, 0); s.lineTo(0.44, 0.46); s.bezierCurveTo(0.66, 0.6, 0.54, 0.94, 0.26, 0.94); s.lineTo(-0.26, 0.94); s.bezierCurveTo(-0.54, 0.94, -0.66, 0.6, -0.44, 0.46); s.closePath(); const c = mesh(extrude(s, { depth: 1.1, bevel: 0.07, seg: 3, crease: 0.9 }), mat.solid("#B07546")), f = mesh(new THREE.ShapeGeometry(s, 12), mat.solid("#F0D9B5"), P(0, 0.06, 0.556)); f.scale.set(0.86, 0.86, 1); return group(c, f); }
/** a bunch of carrots, 1.1 high */
export function carrots() { const o = mat.solid("#D0713A"), l = mat.solid("#6F7D55"), g = new THREE.Group(); [-0.24, 0.05, 0.3].forEach((x, i) => { const c = group(lathe([[0, 0], [0.05, 0.02], [0.16, 0.5], [0.19, 0.78], [0.11, 0.88], [0, 0.88]], o, 24), ...[-0.08, 0, 0.08].map((q) => { const f = mesh(new THREE.CapsuleGeometry(0.045, 0.28, 4, 10), l, P(q, 1.02, 0)); f.rotation.z = -q * 4; return f; })); c.position.set(x, 0, i === 1 ? 0.12 : 0); c.rotation.z = [0.14, 0, -0.16][i]; g.add(c); }); return g; }

// ------------------------------------------------------------------ why it's in the basket
/** a label on a string: what it is, and why it's there. bad = brick. string(T, from, to) hangs it onto a thing. Origin in the middle, W wide */
export function why(what, reason, { bad = false, w = 3.0 } = {}) {
  const h = 1.16, bg = bad ? PAL.brick : PAL.white, ink = bad ? PAL.white : PAL.black, s = new THREE.Shape(), c = 0.3; s.moveTo(-w / 2 + c, -h / 2); s.lineTo(w / 2 - 0.1, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + 0.1); s.lineTo(w / 2, h / 2 - 0.1); s.quadraticCurveTo(w / 2, h / 2, w / 2 - 0.1, h / 2); s.lineTo(-w / 2 + c, h / 2); s.lineTo(-w / 2, h / 2 - c); s.lineTo(-w / 2, -h / 2 + c); s.closePath();
  const back = mesh(extrude(s, { depth: 0.16, bevel: 0.03, seg: 2 }), mat.black()), front = mesh(extrude(s, { depth: 0.1, bevel: 0.02, seg: 2 }), bad ? mat.brick() : mat.white({ emissive: "#FFFFFF", emissiveIntensity: 0.16 }), P(0, 0, 0.09)); back.scale.set(1 + 0.16 / w, 1 + 0.16 / h, 1);
  const f = decal(w - 0.5, h, (x, W, H) => { const a = fit(what, 0.36, W - 0.12), b = fit(reason, 0.24, W - 0.12); print(x, what, 0.02, 0.53, a, { set: "head", align: "left", color: ink }); print(x, reason, 0.02, 0.92, b, { set: "head", align: "left", color: ink }); }, { ppu: 260 }); f.position.set(0.17, 0, 0.146); f.renderOrder = 8;
  const eye = mesh(new THREE.TorusGeometry(0.09, 0.035, 10, 24), mat.black(), P(-w / 2 + 0.2, 0, 0.15)), g = group(back, front, f, eye); g.userData = { w, h, eye: [-w / 2 + 0.2, 0, 0.15] }; return g;
}
/** the string between a label and its thing: run(a, b) hangs through a little */
export function string() { const l = liveLine(24, { r: 0.028, color: PAL.black, sides: 5 }); l.userData.run = (a, b, sag = 0.25) => l.userData.line((u) => [mix(a[0], b[0], u), mix(a[1], b[1], u) - 4 * sag * u * (1 - u), mix(a[2], b[2], u)]); return l; }

// ------------------------------------------------------------------ the kitchen
/** a fridge as tall as a house, wide open and almost empty. door(p) 0 to 1, light(v). SHELF = where the milk stands. Origin on the floor, in front */
export const FRIDGE = { W: 4.9, H: 6.6, SHELF: 2.72 };
export function openFridge() {
  const { W, H } = FRIDGE, D = 2.2, shell = mat.solid("#9D80BF", { roughness: 0.5 }), lin = mat.solid("#FBF7FA", { emissive: "#FFFFFF", emissiveIntensity: 0.12, roughness: 0.9 }), g = new THREE.Group(), t = 0.26, wall = (w, h, d, x, y, z, m = shell) => g.add(mesh(rbox(w, h, d, 0.08, 3), m, P(x, y, z)));
  wall(t, H, D, -W / 2 + t / 2, H / 2, -D / 2); wall(t, H, D, W / 2 - t / 2, H / 2, -D / 2); wall(W, t, D, 0, H - t / 2, -D / 2); wall(W, 0.5, D, 0, 0.25, -D / 2); wall(W, H, 0.2, 0, H / 2, -D);
  g.add(mesh(new THREE.PlaneGeometry(W - 2 * t, H - t - 0.5), lin, P(0, (H - t + 0.5) / 2, -D + 0.14)), ...[-1, 1].map((s) => { const q = mesh(new THREE.PlaneGeometry(D - 0.1, H - t - 0.5), lin, P(s * (W / 2 - t - 0.004), (H - t + 0.5) / 2, -D / 2)); q.rotation.y = -s * Math.PI / 2; return q; })); const base = mesh(new THREE.PlaneGeometry(W - 2 * t, D - 0.1), lin, P(0, 0.505, -D / 2)); base.rotation.x = -Math.PI / 2; g.add(base);
  const glass = mat.solid("#C9BBD6", { roughness: 0.3 }); [2.66, 4.5].forEach((y) => g.add(mesh(rbox(W - 2 * t, 0.09, D - 0.35, 0.03, 2), glass, P(0, y, -D / 2 - 0.05)))); g.add(mesh(rbox(W - 0.8, 1.0, 0.16, 0.08, 3), mat.solid("#DCD0E4"), P(0, 1.1, -0.5)), mesh(rbox(1.0, 0.14, 0.1, 0.05, 2), mat.black(), P(0, 1.35, -0.4)));
  const lamp = mesh(rbox(1.5, 0.12, 0.4, 0.05, 2), mat.flat("#FFFFFF"), P(0, H - t - 0.1, -D / 2)); g.add(lamp);
  const leaf = group(mesh(rbox(W, H, 0.34, 0.14, 4), shell, P(W / 2, H / 2, 0)), mesh(rbox(W - 0.5, H - 0.6, 0.1, 0.06, 2), mat.white({ emissive: "#FFFFFF", emissiveIntensity: 0.28 }), P(W / 2, H / 2, -0.2)), mesh(rbox(0.18, 2.3, 0.3, 0.08, 3), mat.black(), P(W - 0.35, H * 0.52, 0.32)), ...[1.5, 3.4, 5.1].map((y) => mesh(rbox(W - 0.9, 0.5, 0.5, 0.08, 3), glass, P(W / 2, y, -0.45)))); leaf.position.set(-W / 2, 0, 0.2); g.add(leaf); g.userData = { door(p) { leaf.rotation.y = -2.02 * p; } }; g.userData.door(0); return g;
}
/** one job of the hand work, as a key you jump onto: a picture and a word. push(p) presses it down. Origin on the floor, TOP = where you land */
export function job(name, draw) { const W = 1.95, H = 1.5, k = group(mesh(rbox(W, H, 1.5, 0.2, 5), mat.black(), P(0, H / 2, 0))), f = decal(W - 0.16, H - 0.12, (x, w, h) => { x.strokeStyle = x.fillStyle = PAL.white; x.lineCap = x.lineJoin = "round"; x.lineWidth = 0.09; x.save(); x.translate(w / 2, 0.54); draw(x); x.restore(); const c = fit(name, 0.24, w - 0.12); print(x, name, w / 2, h - 0.17, c, { set: "head" }); }, { ppu: 230 }); f.position.set(0, H / 2, 0.762); k.add(f); const base = mesh(rbox(W + 0.24, 0.26, 1.74, 0.1, 3), mat.white(), P(0, 0.13, 0)), g = group(k, base); g.userData = { TOP: H + 0.18, push(p) { k.position.y = 0.18 - 0.36 * p; } }; g.userData.push(0); return g; }
export const JOBS = [["REMEMBER", (x) => { print(x, "?", 0, 0.3, 0.62, { set: "head" }); }], ["SEARCH", (x) => { x.beginPath(); x.arc(-0.08, -0.06, 0.26, 0, 7); x.stroke(); x.beginPath(); x.moveTo(0.12, 0.14); x.lineTo(0.34, 0.36); x.stroke(); }], ["TAP", (x) => { x.beginPath(); x.moveTo(-0.13, 0.36); x.lineTo(-0.13, -0.2); x.arc(0, -0.2, 0.13, Math.PI, 0); x.lineTo(0.13, 0.36); x.closePath(); x.fill(); [-2.5, -1.57, -0.64].forEach((a) => { x.beginPath(); x.moveTo(Math.cos(a) * 0.3, -0.2 + Math.sin(a) * 0.3); x.lineTo(Math.cos(a) * 0.42, -0.2 + Math.sin(a) * 0.42); x.stroke(); }); }]];

// ------------------------------------------------------------------ what AI is good at
/** a milk carton as tall as a room, with a window: level(p) 1 full to 0 empty. bell(T, t) rings the bell on its roof. Origin on the floor, 4.6 high */
export function bigMilk() {
  const W = 2.3, H = 3.2, w = mat.white(), g = new THREE.Group(), s = new THREE.Shape(); s.moveTo(-W / 2, 0); s.lineTo(W / 2, 0); s.lineTo(0.16, 0.9); s.lineTo(-0.16, 0.9); s.closePath(); const roof = mesh(extrude(s, { depth: W, bevel: 0.04, seg: 2, crease: 0.3 }), w, P(0, H - 0.02, 0)); roof.rotation.y = Math.PI / 2;
  g.add(mesh(rbox(W, H, W, 0.09, 4), w, P(0, H / 2, 0)), roof, mesh(rbox(W, 0.36, 0.2, 0.05, 2), w, P(0, H + 0.98, 0)), mesh(rbox(W + 0.03, 0.62, W + 0.03, 0.05, 2), mat.lav(), P(0, 0.5, 0))); const t = word("MILK", 0.36, { w: 1.9 }); t.position.set(0, 0.5, W / 2 + 0.03); g.add(t);
  const ww = 1.3, wh = 1.75, y0 = 1.12, hole = mesh(rbox(ww + 0.2, wh + 0.2, 0.1, 0.05, 3), mat.black(), P(0, y0 + wh / 2, W / 2)), full = mesh(new THREE.PlaneGeometry(ww, 1), mat.flat("#FFFFFF"), P(0, 0, W / 2 + 0.056)), wave = mesh(new THREE.PlaneGeometry(ww, 0.07), mat.flat(PAL.lav), P(0, 0, W / 2 + 0.058)), lines = decal(ww, wh, (x, a, b) => { x.strokeStyle = PAL.lav; x.lineWidth = 0.045; [0.25, 0.5, 0.75].forEach((q) => { x.beginPath(); x.moveTo(a - 0.34, b * q); x.lineTo(a - 0.08, b * q); x.stroke(); }); }); lines.position.set(0, y0 + wh / 2, W / 2 + 0.06); g.add(hole, full, wave, lines);
  const b = group(lathe([[0, 0.62], [0.12, 0.6], [0.3, 0.42], [0.36, 0.14], [0.5, 0], [0.42, -0.02], [0, 0.02]], mat.lav({ side: THREE.DoubleSide }), 40), mesh(new THREE.SphereGeometry(0.12, 18, 12), mat.black(), P(0, -0.06, 0)), mesh(new THREE.SphereGeometry(0.1, 16, 10), mat.black(), P(0, 0.66, 0))); b.position.set(0, H + 1.2, 0); g.add(b);
  g.userData = { b, level(p) { const h = Math.max(0.001, wh * p); full.scale.y = h; full.position.y = y0 + h / 2; wave.position.y = y0 + h; wave.visible = p > 0.03; }, bell(T, t) { const x = T - t; b.rotation.z = x > 0 ? 0.5 * Math.exp(-2.6 * x) * Math.sin(x * 24) : 0; } }; g.userData.level(1); return g;
}
/** the handwritten list. lift(i) = the line itself, so it can leave the paper. Origin in the middle, 3 wide, 3.7 high */
export const WANTED = ["milk", "bread", "carrots", "flour", "(no gluten)"].map((t) => t.toUpperCase());
export function list() {
  const w = 3.0, h = 3.8, s = new THREE.Shape(), n = 14; s.moveTo(-w / 2, h / 2); s.lineTo(w / 2, h / 2); s.lineTo(w / 2, -h / 2); for (let i = 1; i < n; i += 1) s.lineTo(w / 2 - (w * i) / n, -h / 2 + (i % 2 ? 0.12 : 0)); s.lineTo(-w / 2, -h / 2); s.closePath();
  const g = group(mesh(extrude(s, { depth: 0.08, bevel: 0.01, seg: 1 }), mat.solid("#FFFFFF", { emissive: "#3A3638" }))), y = (i) => h / 2 - 0.75 - i * 0.62, rules = decal(w, h, (x) => { x.strokeStyle = "#D9CBE4"; x.lineWidth = 0.03; WANTED.forEach((_, i) => { x.beginPath(); x.moveTo(0.25, h / 2 - y(i) + 0.24); x.lineTo(w - 0.25, h / 2 - y(i) + 0.24); x.stroke(); }); }); rules.position.z = 0.05; g.add(rules);
  const lines = WANTED.map((t, i) => { const d = word(t, i === 4 ? 0.24 : 0.32), hw = d.userData.w / 2; d.position.set(-w / 2 + 0.3 + hw, y(i), 0.06); d.rotation.z = 0.03 * Math.sin(i * 2.3 + 1); d.userData.home = d.position.clone(); d.userData.tilt = d.rotation.z; g.add(d); return d; });
  const pin = mesh(new THREE.SphereGeometry(0.15, 20, 14), mat.brick(), P(0, h / 2 - 0.2, 0.14)); g.add(pin); g.userData = { lines, h }; return g;
}
/** a long shelf of flour, all alike. gap = the place of the one that steps forward. Origin on the floor */
export function flourShelf() { const g = new THREE.Group(), b = mat.solid("#BFA893", { roughness: 0.9 }), dull = mat.solid("#DCCBB9", { roughness: 0.95 }), W = 6.6; g.add(mesh(rbox(W, 5.0, 0.2, 0.08, 2), mat.solid("#CDB9A6", { roughness: 0.95 }), P(0, 2.5, -0.62))); [0.3, 2.45].forEach((y, r) => { g.add(mesh(rbox(W, 0.18, 1.2, 0.05, 2), b, P(0, y, 0))); for (let i = 0; i < 5; i += 1) { if (r === 1 && i === 2) continue; const f = flour(null, { main: dull, ink: "#A08C7B", dull: true }); f.scale.setScalar(1.08); f.position.set((i - 2) * 1.28, y + 0.09, 0); g.add(f); } }); return g; }

// ------------------------------------------------------------------ the till
/** a till as big as a shed. drawer(p) opens it, ring(v) shakes its bell. Origin on the floor */
export function till() {
  const k = mat.black(), w = mat.white(), g = group(mesh(rbox(4.2, 1.35, 2.2, 0.16, 4), k, P(0, 0.68, 0)), mesh(rbox(3.7, 1.9, 1.6, 0.22, 4), k, P(0, 2.1, -0.25)), mesh(rbox(2.7, 1.0, 0.5, 0.14, 4), w, P(0, 3.6, -0.4))), s = decal(2.4, 0.74, (x, a, b) => { rr(x, 0, 0, a, b, 0.08); x.fillStyle = PAL.black; x.fill(); print(x, "PAY HERE", a / 2, b / 2 + 0.17, 0.34, { set: "head", color: "#D9C6EA" }); }, { ppu: 200 }); s.position.set(0, 3.6, -0.142); g.add(s, mesh(rbox(0.3, 0.5, 0.3, 0.05, 2), k, P(0, 3.05, -0.4)));
  for (let r = 0; r < 3; r += 1) for (let c = 0; c < 5; c += 1) g.add(mesh(rbox(0.46, 0.38, 0.24, 0.09, 3), c === 4 ? mat.lav() : w, P((c - 2) * 0.6, 1.62 + r * 0.48, 0.6))); const d = group(mesh(rbox(3.6, 0.8, 1.6, 0.08, 3), w, P(0, 0, 0)), mesh(rbox(0.9, 0.14, 0.12, 0.05, 2), k, P(0, 0.05, 0.84))); d.position.set(0, 0.66, 0.36); g.add(d); g.userData = { drawer(p) { d.position.z = 0.36 + 1.0 * p; } }; return g;
}
/** a square hatch in the floor with two flaps. open(p). Origin on the floor, S wide */
export function hatch(S = 2.7) { const hole = decal(S, S, (x) => { const q = x.createLinearGradient(0, 0, 0, S); q.addColorStop(0, "#4B4048"); q.addColorStop(0.5, "#1D191E"); x.fillStyle = q; x.fillRect(0, 0, S, S); }, { ppu: 60 }), rim = mesh(new THREE.PlaneGeometry(S + 0.24, S + 0.24), mat.flat(PAL.white), P(0, 0.006, 0)); rim.rotation.x = -Math.PI / 2; hole.rotation.x = -Math.PI / 2; hole.position.y = 0.012; const flaps = [-1, 1].map((s) => { const f = group(mesh(rbox(S / 2, 0.12, S, 0.04, 2), mat.black(), P(-s * S / 4, 0, 0))); f.position.set(s * S / 2, 0.07, 0); return f; }), g = group(rim, hole, ...flaps); g.userData = { open(p) { flaps.forEach((f, i) => { f.rotation.z = (i ? -1 : 1) * 2.0 * p; }); } }; g.userData.open(0); return g; }

// ------------------------------------------------------------------ the question
/** our own old window, black and white, as big as a garage door: title bar, the question, YES and NO as thick keys. press(p) pushes YES in, lit(p) turns it lavender. Origin at the middle of its lower edge */
export const ASK = { W: 7.3, H: 4.9, YES: [-1.08, 1.12], NO: [1.08, 1.12] };
export function askWindow() {
  const { W, H } = ASK, k = mat.black(), w = mat.white(), g = group(mesh(rbox(W, H, 0.62, 0.16, 4), k, P(0, H / 2, 0)), mesh(rbox(W - 0.34, H - 1.12, 0.2, 0.06, 3), w, P(0, (H - 0.78) / 2, 0.26))), bar = decal(W - 0.3, 0.74, (x, a, b) => { print(x, "ONE QUESTION", 0.18, b / 2 + 0.13, 0.26, { align: "left" }); x.fillStyle = PAL.white; [0, 1, 2].forEach((i) => { rr(x, a - 0.5 - i * 0.44, b / 2 - 0.15, 0.3, 0.3, 0.06); x.fill(); }); }, { ppu: 170 }); bar.position.set(0, H - 0.47, 0.318); g.add(bar);
  const a = text3("ARE YOU", k, { size: 0.74, depth: 0.16, bevel: 0.025, track: 0.03 }), b = text3("SURE ?", k, { size: 0.74, depth: 0.16, bevel: 0.025, track: 0.03 }); a.position.set(-0.1, 3.4, 0.42); b.position.set(-0.1, 2.42, 0.42); g.add(a, b);
  const key = (t, [x, y], ink, skin) => { const m = mesh(rbox(1.82, 1.05, 0.5, 0.14, 4), skin), e = mesh(rbox(2.02, 1.25, 0.3, 0.18, 4), k, P(0, 0, -0.1)), f = word(t, 0.5, { ink, w: 1.6 }); f.position.z = 0.262; const q = group(m, f), h = group(e, q); h.position.set(x, y, 0.5); g.add(h); q.userData.m = skin; return q; }; const y = key("YES", ASK.YES, PAL.black, mat.white()), n = key("NO", ASK.NO, PAL.black, mat.white()), c0 = new THREE.Color("#F3EFF2"), c1 = new THREE.Color("#A083C2");
  g.userData = { press(p) { y.position.z = -0.15 * p; }, lit(p) { y.userData.m.color.copy(c0).lerp(c1, p); } }; return g;
}

// ------------------------------------------------------------------ the party, the soup, the heads
/** last year's page from the calendar: MARCH on one side, the party on the other. turn(p). Origin in the middle, 3 wide */
export function page() {
  const w = 3.0, h = 2.7, front = decal(w, h, (x) => { x.fillStyle = PAL.white; x.fillRect(0, 0, w, h); x.fillStyle = PAL.black; x.fillRect(0, 0, w, 0.86); print(x, "MARCH", w / 2, 0.64, 0.42, { set: "head" }); print(x, "ONIONS", w / 2, 1.42, 0.34, { set: "head", color: PAL.black }); print(x, "x 40", w / 2, 2.35, 0.66, { set: "head", color: PAL.brick }); }, { ppu: 230 });
  const back = decal(w, h, (x) => { x.fillStyle = "#FFFFFF"; x.fillRect(0, 0, w, h); // a long table, fifteen chairs, a cake and paper garlands
    x.lineWidth = 0.03; x.strokeStyle = PAL.black; [0, 1].forEach((r) => { x.beginPath(); x.moveTo(0, 0.18 + r * 0.24); x.quadraticCurveTo(w / 4, 0.62 + r * 0.24, w / 2, 0.22 + r * 0.24); x.quadraticCurveTo(w * 0.75, 0.62 + r * 0.24, w, 0.18 + r * 0.24); x.stroke(); for (let i = 0; i < 10; i += 1) { const u = (i + 0.5) / 10, q = (u * 2) % 1, yy = 0.2 + r * 0.24 + 0.84 * q * (1 - q); x.fillStyle = [PAL.lav, PAL.brick, PAL.black][(i + r) % 3]; x.beginPath(); x.moveTo(u * w - 0.1, yy); x.lineTo(u * w + 0.1, yy); x.lineTo(u * w, yy + 0.2); x.fill(); } });
    x.fillStyle = PAL.black; for (let i = 0; i < 7; i += 1) { rr(x, 0.2 + i * 0.385, 1.42, 0.27, 0.42, 0.07); x.fill(); } x.fillStyle = PAL.lav; rr(x, 0.1, 1.72, w - 0.2, 0.3, 0.08); x.fill(); x.fillStyle = PAL.black; for (let i = 0; i < 8; i += 1) { rr(x, 0.09 + i * 0.355, 2.12, 0.27, 0.42, 0.07); x.fill(); }
    x.fillStyle = PAL.white; x.strokeStyle = PAL.black; x.lineWidth = 0.05; rr(x, w / 2 - 0.36, 1.35, 0.72, 0.42, 0.06); x.fill(); x.stroke(); rr(x, w / 2 - 0.23, 1.05, 0.46, 0.32, 0.05); x.fill(); x.stroke(); x.fillStyle = PAL.brick; x.fillRect(w / 2 - 0.02, 0.9, 0.045, 0.16); }, { ppu: 230 });
  front.position.z = 0.045; back.position.z = -0.045; back.rotation.y = Math.PI; const g = group(group(mesh(rbox(w + 0.14, h + 0.14, 0.08, 0.03, 2), mat.black()), front, back)); g.userData = { turn(p) { g.children[0].rotation.y = Math.PI * p; } }; return g;
}
/** a big pot of soup. steam(T). Origin on the floor, 1.5 wide */
export function pot() { const k = mat.black(), puffs = Array.from({ length: 6 }, () => mesh(new THREE.SphereGeometry(0.2, 14, 10), mat.flat(PAL.white, { transparent: true, depthWrite: false }))), g = group(lathe([[0, 0], [0.74, 0], [0.8, 0.1], [0.8, 0.86], [0.88, 0.92], [0.8, 0.97], [0.72, 0.9], [0.72, 0.5]], mat.black({ side: THREE.DoubleSide })), mesh(new THREE.CylinderGeometry(0.74, 0.74, 0.05, 40), mat.solid("#D8A860"), P(0, 0.8, 0)), ...[-1, 1].map((s) => { const h = mesh(new THREE.TorusGeometry(0.2, 0.065, 10, 24), mat.white(), P(s * 0.92, 0.66, 0)); h.scale.x = 0.8; return h; }), ...puffs); const o = onion(); o.scale.setScalar(0.34); o.position.set(0.14, 0.94, 0.12); o.rotation.z = 0.4; g.add(o); g.userData = { steam(T) { puffs.forEach((p, i) => { const u = (T * 0.55 + i / 6) % 1; p.position.set(-0.42 + 0.17 * i + 0.14 * Math.sin(T * 2.4 + i * 2), 1.05 + 1.5 * u, 0); p.scale.setScalar(0.5 + 0.9 * u); p.material.opacity = 0.75 * Math.sin(Math.PI * u); }); o.position.y = 0.92 + 0.05 * Math.sin(T * 5); } }; return g; }
/** an apron of paper for the robot: hang it into its body */
export function apron() { const s = new THREE.Shape(); s.moveTo(-0.42, 1.18); s.lineTo(0.42, 1.18); s.lineTo(0.46, 0.72); s.lineTo(0.74, 0.62); s.lineTo(0.7, -0.28); s.lineTo(-0.7, -0.28); s.lineTo(-0.74, 0.62); s.lineTo(-0.46, 0.72); s.closePath(); const f = word("CHEF", 0.24); f.position.set(0, 0.3, 0.09); return group(mesh(extrude(s, { depth: 0.07, bevel: 0.015, seg: 1 }), mat.white()), f, mesh(rbox(1.56, 0.08, 0.06, 0.02, 1), mat.lav(), P(0, 0.62, 0.03))); }
/** your brain: soft, brick, two halves with folds, no face. Origin at the bottom, about 2 high */
export function brain() {
  const g = new THREE.Group(), m = mat.brick({ roughness: 0.5 }); [-1, 1].forEach((s) => { const geo = new THREE.SphereGeometry(1, 72, 54), p = geo.attributes.position; for (let i = 0; i < p.count; i += 1) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), f = Math.sin(6.2 * x + 2.4 * Math.sin(3.1 * y + s) + 1.3 * z) + Math.sin(5.4 * y + 2.2 * Math.sin(3.6 * z + 2 * s) + x), k = 1 + 0.075 * (1 - Math.abs(clamp(f, -1, 1)) * 1.6); p.setXYZ(i, x * 0.78 * k, y * 0.92 * k * (y < 0 ? 0.8 : 1), z * 1.05 * k); } geo.computeVertexNormals(); const h = mesh(geo, m, P(s * 0.56, 0.86, 0)); g.add(h); }); g.add(mesh(new THREE.CapsuleGeometry(0.24, 0.3, 6, 18), m, P(0, 0.2, -0.3))); return g;
}
/** a tall thing under a cloth. lift(p) pulls the cloth's left front corner up. Origin on the floor, w wide, h high */
export function veiled(w, h, seed = 0) {
  const geo = new THREE.BufferGeometry(), NU = 128, NV = 36, pos = new Float32Array((NU + 1) * (NV + 1) * 3), idx = []; for (let j = 0; j < NV; j += 1) for (let i = 0; i < NU; i += 1) { const a = j * (NU + 1) + i, b = a + NU + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); } geo.setIndex(idx); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const m = mesh(geo, mat.solid("#F1EAF1", { side: THREE.DoubleSide, roughness: 0.92 })), g = group(m), H = w / 2, core = mesh(rbox(w * 0.9, h - 0.12, w * 0.9, 0.1, 3), mat.solid("#5B4E5C"), P(0, h / 2 - 0.05, 0)); g.add(core); m.frustumCulled = false;
  const shape = (p) => { for (let j = 0; j <= NV; j += 1) { const v = j / NV; for (let i = 0; i <= NU; i += 1) { const a = (i / NU) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), sq = 1 / Math.max(Math.abs(c), Math.abs(s)) ** 0.86, top = clamp(v / 0.16), down = clamp((v - 0.16) / 0.84), fold = Math.sin(a * 9 + seed) * 0.5 + Math.sin(a * 14 + seed * 2.3) * 0.5, r = (H * sq * top + 0.02) * (1 + 0.02 * down) + down * (0.1 + 0.1 * fold) * (0.4 + 0.6 * down); let x = c * r, z = s * r, y = h - 0.02 * top - (h - 0.06 - 0.04 * Math.sin(a * 4 + seed)) * down ** 1.02 - 0.03 * clamp((top - 0.8) * 5) * (1 - down);
      const near = Math.exp(-(((a - Math.PI * 0.75) / 0.62) ** 2)) * down ** 1.6 * p; x -= 0.95 * near; y += 1.75 * near; z += 0.75 * near; const o = (j * (NU + 1) + i) * 3; pos[o] = x; pos[o + 1] = y; pos[o + 2] = z; } } geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); };
  g.userData = { h, lift: shape, corner: (p) => [-H * 1.1 - 0.95 * p, 0.2 + 1.75 * p, H * 1.1 + 0.75 * p] }; shape(0); return g;
}
/** a thin post with a foot, to pin a paper to. Origin on the floor, 4.2 high */
export const post = () => group(mesh(rbox(0.16, 4.2, 0.16, 0.05, 2), mat.black(), P(0, 2.1, 0)), mesh(rbox(0.7, 0.14, 0.9, 0.05, 2), mat.black(), P(0, 0.07, 0)));
/** a flat board on wheels for heavy loads. Origin on the floor, its top at 0.52 */
export function dolly(clip) { const k = mat.black(), w = mat.white(), g = group(mesh(rbox(2.1, 0.2, 1.7, 0.08, 3), k, P(0, 0.42, 0)), ...[-1, 1].flatMap((x) => [-1, 1].map((z) => mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.16, 24).rotateX(Math.PI / 2), w, P(x * 0.75, 0.17, z * 0.62))))); if (clip) [k, w].forEach((m) => { m.clippingPlanes = [new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)]; }); return g; }
