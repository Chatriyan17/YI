// The avalanche, worked out once when the film loads: thirty-nine round heavy things roll down a garden path, through a door and into a heap.
// (Number 40 comes later, on your head.) No chance and no clock in it, so every film second always shows the same picture. Everything in units from the middle of the set.
// Origin of the numbers: x to the right, y up, z to the lens. The wall with the door stands at z = WALL, the path rises behind it.
export const N = 39, WALL = -1.7, GAP = 1.95, DT = 1 / 60;
const h1 = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
/** the garden path behind the door */
export const path = (z) => { const u = -2.6 - z; return u <= 0 ? 0 : u < 1.2 ? 0.3 * u * u : 0.432 + 0.72 * (u - 1.2); };
/** how large each one is */
export const R = Array.from({ length: N }, (_, i) => 0.47 + 0.13 * h1(i * 3 + 1));
export const ROBOT = [-2.6, 0.35, 0.78], HEAP = [0.35, 1.5], PC = { from: 7.2, to: 2.35, z: 1.75, r: 1.2 };
/** seconds of the calculation: rolling in and coming to rest, then Old Computer pushes in from the right */
export const LAND = 5.2, PUSH = 1.4, STEPS = Math.round((LAND + PUSH) / DT);
/** where Old Computer is, s seconds after it started */
export const pcX = (s) => { const p = Math.min(1, Math.max(0, s / 0.75)); return PC.from + (PC.to - PC.from) * (1 - (1 - p) ** 3); };

let done;
export function avalanche() {
  if (done) return done;
  const P = [], V = [], Q = [], SUB = 6, h = DT / SUB, G = 13, free = [];
  // where they lie before: three on the doorstep, the others up the path in rows of three
  for (let i = 0; i < N; i += 1) {
    const n = i - 3, high = n % 6 > 2 ? 1 : 0, row = Math.floor(n / 6), z = i < 3 ? [-0.7, -1.75, -2.6][i] : -3.7 - row * 1.16 - high * 0.55 - 0.45 * (h1(i + 50) - 0.5), x = i < 3 ? [0.75, -0.35, 1.05][i] : ((n % 3) - 1) * 1.14 + 0.5 * (h1(i + 70) - 0.5) + (high ? 0.3 : 0);
    P.push([x, path(z) + R[i] * 1.05 + high * 0.98, z]); V.push([0, 0, 0]); const a = h1(i + 9) * 6.28, b = (h1(i + 31) - 0.5) * 1.5, ca = Math.cos(a / 2), sa = Math.sin(a / 2), cb = Math.cos(b / 2), sb = Math.sin(b / 2); Q.push([ca * sb, sa * cb, -sa * sb, ca * cb]); free.push(i < 3 ? -1 : 0.05 + row * 0.1);
  }
  const pos = new Float32Array((STEPS + 1) * N * 3), rot = new Float32Array((STEPS + 1) * N * 4), save = (k) => { for (let i = 0; i < N; i += 1) { pos.set(P[i], (k * N + i) * 3); rot.set(Q[i], (k * N + i) * 4); } }; save(0);
  for (let k = 1; k <= STEPS; k += 1) {
    const s = k * DT, push = s - LAND, back = -10 + 10.0 * Math.min(1, Math.max(0, (s - 0.4) / 2.5)) ** 0.8 * 0.93, calm = s < 3.4 ? 0.3 : s < LAND ? 0.3 + 5 * (s - 3.4) : 3.5;
    for (let u = 0; u < SUB; u += 1) {
      const O = P.map((p) => [...p]);
      for (let i = 0; i < N; i += 1) {
        if (s < free[i]) continue; const p = P[i], v = V[i]; v[1] -= G * h;
        if (p[2] > WALL) { const dx = HEAP[0] - p[0], dz = HEAP[1] - p[2], d = Math.hypot(dx, dz) || 1, pull = d > 1.0 ? 15 * (d - 1.0) : 0; v[0] += (dx / d) * pull * h; v[2] += (dz / d) * pull * h; } else v[2] += 5 * h;
        const c = Math.exp(-calm * h); v[0] *= c; v[2] *= c; const sp = Math.hypot(v[0], v[2]), top = 6.6; if (sp > top) { v[0] *= top / sp; v[2] *= top / sp; }
        for (let a = 0; a < 3; a += 1) p[a] += v[a] * h;
      }
      const rub = (i, j, n, depth) => { // friction: what lies on something doesn't slide off
        const a = P[i], oa = O[i], b = j < 0 ? null : P[j], ob = j < 0 ? null : O[j], d = [0, 1, 2].map((q) => a[q] - oa[q] - (b ? b[q] - ob[q] : 0)), dn = d[0] * n[0] + d[1] * n[1] + d[2] * n[2], t = d.map((x, q) => x - dn * n[q]), l = Math.hypot(...t); if (l < 1e-9) return; const mu = b ? (s < 2.0 ? 0.1 : 0.5) : 0.03, f = Math.min(1, (mu * depth) / l) * (b ? 0.5 : 1); for (let q = 0; q < 3; q += 1) { a[q] -= t[q] * f; if (b) b[q] += t[q] * f; }
      };
      for (let it = 0; it < 3; it += 1) {
        for (let i = 0; i < N; i += 1) for (let j = i + 1; j < N; j += 1) {
          const a = P[i], b = P[j], m = R[i] + R[j], dx = a[0] - b[0]; if (dx > m || dx < -m) continue; const dy = a[1] - b[1], dz = a[2] - b[2], d2 = dx * dx + dy * dy + dz * dz; if (d2 >= m * m) continue;
          const d = Math.sqrt(d2) || 1e-6, o = m - d, n = [dx / d, dy / d, dz / d], fi = s >= free[i], fj = s >= free[j], w = fi && fj ? 0.5 : 1; for (let q = 0; q < 3; q += 1) { if (fi) a[q] += n[q] * o * w; if (fj) b[q] -= n[q] * o * w; } if (fi && fj) rub(i, j, n, o);
        }
        for (let i = 0; i < N; i += 1) {
          if (s < free[i]) continue; const p = P[i], r = R[i]; if (p[2] < back) p[2] = back; const y = path(p[2]); if (p[1] < y + r) { const o = y + r - p[1]; p[1] = y + r; rub(i, -1, [0, 1, 0], o); }
          if (p[2] < WALL + 0.2 + r && p[2] > WALL - 1.2) { const lim = GAP - r; if (Math.abs(p[0]) > lim && p[2] < WALL + 0.2) p[0] = Math.sign(p[0]) * lim; else if (Math.abs(p[0]) > GAP) p[2] = WALL + 0.2 + r; }
          if (p[2] < WALL && Math.abs(p[0]) > 1.75 - r * 0.2) p[0] = Math.sign(p[0]) * (1.75 - r * 0.2);
          if (p[2] > 3.7 - r) p[2] = 3.7 - r; const side = 2.75 - r; if (p[2] > WALL && Math.abs(p[0] - HEAP[0]) > side) p[0] = HEAP[0] + Math.sign(p[0] - HEAP[0]) * side;
          const hit = (cx, cz, cr) => { const dx = p[0] - cx, dz = p[2] - cz, d = Math.hypot(dx, dz) || 1e-6, o = cr + r - d; if (o > 0 && p[1] < 2.6) { p[0] += (dx / d) * o; p[2] += (dz / d) * o; } }; hit(...ROBOT); if (push > 0) hit(pcX(push), PC.z, PC.r);
        }
      }
      for (let i = 0; i < N; i += 1) {
        const p = P[i], o = O[i], v = V[i]; for (let q = 0; q < 3; q += 1) v[q] = (p[q] - o[q]) / h; if (v[1] > 2) v[1] = 2; const vl = Math.hypot(...v); if (vl > 7) for (let q = 0; q < 3; q += 1) v[q] *= 7 / vl;
        const dx = p[0] - o[0], dz = p[2] - o[2], d = Math.hypot(dx, dz); if (d < 2e-5) continue; const a = (d / R[i]) * 0.5, sn = Math.sin(a) / d, w = Math.cos(a), x = dz * sn, z = -dx * sn, q = Q[i]; // it rolls the way it goes
        const n = [w * q[0] + x * q[3] - z * q[1], w * q[1] + z * q[0] - x * q[2], w * q[2] + z * q[3] + x * q[1], w * q[3] - x * q[0] - z * q[2]], l = Math.hypot(...n); Q[i] = n.map((c) => c / l);
      }
    }
    save(k);
  }
  /** how high the heap is under a point, at step k: something of radius r would rest there */
  const top = (k, x, z, r = 0.25) => { let y = 0; for (let i = 0; i < N; i += 1) { const o = (k * N + i) * 3, dx = pos[o] - x, dz = pos[o + 2] - z, m = R[i] + r, d = dx * dx + dz * dz; if (d < m * m) y = Math.max(y, pos[o + 1] + Math.sqrt(m * m - d) - r); } return y; };
  return (done = { pos, rot, top });
}
