// The star of this round: a big, soft elephant of our own, made of round shapes, and the white cloth it hides under.
// Its body, head and ears are sculpted from blended round shapes (a distance field turned into a mesh once, when the film loads);
// the trunk, the tail and the bend of the ears are worked out again for every picture. It looks to the left. Origin on the floor.
import { THREE, PAL, E, seg, mix, clamp, mat, mesh, group, blob } from "./lib.js";

// ------------------------------------------------------------------ sculpting
const V = THREE.Vector3, len = Math.hypot;
/** soft minimum: two shapes flow into each other over the width k */
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * h * k / 6; };
const ell = (cx, cy, cz, rx, ry, rz) => (x, y, z) => { const a = (x - cx) / rx, b = (y - cy) / ry, c = (z - cz) / rz, k0 = len(a, b, c), k1 = len(a / rx, b / ry, c / rz); return k1 < 1e-6 ? -Math.min(rx, ry, rz) : (k0 * (k0 - 1)) / k1; };
/** a thick line from a to b, ra thick at a and rb at b */
const limb = (a, b, ra, rb) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], dd = d[0] ** 2 + d[1] ** 2 + d[2] ** 2; return (x, y, z) => { const h = clamp(((x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2]) / dd); return len(x - a[0] - d[0] * h, y - a[1] - d[1] * h, z - a[2] - d[2] * h) - mix(ra, rb, h); }; };
/** the surface of f inside the box, as a smooth mesh (surface nets, then every corner pulled onto the surface) */
function sculpt(f, [x0, y0, z0], [x1, y1, z1], s) {
  const nx = Math.ceil((x1 - x0) / s) + 1, ny = Math.ceil((y1 - y0) / s) + 1, nz = Math.ceil((z1 - z0) / s) + 1, F = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k), cell = new Int32Array(nx * ny * nz).fill(-1), P = [], idx = [];
  for (let k = 0; k < nz; k += 1) for (let j = 0; j < ny; j += 1) for (let i = 0; i < nx; i += 1) F[id(i, j, k)] = f(x0 + i * s, y0 + j * s, z0 + k * s);
  const ED = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k += 1) for (let j = 0; j < ny - 1; j += 1) for (let i = 0; i < nx - 1; i += 1) {
    const c = [0, 1, 2, 3, 4, 5, 6, 7].map((q) => F[id(i + (q & 1), j + ((q >> 1) & 1), k + (q >> 2))]); let n = 0, a = 0, b = 0, d = 0; if (c.every((v) => v > 0) || c.every((v) => v <= 0)) continue;
    ED.forEach(([p, q]) => { if (c[p] > 0 !== c[q] > 0) { const t = c[p] / (c[p] - c[q]); a += mix(p & 1, q & 1, t); b += mix((p >> 1) & 1, (q >> 1) & 1, t); d += mix(p >> 2, q >> 2, t); n += 1; } });
    cell[id(i, j, k)] = P.length / 3; P.push(x0 + (i + a / n) * s, y0 + (j + b / n) * s, z0 + (k + d / n) * s);
  }
  const quad = (a, b, c, d, flip) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (flip) idx.push(a, c, b, a, d, c); else idx.push(a, b, c, a, c, d); };
  for (let k = 1; k < nz - 1; k += 1) for (let j = 1; j < ny - 1; j += 1) for (let i = 1; i < nx - 1; i += 1) {
    const v = F[id(i, j, k)] > 0, C = (a, b, c) => cell[id(a, b, c)];
    if (v !== F[id(i + 1, j, k)] > 0) quad(C(i, j - 1, k - 1), C(i, j, k - 1), C(i, j, k), C(i, j - 1, k), v);
    if (v !== F[id(i, j + 1, k)] > 0) quad(C(i - 1, j, k - 1), C(i - 1, j, k), C(i, j, k), C(i, j, k - 1), v);
    if (v !== F[id(i, j, k + 1)] > 0) quad(C(i - 1, j - 1, k), C(i, j - 1, k), C(i, j, k), C(i - 1, j, k), v);
  }
  const N = new Float32Array(P.length), e = 0.01, grad = (x, y, z) => [f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)].map((v) => v / (2 * e));
  for (let i = 0; i < P.length; i += 3) { for (let n = 0; n < 3; n += 1) { const g = grad(P[i], P[i + 1], P[i + 2]), l = g[0] ** 2 + g[1] ** 2 + g[2] ** 2 || 1, d = clamp(f(P[i], P[i + 1], P[i + 2]), -s, s) / l; P[i] -= g[0] * d; P[i + 1] -= g[1] * d; P[i + 2] -= g[2] * d; } const g = grad(P[i], P[i + 1], P[i + 2]), l = len(...g) || 1; N[i] = g[0] / l; N[i + 1] = g[1] / l; N[i + 2] = g[2] / l; }
  // every face looks the way its surface does
  for (let t = 0; t < idx.length; t += 3) { const [a, b, c] = [idx[t] * 3, idx[t + 1] * 3, idx[t + 2] * 3], u = [P[b] - P[a], P[b + 1] - P[a + 1], P[b + 2] - P[a + 2]], w = [P[c] - P[a], P[c + 1] - P[a + 1], P[c + 2] - P[a + 2]]; if ((u[1] * w[2] - u[2] * w[1]) * N[a] + (u[2] * w[0] - u[0] * w[2]) * N[a + 1] + (u[0] * w[1] - u[1] * w[0]) * N[a + 2] < 0) { const q = idx[t + 1]; idx[t + 1] = idx[t + 2]; idx[t + 2] = q; } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.BufferAttribute(N, 3)); g.setIndex(idx); return g;
}
/** the point where a line from o towards d first meets the surface of f, coming from outside */
function hitAt(f, o, d, far = 9) { let t = far; for (let i = 0; i < 90; i += 1) { const v = f(o[0] + d[0] * t, o[1] + d[1] * t, o[2] + d[2] * t); if (v < 0.002) break; t -= v * 0.7; if (t < 0) return 0; } return t; }

const normal = (f, p, e = 0.01) => { const g = [0, 1, 2].map((i) => { const a = [...p], b = [...p]; a[i] += e; b[i] -= e; return f(...a) - f(...b); }), l = len(...g); return g.map((v) => v / l); };

// ------------------------------------------------------------------ the shapes
const LEGS = [[-0.55, 0.95], [-0.55, -0.95], [2.15, 0.95], [2.15, -0.95]], HEAD = [-2.0, 4.0, 0.95], TAIL = [3.12, 3.55, 0.15], once = {}, keep = (k, f) => () => (once[k] ||= f());
const bodyF = (() => {
  const B = ell(0.85, 3.05, 0, 2.4, 1.86, 1.78), R = ell(1.75, 3.1, 0, 1.6, 1.72, 1.66), S = ell(-0.75, 3.35, 0.1, 1.3, 1.5, 1.45), L = LEGS.map(([x, z]) => limb([x, 2.3, z * 0.9], [x, 0.5, z], 0.82, 0.74));
  return (x, y, z) => { let d = smin(smin(B(x, y, z), R(x, y, z), 0.6), S(x, y, z), 0.8); L.forEach((l) => { d = smin(d, l(x, y, z), 0.75); }); return -smin(-d, y, 0.22); }; // the feet are flat on the floor
})();
const headF = (() => {
  const P = [ell(0, 0.18, -0.05, 1.62, 1.5, 1.42), ell(-0.5, 0.95, 0.05, 0.85, 0.78, 0.85), ell(0.5, 0.95, 0.05, 0.85, 0.78, 0.85), ell(-0.82, -0.6, 0.5, 0.8, 0.72, 0.78), ell(0.82, -0.6, 0.5, 0.8, 0.72, 0.78), ell(0, -1.12, 0.55, 0.62, 0.45, 0.6)], T = limb([0, -0.25, 0.7], [0, -0.45, 1.3], 0.86, 0.66);
  return (x, y, z) => { let d = P[0](x, y, z); for (let i = 1; i < P.length; i += 1) d = smin(d, P[i](x, y, z), 0.55); return smin(d, T(x, y, z), 0.7); };
})();
// an ear lies in the xy plane, its root at x = 0, and reaches to x = 2.4; s = how much smaller (the lavender painted on it)
const earF = (s, dz, th, soft = 1) => { const A = ell(1.3, 0.42, dz, 1.45 * s, 1.42 * s, th), B = ell(1.05, -0.95, dz, 1.02 * s, 1.4 * s, th), C = ell(0.25, 0.0, dz, 0.7 * s, 1.05 * s, th); return (x, y, z) => smin(smin(A(x, y, z), B(x, y, z), 0.35 * soft), C(x, y, z), 0.3 * soft); };
const bodyG = keep("body", () => sculpt(bodyF, [-2.6, -0.1, -2.1], [3.8, 5.3, 2.1], 0.085)), headG = keep("head", () => sculpt(headF, [-2, -1.9, -1.8], [2, 2.1, 2.5], 0.07));
const earG = keep("ear", () => sculpt(earF(1, 0, 0.15), [-0.6, -2.6, -0.3], [2.95, 2.1, 0.3], 0.05));
/** the ear with two sides: 0 = the front, which carries the lavender as a painted shape with a clean edge; 1 = the back and the rim */
const EAR = [-0.6, -2.6, 3.55, 4.7], earSides = keep("sides", () => {
  const g = earG().clone(), P = g.attributes.position.array, N = g.attributes.normal.array, I = g.index.array, F = [], B = [], uv = new Float32Array((P.length / 3) * 2);
  for (let i = 0; i < uv.length / 2; i += 1) { uv[i * 2] = (P[i * 3] - EAR[0]) / EAR[2]; uv[i * 2 + 1] = (P[i * 3 + 1] - EAR[1]) / EAR[3]; }
  for (let t = 0; t < I.length; t += 3) (N[I[t] * 3 + 2] + N[I[t + 1] * 3 + 2] + N[I[t + 2] * 3 + 2] > 0 ? F : B).push(I[t], I[t + 1], I[t + 2]);
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); g.setIndex([...F, ...B]); g.addGroup(0, F.length, 0); g.addGroup(F.length, B.length, 1); return g;
});
function earPaint(skin, inner) {
  const w = 768, h = Math.round((w * EAR[3]) / EAR[2]), c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"), im = x.createImageData(w, h), f = earF(0.74, 0, 0.3, 2.6), px = EAR[2] / w, hex = (q) => [1, 3, 5].map((i) => parseInt(q.slice(i, i + 2), 16)), A = hex(skin), B = hex(inner);
  for (let j = 0; j < h; j += 1) for (let i = 0; i < w; i += 1) { const a = clamp(0.5 - f(EAR[0] + (i + 0.5) * px, EAR[1] + (h - j - 0.5) * px, 0) / (2 * px)), k = (j * w + i) * 4; for (let n = 0; n < 3; n += 1) im.data[k + n] = mix(A[n], B[n], a); im.data[k + 3] = 255; }
  x.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

/** a soft tube whose line changes with every picture. set(points, radii) */
function tube(material, n, sides) {
  const g = new THREE.BufferGeometry(), caps = 6, rows = n + 1 + caps, pos = new Float32Array(rows * sides * 3), nor = new Float32Array(rows * sides * 3), idx = [], t = new V(), a = new V(), b = new V(), ref = new V();
  for (let i = 0; i < rows - 1; i += 1) for (let j = 0; j < sides; j += 1) { const p = i * sides + j, q = i * sides + ((j + 1) % sides); idx.push(p, q, p + sides, q, q + sides, p + sides); }
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); g.setIndex(idx); const m = mesh(g, material); m.frustumCulled = false;
  m.userData.set = (P, r, up = [1, 0, 0]) => {
    ref.set(...up); let k = 0;
    for (let i = 0; i < rows; i += 1) {
      const e = Math.min(i, n), c = i > n ? ((i - n) / caps) * Math.PI / 2 : 0; if (i <= n) { t.copy(P[Math.min(n, e + 1)]).sub(P[Math.max(0, e - 1)]).normalize(); a.crossVectors(t, ref).normalize(); b.crossVectors(t, a); }
      const R = r(e / n), f = Math.cos(c), out = Math.sin(c) * R * 0.55;
      for (let j = 0; j < sides; j += 1, k += 3) { const q = (j / sides) * Math.PI * 2, x = Math.cos(q), y = Math.sin(q), nx = a.x * x + b.x * y, ny = a.y * x + b.y * y, nz = a.z * x + b.z * y, s = Math.sin(c); pos[k] = P[e].x + nx * R * f + t.x * out; pos[k + 1] = P[e].y + ny * R * f + t.y * out; pos[k + 2] = P[e].z + nz * R * f + t.z * out; nor[k] = nx * f + t.x * s; nor[k + 1] = ny * f + t.y * s; nor[k + 2] = nz * f + t.z * s; }
    }
    g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; return t;
  };
  return m;
}
/** bends an ear like a leaf: k = how much (radians for each unit) */
function bender(geo, material) {
  const g = geo.clone(), p = g.attributes.position, n = g.attributes.normal, P = Float32Array.from(p.array), N = Float32Array.from(n.array), m = mesh(g, material); let last = null; m.frustumCulled = false;
  m.userData.bend = (k, wave = 0) => { const key = k.toFixed(3) + wave.toFixed(3); if (key === last) return; last = key; for (let i = 0; i < P.length; i += 3) { const x = Math.max(0, P[i]), z = P[i + 2], c = k + wave * x * 0.35, th = c * x, cs = Math.cos(th), sn = Math.sin(th), bx = Math.abs(c) < 1e-4 ? x : sn / c, bz = Math.abs(c) < 1e-4 ? 0 : (1 - cs) / c; p.array[i] = P[i] < 0 ? P[i] : bx - z * sn; p.array[i + 2] = bz + z * cs; n.array[i] = N[i] * cs - N[i + 2] * sn; n.array[i + 2] = N[i] * sn + N[i + 2] * cs; } p.needsUpdate = n.needsUpdate = true; };
  return m;
}

/** how it stands when nothing happens: the head three quarters to us, the trunk hanging and curling up at the end */
export const REST = { yaw: -0.5, pitch: 0.02, roll: 0, ear: [0.5, 0.65], trunk: [48, 100, -40], side: -0.55, tail: 0, look: 0 };
/** the elephant. pose(T, { yaw, pitch, roll: of the head; ear: [left, right] 0 = lying back, 1 = wide open; trunk: [angle at the root, the middle, the tip]
 *  in degrees, 0 = straight ahead, 90 = down, -90 = up; side: how far the trunk swings to one side; tail: -1 to 1; blink: 0 to 1; lift: [front foot, back foot] }).
 *  oneEye: hides the far eye when the head is turned so far back that it would poke out of the shoulder.
 *  Whatever isn't given stays as in REST. userData.head takes things that move with the head */
export function elephant({ skin = "#F3EFF2", inner = "#A083C2" } = {}) {
  const S = mat.solid(skin, { roughness: 0.8 }), I = mat.solid(inner, { roughness: 0.8 }), K = mat.black({ roughness: 0.35 }), W = mat.flat(PAL.white), g = new THREE.Group(), inn = new THREE.Group(); g.add(inn);
  const body = mesh(bodyG(), S), head = group(mesh(headG(), S)); head.position.set(...HEAD); inn.add(body, head);
  // toes
  const nail = new THREE.SphereGeometry(1, 18, 12); LEGS.forEach(([x, z]) => [-0.62, 0, 0.62].forEach((a) => { const q = (z > 0 ? 0.62 : 2.4) + a, dx = -Math.sin(q), dz = Math.cos(q), m = mesh(nail, K, { x: x + dx * 0.72, y: 0.27, z: z + dz * 0.72 }); m.scale.set(0.19, 0.2, 0.09); m.rotation.y = Math.atan2(dx, dz); inn.add(m); }));
  // eyes, cheeks, tusks: each sits exactly on the skin
  const on = (d) => { const l = len(...d), u = d.map((v) => v / l), t = hitAt(headF, [0, 0, 0], u, 4); return u.map((v) => v * t); };
  const eyes = [-1, 1].map((s) => { const p = on([s * 0.74, 0.1, 1.2]), e = group(mesh(new THREE.SphereGeometry(1, 28, 20), K), mesh(new THREE.SphereGeometry(1, 14, 10), W, { x: -0.3, y: 0.42, z: 0.78 }), mesh(new THREE.SphereGeometry(1, 12, 8), W, { x: 0.36, y: -0.36, z: 0.86 })); e.children[1].scale.setScalar(0.27); e.children[2].scale.setScalar(0.13); e.position.set(...p); e.rotation.y = s * 0.5; e.scale.set(0.26, 0.33, 0.14); head.add(e); return e; });
  [-1, 1].forEach((s) => { const p = on([s * 1.02, -0.5, 1.0]), c = mesh(new THREE.SphereGeometry(1, 24, 14), I, { x: p[0], y: p[1], z: p[2] }); c.scale.set(0.27, 0.18, 0.06); c.lookAt(...p.map((v, i) => v + normal(headF, p)[i])); head.add(c); });
  [-1, 1].forEach((s) => { const c = new THREE.CatmullRomCurve3([[s * 0.7, -0.62, 0.75], [s * 0.8, -0.92, 1.15], [s * 0.87, -1.08, 1.55], [s * 0.9, -1.1, 1.95]].map((p) => new V(...p))), t = tube(mat.white({ color: "#FFFFFF", roughness: 0.4 }), 12, 14); t.userData.set(c.getPoints(12), (u) => mix(0.2, 0.12, u)); head.add(t); });
  const paint = mat.solid("#FFFFFF", { roughness: 0.8, map: earPaint(skin, inner) }), ears = [-1, 1].map((s) => { const h = new THREE.Group(), a = bender(earSides(), [paint, S]), q = group(a); h.add(q); h.position.set(s * 1.3, 0.3, -0.05); q.scale.x = s; q.scale.y = 1; if (s < 0) a.material = a.material.map((m) => { const c = m.clone(); c.side = THREE.DoubleSide; return c; }); head.add(h); return { h, a, s }; });
  const N = 64, trunk = tube(S, N, 30), tp = Array.from({ length: N + 1 }, () => new V()), tip = mesh(new THREE.SphereGeometry(1, 22, 14), I), holes = [-1, 1].map(() => mesh(new THREE.SphereGeometry(1, 12, 8), K)); head.add(trunk, tip, ...holes);
  const tail = tube(S, 18, 12), lp = Array.from({ length: 19 }, () => new V()), tuft = mesh(new THREE.SphereGeometry(1, 20, 14), K); inn.add(tail, tuft); const rad = (u) => mix(0.72, 0.3, u ** 0.75) * (1 + 0.022 * Math.cos(u * 58) * seg(u, 0.12, 0.3) * (1 - seg(u, 0.85, 1))), LEN = 3.7, q = new V(), up = new V(0, 1, 0);
  const D = Math.PI / 180;
  g.userData = { head, body, inn, eyes, tuft, trunk: tp, HEAD,
    pose(T, o = {}) {
      const p = { ...REST, ...o }, br = Math.sin(T * 2.1); inn.scale.set(1 + 0.004 * br, 1 + 0.008 * br, 1 + 0.006 * br);
      head.rotation.set(p.pitch + 0.014 * Math.sin(T * 1.9 + 0.6), p.yaw + 0.02 * Math.sin(T * 1.3), p.roll + 0.012 * Math.sin(T * 1.6), "YXZ");
      ears.forEach(({ h, a, s }, i) => { const e = p.ear[i] + 0.05 * Math.sin(T * 2.3 + i), k = mix(-0.5, 0.05, e); h.rotation.set(0, s * mix(0.95, 0.05, e), s * mix(-0.1, 0.1, e)); a.userData.bend(k, p.wave || 0); });
      // the trunk: walk along it, turning a little at every step
      const at = (u) => { const [x, y, z] = p.trunk; return (x * (1 - u) * (1 - 2 * u) + 4 * y * u * (1 - u) + z * u * (2 * u - 1)) * D; }; tp[0].set(0, -0.42, 0.95);
      for (let i = 1; i <= N; i += 1) { const u = (i - 0.5) / N, al = at(u) + 0.05 * Math.sin(T * 1.8 - u * 3) * u, be = p.side * E.sine(u) * 1.25 + 0.07 * Math.sin(T * 1.4 - u * 2) * u; tp[i].set(tp[i - 1].x + (Math.cos(al) * Math.sin(be) * LEN) / N, tp[i - 1].y - (Math.sin(al) * LEN) / N, tp[i - 1].z + (Math.cos(al) * Math.cos(be) * LEN) / N); }
      const t = trunk.userData.set(tp, rad); tip.position.copy(tp[N]).addScaledVector(t, 0.1); tip.quaternion.setFromUnitVectors(up, t); tip.scale.set(0.225, 0.085, 0.225);
      q.crossVectors(t, up).normalize(); holes.forEach((h, i) => { h.position.copy(tip.position).addScaledVector(t, 0.075).addScaledVector(q, (i ? 1 : -1) * 0.085); h.scale.set(0.055, 0.028, 0.055); h.quaternion.copy(tip.quaternion); });
      // the tail
      for (let i = 0; i <= 18; i += 1) { const u = i / 18, sw = p.tail * 1.15 + 0.12 * Math.sin(T * 2.4), a = mix(0.35, 1.45, E.out2(u)) - Math.abs(p.tail) * 0.75 * u; if (!i) lp[0].set(TAIL[0] - 0.12, TAIL[1], TAIL[2]); else lp[i].set(lp[i - 1].x + Math.cos(a) * 0.1, lp[i - 1].y - Math.sin(a) * 0.1, lp[i - 1].z + Math.sin(sw * u * 1.6) * 0.1); }
      const l = tail.userData.set(lp, (u) => mix(0.17, 0.085, u), [0, 0, 1]); tuft.position.copy(lp[18]).addScaledVector(l, 0.2); tuft.quaternion.setFromUnitVectors(up, l); tuft.scale.set(0.2, 0.34, 0.2);
      const bl = Math.max(p.blink || 0, (T % 3.1) < 0.13 ? 1 : 0); eyes.forEach((e) => { e.scale.y = mix(0.33, 0.035, bl); }); eyes[1].visible = !p.oneEye;
    },
    /** a point on the trunk (0 root, 1 tip), for things that stick to it: in the head's own space */
    onTrunk: (u) => tp[Math.round(clamp(u) * N)] };
  g.userData.pose(0); return g;
}

// ------------------------------------------------------------------ the cloth
const CN = 220, CR = 70, TOP = [-0.35, 0, 0.1];
const under = (() => { // the rough shape below the cloth: softer than the animal, so it gives nothing away
  const P = [ell(0.95, 3.0, 0, 2.85, 2.45, 2.2), ell(-1.8, 4.05, 0.5, 2.25, 2.2, 2.05), ell(-3.0, 2.6, 1.35, 1.25, 1.75, 1.2), ell(2.6, 2.6, 0.1, 1.5, 1.9, 1.35), ell(-0.3, 1.0, 0, 2.9, 2.2, 2.2)];
  return (x, y, z) => P.reduce((d, f, i) => (i ? smin(d, f(x, y, z), 1.5) : f(x, y, z)), 0);
})();
const clothData = keep("cloth", () => {
  const R = new Float32Array((CR + 1) * CN * 3), AO = new Float32Array((CR + 1) * CN);
  for (let j = 0; j < CN; j += 1) {
    const a = (j / CN) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), prof = []; let r0 = 0;
    for (let i = 0; i <= 150; i += 1) { const e = (1 - i / 150) * Math.PI / 2, d = [Math.cos(e) * c, Math.sin(e), Math.cos(e) * s], t = hitAt(under, TOP, d, 10); let r = t * Math.cos(e); const y = Math.max(0, t * Math.sin(e)); r = Math.max(r, r0); r0 = r; prof.push([r, y]); }
    // rows at even distances along the cloth, from the top to the hem
    const L = [0]; for (let i = 1; i < prof.length; i += 1) L.push(L[i - 1] + len(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1])); const all = L.at(-1), high = prof[0][1];
    // folds: deep and few at the hem, gone on top; each has its own width
    const w = a + 0.10 * Math.sin(3 * a + 1) + 0.07 * Math.sin(5 * a + 2), f1 = Math.sin(15 * w), f2 = Math.sin(26 * w + 1.3 * Math.sin(4 * a)), fold = 0.72 * Math.sign(f1) * Math.abs(f1) ** 0.75 + 0.3 * f2; let k = 0;
    for (let i = 0; i <= CR; i += 1) { const l = (all * i) / CR; while (k < L.length - 2 && L[k + 1] < l) k += 1; const p = clamp((l - L[k]) / Math.max(1e-6, L[k + 1] - L[k])), r = mix(prof[k][0], prof[k + 1][0], p), y = mix(prof[k][1], prof[k + 1][1], p), drop = 1 - y / high, amp = 0.34 * E.sine(clamp((drop - 0.12) / 0.75)) , flare = 0.5 * clamp((drop - 0.55) / 0.45) ** 2, q = (i * CN + j), rr = r + amp * fold + flare; R[q * 3] = TOP[0] + c * rr; R[q * 3 + 1] = Math.max(0.02, y); R[q * 3 + 2] = TOP[2] + s * rr; AO[q] = 1 - 0.2 * clamp(-fold) * (amp / 0.34); }
  }
  return { R, AO, high: R[1] };
});
/** the cloth. run(T, t0): it's pulled off at t0, by its top, up and away. dents: [[x, y, z, depth, width], ...] push it in where somebody touches it.
 *  lift: [angle, 0 to 1] raises the hem there for a look underneath. TOP: the highest point; hand(T, t0): where it's being held while it flies */
export function cloth() {
  const { R, AO, high } = clothData(), n = AO.length, g = new THREE.BufferGeometry(), pos = Float32Array.from(R), col = new Float32Array(n * 3), idx = []; for (let i = 0; i < n; i += 1) col.set([AO[i], AO[i], AO[i]], i * 3);
  for (let i = 0; i < CR; i += 1) for (let j = 0; j < CN; j += 1) { const a = i * CN + j, b = i * CN + ((j + 1) % CN); idx.push(a, b, a + CN, b, b + CN, a + CN); }
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); const m = mesh(g, mat.solid("#F1ECEE", { roughness: 0.95, vertexColors: true, side: THREE.DoubleSide })); m.frustumCulled = false;
  const way = (x) => { const u = Math.max(0, x); return [6.5 * u * u, 13 * u * (0.35 + u), -3.0 * u]; }; let last = "";
  m.userData = { TOP: [TOP[0], high, TOP[2]], hand: (T, t0) => { const h = way(T - t0); return [TOP[0] + h[0], high + h[1], TOP[2] + h[2]]; },
    run(T, t0 = 1e9, { dents = [], lift, breath = 1 } = {}) {
      const x = T - t0; m.visible = x < 1.25; if (!m.visible) return; const key = x > 0 ? "f" + x : JSON.stringify([dents.filter((d) => Math.abs(d[3]) > 0.002), lift]); m.scale.y = 1 + 0.008 * breath * Math.sin(T * 2.1); if (key === last) return; last = key;
      for (let i = 0; i < n; i += 1) {
        const row = Math.floor(i / CN) / CR, k = i * 3; let a = R[k], y = R[k + 1], z = R[k + 2];
        dents.forEach(([dx, dy, dz, depth, w]) => { const d2 = (a - dx) ** 2 + (y - dy) ** 2 + (z - dz) ** 2, e = depth * Math.exp(-d2 / (w * w)), l = len(dx - TOP[0], dy - 2.5, dz) || 1; a -= ((dx - TOP[0]) / l) * e; y -= ((dy - 2.5) / l) * e; z -= (dz / l) * e; });
        if (lift && lift[1] > 0) { const j = i % CN, an = (j / CN) * Math.PI * 2, d = Math.atan2(Math.sin(an - lift[0]), Math.cos(an - lift[0])), e = lift[1] * Math.exp(-((d / 0.2) ** 2)) * clamp((row - 0.62) / 0.38) ** 1.5; y += 1.5 * e; a += Math.cos(lift[0]) * 0.9 * e; z += Math.sin(lift[0]) * 0.9 * e; }
        if (x > 0) { const lag = 0.34 * row, s = x - lag, h = way(s), c = 1 - 0.74 * E.sine(clamp((h[1] - 1.1) / 4.2)), wob = 0.22 * Math.sin(row * 9 - x * 14 + (i % CN) * 0.12) * clamp(s * 5); a = TOP[0] + (a - TOP[0]) * c + h[0] + wob; y += h[1]; z = TOP[2] + (z - TOP[2]) * c + h[2]; }
        pos[k] = a; pos[k + 1] = y; pos[k + 2] = z;
      }
      g.attributes.position.needsUpdate = true; g.computeVertexNormals();
    } };
  return m;
}
export { headF, bodyF, under, hitAt };
