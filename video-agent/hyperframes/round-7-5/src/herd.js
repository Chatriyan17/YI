// How many rabbits move, for any film second and without a memory: where each one is born, how it flies, where it sits. Also how somebody claps.
import { THREE, PAL, E, seg, mix, clamp, hash, decal, print, pop, mat, mesh, group, rbox } from "./lib.js";
import { rabbits, earLag, P } from "./props.js";

/** places in a heap: hill(x, z) says how high it is there (below 0 = nobody). From the bottom upwards, so that it really piles up. s = their size */
export function slots(hill, [x0, x1, z0, z1], { s = 0.8, seed = 1, wide = 1.0 } = {}) {
  const L = [], w = wide * s, d = 0.92 * w; for (let j = 0; j < 9; j += 1) for (let r = 0, z = z0 + (j % 2) * d * 0.5; z <= z1; z += d, r += 1) for (let x = x0 + ((r + j) % 2) * w * 0.5; x <= x1; x += w) { const n = L.length + seed * 37 + j * 911, a = x + 0.24 * s * (hash(n) - 0.5), b = z + 0.24 * s * (hash(n + 0.3) - 0.5), y = j * 0.74 * s; if (hill(a, b) >= y + (j ? 0.45 * s : 0)) L.push({ x: a, y, z: b, j, yaw: (hash(n + 0.7) - 0.5) * 1.9, k: s * (0.9 + 0.2 * hash(n + 0.9)), o: j * 10 + hash(n + 0.1) * 6 }); }
  return L.sort((a, b) => a.o - b.o);
}
/** a flight from a over a peak down to b, starting at t0: { x, y, z, v (speed upwards), p } */
export function toss(T, t0, a, b, peak, dur = 0.95) {
  const t = clamp(T - t0, 0, dur), u = Math.sqrt(Math.max(0.01, peak - a[1])), w = Math.sqrt(Math.max(0.01, peak - b[1])), top = (dur * u) / (u + w), g = (peak - a[1]) / (top * top); return { x: mix(a[0], b[0], t / dur), y: peak - g * (t - top) ** 2, z: mix(a[2], b[2], t / dur), v: T > t0 && T < t0 + dur ? -2 * g * (t - top) : 0, p: t / dur };
}
/** how flat it gets when it lands at t1 */
export const land = (T, t1, amp = 0.3) => (T < t1 ? 0 : -amp * Math.exp(-8 * (T - t1)) * Math.cos(19 * (T - t1)));
/** no two hold their ears the same way: every third one has laid them back */
export const EARS = (i) => (i % 3 === 1 ? 1.15 : i % 3 === 2 ? 0.45 : 0) + 0.3 * hash(i + 7.7);
/** a small hop now and then, so that nobody sits quite still: [height, speed] */
export const fidget = (T, i, every = 2.6, h = 0.3) => { const e = every * (0.7 + 0.8 * hash(i + 3.3)), u = ((T + 9 * hash(i + 0.2)) % e) / 0.3; return u < 1 ? [4 * h * u * (1 - u), (4 * h * (1 - 2 * u)) / 0.3] : [0, 0]; };

/**
 * a heap of rabbits that come flying: herd(places, births, { from: [x, y, z], peak }). births[i] = when it leaves the hat (-99 = it already sits there).
 * sprout(i) = true: this one doesn't fly, it comes up out of the floor with all the others: run(T, { flood }) from about -3 to 0 (many in the air at once is too much flashing).
 * run(T, { sink, calm }) puts all of them where they belong. The mouth is wide: each one starts a little beside the last one.
 */
export function herd(places, births, { from, peak, dur = 0.95, spread = 0.9, grow = 0.14, glow = 0.09, sprout = () => false } = {}) {
  const g = rabbits(places.length), u = g.userData; u.skin.emissiveIntensity = glow; const B = typeof births === "function" ? places.map((_, i) => births(i)) : births;
  u.births = B; u.places = places; u.run = (T, { sink = 0, lift = 0, calm = 1, base = 0, flood = -99 } = {}) => {
    places.forEach((q, i) => { const t0 = B[i]; if (t0 === undefined || T < t0) { u.off(i); return; } if (sprout(i)) { if (flood > -9) { const [h, v] = flood < 0 ? [0, 0] : fidget(T, i, 4); u.put(i, q.x, base + q.y + flood + h * calm - sink, q.z, { s: q.k, yaw: q.yaw + 0.1 * Math.sin(T * 1.3 + i), ear: earLag(v * calm) + EARS(i) + 0.08 * Math.sin(T * 2.1 + i * 1.9), floor: q.j || flood < 0 ? null : base - sink }); } else u.off(i); return; } const pk = (typeof peak === "function" ? peak(i) : peak) + 0.8 * (hash(i + 5.1) - 0.5), a = [from[0] + spread * (hash(i + 1.7) - 0.5) * 2, from[1], from[2] + spread * (hash(i + 2.9) - 0.5)], D = dur * (0.92 + 0.16 * hash(i + 8.8));
      if (T < t0 + D) { const f = toss(T, t0, a, [q.x, base + q.y, q.z], pk, D); u.put(i, f.x, f.y - sink, f.z, { s: q.k * Math.max(0.05, seg(T, t0, t0 + grow, E.out2)), yaw: q.yaw + 2.2 * (1 - f.p) * (hash(i + 4) - 0.5), lean: clamp(-f.v * 0.05, -0.5, 0.55), ear: earLag(f.v), stretch: 0.012 * Math.abs(f.v), floor: base - sink }); return; }
      const [h, v] = fidget(T, i), l = land(T, t0 + D); u.put(i, q.x, base + q.y + h * calm + lift - sink, q.z, { s: q.k, yaw: q.yaw + 0.12 * Math.sin(T * 1.3 + i), ear: earLag(v * calm) + EARS(i) + 0.1 * Math.sin(T * 2.1 + i * 1.9) + 1.2 * Math.max(0, -l), stretch: l, floor: q.j ? null : base - sink }); });
    u.done();
  }; return g;
}

/** the robot claps at each of these moments: its hands meet right on the beat. high = how far up it holds them */
export function clapping(robot, T, beats, { high = 1.55, rest = 0.2 } = {}) {
  const near = beats.reduce((c, b) => Math.max(c, T < b ? seg(T, b - 0.13, b, E.in2) : 1 - seg(T, b + 0.07, b + 0.2, E.io2)), 0), on = Math.max(0, ...beats.map((b) => seg(T, b - 0.42, b - 0.16, E.io2) * (1 - seg(T, b + 0.3, b + 0.6, E.io2))));
  robot.userData.hand.forEach((a, i) => { const s = i ? 1 : -1; a.rotation.order = "YXZ"; a.rotation.set(-high * on, on * s * mix(0.42, -0.72, near), s * rest * (1 - on)); }); return { on, near };
}
/** CLAP, in the air next to the hands. run(T, beats, [x, y, z]) */
export function clapWord(size = 1) {
  const g = decal(3.0, 2.0, (x, w, h) => { x.translate(w / 2, h / 2); x.lineCap = "round"; for (let i = 0; i < 9; i += 1) { const a = Math.PI * (1.04 + 0.115 * i) , c = Math.cos(a), s = Math.sin(a); x.lineWidth = 0.17; x.strokeStyle = "#fff"; x.beginPath(); x.moveTo(c * 1.12, 0.25 + s * 0.72); x.lineTo(c * 1.36, 0.25 + s * 1.02); x.stroke(); x.lineWidth = 0.085; x.strokeStyle = PAL.black; x.stroke(); } print(x, "CLAP", 0, 0.42, 0.56, { set: "head", color: "#fff", stroke: 0.2 }); print(x, "CLAP", 0, 0.42, 0.56, { set: "head", color: PAL.black }); }, { ppu: 180, fog: false });
  g.renderOrder = 12; g.material.depthTest = false; g.userData.run = (T, beats, at, cam) => { const b = [...beats].reverse().find((t) => T >= t - 0.02); const k = b === undefined ? 0 : pop(T, b - 0.02, b + 0.34, 0.14); g.visible = k > 0; if (!g.visible) return; g.position.set(...at); g.quaternion.copy(cam.quaternion); g.rotateZ(0.14 * (beats.indexOf(b) % 2 ? -1 : 1)); g.scale.setScalar(Math.max(0.01, size * k)); }; return g;
}
