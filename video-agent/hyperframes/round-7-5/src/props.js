// The things of this round. Posts 30 and 32 share the hat and the rabbit: copy topHat, rabbit and what stands above them (P, join, tone, soft, bunny).
//   const hat = add(topHat());             origin on the floor, upside down, 5.2 high (TOP), 7.6 wide; its opening is R = 2.05 wide. hat.userData.rumble(T, 0..1) lets it shake
//   const r = actor(add, rabbit(), { k: 1, sh: 1.5 });   origin at its feet, looks at the lens, 1.35 high and 2.2 with its ears.  r.hop(…) or r.at(…), then
//                                          r.u.ears(a): 0 = up, + = laid back (rising), - = blown forward and up (falling). earLag(v) makes a from its speed upwards
//   const many = add(rabbits(80));         eighty in one go: many.userData.put(i, x, y, z, { s, yaw, lean, ear, stretch, floor }) for each, off(i) hides one, then done()
//   In the evening: export DIM = [0.12, 0.1, 0.34] in script.js and give the fur more light of its own, r.u.skin.emissiveIntensity = 0.25 (by day 0.09)
import { THREE, PAL, E, seg, mix, clamp, hash, rng, mat, mesh, group, rbox, text3, decal, sheet, print, rr, blob, card, em, cap, extrude, roundRect, tint } from "./lib.js";

export const P = (x, y, z = 0) => ({ x, y, z });
/** several geometries in one, each with its own colour: [[geometry, colour or (x, y, z, nx, ny, nz) => colour], ...] */
function join(parts) {
  const pos = [], nor = [], col = [], c = new THREE.Color(); parts.forEach(([geo, paint]) => { const g = geo.index ? geo.toNonIndexed() : geo, p = g.attributes.position, n = g.attributes.normal; for (let i = 0; i < p.count; i += 1) { const v = [p.getX(i), p.getY(i), p.getZ(i)], m = [n.getX(i), n.getY(i), n.getZ(i)]; pos.push(...v); nor.push(...m); if (typeof paint === "function") paint(c, v, m); else c.set(paint); col.push(c.r, c.g, c.b); } });
  const g = new THREE.BufferGeometry(); [["position", pos], ["normal", nor], ["color", col]].forEach(([k, a]) => g.setAttribute(k, new THREE.Float32BufferAttribute(a, 3))); return g;
}
/** white fur: a little darker below, so it stands out against the sand */
const UP = new THREE.Color("#FFFFFF"), LOW = new THREE.Color("#B9A6BB"), tone = (c, [, y], [, ny]) => c.copy(LOW).lerp(UP, clamp(0.62 + 0.45 * ny + 0.28 * (y - 0.35)));
/** one soft skin over several balls: [x, y, z, rx, ry, rz], pulled together like dough */
function soft(balls, c, nu, nv, k = 0.16) {
  const f = (x, y, z) => { let d = 9; balls.forEach(([a, b, e, rx, ry = rx, rz = rx]) => { const q = Math.hypot((x - a) / rx, (y - b) / ry, (z - e) / rz), v = (q - 1) * Math.min(rx, ry, rz), h = clamp(0.5 + (0.5 * (d - v)) / k); d = mix(d, v, h) - k * h * (1 - h); }); return d; };
  const g = new THREE.SphereGeometry(1, nu, nv), p = g.attributes.position, n = g.attributes.normal, e = 0.004;
  for (let i = 0; i < p.count; i += 1) { const d = [p.getX(i), p.getY(i), p.getZ(i)]; let r = 1.5; for (let s = 0; s < 60; s += 1) { const v = f(c[0] + d[0] * r, c[1] + d[1] * r, c[2] + d[2] * r); if (v < 0.0008) break; r -= v * 0.8; } const x = c[0] + d[0] * r, y = Math.max(0.005, c[1] + d[1] * r), z = c[2] + d[2] * r; p.setXYZ(i, x, y, z); const a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), q = f(x, y, z + e) - f(x, y, z - e), l = Math.hypot(a, b, q) || 1; n.setXYZ(i, a / l, b / l, q / l); }
  return g;
}
const ball = (x, y, z, rx, ry = rx, rz = rx, nu = 14, nv = 10) => new THREE.SphereGeometry(1, nu, nv).scale(rx, ry, rz).translate(x, y, z);
const EAR = [0, 1.19, 0.1]; // where the ears grow
let made = {};
/** the two shapes of a rabbit: [body with eyes, nose and tail; both ears, their root at 0]. fine = 1 for one that stands in front, 0 for a heap */
function bunny(fine) {
  if (made[fine]) return made[fine]; const [nu, nv] = fine ? [72, 54] : [30, 22];
  const skin = soft([[0, 0.5, -0.12, 0.5, 0.47, 0.56], [0, 0.93, 0.2, 0.4, 0.36, 0.38], [-0.33, 0.27, -0.05, 0.25, 0.26, 0.36], [0.33, 0.27, -0.05, 0.25, 0.26, 0.36], [-0.18, 0.11, 0.42, 0.13, 0.11, 0.2], [0.18, 0.11, 0.42, 0.13, 0.11, 0.2], [-0.12, 0.82, 0.5, 0.13, 0.11, 0.11], [0.12, 0.82, 0.5, 0.13, 0.11, 0.11]], [0, 0.6, 0.06], nu, nv);
  const eye = (s) => [[ball(s * 0.225, 0.985, 0.525, 0.062, 0.082, 0.05), "#120E12"], [ball(s * 0.225 - 0.018, 1.016, 0.571, 0.019, 0.022, 0.012, 8, 6), "#FFFFFF"]];
  const body = join([[skin, tone], ...eye(-1), ...eye(1), [ball(0, 0.895, 0.607, 0.05, 0.034, 0.03), "#8F72AE"], [ball(0, 0.42, -0.68, 0.17, 0.17, 0.16), tone]]);
  const ear = (s) => { const put = (g) => g.rotateZ(-s * 0.2).rotateY(s * 0.12).translate(s * 0.17, 0, 0), bow = (g) => { const p = g.attributes.position; for (let i = 0; i < p.count; i += 1) { const y = p.getY(i); p.setX(i, p.getX(i) * (0.72 + 0.4 * Math.sin(Math.PI * clamp(y / 1.1)))); p.setZ(i, p.getZ(i) - 0.09 * y * y); } g.computeVertexNormals(); return g; }; const [a, b] = fine ? [28, 26] : [12, 12]; return [[put(bow(ball(0, 0.46, 0, 0.155, 0.56, 0.085, a, b))), (c, v, n) => c.copy(LOW).lerp(UP, clamp(0.85 + 0.25 * n[1]))], [put(bow(ball(0, 0.48, 0.05, 0.088, 0.42, 0.05, a, b))), "#A083C2"]]; };
  return (made[fine] = [body, join([...ear(-1), ...ear(1)])]);
}
/** glow = emissiveIntensity: a little light of its own (more of it in the evening), but the black eyes stay black */
const fur = (o = {}) => { const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, emissive: new THREE.Color("#FFFFFF"), emissiveIntensity: 0.09, ...o }); m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n totalEmissiveRadiance *= vColor.rgb;"); }; return m; };
/** how far the ears lag behind when it moves upwards with v units a second */
export const earLag = (v) => clamp(v * 0.13, -0.55, 1.25);
/** a rabbit: soft, round, white. Origin at its feet, it looks along +z. ears(a) = how far they lag, look(yaw) turns it */
export function rabbit() {
  const [b, e] = bunny(1), m = fur(), ears = mesh(e, m, P(...EAR)), g = group(mesh(b, m), ears); g.userData = { H: 1.35, ears(a = 0, side = 0) { ears.rotation.set(-a, 0, side); }, skin: m, head: EAR }; return g;
}
/** n rabbits, drawn as one thing, each with its shadow */
export function rabbits(n) {
  const [b, e] = bunny(0), m = fur(), mk = (g, q) => { const im = new THREE.InstancedMesh(g, q, n); im.frustumCulled = false; return im; }, body = mk(b, m), ears = mk(e, m), bl = blob(1.9, 1.5, 0.36), sh = mk(bl.geometry.clone().rotateX(-Math.PI / 2), bl.material), g = group(body, ears, sh), o = new THREE.Object3D(), q = new THREE.Object3D(), z = new THREE.Matrix4().makeScale(0, 0, 0); sh.renderOrder = 1; q.position.set(...EAR);
  g.userData = { n, skin: m, put(i, x, y, zz, { s = 1, yaw = 0, lean = 0, roll = 0, ear = 0, stretch = 0, floor = 0 } = {}) { o.position.set(x, y, zz); o.rotation.set(lean, yaw, roll, "YXZ"); o.scale.set(s * (1 - 0.5 * stretch), s * (1 + stretch), s * (1 - 0.5 * stretch)); o.updateMatrix(); body.setMatrixAt(i, o.matrix); q.rotation.set(-ear, 0, 0.06 * Math.sin(i * 2.4)); q.updateMatrix(); ears.setMatrixAt(i, q.matrix.premultiply(o.matrix)); if (floor === null) sh.setMatrixAt(i, z); else { o.position.set(x, floor + 0.014 + 0.0007 * (i % 9), zz + 0.05); o.rotation.set(0, 0, 0); o.scale.setScalar(s * clamp(1 - (y - floor) / 5, 0, 1)); o.updateMatrix(); sh.setMatrixAt(i, o.matrix); } },
    off(i) { [body, ears, sh].forEach((k) => k.setMatrixAt(i, z)); }, done() { [body, ears, sh].forEach((k) => { k.instanceMatrix.needsUpdate = true; }); } };
  for (let i = 0; i < n; i += 1) g.userData.off(i); return g;
}

/** A top hat as big as a house, upside down: black silk, a lavender band, lavender inside. Origin on the floor. Things come out of it at [0, TOP, 0], inside R */
export function topHat({ floor = "#120D14" } = {}) {
  const TOP = 5.2, R = 2.05, W = 3.8, v2 = (a) => a.map(([x, y]) => new THREE.Vector2(x, y)), silk = mat.black({ roughness: 0.42, side: THREE.DoubleSide }), g = new THREE.Group(), hat = new THREE.Group(); g.add(hat);
  // the crown gets a little narrower towards the brim, the way a real one does; its flat top lies on the floor
  const wall = (y) => mix(2.62, R + 0.14, E.sine(clamp(y / TOP))), out = [[0.001, 0.02], [2.2, 0.02], [2.45, 0.05], [2.58, 0.16]]; for (let i = 1; i <= 16; i += 1) { const y = mix(0.3, TOP - 0.1, i / 16); out.push([wall(y), y]); }
  // the brim curls down at both sides
  const curl = (geo) => { const p = geo.attributes.position; for (let i = 0; i < p.count; i += 1) { const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z), u = clamp((r - R) / (W - R)), y = p.getY(i); if (y > TOP - 0.4) p.setY(i, y - 0.45 * u * u * (x / Math.max(0.01, r)) ** 2 + 0.16 * u * u * (z / Math.max(0.01, r)) ** 2); } geo.computeVertexNormals(); return geo; };
  const lip = [[R + 0.02, TOP - 0.16], [R + 0.3, TOP - 0.13], ...Array.from({ length: 8 }, (_, i) => [mix(R + 0.5, W - 0.12, i / 7), TOP - 0.12]), [W - 0.03, TOP - 0.1], [W, TOP - 0.02], [W - 0.03, TOP + 0.06], ...Array.from({ length: 8 }, (_, i) => [mix(W - 0.12, R + 0.4, i / 7), TOP + 0.05]), [R + 0.12, TOP + 0.03], [R, TOP - 0.06]];
  hat.add(mesh(new THREE.LatheGeometry(v2(out), 96), silk), mesh(curl(new THREE.LatheGeometry(v2(lip), 120)), silk));
  // inside: a lavender lining that gets dark towards the bottom
  const ing = new THREE.LatheGeometry(v2([[0.001, 0.4], [2.2, 0.4], ...Array.from({ length: 9 }, (_, i) => { const y = mix(0.5, TOP - 0.05, i / 8); return [wall(y) - 0.13, y]; })]), 72), q = ing.attributes.position, col = []; for (let i = 0; i < q.count; i += 1) { const c = new THREE.Color(floor).lerp(new THREE.Color("#8F72B2"), clamp((q.getY(i) - 1.6) / 3.6) ** 1.7); col.push(c.r, c.g, c.b); } ing.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); hat.add(mesh(ing, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, side: THREE.DoubleSide })));
  // the band sits right under the brim, with a flat bow at the side
  const b0 = 3.55, b1 = 4.8, band = [[wall(b0) + 0.02, b0], [wall(b0) + 0.07, b0 + 0.05], [wall(4.2) + 0.075, 4.2], [wall(b1) + 0.07, b1 - 0.05], [wall(b1) + 0.02, b1]]; hat.add(mesh(new THREE.LatheGeometry(v2(band), 96), mat.lav({ roughness: 0.5 })));
  const bow = group(...[-1, 1].map((s) => { const l = mesh(rbox(0.74, 0.98, 0.2, 0.09, 4), mat.lav({ color: "#B49ACF", roughness: 0.5 }), P(s * 0.42, 0, 0)); l.rotation.y = s * 0.18; return l; }), mesh(rbox(0.32, 1.14, 0.3, 0.08, 4), mat.lav({ color: "#8F72B2" }))); const a = 0.95; bow.position.set(Math.sin(a) * (wall(4.18) + 0.14), 4.18, Math.cos(a) * (wall(4.18) + 0.14)); bow.rotation.set(0, a, 0); hat.add(bow);
  g.userData = { TOP, R, W, hat, bow, wall, /** it shakes from inside, v = 0 to 1 */ rumble(T, v) { hat.rotation.set(0.012 * v * Math.sin(T * 31), 0, 0.022 * v * Math.sin(T * 23)); hat.scale.set(1 + 0.03 * v * Math.sin(T * 19), 1 - 0.035 * v * Math.sin(T * 19), 1 + 0.03 * v * Math.sin(T * 19)); } }; return g;
}
/** warm lamps on a cord through these points [x, y], n of them; they breathe a little. Origin on the floor */
export function garland(points, n) {
  const c = new THREE.CatmullRomCurve3(points.flatMap(([x, y], i) => (i ? [new THREE.Vector3((x + points[i - 1][0]) / 2, (y + points[i - 1][1]) / 2 - 0.55, 0), new THREE.Vector3(x, y, 0)] : [new THREE.Vector3(x, y, 0)]))), cord = mesh(new THREE.TubeGeometry(c, 120, 0.035, 6), mat.flat("#5E4A62")), geo = new THREE.SphereGeometry(0.15, 16, 12), all = Array.from({ length: n }, (_, i) => { const m = mesh(geo, mat.flat("#FFE3AE")); m.position.copy(c.getPointAt((i + 0.5) / n)); m.position.y -= 0.16; return m; }), posts = [points[0], points.at(-1)].map(([x, y]) => mesh(new THREE.CylinderGeometry(0.09, 0.09, y + 0.2, 14), mat.white(), P(x, y / 2, 0)));
  const g = group(cord, ...all, ...posts); g.userData = { run(T) { all.forEach((m, i) => { m.scale.setScalar(1 + 0.1 * Math.sin(T * 2 + i * 1.7)); }); } }; return g;
}

// ------------------------------------------------------------------ handwriting and the crumpled note, from 7.1
// our own hand: single strokes on a grid 4 wide and 6 high, "~" = a round stroke. [width, stroke, stroke ...]
const HAND = {
  A: [4, "0,0 2.1,6 4,-.2", ".8,2.1 3.4,2.3"], B: [3.4, "0,6 0,0", "~0,6 2.4,5.8 2.7,4.5 1.8,3.3 0,3.1", "~0,3.1 2.5,3 3.4,1.6 2.4,.2 0,0"], C: [3.6, "~3.5,5 2.2,6 .6,5 0,3 .6,.9 2.2,0 3.6,.9"], D: [3.6, "0,6 0,0", "~0,6 2.4,5.5 3.6,3 2.4,.5 0,0"],
  E: [3.2, "3.1,6 0,5.9 0,0 3.2,.1", "0,3 2.6,3.2"], F: [3.1, "3.1,6.1 0,5.9 0,-.1", "0,3.1 2.5,3.2"], G: [3.8, "~3.5,5 2.2,6 .6,5 0,3 .6,.8 2.3,0 3.7,1.2", "3.7,-.2 3.7,2.7 2.2,2.7"], H: [3.6, "0,6 0,0", "3.6,6.1 3.6,0", "0,3 3.6,3.2"], I: [0.5, ".25,6 .25,0"], J: [2.8, "~2.8,6 2.8,1.6 1.4,0 0,1.3"],
  K: [3.4, "0,6 0,0", "3.3,6 0,2.6 3.5,0"], L: [2.9, "0,6 0,0 2.9,.1"], M: [4.6, "0,0 .4,6 2.3,1.8 4.2,6 4.6,0"], N: [3.7, "0,0 0,6 3.7,0 3.7,6"], O: [4, "~2,6 .3,4.8 .1,2 1.8,0 3.7,1.2 3.8,4.4 2,6"], P: [3.2, "0,6 0,0", "~0,6 2.6,5.8 3.2,4.3 2.2,2.9 0,2.7"], R: [3.4, "0,6 0,0", "~0,6 2.6,5.8 3.1,4.4 2.1,3.1 0,2.9", "1.4,3 3.5,0"],
  S: [3.2, "~3.1,5.2 1.7,6 .2,4.9 1.4,3.3 3.1,2 1.7,0 0,.8"], T: [3.8, "0,6 3.8,6.1", "1.9,6 1.9,0"], U: [3.6, "~0,6 0,1.8 1.8,0 3.5,1.8 3.6,6"], V: [3.8, "0,6 1.9,0 3.8,6.1"], W: [5, "0,6 1.2,0 2.5,4.2 3.8,0 5,6"], X: [3.6, "0,6 3.6,0", "3.5,6 0,0"], Y: [3.6, "0,6 1.8,3 3.6,6.1", "1.8,3 1.7,0"], Z: [3.4, "0,6 3.4,6 0,0 3.4,0"],
  1: [1.4, "0,4.8 1.2,6 1.2,0"], 2: [3.2, "~.1,4.8 1.6,6 3.1,4.6 1.8,2 0,0", "0,0 3.2,.1"], 3: [3.2, "~.2,5.4 1.8,6 3,4.6 1.3,3.2", "~1.3,3.2 3.3,2.4 2.8,.4 .9,-.1 0,.9"], 6: [3.2, "~2.9,5.8 .8,4.4 .1,1.8 1.6,0 3.1,1.4 2,3.1 .3,2.2"], 7: [3.1, "0,6 3.1,6 1.1,0"], "'": [0.5, ".4,6.3 .1,4.8"], ".": [0.4, ".1,0 .2,.1"], ":": [0.5, ".2,1.2 .3,1.3", ".2,4 .3,4.1"], "?": [2.8, "~0,4.8 1.4,6 2.7,4.6 1.4,3 1.3,1.8", "1.3,0 1.4,.1"], " ": [2], "=": [2.8, "0,3.9 2.8,4", "0,2 2.8,2.1"],
};
/** a line in your own handwriting, h high. write(p) = how much of it is there, mess(m) = 1 terrible, 0 neat. Origin in the middle of the line */
export function hand(text, h, { color = PAL.brick, pen = 0.13, align = "center", seed = 1, neat = 0.1, max = 99 } = {}) {
  let x = 0; const L = [...text].map((c, i) => { const g = HAND[c]; if (!g) throw new Error("no handwriting for " + c); const l = { x, w: g[0], i, s: g.slice(1).map((q) => { const smooth = q[0] === "~", P = q.replace("~", "").split(" ").map((p) => { const [a, b] = p.split(",").map(Number); return new THREE.Vector3(a, b, 0); }); if (smooth) return new THREE.CatmullRomCurve3(P, false, "centripetal").getPoints((P.length - 1) * 5); return P.flatMap((p, k) => (k < P.length - 1 ? [0, 1, 2, 3].map((u) => p.clone().lerp(P[k + 1], u / 4)) : [p])); }) }; x += g[0] + 1.35; return l; });
  const W = x - 1.35, k = Math.min(h / 6, max / W), off = align === "center" ? -W / 2 : 0, R = (pen * h) / k / 2, SIDES = 8, n = L.reduce((a, l) => a + l.s.reduce((b, s) => b + s.length * (SIDES + 1) + (s.length - 1) * 4, 0), 0), pos = new Float32Array(n * 3), idx = [], geo = new THREE.BufferGeometry(); let v = 0;
  const build = (first) => (m) => { v = 0; let put = (a, b) => { pos[v * 3] = (a + off) * k; pos[v * 3 + 1] = (b - 3) * k; pos[v * 3 + 2] = 0; v += 1; return v - 1; };
    L.forEach((l) => { const r = (q) => hash(seed * 31 + l.i * 7 + q) - 0.5, a = m * r(1) * 1.3, dy = m * r(2) * 3.6, sx = 1 - m * 0.5 * (r(3) + 0.5), c = Math.cos(a), s = Math.sin(a), f = (p) => { const u = (p.x - l.w / 2) * sx + m * 0.85 * Math.sin(p.y * 1.5 + l.i * 2.1), w = p.y - 3 + m * 0.7 * Math.sin(p.x * 1.9 + l.i * 1.3); return [l.x + l.w / 2 + u * c - w * s, 3 + u * s + w * c + dy]; };
      l.s.forEach((S) => { const Q = S.map(f); Q.forEach(([a0, b0], i) => { if (i) { const [a1, b1] = Q[i - 1], d = Math.hypot(a0 - a1, b0 - b1) || 1, nx = (-(b0 - b1) / d) * R, ny = ((a0 - a1) / d) * R, o = put(a1 + nx, b1 + ny); put(a1 - nx, b1 - ny); put(a0 + nx, b0 + ny); put(a0 - nx, b0 - ny); if (first) idx.push(o, o + 1, o + 2, o + 2, o + 1, o + 3); } const o = put(a0, b0); for (let j = 0; j < SIDES; j += 1) { const t = (j / SIDES) * Math.PI * 2; put(a0 + Math.cos(t) * R, b0 + Math.sin(t) * R); if (first) idx.push(o, o + 1 + j, o + 1 + ((j + 1) % SIDES)); } }); }); }); if (geo.attributes.position) geo.attributes.position.needsUpdate = true; };
  build(true)(neat); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setIndex(idx); const q = new THREE.Mesh(geo, mat.flat(color, { side: THREE.DoubleSide })); q.frustumCulled = false; let was = neat; const again = build(false);
  q.userData = { width: W * k, write(p) { q.visible = p > 0.001; geo.setDrawRange(0, Math.floor((idx.length / 3) * clamp(p)) * 3); }, mess(m) { const t = mix(neat, 1, clamp(m)); if (t !== was) { again(t); was = t; } } }; return q;
}

/** your crumpled note in three lines. flat(p) = 0 crumpled with terrible letters, 1 smooth with neat ones. Origin in the middle */
export function note(lines, { w = 3.0, h = 2.75 } = {}) {
  const geo = new THREE.PlaneGeometry(w, h, 9, 8).toNonIndexed(), P = geo.attributes.position, base = Array.from({ length: P.count }, (_, i) => [P.getX(i), P.getY(i)]), m = new THREE.Mesh(geo, mat.solid("#FFFFFF", { side: THREE.DoubleSide, flatShading: true, emissive: new THREE.Color("#FFFFFF"), emissiveIntensity: 0.12 })), g = group(m), bump = (x, y, q) => hash(Math.round(x * 50) * 3.1 + Math.round(y * 50) * 7.7 + q) - 0.5;
  const L = lines.map((t, i) => { const q = hand(t, 0.44, { max: w - 0.45, seed: i + 2, pen: 0.15 }); q.position.set(0, h / 2 - 0.62 - i * 0.78, 0.2); g.add(q); return q; }); let was = -1;
  g.userData = { flat(p) { p = clamp(p); if (p === was) return; was = p; const c = 1 - p; base.forEach(([x, y], i) => P.setXYZ(i, x * (1 - 0.1 * c) + c * 0.2 * bump(x, y, 1), y * (1 - 0.1 * c) + c * 0.2 * bump(x, y, 2), c * 0.38 * bump(x, y, 3))); P.needsUpdate = true; geo.computeVertexNormals(); L.forEach((q) => { q.userData.mess(c); q.position.z = mix(0.03, 0.2, c); }); } }; g.userData.flat(0); return g;
}

// ------------------------------------------------------------------ the revolving stage
/** the revolving stage: three drums on one big round floor. seat(i) = the group on top of drum i (its own +z looks outwards); turn(q) brings drum q to the front, in thirds of a turn.
 *  Origin on the floor. The floor is FLOOR high, the top of a drum TOP */
export const STAGE = { FLOOR: 0.45, TOP: 1.15, R: 3.3 };
export function carousel() {
  const { FLOOR: F, TOP, R } = STAGE, g = new THREE.Group(), D = 1.62, seats = []; g.add(mesh(new THREE.CylinderGeometry(5.5, 5.6, F - 0.08, 96), mat.black(), P(0, (F - 0.08) / 2, 0)), mesh(new THREE.CylinderGeometry(5.42, 5.5, 0.1, 96), mat.white(), P(0, F - 0.05, 0)), mesh(new THREE.RingGeometry(4.98, 5.1, 96).rotateX(-Math.PI / 2), mat.lav(), P(0, F + 0.006, 0)));
  for (let i = 0; i < 3; i += 1) { const a = (i * Math.PI * 2) / 3, s = new THREE.Group(), d = group(mesh(new THREE.CylinderGeometry(D, D + 0.08, TOP - F - 0.1, 64), mat.black(), P(0, F + (TOP - F - 0.1) / 2, 0)), mesh(new THREE.CylinderGeometry(D + 0.06, D + 0.06, 0.12, 64), mat.lav(), P(0, TOP - 0.06, 0))), up = new THREE.Group(); up.position.y = TOP; d.add(up); s.add(d); s.position.set(Math.sin(a) * R, 0, Math.cos(a) * R); s.rotation.y = a; g.add(s); seats.push({ s, d, up }); }
  g.userData = { seats, seat: (i) => seats[i].up, turn(q) { g.rotation.y = (-q * Math.PI * 2) / 3; }, spin(i, a) { seats[i].d.rotation.y = a; } }; return g;
}
/** a hoop as tall as a door, with a thin skin that shivers. Origin at its foot, middle of the ring at MID; it looks along +z */
export function hoop() {
  const R = 1.32, MID = 1.62, g = new THREE.Group(), n = 12, ring = new THREE.Group(); for (let i = 0; i < n; i += 1) { const m = mesh(new THREE.TorusGeometry(R, 0.15, 16, 12, (Math.PI * 2) / n), i % 2 ? mat.lav() : mat.white()); m.rotation.z = (i * Math.PI * 2) / n; ring.add(m); }
  const skin = mesh(new THREE.CircleGeometry(R - 0.05, 64), mat.flat("#C9B3E0", { transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false })), wave = mesh(new THREE.RingGeometry(0.93, 1, 64), mat.flat("#FFFFFF", { transparent: true, side: THREE.DoubleSide, depthWrite: false })); wave.position.z = 0.02; ring.position.y = MID; skin.position.y = wave.position.y = MID;
  g.add(mesh(rbox(1.5, 0.2, 0.7, 0.08, 3), mat.black(), P(0, 0.1, 0)), mesh(rbox(0.24, 0.3, 0.24, 0.05, 2), mat.black(), P(0, 0.24, 0)), ring, skin, wave);
  g.userData = { R, MID, ring, /** something went through at these moments */ run(T, beats) { const t = [...beats].reverse().find((b) => T >= b), x = t === undefined ? 9 : (T - t) / 0.5; wave.visible = x < 1; wave.scale.setScalar(mix(0.2, R, clamp(x))); wave.material.opacity = 0.9 * (1 - clamp(x)); ring.rotation.z = 0.12 * T; const k = x < 1 ? 1 + 0.05 * Math.sin(x * 12) * (1 - x) : 1; ring.scale.setScalar(k); } }; return g;
}
/** the slides of the wedding speech */
const pic = (x, i, a, b, r) => { x.save(); x.translate(a, b); x.scale(r, r); x.beginPath(); if (i) { x.moveTo(0, 0.85); x.bezierCurveTo(-1.5, -0.15, -0.75, -1.15, 0, -0.4); x.bezierCurveTo(0.75, -1.15, 1.5, -0.15, 0, 0.85); } else x.arc(0, 0, 0.9, 0, 7); x.fill(); x.restore(); };
const bars = (x, a, b, ws, h, c, gap = 0.3) => ws.forEach((w, i) => { rr(x, a, b + i * gap, w, h, h / 2); x.fillStyle = c; x.fill(); }), title = (x, w, t, s = 0.4) => print(x, t, w / 2, 0.72, s, { set: "head", color: PAL.black });
const key2 = (x, a, b, w, t) => { rr(x, a - w / 2, b - 0.44, w, 0.88, 0.16); x.fillStyle = PAL.black; x.fill(); print(x, t, a, b + 0.17, 0.34, { set: "head" }); };
export const SPEECH = [
  (x, w, h) => { key2(x, w * 0.27, h * 0.42, 1.35, "CTRL"); x.fillStyle = PAL.brick; pic(x, 1, w * 0.54, h * 0.42, 0.34); key2(x, w * 0.76, h * 0.42, 0.9, "Z"); print(x, "THE SPEECH", w / 2, h * 0.86, 0.3, { set: "head", color: PAL.black }); },
  (x, w, h) => { title(x, w, "HOW THEY MET", 0.31); x.strokeStyle = PAL.black; x.lineWidth = 0.07; x.beginPath(); x.moveTo(0.4, h * 0.65); x.lineTo(w - 0.4, h * 0.65); x.stroke(); [0.2, 0.5, 0.8].forEach((p, i) => { x.fillStyle = i === 2 ? PAL.brick : PAL.lav; pic(x, i === 2 ? 1 : 0, w * p, h * 0.65, 0.3); }); },
  (x, w, h) => { x.fillStyle = PAL.lav; rr(x, 0.3, 0.3, w * 0.45, h - 0.6, 0.14); x.fill(); x.fillStyle = "#fff"; pic(x, 1, 0.3 + w * 0.225, h * 0.52, 0.55); bars(x, w * 0.58, h * 0.3, [1.4, 1.1, 1.3], 0.2, "#D9D0D8", 0.42); },
  (x, w, h) => { title(x, w, "LOVE"); [0.25, 0.4, 0.62, 0.95].forEach((v, i) => { const H = h * 0.52 * v; rr(x, w * (0.16 + i * 0.18), h * 0.9 - H, w * 0.13, H, 0.06); x.fillStyle = i === 3 ? PAL.brick : i % 2 ? PAL.black : PAL.lav; x.fill(); }); },
  (x, w, h) => { title(x, w, "UNDO ?"); print(x, "NEVER", w / 2, h * 0.76, 0.62, { set: "head", color: PAL.brick }); },
  (x, w, h) => { title(x, w, "THANKS TO"); bars(x, w * 0.2, h * 0.5, [w * 0.6, w * 0.45, w * 0.55], 0.2, PAL.lav, 0.36); },
  (x, w, h) => { print(x, "\"", 0.35, h * 0.62, 1.1, { set: "head", align: "left", color: PAL.lav }); bars(x, w * 0.3, h * 0.34, [w * 0.55, w * 0.42], 0.26, PAL.black, 0.5); },
  (x, w, h) => { print(x, "CHEERS !", w / 2, h * 0.6, 0.5, { set: "head", color: PAL.black }); x.fillStyle = PAL.lav; [0.12, 0.3, 0.72, 0.9].forEach((p, i) => pic(x, 0, w * p, h * (i % 2 ? 0.2 : 0.82), 0.1)); },
];
/** a rabbit made of balloons: long shiny sausages, twisted together. Origin at its feet */
export function balloonRabbit() {
  const m = mat.lav({ roughness: 0.16, color: "#B295D3" }), g = new THREE.Group(), part = (x, y, z, rx, ry, rz = rx, rot = [0, 0, 0]) => { const b = mesh(new THREE.SphereGeometry(1, 28, 20).scale(rx, ry, rz), m, P(x, y, z)); b.rotation.set(...rot); g.add(b); return b; };
  part(-0.2, 0.2, 0.12, 0.15, 0.24); part(0.2, 0.2, 0.12, 0.15, 0.24); part(0, 0.62, 0, 0.33, 0.36, 0.34); part(-0.3, 0.62, 0.22, 0.11, 0.24, 0.11, [0.6, 0, 0.5]); part(0.3, 0.62, 0.22, 0.11, 0.24, 0.11, [0.6, 0, -0.5]); part(0, 1.16, 0.04, 0.29, 0.28, 0.29); part(-0.17, 1.74, 0, 0.12, 0.42, 0.12, [0, 0, 0.18]); part(0.17, 1.74, 0, 0.12, 0.42, 0.12, [0, 0, -0.18]); part(0, 0.42, -0.36, 0.13, 0.13);
  [-1, 1].forEach((s) => { g.add(mesh(new THREE.SphereGeometry(1, 14, 10).scale(0.045, 0.06, 0.03), mat.flat("#120E12"), P(s * 0.12, 1.2, 0.305))); }); g.add(mesh(new THREE.ConeGeometry(0.05, 0.1, 10), m, P(0, -0.04, 0.0))); return g;
}
/** the robot's sign on the front of the third stand, and behind it the machine that does it. Origin on the drum, the sign looks along +z, the machine along -z.
 *  run(T, claps, lags) = the clap hits the horn, the lever tips, the spring lets go lag seconds later. LAUNCH = where a rabbit starts, in the machine's own view (x to the right) */
export function ruleMachine() {
  const g = new THREE.Group(), w = 3.0, h = 2.2, k = mat.black(), wh = mat.white(), wall = group(mesh(rbox(w, h, 0.16, 0.12, 4), mat.white({ color: "#FFFFFF", emissive: "#FFFFFF", emissiveIntensity: 0.12 }), P(0, h / 2 + 0.35, 0)), mesh(rbox(w + 0.14, h + 0.14, 0.1, 0.14, 4), k, P(0, h / 2 + 0.35, 0)), ...[-1, 1].map((s) => mesh(rbox(0.16, 0.6, 0.16, 0.04, 2), k, P(s * 1.1, 0.3, 0))));
  const a = hand("CLAP", 0.62, { color: "#120E12", pen: 0.17, seed: 3, neat: 0.32 }), b = hand("= RABBIT", 0.62, { color: "#120E12", pen: 0.17, seed: 8, neat: 0.32, max: w - 0.5 }); a.position.set(-0.05, 1.98, 0.095); b.position.set(0, 1.0, 0.095); wall.add(a, b); g.add(wall);
  const M = new THREE.Group(); M.rotation.y = Math.PI; g.add(M); M.add(mesh(rbox(w - 0.2, 0.12, 0.9, 0.05, 2), k, P(0, 0.06, 0.55)));
  // the horn that hears it
  const horn = new THREE.Group(), bell = mesh(new THREE.LatheGeometry([[0.07, 0], [0.09, 0.3], [0.17, 0.55], [0.34, 0.74], [0.56, 0.84], [0.58, 0.88], [0.33, 0.8], [0.14, 0.58], [0.05, 0.3]].map((q) => new THREE.Vector2(...q)), 48), mat.lav({ side: THREE.DoubleSide, roughness: 0.4 })); bell.rotation.z = 0.95; bell.rotation.x = 0.35; horn.add(bell); horn.position.set(-0.72, 1.75, 0.42); M.add(horn, mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.7, 14), k, P(-0.72, 0.9, 0.42)));
  // a hammer falls from the horn onto the lever, the lever pulls the pin out of the spring
  const post = mesh(new THREE.ConeGeometry(0.24, 0.86, 24), k, P(-0.12, 0.5, 0.62)), beam = group(mesh(rbox(1.75, 0.14, 0.24, 0.05, 3), mat.brick()), mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.24, 28), k, P(-0.72, 0.2, 0)), mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.34, 20).rotateX(Math.PI / 2), wh)); beam.position.set(-0.12, 0.96, 0.62); const pin = mesh(rbox(0.12, 0.62, 0.12, 0.04, 2), wh, P(0.8, -0.3, 0)); beam.add(pin); M.add(post, beam);
  const coilG = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 81 }, (_, i) => { const u = i / 80; return new THREE.Vector3(0.3 * Math.cos(u * 12 * Math.PI), u, 0.3 * Math.sin(u * 12 * Math.PI)); })), 260, 0.05, 8), coil = mesh(coilG, mat.solid("#8E8580", { roughness: 0.35 })), plate = group(mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.1, 36), mat.lav())), X0 = 1.02; coil.position.set(X0, 0.12, 0.62); plate.position.set(X0, 0.6, 0.62); M.add(coil, plate);
  const puff = [0, 1, 2].map(() => { const r = mesh(new THREE.TorusGeometry(0.4, 0.025, 8, 40), mat.flat(PAL.black, { transparent: true })); r.rotation.y = 0.9; r.rotation.x = -0.5; M.add(r); return r; });
  g.userData = { LAUNCH: [X0, 0.66, 0.62], wall, run(T, claps, lags) {
    let hit = 0, up = 0, wob = 0; claps.forEach((t, i) => { const L = lags[i], x = T - t; if (x < 0) return; const back = 1 - seg(x, L + 0.3, L + 0.62, E.io2); hit = Math.max(hit, seg(x, 0.02, Math.max(0.1, L * 0.8), L > 0.6 ? E.io3 : E.in2) * back); if (x > L) up = Math.max(up, (1 + 0.35 * Math.exp(-7 * (x - L)) * Math.sin(26 * (x - L))) * back); wob += Math.exp(-6 * x) * Math.sin(30 * x); });
    beam.rotation.z = 0.02 + 0.36 * hit; const H = 0.36 + 0.95 * up; coil.scale.y = H; plate.position.y = 0.14 + H; bell.scale.setScalar(1 + 0.16 * wob); puff.forEach((r, i) => { const t = [...claps].reverse().find((c) => T >= c + 0.05 * i), x = t === undefined ? 9 : (T - t - 0.05 * i) / 0.3; r.visible = x < 1; r.position.set(mix(-2.0, -1.2, clamp(x)), mix(2.55, 2.1, clamp(x)), 0.7); r.scale.setScalar(mix(1.5, 0.6, clamp(x))); r.material.opacity = 1 - clamp(x); }); return { hit, up, y: 0.19 + H }; } };
  return g;
}
/** an endless strip of paper with rules on it, pulled out to the right. run(T, length, [x, y, z] of the slot): it comes out, hangs down and lies on the floor in waves; returns its end */
export function strip(rules, L = 13, h = 0.92) {
  const n = 170, ppu = 105, img = sheet(L, h, (x) => { x.fillStyle = "#FFFFFF"; x.fillRect(0, 0, L, h); x.fillStyle = PAL.black; x.fillRect(0, 0, L, 0.045); x.fillRect(0, h - 0.045, L, 0.045); let q = L - 0.4, i = 0; while (q > 0.5) { const t = rules[i % rules.length], w = em(t, "head") * (0.34 / cap("head")); q -= w; if (q < 0.2) break; print(x, t, q, h / 2 + 0.17, 0.34, { set: "head", align: "left", color: PAL.black }); q -= 0.34; x.fillStyle = PAL.lav; x.beginPath(); x.arc(q, h / 2, 0.1, 0, 7); x.fill(); q -= 0.34; i += 1; } }, ppu);
  const geo = new THREE.PlaneGeometry(1, h, n, 1), m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: img, side: THREE.DoubleSide, roughness: 0.9, emissive: new THREE.Color("#FFFFFF"), emissiveMap: img, emissiveIntensity: 0.22 })); m.frustumCulled = false; const p = geo.attributes.position, uv = geo.attributes.uv;
  m.userData = { run(T, len, [x0, y0, z0]) { const path = (d) => { const fall = seg(d, 0, 1.7, E.io2), wave = seg(d, 1.2, 2.6); return [x0 + d * 0.93, mix(y0, h / 2 + 0.03, fall) + 0.03 * wave * Math.sin(d * 2.4 - T * 4), z0 + 0.42 * wave * Math.sin(d * 1.25 - T * 1.1)]; }; for (let j = 0; j <= 1; j += 1) for (let i = 0; i <= n; i += 1) { const k = j * (n + 1) + i, d = (i / n) * len, [a, b, c] = path(d); p.setXYZ(k, a, b + (j ? -h / 2 : h / 2), c); uv.setX(k, (d + L - len) / L); } p.needsUpdate = uv.needsUpdate = true; geo.computeVertexNormals(); return path(len); } }; return m;
}

// ------------------------------------------------------------------ since the finale
/** a switch as big as a door, for the front of the hat: RABBITS, ON or OFF. set(1) = on, set(0) = off, screws(turns) turns its four screws. Origin at its foot */
export function doorSwitch() {
  const w = 2.7, h = 3.1, tr = mat.solid("#A083C2"), knob = mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.42, 48).rotateX(Math.PI / 2), mat.white()), g = group(mesh(rbox(w, h, 0.42, 0.26, 5), mat.black(), P(0, h / 2, 0)), mesh(rbox(w - 0.24, h - 0.24, 0.1, 0.2, 5), mat.solid("#2A242C"), P(0, h / 2, 0.19)), mesh(rbox(2.36, 1.24, 0.2, 0.61, 8), tr, P(0, 1.1, 0.24)), knob);
  const say = (t, x, y, k, c) => { const d = decal(em(t, "head") * (k / cap("head")) + 0.2, k + 0.3, (q, a, b) => print(q, t, a / 2, b / 2 + k / 2, k, { set: "head", color: c }), { ppu: 260 }); d.position.set(x, y, 0.36); g.add(d); return d; }, on = say("ON", -0.58, 1.1, 0.36, PAL.black), off = say("OFF", 0.52, 1.1, 0.36, PAL.white); say("RABBITS", 0, 2.28, 0.34, PAL.white).position.z = 0.26;
  const sc = [[-1, 0.27], [1, 0.27], [-1, h - 0.27], [1, h - 0.27]].map(([x, y]) => { const q = group(mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.12, 24).rotateX(Math.PI / 2), mat.solid("#D8CFD3")), mesh(new THREE.BoxGeometry(0.19, 0.045, 0.03), mat.black(), P(0, 0, 0.06))); q.position.set(x * (w / 2 - 0.27), y, 0.27); g.add(q); return q; });
  g.userData = { w, h, set(p) { knob.position.set(mix(-0.56, 0.56, p), 1.1, 0.46 - 0.1 * Math.sin(Math.PI * p)); tint(tr.color, "#6B6268", "#A083C2", p); on.visible = p > 0.6; off.visible = p < 0.4; }, screws(a) { sc.forEach((q, i) => { q.rotation.z = -a + i * 0.7; }); } }; g.userData.set(1); return g;
}
/** a magician's white glove, its palm to the side, fingers up; side = -1 left, 1 right. Origin at the cuff, about 1.2 high */
export function glove(side = 1) {
  const m = mat.white({ color: "#FFFFFF" }), g = group(mesh(rbox(0.3, 0.52, 0.56, 0.14, 5), m, P(0, 0.5, 0)), mesh(rbox(0.36, 0.18, 0.54, 0.08, 4), mat.lav(), P(0, 0.17, 0)));
  [-0.2, 0, 0.2].forEach((z, i) => { const f = mesh(new THREE.CapsuleGeometry(0.105, 0.3, 4, 12), m, P(0, 0.9 + (i === 1 ? 0.06 : 0), z)); f.rotation.x = z * 0.7; g.add(f); }); const t = mesh(new THREE.CapsuleGeometry(0.1, 0.2, 4, 12), m, P(-side * 0.1, 0.55, 0.33)); t.rotation.x = 0.9; g.add(t); return g;
}
/** a sign on a pole: two lines. Origin at the foot of the pole; the board's middle sits at y = h */
export function sign(lines, { w = 2.75, h = 3 } = {}) {
  const c = card(w, 1.5, 0.2, (x) => { const k = Math.min(0.36, ...lines.map((l) => ((w - 0.4) / em(l, "head")) * cap("head"))); lines.forEach((l, i) => print(x, l, w / 2, 0.68 + i * 0.54, k, { set: "head", color: PAL.black })); }); c.position.y = h; return group(mesh(new THREE.CylinderGeometry(0.09, 0.09, h, 16), mat.black(), P(0, h / 2, -0.12)), c);
}
