// Your front door, as tall as a house. The robot has been shopping. Forty onions come in: 39 as an avalanche, the last one on your head.
import { THREE, PAL, E, seg, mix, clamp, actor, face, pop, jolt, put, shock, arc, print } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { avalanche, path, R, N, WALL, ROBOT, PC as PCP, LAND, PUSH, DT, STEPS, pcX } from "./roll.js";
import { CUE } from "./script.js";

const A = [0, 0, -82], YOU = [0.35, 1.5], RL = 0.52;
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); root.position.set(...A); const add = (o) => (root.add(o), o), { ROLL, CAL, MORE, SW, TURN, BOW, LAST, PC, FALL, STOP } = CUE.hook, END = CUE.intro.SLAM;
  const sim = avalanche(), door = add(P.frontDoor({ path })), pile = add(P.onions(N)), last = add(P.onion()), bot = actor(add, O.robot(), { k: 0.92, sh: 2.1 }), kb = actor(add, O.keyboard(), { k: 0.42, sh: 2.4 }), sw = actor(add, O.swiggy(), { k: 0.4, sh: 0.1 }), pc = actor(add, O.computer({ who: (x, w) => { print(x, "WHO SAID", w / 2, 0.86, 0.34, { set: "head" }); print(x, "YES ?", w / 2, 1.52, 0.44, { set: "head" }); } }), { k: 0.6, sh: 2.8 }), cart = actor(add, P.trolley(), { k: 0.92, sh: 3.4 }), you = actor(add, O.cursor(), { k: 0.86, sh: 1.3, deep: 0.5 }), page = add(P.page()), sh = add(O.blob(7.4, 6, 0.42)), lsh = add(O.blob(1.5, 0.9, 0.36)), ring = add(shock(PAL.white, { flat: false }));
  door.position.set(0, 0, WALL); sh.position.set(0.35, 0.014, 1.5);
  if (PC - ROLL < LAND * 0.98) throw new Error("the avalanche needs " + LAND + " s before Old Computer comes"); // the calculation's own clock
  const clock = (T) => (T < PC ? Math.min(LAND, Math.max(0, T - ROLL + 0.42 * seg(T, 0, ROLL))) : Math.min(LAND + PUSH, LAND + (T - PC)));
  const at = (s, i, w) => { const f = clamp(s / DT, 0, STEPS - 0.001), k = Math.floor(f), u = f - k, a = (k * N + i) * 3, b = a + N * 3, p = sim.pos; return [0, 1, 2].map((q) => mix(p[a + q], p[b + q], u)); };
  const rot = (s, i) => { const f = clamp(s / DT, 0, STEPS - 0.001), k = Math.floor(f), u = f - k, a = (k * N + i) * 4, b = a + N * 4, r = sim.rot; let d = 0; for (let q = 0; q < 4; q += 1) d += r[a + q] * r[b + q]; const sg = d < 0 ? -1 : 1, v = [0, 1, 2, 3].map((q) => r[a + q] * (1 - u) + r[b + q] * u * sg), l = Math.hypot(...v); return v.map((c) => c / l); };
  // how high you stand: the heap under you, smoothed over a third of a second, and it only ever lifts you gently
  const lift = Array.from({ length: STEPS + 1 }, (_, k) => sim.top(k, YOU[0], YOU[1], 0.3)), soft = lift.map((_, k) => { let s = 0, n = 0; for (let j = -10; j <= 10; j += 1) { const w = 1 - Math.abs(j) / 11; s += w * lift[clamp(k + j, 0, STEPS)]; n += w; } return s / n; }), high = (s) => { const f = clamp(s / DT, 0, STEPS - 0.001), k = Math.floor(f); return mix(soft[k], soft[k + 1], f - k); };
  const SWX = 1.75, SWZ = 1.1, swTop = sim.top(STEPS, SWX, SWZ, 0.4);
  return { root, from: -1, to: END, shakes: [[ROLL + 0.55, 0.3], [ROLL + 1.6, 0.35], [LAST, 0.4], [PC + 0.4, 0.4]], quick: [[ROLL + 0.3, ROLL + 3.2, 2], [LAST - 0.35, LAST + 0.03, 4], [FALL, FALL + 0.8, 2]],
    views: [[0, { look: [A[0], 2.5, A[2]], d: 34, yaw: 0.12, pitch: 0.075 }], [ROLL, { look: [A[0], 2.45, A[2]], d: 32.5, yaw: 0.06, pitch: 0.08 }, E.sine], [ROLL + 2.2, { look: [A[0], 2.75, A[2]], d: 37, yaw: -0.05, pitch: 0.1 }, E.io2], [CAL, { look: [A[0] - 0.1, 2.8, A[2]], d: 37, yaw: -0.08, pitch: 0.1 }, E.sine], [SW, { look: [A[0] - 0.1, 2.85, A[2]], d: 35.5, yaw: -0.02, pitch: 0.1 }, E.sine], [LAST, { look: [A[0], 2.9, A[2]], d: 35, yaw: 0.06, pitch: 0.1 }, E.sine], [PC + 0.5, { look: [A[0] + 0.15, 2.75, A[2]], d: 37, yaw: 0.02, pitch: 0.1 }, E.io2], [STOP, { look: [A[0] + 0.15, 2.7, A[2]], d: 36, yaw: -0.06, pitch: 0.1 }, E.sine], [STOP + 0.12, { look: [A[0] + 0.1, 2.9, A[2]], d: 29, yaw: -0.06, pitch: 0.1, roll: 0.03 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03), s = clock(T); // "Stop.": everybody freezes
      door.userData.open(mix(1.22, 1.78, seg(T, 0.1, 0.75, E.out3)) + 0.012 * Math.sin(T * 1.3));
      let inside = 0; for (let i = 0; i < N; i += 1) { const p = at(s, i); if (p[2] > WALL) inside += 1; pile.userData.put(i, p[0], p[1], p[2], R[i], rot(s, i)); } pile.userData.done(); sh.visible = inside > 4; sh.material.opacity = 0.42 * Math.min(1, inside / 26);
      // the robot, very proud
      const proud = T < ROLL ? 1 : 0, show = seg(T, CAL - 0.3, CAL, E.out3) * (1 - seg(T, BOW - 0.2, BOW)), bow = Math.sin(Math.PI * clamp((T - BOW) / 1.0)); bot.at(ROBOT[0], jolt(T, 0.62, 0.35) + jolt(T, MORE, 0.45) + jolt(T, LAST, 0.2), ROBOT[1]); bot.o.rotation.set(0.42 * bow, 0.34 + 0.06 * Math.sin(T * 1.7), 0.03 * Math.sin(T * 2.6)); bot.u.arms(mix(mix(0.35, 2.3 + 0.18 * Math.sin(T * 8), proud), 0.5, show), mix(mix(0.35, 2.3 - 0.18 * Math.sin(T * 8), proud), 2.2, show)); bot.u.look(T < CAL ? 0.12 : 0.35, 0.05 * Math.sin(T * 3)); bot.u.wind(T, 0.5); bot.u.walk(T, T < 0.6 ? 1 : 0, 12); bot.u.talk(T, 1);
      cart.at(-3.45, 0.5 * jolt(T, MORE, 0.3), -0.5); cart.o.rotation.y = 0.1 + 0.02 * Math.sin(T * 1.4);
      // last year's page: MARCH, and what March really was
      const pg = pop(T, CAL, LAST - 0.75, 0.3); page.visible = pg > 0.002; page.scale.setScalar(Math.max(0.002, 0.93 * pg)); page.position.set(-2.12 - 0.2 * bow, 3.72 + 0.05 * Math.sin(T * 2.2) + jolt(T, MORE, 0.35), 2.2); page.rotation.set(0, 0.06 + 0.04 * Math.sin(T * 1.6), 0.04 * Math.sin(T * 1.9) + 0.03); page.userData.turn(seg(T, TURN - 0.08, TURN + 0.3, E.io2));
      // you: at the door, then on top of it all
      const y = high(s), rock = seg(T, ROLL + 0.4, ROLL + 1) * (1 - seg(T, ROLL + 3.2, ROLL + 4)), hit = T > LAST ? Math.exp(-5 * (T - LAST)) * Math.cos(15 * (T - LAST)) : 0; you.at(YOU[0] + 0.12 * rock * Math.sin(T * 6), y + 0.02 + jolt(T, 0.2, 0.5) + jolt(T, ROLL - 0.05, 0.45), YOU[1] + 0.25); you.u.pose(-0.3 * Math.max(0, hit) + 0.03 * Math.sin(T * 5), rock * 0.22 * Math.sin(T * 7) + 0.05 * Math.sin(T * 2.3)); face(you.o, cam); you.s.position.y = 0.02; you.s.visible = y < 0.4;
      // number forty: on your head, then down the heap and past Old Computer, in silence
      const head = [YOU[0] - 0.42, y + 1.4, YOU[1] + 0.3]; last.visible = T > LAST - 0.5; let q; const u = T - FALL; let roll = 0; if (T < FALL) { const f = seg(T, LAST - 0.5, LAST, E.in2); q = [head[0], mix(8.6, head[1] + 0.28 + jolt(T, LAST, 0.55, 0.4) - 0.2 * Math.max(0, hit) * 0.86, f), head[2]]; roll = 0.2 * Math.sin(T * 3) * f; } else { const STOPS = [[0, head[0], head[1] + 0.28, head[2]], [0.26, -0.55, 2.3, 3.2], [0.46, -0.8, 1.2, 4.2], [0.62, -0.9, RL, 5.1]]; let i = 0; while (i < 3 && u > STOPS[i + 1][0]) i += 1; if (i < 3) { const a = STOPS[i], b = STOPS[i + 1], v = (u - a[0]) / (b[0] - a[0]); q = arc(v, a.slice(1), b.slice(1), [0.45, 0.22, 0.12][i]); } else { const g = 4.4 * (1 - Math.exp(-1.0 * (u - 0.62))); q = [-0.9 + g, RL, 5.1 + 0.04 * g]; } roll = -(q[0] - head[0]) / RL; } last.position.set(...q); last.scale.setScalar(RL); last.rotation.set(0.25, 0, roll + 0.15); lsh.position.set(q[0], 0.02, q[2] + 0.05); lsh.visible = T > FALL + 0.35; ring.position.set(...head); face(ring, cam); ring.userData.run(T, LAST, { from: 0.6, to: 2.4, dur: 0.4 });
      // Keyboard jumps up and has a word
      const kx = kb.o; kb.show(T > ROLL - 0.4 && T < CAL + 0.2); if (kx.visible) { const o = seg(T, CAL - 0.4, CAL + 0.05, E.in2); kb.hop(T, ROLL - 0.4, ROLL - 0.02, [6, 0, 3.2], [1.75, 0, 3.2], 1.4); kx.position.x += 6 * o; kx.position.y += high(s) * 0.35 + 0.3 * Math.abs(Math.sin(T * 8)) * seg(T, ROLL, ROLL + 0.2) * (1 - seg(T, ROLL + 1.2, ROLL + 1.6)); kx.rotation.set(0, -0.25, 0.06 * Math.sin(T * 9)); kb.u.talk(T, 1); }
      // Swiggy hops onto the heap; it was at the party
      const up = sim.top(Math.min(STEPS, Math.round(s / DT)), SWX, SWZ, 0.4) + 0.12; sw.show(T > SW - 0.42); sw.hop(T, SW - 0.42, SW, [6, 1.2, SWZ], [SWX, up, SWZ], 2.0); sw.o.position.y += jolt(T, TURN, 0.4) + jolt(T, LAST, 0.35) + jolt(T, PC + 0.35, 0.4); sw.o.rotation.set(0, -0.1 + 0.05 * Math.sin(T * 2), 0.05 * Math.sin(T * 3)); sw.s.visible = false; sw.u.talk(T, 1);
      // Old Computer pushes its way in
      pc.show(T > PC); if (pc.o.visible) { const m = T - PC; pc.at(pcX(m) - 0.35, 0, PCP.z + 2.0); pc.o.rotation.set(0, -0.3 + 0.03 * Math.sin(T * 1.6), -0.07 * (1 - seg(m, 0.5, 0.8)) + 0.05 * Math.exp(-6 * Math.max(0, m - 0.7)) * Math.sin(18 * Math.max(0, m - 0.7)) * (m > 0.7)); pc.u.show(T > CUE.hook.PC + 0.45 ? "who" : "idle"); pc.u.talk(T, 1); }
    },
  };
}
