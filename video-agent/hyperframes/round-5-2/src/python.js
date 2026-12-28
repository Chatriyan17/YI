// The star: a python as thick as a tree trunk. One tube of rings that follows a path and is placed again for every film second, so it really
// crawls: its pattern moves along with it. The little one on line one is a single line that can bend itself into </>.
import { THREE, PAL, E, seg, mix, clamp, mat, mesh, group } from "./lib.js";

const V = (a) => new THREE.Vector3(...a), BRICK = "#A5443D", DARK = "#7C302C", BELLY = "#EBCFB2";
/** smooth steps through a small table [[x, y], ...] */
const table = (P, x) => { if (x <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i += 1) if (x < P[i][0]) { const p = (x - P[i - 1][0]) / (P[i][0] - P[i - 1][0]); return mix(P[i - 1][1], P[i][1], p * p * (3 - 2 * p)); } return P[P.length - 1][1]; };
// half as wide and half as high as the body is thick, by the distance from the snout (all in body radii): a flat head, a neck, then the trunk
const WIDE = [[0.55, 0.74], [1.7, 1.2], [2.5, 1.08], [3.6, 0.74], [6.5, 0.92], [10, 1]], HIGH = [[0.55, 0.5], [1.7, 0.84], [2.5, 0.82], [3.6, 0.7], [6.5, 0.9], [10, 1]];
const nose = (b, v) => (b < 0.55 ? v * Math.sqrt(Math.max(0, 1 - (1 - b / 0.55) ** 2)) : v);

function skin(L, r) { // the whole length, once round: back in the middle of the upper half, belly in the lower
  const W = 4096, H = 256, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d"), k = W / L, R = r * k, y = (v) => (1 - v) * H;
  x.fillStyle = BRICK; x.fillRect(0, 0, W, H); x.fillStyle = BELLY; x.fillRect(0, y(0.875), W, y(0.625) - y(0.875));
  x.fillStyle = "rgba(124,48,44,0.16)"; for (let b = 3 * R; b < W; b += R * 0.42) x.fillRect(b, y(0.875), Math.max(1.5, R * 0.05), y(0.625) - y(0.875));
  x.fillStyle = DARK; let b = 4.3 * R; for (let i = 0; b < W; i += 1) { x.beginPath(); x.ellipse(b, y(0.25), R * 0.72, H * 0.115, 0, 0, 7); x.fill(); [0.06, 0.44].forEach((v) => { x.beginPath(); x.ellipse(b + R * 1.05, y(v), R * 0.3, H * 0.034, 0, 0, 7); x.fill(); }); b += R * 2.1; }
  x.fillStyle = BRICK; b = 4.3 * R; for (; b < W; b += R * 2.1) { x.beginPath(); x.ellipse(b, y(0.25), R * 0.3, H * 0.036, 0, 0, 7); x.fill(); }
  x.strokeStyle = "#5A211F"; x.lineWidth = H * 0.016; x.lineCap = "round"; [0.565, 0.935].forEach((v) => { x.beginPath(); x.moveTo(R * 0.02, y(v)); x.quadraticCurveTo(R * 1.1, y(v + (v < 0.7 ? 0.012 : -0.012)), R * 1.95, y(v + (v < 0.7 ? -0.035 : 0.035))); x.stroke(); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
/** python({ L: how long, r: how thick }). crawl(points, s, { from, tongue, T }): the points are [x, y, z, up x, up y, up z] (up = where its back
 *  points), s = how far along that path its snout is; what lies before `from` isn't there yet (it comes out of something). */
export function python({ L = 30, r = 0.55, n = 230, sides = 26 } = {}) {
  const B = Array.from({ length: n + 1 }, (_, i) => { const m = 60; return i <= m ? 4.2 * r * (i / m) ** 1.35 : 4.2 * r + ((L - 4.2 * r) * (i - m)) / (n - m); }), S = sides + 1, pos = new Float32Array((n + 1) * S * 3), nor = new Float32Array((n + 1) * S * 3), uv = new Float32Array((n + 1) * S * 2), idx = [];
  const hw = B.map((b) => r * nose(b / r, table(WIDE, b / r)) * Math.sqrt(clamp((L - b) / (9 * r)))), hh = B.map((b) => r * nose(b / r, table(HIGH, b / r)) * Math.sqrt(clamp((L - b) / (9 * r))));
  for (let i = 0; i <= n; i += 1) for (let j = 0; j < S; j += 1) { uv[(i * S + j) * 2] = B[i] / L; uv[(i * S + j) * 2 + 1] = j / sides; if (i < n && j < sides) { const a = i * S + j; idx.push(a, a + 1, a + S, a + 1, a + S + 1, a + S); } }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx);
  const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: skin(L, r), roughness: 0.5, side: THREE.DoubleSide })); m.frustumCulled = false;
  const head = new THREE.Group(), k = mat.solid("#120D10", { roughness: 0.25 }), w = mat.solid("#FFFDFB", { roughness: 0.3 }), eyes = [-1, 1].map((q) => { const e = group(mesh(new THREE.SphereGeometry(0.27 * r, 20, 16), w), mesh(new THREE.SphereGeometry(0.17 * r, 18, 14), k, { x: q * 0.05 * r, y: 0.03 * r, z: 0.135 * r }), mesh(new THREE.SphereGeometry(0.05 * r, 10, 8), w, { x: q * 0.05 * r - 0.05 * r, y: 0.11 * r, z: 0.285 * r })); e.position.set(q * 0.7 * r, 0.56 * r, 0.32 * r); e.rotation.set(-0.12, q * 0.42, 0); head.add(e); return e; });
  [-1, 1].forEach((q) => head.add(mesh(new THREE.SphereGeometry(0.055 * r, 10, 8), k, { x: q * 0.24 * r, y: 0.27 * r, z: 1.4 * r })));
  const ts = new THREE.Shape(); [[-0.07, 0], [0.07, 0], [0.07, 1.0], [0.3, 1.6], [0.2, 1.66], [0, 1.22], [-0.2, 1.66], [-0.3, 1.6], [-0.07, 1.0]].forEach(([a, b], i) => (i ? ts.lineTo(a * r, b * r) : ts.moveTo(a * r, b * r))); const tongue = mesh(new THREE.ExtrudeGeometry(ts, { depth: 0.06 * r, bevelEnabled: false }).rotateX(Math.PI / 2), k); tongue.position.set(0, -0.06 * r, 1.3 * r); head.add(tongue);
  const g = group(m, head), M = 260, P = Array.from({ length: M + 1 }, () => new THREE.Vector3()), U = Array.from({ length: M + 1 }, () => new THREE.Vector3()), D = new Float32Array(M + 1), c = new THREE.Vector3(), t = new THREE.Vector3(), u = new THREE.Vector3(), s = new THREE.Vector3(), t0 = new THREE.Vector3(), nn = new THREE.Vector3(), mx = new THREE.Matrix4();
  let total = 0;
  const place = (d) => { // position c, tangent t, up u at the distance d along the path; straight on beyond both ends
    if (d <= 0 || d >= total) { const a = d <= 0 ? 0 : M, b = d <= 0 ? 1 : M - 1; t.copy(P[Math.max(a, b)]).sub(P[Math.min(a, b)]).normalize(); c.copy(P[a]).addScaledVector(t, d <= 0 ? d : d - total); u.copy(U[a]); } else {
      let lo = 0, hi = M; while (hi - lo > 1) { const q = (lo + hi) >> 1; if (D[q] > d) hi = q; else lo = q; } const f = (d - D[lo]) / Math.max(1e-6, D[hi] - D[lo]); c.lerpVectors(P[lo], P[hi], f); u.lerpVectors(U[lo], U[hi], f);
      const a = Math.max(0, lo - 1), b = Math.min(M, hi + 1); t.copy(P[hi]).sub(P[a]).normalize(); t0.copy(P[b]).sub(P[lo]).normalize(); t.lerp(t0, f).normalize(); }
    u.addScaledVector(t, -u.dot(t)).normalize(); s.crossVectors(u, t); };
  g.userData = { head, eyes, mesh: m, get total() { return total; }, crawl(pts, at, { from = -1e9, tongue: out = 0, T = 0, fat } = {}) {
    const cv = new THREE.CatmullRomCurve3(pts.map((p) => V(p.slice(0, 3))), false, "centripetal"), q = pts.length - 1; total = 0;
    for (let i = 0; i <= M; i += 1) { const f = i / M; cv.getPoint(f, P[i]); const x = Math.min(q - 1e-6, f * q), a = Math.floor(x), e = x - a, A = pts[a], C = pts[a + 1]; U[i].set(mix(A[3] || 0, C[3] || 0, e), mix(A[4] ?? 1, C[4] ?? 1, e), mix(A[5] || 0, C[5] || 0, e)); if (i) total += P[i].distanceTo(P[i - 1]); D[i] = total; } if (typeof at === "function") at = at(total); // a function gets the length of today's path: no memory of the last picture
    for (let i = 0; i <= n; i += 1) {
      const d = at - B[i], hid = d < from; place(Math.max(d, from)); const f = fat ? fat(B[i]) : 1, a = hid ? 0 : hw[i] * f, b = hid ? 0 : hh[i] * f, sl = i && i < n ? (hw[i + 1] - hw[i - 1]) / (B[i + 1] - B[i - 1]) : i ? 0 : 3;
      for (let j = 0; j < S; j += 1) { const w0 = (j / sides) * Math.PI * 2, C0 = Math.cos(w0), S0 = Math.sin(w0), o = (i * S + j) * 3; pos[o] = c.x + s.x * C0 * a + u.x * S0 * b; pos[o + 1] = c.y + s.y * C0 * a + u.y * S0 * b; pos[o + 2] = c.z + s.z * C0 * a + u.z * S0 * b;
        nn.copy(s).multiplyScalar(C0 * hh[i]).addScaledVector(u, S0 * hw[i]).normalize().addScaledVector(t, clamp(sl, -3, 3)).normalize(); nor[o] = nn.x; nor[o + 1] = nn.y; nor[o + 2] = nn.z; }
    }
    geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true;
    const hd = at - 1.62 * r; head.visible = hd > from; if (head.visible) { place(hd); mx.makeBasis(s, u, t); head.position.copy(c); head.quaternion.setFromRotationMatrix(mx); }
    tongue.visible = out > 0.02; tongue.scale.set(1, 1, Math.max(0.02, out)); tongue.rotation.x = 0.14 * Math.sin(T * 26) * out; const bl = Math.sin(T * 1.9) > 0.985 ? 0.12 : 1; eyes.forEach((e) => { e.scale.y = bl; });
  } }; return g;
}

/** the little one: a line that wriggles, and on p from 0 to 1 straightens up and becomes </>. Origin in its middle, about 2.4 wide.
 *  A single stroke draws all three signs; the two short links between them get thinner until they're gone */
export function little({ r = 0.085, n = 220, sides = 10 } = {}) {
  const Z = [[-0.52, 0.46], [-1.08, 0], [-0.52, -0.46], [-0.24, -0.6], [0.24, 0.6], [0.52, 0.46], [1.08, 0], [0.52, -0.46]], len = [0]; for (let i = 1; i < Z.length; i += 1) len.push(len[i - 1] + Math.hypot(Z[i][0] - Z[i - 1][0], Z[i][1] - Z[i - 1][1])); const TL = len[len.length - 1], gaps = [[len[2], len[3]], [len[4], len[5]]];
  const code = (u) => { const d = u * TL; let i = 1; while (i < Z.length - 1 && d > len[i]) i += 1; const f = (d - len[i - 1]) / (len[i] - len[i - 1]); return [mix(Z[i - 1][0], Z[i][0], f), mix(Z[i - 1][1], Z[i][1], f)]; };
  const cap = (x) => Math.sqrt(clamp(1 - (1 - clamp(x / r)) ** 2)), wide = (u, p) => { const d = u * TL; let v = cap(Math.min(d, TL - d) + 0.004); gaps.forEach(([a, b]) => { const k = d < a ? cap(a - d) : d > b ? cap(d - b) : 0; v *= mix(1, k, seg(p, 0.55, 0.95)); }); return v * mix(mix(0.55, 1.12, seg(u, 0, 0.35)) * (u > 0.93 ? 1.12 : 1), 1.45, p); };
  const S = sides, pos = new Float32Array((n + 1) * S * 3), idx = []; for (let i = 0; i < n; i += 1) for (let j = 0; j < S; j += 1) { const a = i * S + j, b = i * S + ((j + 1) % S); idx.push(a, b, a + S, b, b + S, a + S); }
  const geo = new THREE.BufferGeometry(), mt = mat.brick({ side: THREE.DoubleSide }); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setIndex(idx); const m = new THREE.Mesh(geo, mt); m.frustumCulled = false;
  const eye = [-1, 1].map((q) => group(mesh(new THREE.SphereGeometry(0.05, 14, 10), mat.flat("#FFFFFF")), mesh(new THREE.SphereGeometry(0.028, 12, 8), mat.flat(PAL.black), { x: 0.012, z: 0.03 }))), tg = mesh(new THREE.PlaneGeometry(0.2, 0.03), mat.flat(PAL.black)), g = group(m, ...eye, tg), A = new THREE.Color("#A5443D"), C = new THREE.Color("#8E6DB5");
  g.userData = { pose(T, p, wild = 1) {
    const at = (u) => { const x = (u - 0.5) * 2.7, y = wild * 0.2 * Math.sin(u * 12 - T * 9) * (0.35 + 0.65 * Math.sin(Math.PI * clamp(u * 1.05))) + 0.22 * wild * seg(u, 0.78, 1, E.io2), c = code(u); return [mix(x, c[0], p), mix(y, c[1], p) + 0.35 * Math.sin(Math.PI * p) * (u - 0.5)]; };
    for (let i = 0; i <= n; i += 1) { const u = i / n, a = at(u), b = at(Math.max(0, u - 0.004)), c = at(Math.min(1, u + 0.004)); let dx = c[0] - b[0], dy = c[1] - b[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l; const R = r * wide(u, p); for (let j = 0; j < S; j += 1) { const w = (j / S) * Math.PI * 2, o = (i * S + j) * 3; pos[o] = a[0] - dy * Math.cos(w) * R; pos[o + 1] = a[1] + dx * Math.cos(w) * R; pos[o + 2] = Math.sin(w) * R; } }
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); mt.color.copy(A).lerp(C, seg(p, 0.3, 0.9));
    const h = at(0.965), h2 = at(1), hx = h2[0] - h[0], hy = h2[1] - h[1], hl = Math.hypot(hx, hy) || 1, k = 1 - seg(p, 0, 0.25); eye.forEach((e, i) => { e.visible = k > 0.01; e.position.set(h[0] - (hy / hl) * 0.055 * (i ? 1 : -1), h[1] + (hx / hl) * 0.055 * (i ? 1 : -1) + 0.02, 0.085); e.scale.setScalar(k); }); tg.visible = k > 0.5 && Math.sin(T * 14) > -0.2; tg.position.set(h2[0] + 0.1, h2[1] + 0.02, 0); tg.rotation.z = Math.atan2(hy, hx);
  } }; g.userData.pose(0, 0); return g;
}
