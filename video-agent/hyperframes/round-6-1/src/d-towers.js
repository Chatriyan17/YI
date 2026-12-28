// The star: three towers, side by side. Their fronts fall over at once, one question runs down through the same four rooms in each,
// and at the end one of them loses its memory. One set from the host's name to "What movie?", and the camera goes down storey by storey.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, jumps, shock, burst, arc, size, clamp, kf, ring as wobble } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { loud } from "./voice.js";
import { CUE } from "./script.js";

const X = 80, Z = -82, { H, ROOF, FLOOR, TX } = P, RY = ROOF + 0.09, { ask: Q, rows: R, run: U, mem: M, out: V, draw: B, hole: K } = CUE;
/** a view: x and y inside the set; what stands at x lands a little left of the middle, clear of the phone's buttons */
const v = (x, y, d, yaw = 0, pitch = 0.08, roll = 0) => ({ look: [X + x + 0.024 * d, y, Z], d, yaw, pitch, roll });
export function towers(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), IN = Q.IN, OUT = K.OUT;
  const tw = [0, 1, 2].map((i) => add(P.tower(i))), sh = add(O.blob(11, 5, 0.4)), planks = P.NAMES.map((n) => add(P.nameplank(n))), balls = [0, 1, 2].map(() => add(P.question())), bs = balls.map(() => add(O.blob(2.6, 1.3, 0.4))), notes = [0, 1, 2].map(() => add(P.note()));
  const heads = [add(P.brain()), add(O.computer({ yes: ["9:30."] })), add(O.chatgpt())], KS = [1.0, 0.58, 0.58], you = add(O.cursor()), ysh = add(O.blob(1.1, 0.55, 0.4)), corn = add(P.popcorn(30)), board = add(O.scoreboard([8, 8], [8, 8], { legs: 2.6 })), dust = [0, 1, 2].map((i) => add(burst(9, 40 + i, { size: 0.15, speed: 7, up: 2, colors: [PAL.white, "#D9C8B4"] }))), wave = add(shock(PAL.white)), pops = [0, 1, 2].map(() => add(shock(PAL.white, { flat: false, w: 0.06 })));
  const lift = add(P.lift(3.0)), lift2 = add(P.lift(2.9)), coin = add(O.coin()), kb = add(O.keyboard()), drawer = tw[2].userData.drawer, empty = add(P.solidBubble(2.5, 1.5, undefined, 0.34)), q2 = add(P.question());
  tw.forEach((t, i) => { t.position.set(X + TX(i), 0, Z); }); sh.position.set(X, 0.012, Z + 0.4); sh.material.polygonOffset = false; /* or it shines through the floor of the bottom rooms */
  const rooms = tw.map((t) => t.userData.rooms), local = (i, r, p) => [X + TX(i) + p[0], FLOOR(r) + p[1], Z + p[2]], REST = [0, 1, 2].map((i) => rooms[i][0].things.userData.rest), LIE = 0.24; // the fronts lie on the floor, this thick
  // ---------------------------------------------------------------- where ball i is: { p, s = size, k = which print, rot }
  const HIT = Q.BALLS, seatOf = (i) => [X + TX(i) * 0.95, LIE + 0.96, Z + 3.7], up = (i) => [Q.THROW + 0.09 * i, U.IN + 0.05 * i], r0 = 0.42, W0 = [0, 0.86, 0.05], M0 = [-0.62, 0.32, 0.62];
  function where(i, T) {
    const [t0, t1] = up(i), st = 0.05 * i, w = U.WORK + 0.12 + st, m = U.DROP + 0.14 + st, f = U.FALL + st, pop0 = V.POP[i];
    if (T < HIT[i] - 0.3) return null;
    if (T < t0) { const x = T - HIT[i], y = x < 0 ? 8 * (1 - ((x + 0.3) / 0.3) ** 2) : 0.55 * Math.abs(Math.sin(Math.min(Math.PI, x * 8.5))) * Math.exp(-2 * x), a = seatOf(i), dip = -0.12 * seg(T, t0 - 0.16, t0, E.out2); return { p: [a[0], a[1] + y + dip, a[2]], s: 0.96, k: "ask", sq: x > 0 ? -0.16 * Math.exp(-9 * x) * Math.cos(22 * x) + dip * 0.7 : 0.06, r: 0.03 * Math.sin(T * 3 + i) }; }
    if (T < t1) { const p = seg(T, t0, t1), a = seatOf(i), b = local(i, 0, REST[i]); return { p: arc(p, a, b, 2.4), s: mix(0.96, r0, E.io2(p)), k: "q", r: -Math.PI * 2 * E.io2(p), sq: 0.1 * Math.sin(Math.PI * p) }; }
    const rest = local(i, 0, REST[i]), hole = local(i, 0, rooms[i][0].things.userData.hole);
    if (T < U.PRESS + st + 0.3) { const p = seg(T, U.PRESS + st, U.PRESS + st + 0.2, E.in2), x = T - t1; return { p: [mix(rest[0], hole[0], p), mix(rest[1], hole[1], p) + 0.1 * Math.exp(-5 * x) * Math.abs(Math.sin(12 * x)), mix(rest[2], hole[2], p)], s: r0 * mix(1, i === 1 ? 0.9 : 0.35, p) * (p < 1 || i === 1 ? 1 : 0), k: "q", r: 0.1 * Math.sin(T * 4), sq: -0.15 * Math.exp(-9 * x) * Math.cos(20 * x), hide: i !== 1 && p >= 1 }; }
    if (T < w) { const p = seg(T, w - 0.24, w, E.in2), a = local(i, 0, [0, 0.0, 0.35]), b = local(i, 1, [W0[0], W0[1] + 0.52, W0[2]]); return { p: [a[0], mix(a[1], b[1], p), mix(a[2], b[2], p)], s: 0.36, k: "q", r: 0, sq: 0.1, hide: T < w - 0.24 }; }
    if (T < m - 0.26) { const a = Math.PI / 2 - turn(T), q = local(i, 1, W0); return { p: [q[0] + 0.52 * Math.cos(a), q[1] + 0.52 * Math.sin(a) + 0.03 * Math.exp(-6 * (T - w)), q[2]], s: 0.36, k: "q", r: 0 }; }
    const rst = local(i, 2, M0), tk = U.TAKE[i];
    if (T < m) { const p = seg(T, m - 0.26, m, E.in2), a = local(i, 1, [W0[0], W0[1] + 0.52, W0[2]]); return { p: [mix(a[0], rst[0], p), mix(a[1], rst[1], p), mix(a[2], rst[2], p)], s: mix(0.36, 0.32, p), k: "q", r: Math.PI * 2 * p, sq: 0.1 }; }
    if (T < f + 0.1) { const x = T - m, got = T > tk, j = jolt(T, tk, 0.28, 0.36), g = got ? 0.32 * (1 + 0.18 * seg(T, tk, tk + 0.12) + 0.25 * Math.exp(-8 * (T - tk)) * Math.sin(20 * (T - tk))) : 0.32, p = seg(T, f - 0.12, f + 0.1, E.in2); return { p: [mix(rst[0], X + TX(i), p), rst[1] + (g - 0.32) + j + 0.16 * Math.exp(-5 * x) * Math.abs(Math.sin(11 * x)) - 1.1 * p, rst[2] - 0.3 * p], s: g, k: got ? "t" : "q", r: 0.07 * Math.sin(T * 4 + i), sq: -0.14 * Math.exp(-9 * x) * Math.cos(20 * x) }; }
    if (T < pop0) return null;
    const a = local(i, 3, rooms[i][3].things.userData.hole), b = [X + TX(i) * 0.95, LIE + 0.68, Z + 3.7], p = seg(T, pop0, pop0 + 0.42), x = T - pop0 - 0.42; // out it comes
    if (T > B.IN) { const u = seg(T, B.IN + 0.03 * i, B.IN + 0.45 + 0.03 * i), c = local(i, 3, [0.62, 0.36, 0.72]); return { p: arc(u, b, c, 0.9), s: mix(0.68, 0.34, u), k: "t", r: 0, sq: 0 }; } // back into the room, so all twelve can be seen
    return { p: p < 1 ? arc(p, a, b, 1.1) : [b[0], b[1] + jolt(T, pop0 + 0.42, 0.45, 0.32) + jolt(T, pop0 + 0.74, 0.16, 0.22), b[2]], s: mix(0.35, 0.68, E.out2(p)), k: "t", r: p < 1 ? Math.PI * 2 * (p - 1) : 0.05 * Math.sin(T * 3 + i), sq: p < 1 ? 0.12 : -0.16 * Math.exp(-9 * x) * Math.cos(21 * x) };
  }
  const T0 = U.WHEEL - 0.05, T1 = U.DROP - 0.16, turn = (T) => Math.PI * 2 * seg(T, T0, T1, E.io2); // exactly once round
  // ChatGPT again, without its memory: the ball falls from the first room to the last and finds nothing on the way
  function second(T) {
    if (T < K.KB + 0.3) return null; const hand = [X + 0.35, FLOOR(0) + 1.36, Z + 3.0], rest = local(2, 0, REST[2]), hole = local(2, 0, rooms[2][0].things.userData.hole);
    if (T < K.THROW) return { p: [hand[0], hand[1] + 0.12 * Math.abs(Math.sin((T - K.KB) * 6)), hand[2]], s: 0.46 * pop(T, K.KB + 0.36), r: 0 };
    if (T < K.IN) { const p = seg(T, K.THROW, K.IN); return { p: arc(p, hand, rest, 0.5), s: mix(0.46, r0, p), r: -Math.PI * 2 * p }; }
    const wk = local(2, 1, [0, W0[1] + 0.52, W0[2]]);
    if (T < K.IN + 0.2) { const p = seg(T, K.IN + 0.06, K.IN + 0.2, E.in2); return { p: [mix(rest[0], hole[0], p), rest[1], mix(rest[2], hole[2], p)], s: r0 * mix(1, 0.4, p), r: 0 }; }
    if (T < K.WORK) { const p = seg(T, K.IN + 0.2, K.WORK, E.in2); return { p: [wk[0], mix(FLOOR(0), wk[1], p), wk[2]], s: 0.36, r: 0 }; }
    if (T < K.GONE - 0.05) { const a = Math.PI / 2 - Math.PI * 2 * seg(T, K.WORK, K.GONE - 0.05, E.sine), q = local(2, 1, W0); return { p: [q[0] + 0.52 * Math.cos(a), q[1] + 0.52 * Math.sin(a), q[2]], s: 0.36, r: 0 }; }
    if (T < K.LAND) { const p = seg(T, K.GONE - 0.05, K.LAND, (q) => q ** 1.7), b = local(2, 3, [0, 0.4, 0.3]); return { p: [b[0] + 0.12 * Math.sin(p * 5), mix(wk[1], b[1], p), mix(wk[2], b[2], p)], s: 0.36, r: Math.PI * 2 * p, sq: 0.14 * p }; }
    const x = T - K.LAND, o = seg(T, K.WHAT - 0.14, K.WHAT); return { p: [...local(2, 3, [0, 0.36 + 0.3 * Math.exp(-4 * x) * Math.abs(Math.sin(11 * x)), 0.3])], s: 0.36 * (1 - o), r: 0, sq: -0.15 * Math.exp(-9 * x) * Math.cos(20 * x) };
  }
  const gx = TX(2);
  // The towers are full of stripes: rushing past them would flash. So while the camera travels from floor to floor they stand in a sandy mist,
  // and only the ones on the move (the balls, the host, Keyboard) stay clear. [mist comes, thick, still thick, gone, how thick]
  const MIST = [[Q.THROW - 0.1, U.IN - 0.35, U.IN + 0.4, U.IN + 0.85, 0.85], [U.FALL - 0.3, U.FALL + 0.02, U.FALL + 0.8, U.FALL + 1.2, 0.86], [B.BOARD - 0.7, B.BOARD - 0.3, B.BOARD + 0.3, B.BOARD + 0.65, 0.8], [K.COIN - 0.32, K.COIN + 0.02, K.PULL - 0.2, K.PULL + 0.2, 0.87], [K.KB - 0.28, K.KB + 0.08, K.KB + 0.85, K.KB + 1.25, 0.87], [K.THROW - 0.05, K.THROW + 0.25, K.THROW + 0.6, K.THROW + 0.9, 0.8], [K.LAND + 0.05, K.LAND + 0.3, K.WHAT + 0.3, K.WHAT + 0.7, 0.75]];
  const mist = (T) => Math.max(0, ...MIST.map(([a, b, c, d, q]) => q * seg(T, a, b, E.sine) * (1 - seg(T, c, d, E.sine)))), clear = (T) => { const q = mist(T); let x = q; for (let i = 0; i < 6; i += 1) x -= (x * x * (3 - 2 * x) - q) / Math.max(0.2, 6 * x * (1 - x)); const n = cam.position.z - Z - 400 * x; [scene.fog.near, scene.fog.far] = q > 0.05 ? [n, n + 400] : [48, 120]; };
  [...balls, q2, you, kb, empty].forEach((o) => o.traverse((m) => m.material && [m.material].flat().forEach((k) => { k.fog = false; })));
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[Q.SLAM, 0.9], ...HIT.map((t) => [t, 0.2]), ...R.NAME.map((t) => [t, 0.28]), [B.DRAW, 0.45], [K.OFF + 0.45, 0.35]], quick: [[Q.SLAM - 0.3, Q.SLAM + 0.05, 4]],
    views: [[IN + 0.42, v(0, 2.7, 40, -0.12, 0.05), E.io4], [Q.OPEN + 0.1, v(0, 3.0, 42, -0.04, 0.05), E.sine], [Q.SLAM + 0.05, v(0, 3.4, 47, 0.02, 0.09), E.io2], [HIT[0] - 0.15, v(0, 3.4, 46, 0.04, 0.1), E.sine], [HIT[1] + 0.1, v(0, 2.5, 38.5, 0.03, 0.1), E.io3], [Q.THROW - 0.25, v(0, 2.45, 37, -0.03, 0.1), E.sine],
      [U.IN + 0.85, v(0, FLOOR(0) + 1.55, 39.5, 0, 0.05), E.io2], [U.PRESS + 0.35, v(0, FLOOR(0) + 1.5, 38.5, 0.04, 0.06), E.sine], [U.WORK + 0.4, v(0, FLOOR(1) + 0.9, 38, 0.02, 0.06), E.io3], [U.DROP - 0.12, v(0, FLOOR(1) + 0.9, 36.5, -0.04, 0.06), E.sine], [U.DROP + 0.45, v(0, FLOOR(2) + 0.9, 38, -0.02, 0.06), E.io3], [M.SEE[0] - 0.32, v(0, FLOOR(2) + 0.9, 37, 0.02, 0.06), E.sine],
      ...[0, 1, 2].flatMap((i) => [[M.SEE[i] + 0.1, v(TX(i), FLOOR(2) + 0.98, 22.5, 0.1 - 0.06 * i, 0.06), E.io3], [i < 2 ? M.SEE[i + 1] - 0.26 : U.FALL - 0.2, v(TX(i), FLOOR(2) + 1.0, 21, -0.04 + 0.02 * i, 0.06), E.sine]]),
      [U.FALL + 1.2, v(0, 1.95, 40, 0, 0.16), E.io2], [V.CORN - 0.1, v(0, 1.85, 38, 0.05, 0.16), E.sine], [B.IN - 0.05, v(0, 1.9, 39, 0.0, 0.16), E.io2], [B.IN + 0.68, v(-0.7, 4.35, 59.5, -0.05, 0.03), E.io3], [B.BOARD - 0.75, v(-0.7, 4.35, 58, 0.03, 0.03), E.sine],
      [B.BOARD + 0.68, v(0, ROOF + 2.75, 45, 0.03, -0.02), E.io2], [K.UP - 0.45, v(0, ROOF + 2.75, 43.5, -0.03, -0.02), E.sine], [K.UP - 0.02, v(1.6, ROOF + 0.9, 32, -0.08, -0.04), E.io3], [K.COIN - 0.2, v(1.7, ROOF + 1.0, 30.5, -0.04, -0.04), E.sine], [K.PULL + 0.15, v(gx - 0.9, FLOOR(2) + 0.9, 32, 0.3, 0.1), E.io2], [K.OFF, v(gx - 0.8, FLOOR(2) + 0.75, 30.5, 0.42, 0.12), E.sine], [K.KB - 0.15, v(gx - 0.8, FLOOR(2) + 0.6, 31, 0.34, 0.1), E.io2],
      [K.KB + 1.2, v(1.1, FLOOR(0) + 1.95, 34.5, 0.05, 0.04), E.io2], [K.THROW - 0.05, v(1.2, FLOOR(0) + 1.9, 34.5, 0.03, 0.04), E.sine], [K.WORK + 0.1, v(0.7, 4.3, 53, 0.0, 0.04), E.io2], [K.LAND + 0.02, v(0.8, 4.2, 52, -0.01, 0.05), E.sine], [K.WHAT + 0.75, v(1.45, 1.95, 31, -0.02, 0.1), E.io2], [OUT, v(1.5, 1.9, 29, 0.05, 0.1), E.sine]],
    update(T) {
      const go = 14 * seg(T, OUT - 0.1, OUT + 0.26, E.in3), late = T > B.IN; root.position.y = -go; clear(T);
      // ---- the fronts: one breath, then all three fall over at once
      const lean = 0.012 * Math.sin(Math.PI * seg(T, Q.OPEN - 0.25, Q.OPEN)), op = seg(T, Q.OPEN, Q.SLAM, (q) => q ** 2.6);
      tw.forEach((t, i) => { t.userData.open(Math.max(0, op - lean), T, Q.SLAM); t.rotation.z = wobble(T, Q.SLAM, 0.008, 3, 5); const alone = T > K.COIN + 0.5; t.userData.front.visible = true; t.visible = i === 2 || !(alone && T > OUT); });
      dust.forEach((d, i) => d.userData.run(T, Q.SLAM, [X + TX(i) * 1.5, 0.3, Z + 7])); wave.position.set(X, 0.3, Z + 5); wave.userData.run(T, Q.SLAM, { from: 2, to: 12, dur: 0.7 });
      // ---- what goes on in the rooms
      const press = seg(T, U.PRESS, U.PRESS + 0.1) * (1 - seg(T, U.PRESS + 0.3, U.PRESS + 0.5)), press2 = seg(T, K.IN + 0.05, K.IN + 0.14) * (1 - seg(T, K.IN + 0.3, K.IN + 0.45)), in1 = Math.exp(-7 * Math.max(0, T - U.IN)) * (T > U.IN ? 1 : 0), idle = (T - Q.SLAM) * 0.22, who = ["brain", "pc", "gpt"], isOpen = T > Q.OPEN;
      rooms.flat().forEach((r) => { r.o.visible = isOpen; });
      if (isOpen) tw.forEach((t, i) => { const rm = rooms[i], say = loud(who[i], T), inOut = T > U.FALL && T < K.UP - 0.3 || T > K.GONE, sm = T < U.FALL ? say : 0;
        rm[0].run(T, { in: in1, press: i === 2 ? Math.max(press, press2) : press }); rm[1].run(T, { turn: turn(T) * 1 + idle + (i === 2 ? Math.PI * 2 * seg(T, K.WORK, K.GONE - 0.05, E.sine) : 0) });
        rm[2].run(T, { say: sm, took: T > U.TAKE[i] - 0.16, open: seg(T, M.SEE[i] - 0.12, M.SEE[i] + 0.22, E.back(1.4)) }); const pd = T - V.POP[i]; rm[3].run(T, { out: seg(T, Q.SLAM, Q.SLAM + 0.25, E.back(2)), say: inOut ? say : 0, pop: pd > 0 ? Math.exp(-6 * pd) : 0, done: pd > 0 && T < K.OFF, there: i === 2 ? 1 - seg(T, K.WHAT - 0.16, K.WHAT - 0.04) : 1 }); });
      notes.forEach((n, i) => { const t = U.TAKE[i], p = seg(T, t - 0.16, t + 0.02, E.io2), a = local(i, 2, rooms[i][2].things.userData.from), b = local(i, 2, M0); n.visible = p > 0 && p < 1; n.position.set(...arc(p, a, b, 0.35)); n.scale.setScalar(mix(1, 0.6, p)); });
      // ---- the balls
      balls.forEach((b, i) => { const w = where(i, T); b.visible = !!w && !w.hide && T < K.COIN + 0.4; bs[i].visible = b.visible && w.p[2] > Z + 2.6 && w.p[1] < 5; if (!b.visible) return; b.userData.show(w.k); b.position.set(...w.p); const q = w.sq || 0; b.scale.set(w.s * (1 - q / 2), w.s * (1 + q), w.s * (1 - q / 2)); b.rotation.set(w.r, 0, w.k === "q" ? 0 : 0.04 * Math.sin(T * 2.2 + i)); bs[i].position.set(w.p[0], LIE, w.p[2] + 0.1); bs[i].userData.lift(w.p[1] - 1.1); bs[i].scale.multiplyScalar(w.s); });
      const s2 = second(T); q2.visible = !!s2 && s2.s > 0.01; if (q2.visible) { q2.position.set(...s2.p); const q = s2.sq || 0; q2.scale.set(s2.s * (1 - q / 2), s2.s * (1 + q), s2.s * (1 - q / 2)); q2.rotation.x = s2.r; }
      pops.forEach((r, i) => { const a = local(i, 3, [0, 0.95, 0.4]); r.position.set(...a); r.userData.run(T, V.POP[i], { from: 0.4, to: 1.5, dur: 0.4 }); });
      corn.userData.run(T, V.CORN, local(2, 3, [0, 1.1, 0]), LIE + 0.08); if (T > K.KB) corn.visible = false;
      // ---- the names of the rows
      planks.forEach((n, r) => { const t = R.NAME[r], p = seg(T, t - 0.2, t, E.in2); n.visible = p > 0; const lit = seg(T, B.LIT[r] - 0.03, B.LIT[r] + 0.06) * (1 - seg(T, r < 3 ? B.LIT[r + 1] - 0.03 : B.SAME - 0.1, r < 3 ? B.LIT[r + 1] + 0.12 : B.SAME + 0.05)) + seg(T, B.SAME, B.SAME + 0.1) * (1 - seg(T, B.BOARD, B.BOARD + 0.3)), fresh = seg(T, t - 0.02, t + 0.02) * (1 - seg(T, t + 0.9, t + 1.3)), again = r === 0 ? seg(T, K.IN - 0.02, K.IN + 0.04) * (1 - seg(T, K.WORK, K.WORK + 0.1)) : r === 1 ? seg(T, K.WORK - 0.02, K.WORK + 0.04) * (1 - seg(T, K.GONE, K.GONE + 0.1)) : 0, x = T - t, hit = x > 0 ? 0.1 * Math.exp(-9 * x) * Math.cos(24 * x) : 0, up = jolt(T, B.LIT[r], 0.16, 0.3) + jolt(T, B.SAME, 0.12, 0.3);
        n.position.set(X, FLOOR(r) + H - 0.48 + up, Z + 1.16 + 5 * (1 - p)); n.scale.set(1 + 0.3 * (1 - p) + hit * 0.4, 1 + hit, 1); n.rotation.z = wobble(T, t, 0.012, 4, 8); if (r === 2) n.rotation.x = Math.PI * (seg(T, M.SEE[0] - 0.34, M.SEE[0] + 0.02, E.io2) + seg(T, U.FALL - 0.08, U.FALL + 0.3, E.io2)); n.userData.light(Math.max(lit, fresh, again)); });
      // ---- the heads on the roofs
      const st = seg(T, K.UP - 0.08, K.UP + 0.16, E.back(2.4)) * (1 - seg(T, K.PULL - 0.1, K.PULL + 0.12)), sad = seg(T, K.OFF, K.OFF + 0.3);
      heads.forEach((h, i) => { h.position.set(X + TX(i), RY + jolt(T, Q.SLAM + 0.04 * i, 0.4) + jolt(T, B.DRAW + 0.05 * i, 0.55, 0.38) + jolt(T, B.DRAW + 0.45 + 0.05 * i, 0.25, 0.3) + (i === 2 ? jolt(T, K.PULL + 0.05, 0.4, 0.3) : 0), Z); const k = KS[i], s = i === 2 ? 0.42 * st - 0.1 * sad : 0; h.scale.set(k * (1 - 0.12 * s), k * (1 + s), k); h.rotation.set(0, (i - 1) * -0.12 + 0.08 * Math.sin(T * 1.7 + i), 0.035 * Math.sin(T * 2.5 + i) + (i < 2 ? 0.1 * st * (i === 0 ? 1 : 1) : 0)); if (T > B.IN || T < U.IN) h.userData.talk(T, T > B.IN ? 1 : 0); }); heads[2].userData.turn(T, [Q.SLAM + 0.2, B.DRAW, B.DRAW + 0.45, K.UP - 0.05, K.UP + 0.3]);
      const bi = seg(T, B.BOARD + 0.05, B.BOARD + 0.55, E.back(1.2)) * (1 - seg(T, K.UP - 0.5, K.UP - 0.15, E.in2)); board.visible = bi > 0.002; board.position.set(X, mix(ROOF - 7, ROOF - 0.2, bi), Z - 1.9); board.scale.setScalar(0.94); board.userData.flip(T, B.DRAW); board.rotation.z = wobble(T, B.DRAW, 0.02, 3, 5);
      // ---- the host pulls the memory out like a drawer, onto the lift, and off it goes
      const pl = seg(T, K.PULL, K.OFF - 0.1, E.io3), dn = seg(T, K.OFF, K.OFF + 0.45, E.in2), li = seg(T, K.COIN - 0.1, K.COIN + 0.5, E.out3), ly = mix(12, FLOOR(2) - 0.16, li) - (FLOOR(2) - 0.5) * dn + jolt(T, K.OFF + 0.45, 0.2, 0.2), lx = X + gx - 3.0 * seg(T, K.OFF + 0.1, K.OFF + 0.45, E.io2), lz = Z + 2.05 + 1.25 * pl;
      lift.visible = T > K.COIN - 0.1 && T < OUT + 0.3; lift.position.set(lx, ly, lz); lift.rotation.z = 0.012 * Math.sin(T * 5) * (1 - dn);
      coin.visible = lift.visible && T < K.KB + 0.5; lift.userData.ropes(T < K.KB + 0.2); coin.scale.setScalar(0.5); const cz = seg(T, K.PULL - 0.15, K.PULL, E.io2); coin.position.set(lx - 1.62 - 0.1 * pl, ly + 0.98 + jolt(T, K.PULL - 0.2, 0.3, 0.24), lz + 0.25); coin.rotation.set(0, Math.PI * 2 * (1 - li) + 0.2 * Math.sin(T * 2), -0.35 * Math.sin(Math.PI * clamp((T - K.PULL + 0.1) / 0.8)) + 0.05 * Math.sin(T * 3) + 0.0 * cz); coin.userData.talk(T, 1);
      drawer.position.set(pl > 0.98 ? lx - X - gx - 0.22 * dn : 0, pl > 0.98 ? ly + 0.12 + 0.04 : FLOOR(2), 3.3 * pl); if (pl > 0.98) drawer.position.z = lz - Z + 0.0; if (drawer.position.y < FLOOR(2) && pl <= 0.98) drawer.position.y = FLOOR(2);
      // ---- Keyboard throws the question in once more
      const kIn = seg(T, K.KB, K.KB + 0.42, E.back(1.2)), kOut = seg(T, K.IN, K.IN + 0.5, E.in2), ky = mix(FLOOR(0) + 8, FLOOR(0) - 0.35, kIn) + 9 * kOut, th = Math.sin(Math.PI * clamp((T - K.THROW + 0.16) / 0.4)); lift2.visible = kb.visible = T > K.KB - 0.05 && kOut < 1; lift2.position.set(X - 0.1, ky, Z + 2.9); lift2.rotation.z = 0.02 * Math.sin(T * 5); kb.position.set(X - 0.1, ky + 0.02, Z + 3.0); kb.scale.setScalar(0.54); kb.rotation.set(0.1 * th, 0.12 + 0.1 * Math.sin(T * 2), -0.3 * th); kb.userData.talk(T, 1);
      // ---- "What movie?": a bubble with nothing in it, and then silence
      const e = pop(T, K.WHAT - 0.1), z = T - K.WHAT; empty.visible = e > 0; if (e) { empty.scale.set(e * (1 + 0.04 * loud("gpt", T)), e * (1 + 0.12 * loud("gpt", T)), e); empty.position.set(X + gx - 0.15, 1.75 + 0.12 * Math.sin(z * 4.2), Z + 1.9); empty.rotation.set(0, 0.1 * Math.sin(z * 2), 0.07 * Math.sin(z * 3.1)); }
      // ---- you: under the doorway when the front comes down, then down the towers from floor to floor
      const E0 = [X - 0.02, LIE - 0.2, Z + 1.95], onBall = [X + 0.05, LIE + 1.94, Z + 3.7], side = (r) => [X - GAPX, FLOOR(r) + 0.02, Z + 1.02], at2 = (i, r) => [X + TX(i) + (i < 2 ? 1.38 : 1.12), FLOOR(r) + 0.02, Z + 1.05];
      const J = [[0, E0], [HIT[1] + 0.42, onBall, 1.6], [Q.THROW + 0.12, [X, LIE, Z + 2.4], 0.8], [U.IN + 0.1, at2(0, 0), 3.0], [U.WORK + 0.3, at2(0, 1), 0.5], [U.DROP + 0.32, at2(0, 2), 0.5], [M.SEE[1] + 0.05, at2(1, 2), 0.7], [M.SEE[2] + 0.05, at2(2, 2), 0.7], [U.FALL + 0.38, [X + 1.2, LIE, Z + 2.4], 0.6], [B.IN + 0.4, [X - 3.4, 0.02, Z + 3.4], 1.5], [B.BOARD + 0.5, [X - 1.2, RY, Z + 0.9], 3], [K.COIN + 0.55, [X + gx + 1.35, FLOOR(2) - 0.12, Z + 2.9], 1.2], [K.OFF + 0.3, [X + gx - 0.5, FLOOR(2) + 0.02, Z + 1.18], 1.0], [K.KB + 0.4, [X + gx + 1.12, FLOOR(0) + 0.02, Z + 1.05], 1.0], [K.LAND + 0.1, [X + gx + 0.1, FLOOR(2) + 0.02, Z + 1.05], 0.8]];
      const j = jumps(T, J, 0.42), big = T < HIT[1] + 0.3 ? 0.78 : T < Q.THROW + 0.2 ? 0.8 : T < U.DROP ? 0.54 : T < U.FALL + 0.2 ? 0.44 : T < B.IN + 0.1 ? 0.54 : T > K.LAND + 0.1 ? 0.5 : 0.72; you.position.set(j.x, j.y + (T < U.IN ? jolt(T, Q.SLAM, 0.7, 0.4) : 0) + jolt(T, B.DRAW, 0.6, 0.4) + jolt(T, V.CORN + 0.1, 0.5, 0.36), j.z); if (T > HIT[1] + 0.42 && T < Q.THROW - 0.3) you.position.y += 0.08 * Math.abs(Math.sin(T * 6)); you.scale.setScalar(big); const duck = T > Q.OPEN + 0.25 && T < Q.SLAM ? -0.2 * seg(T, Q.OPEN + 0.25, Q.SLAM - 0.1) : 0; you.userData.pose(j.s + duck, 0.09 * Math.sin(T * 4.6) + (T > K.WHAT ? 0.18 * Math.sin((T - K.WHAT) * 2.4) : 0)); face(you, cam); you.visible = T < OUT - 0.1;
      ysh.position.set(j.x, (j.z > Z + 2.2 && T > Q.SLAM ? LIE : j.z > Z + 1.4 ? 0.014 : Math.max(0.02, j.y)) + 0.01, j.z + 0.05); ysh.visible = you.visible && j.y < 0.6;
    },
  };
}
const GAPX = 1.21;
