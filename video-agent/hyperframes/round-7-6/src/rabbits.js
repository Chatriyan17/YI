// The rabbits of post 31, the same code as in round-7-5/src/props.js. Here they sleep off the party.
import { THREE, clamp, mix, mat, mesh, group, blob } from "./lib.js";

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

