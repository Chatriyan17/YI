// Back at the cloth. Everybody argues, the coin says "all of you", and you pull the cloth off: it's an elephant. PowerPoint got the tail.
import { THREE, PAL, E, seg, mix, kf, clamp, actor, face, pop, jolt, shock, burst, size, put, ring, stamp, hop } from "./lib.js";
import * as O from "./objects.js";
import { herd, cast, alive, loud } from "./props.js";
import { CUE } from "./script.js";

const B = [145, 0, -82];
export function reveal(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), R = CUE.reveal, { IN, OUT, COIN, PULL, HELLO, TAIL, LOOK, TAP } = R, at = (x, y, z) => [B[0] + x, y, B[2] + z];
  const beast = herd(add, [B[0], B[2]]), team = cast(add), coin = actor(add, O.coin(), { k: 0.72, sh: 3.2 }), you = add(O.cursor()), ok = R.CHECK.map(() => add(O.badge("check", 0.42)));
  const ringC = add(shock(PAL.white)), ringP = add(shock(PAL.white)), bits = add(burst(46, 9, { size: 0.17, speed: 10, up: 6, life: 1.4, colors: [PAL.white, PAL.lav, PAL.white] })), tick = R.SIDES.map(() => add(shock(PAL.white, { flat: false, w: 0.07 })));
  const v = (t, x, y, z, d, yaw, pitch, e = E.io4) => [t, { look: at(x, y, z), d, yaw, pitch }, e], JUMP = PULL + 0.5, FALL = PULL + 1.55;
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[COIN, 0.6], [JUMP, 0.7], [TAP, 0.3]], quick: [[COIN - 0.25, COIN + 0.03, 3], [PULL, PULL + 0.7, 4], [TAP - 0.15, TAP + 0.05, 3]],
    views: [v(IN + 0.45, 0, 3.0, 0, 47, 0.12, 0.08), v(COIN - 0.1, 0, 3.0, 0, 45.5, -0.02, 0.09, E.sine), v(R.CHECK[4], 0, 3.0, 0, 44.5, -0.06, 0.09, E.sine), v(PULL - 0.05, 0, 3.05, 0, 42, 0.02, 0.08, E.sine), v(PULL + 0.35, 0, 3.15, 0, 46, 0.03, 0.07, E.out3), v(HELLO + 0.25, 0, 3.1, 0, 46, -0.08, 0.06, E.io3), v(R.SIDES[0] - 0.1, 0, 3.05, 0, 45.5, -0.06, 0.07, E.sine), v(TAIL, 0, 3.0, 0, 45, 0.12, 0.08, E.sine),
      v(TAIL + 0.45, 0.95, 2.6, 0, 43, 0.56, 0.07), v(LOOK + 0.3, 0.9, 2.6, 0, 42, 0.6, 0.07, E.sine), v(OUT, 0.9, 2.6, 0, 41, 0.62, 0.07, E.sine)],
    update(T) {
      const go = seg(T, OUT - 0.3, OUT - 0.02, E.in3), argue = seg(T, IN + 0.3, IN + 0.5) * (T < COIN ? 1 : 0), calm = T > COIN;
      // the elephant: ducks for a moment, then shows everything it has, then looks from one to the next, then round to its tail
      const s0 = (a) => R.SIDES[a], back = seg(T, LOOK, LOOK + 0.5, E.io3), flap = seg(T, JUMP, JUMP + 0.12) * (1 - seg(T, HELLO + 0.7, HELLO + 1.1)) * Math.sin((T - JUMP) * 13) * 0.28;
      const open = kf(T, [PULL, 0], [JUMP - 0.1, 0.1], [JUMP + 0.12, 1, E.out2], [HELLO + 0.7, 1], [HELLO + 1.1, 0.55, E.io2], [TAIL, 0.55], [LOOK + 0.4, 0.8, E.io2]), up = kf(T, [JUMP - 0.12, 0], [JUMP + 0.22, 1, E.back(1.6)], [HELLO + 0.55, 1], [HELLO + 1.0, 0, E.io3]);
      const yaw = kf(T, [PULL, -0.5], [JUMP - 0.1, -0.6], [JUMP + 0.2, -0.32, E.out3], [HELLO + 0.7, -0.4], [s0(0), -0.62, E.io2], [s0(1), -0.35, E.io2], [s0(2), -0.5, E.io2], [s0(3), -0.2, E.io2], [s0(4), 0.05, E.io2], [TAIL + 0.3, -0.4, E.io2]);
      const pose = { yaw: mix(yaw, 0.92, back), pitch: kf(T, [PULL, 0.1], [JUMP - 0.1, 0.25], [JUMP + 0.2, -0.2, E.out3], [HELLO + 0.55, -0.16], [HELLO + 1.0, 0.03, E.io2]) + 0.1 * back, roll: 0.13 * back * seg(T, LOOK + 0.55, LOOK + 0.8, E.io2), oneEye: back > 0.93, ear: [open + flap, Math.min(open, 0.55) - 0.9 * Math.abs(flap)], wave: 0.25 * flap, trunk: [mix(48, 4, up), mix(100, -52, up), mix(-40, -108, up)], side: mix(-0.55, -0.42, up) + 0.55 * back,
        tail: T > TAP - 0.5 ? kf(T, [TAP - 0.5, 0], [TAP - 0.22, -0.7, E.io2], [TAP, 1.0, E.in2], [TAP + 0.35, 0.35, E.out2]) : 0.45 * Math.sin(T * 6) * seg(T, JUMP, JUMP + 0.3), blink: seg(T, LOOK + 0.75, LOOK + 0.8) * (1 - seg(T, LOOK + 0.88, LOOK + 0.94)) };
      const h = hop(T, JUMP - 0.3, JUMP, [0, 0, 0], [0, 0, 0], 0.7);
      beast.run(T, { pose, pull: PULL, grow: kf(T, [PULL, 0.72], [PULL + 0.3, 0.78], [JUMP + 0.1, 1, E.back(1.8)]), // it makes itself small below the cloth
         y: (T > PULL ? h.y : 0) - 7.5 * go, stretch: T > PULL ? h.s * 0.45 : 0, breath: 1 + argue, dents: [[0, 5.8, 1, -0.5 * argue * Math.max(0, Math.sin(T * 5)), 1.4], [-3.6, 2.6, 2.4, -0.5 * argue * Math.max(0, Math.sin(T * 5 + 2)), 1.3]], signs: R.SIDES.map((t, i) => ({ shake: argue * 0.17 * Math.sin(T * 10 + i * 2) + ring(T, COIN, 0.12, 3, 5) + ring(T, JUMP, 0.16, 3, 4) + ring(T, t, 0.26, 3.2, 5), gone: i < 4 ? seg(T, TAIL - 0.05, TAIL + 0.2) : 0 })) });
      // the five
      team.forEach((a, i) => {
        const [x, y, z] = a.p, seat = i === 1 ? y - 0.32 * seg(T, PULL, PULL + 0.3) + (T > PULL ? h.y : 0) : y; let q = at(x, seat, z);
        if (i === 4) { const m = seg(T, TAIL - 0.3, TAIL + 0.1, E.io2), to = at(3.95, 0, 1.5); q = [mix(q[0], to[0], m), 4 * 0.8 * m * (1 - m), mix(q[2], to[2], m)]; }
        const j = argue * 0.5 * Math.abs(Math.sin(T * 8 + i * 1.3)) + jolt(T, COIN, 0.5) + jolt(T, JUMP, 0.75, 0.42) + jolt(T, R.SIDES[i], 0.6), hit = i === 4 ? 0.3 * Math.exp(-8 * Math.max(0, T - TAP)) * Math.cos(22 * (T - TAP)) * (T > TAP ? 1 : 0) : 0;
        a.show(i === 4 || T < TAIL + 0.2); a.at(q[0], q[1] + j - 7.5 * go + (i === 4 ? jolt(T, TAP + 0.02, 0.5, 0.36) : 0), q[2], -hit).sway(T, i === 4 ? 0.62 * seg(T, TAIL, TAIL + 0.4) : [0.25, 0.05, 0.1, -0.05, 0][i], i); if (i === 1) a.s.visible = false; alive(a, T, i === 1 || i === 2 ? [COIN, R.SIDES[i]] : []);
        // while they argue they lean towards each other; after PULL they all look up at it
        a.o.rotation.z += argue * 0.14 * Math.sin(T * 7 + i * 1.7); if (i === 4) a.o.rotation.z += -0.16 * seg(T, TAIL + 0.55, TAIL + 0.9, E.io2) * (1 - seg(T, TAP, TAP + 0.1));
      });
      // the coin lands in the middle, then rolls away to the left
      const roll = seg(T, PULL - 1.15, PULL - 0.35, E.in2); coin.show(T > COIN - 0.28 && roll < 1); if (coin.o.visible) { coin.drop(T, COIN, at(-0.15 - 9 * roll, 0, 6.6), 8); coin.o.position.y += 1.95 * 0.72; coin.o.rotation.set(0, 0.12 * Math.sin(T * 2), 6.4 * roll); if (T > COIN) coin.o.position.y += 0.06 * loud("me", T); }
      ringC.position.set(...at(-0.15, 0.03, 6.6)); ringC.userData.run(T, COIN, { from: 1, to: 6 }); ringP.position.set(...at(0, 0.03, 0.4)); ringP.userData.run(T, JUMP, { from: 3, to: 9, dur: 0.7 }); bits.userData.run(T, JUMP, at(-0.2, 4.6, -2.4));
      ok.forEach((b, i) => { size(b, pop(T, R.CHECK[i], PULL - 0.25)); const q = beast.at(i); b.position.set(q[0] + 0.85, q[1] + 0.55, q[2] + 0.35); face(b, cam); });
      tick.forEach((r, i) => { const q = beast.at(i); r.position.set(q[0], q[1], q[2] + 0.2); r.userData.run(T, R.SIDES[i], { from: 0.7, to: 1.7, dur: 0.4 }); });
      // you run between them, climb on top, and take the cloth with you; then you come down on its head
      const top = beast.c.userData.TOP, hd = beast.c.userData.hand(T, PULL), S = [[IN + 0.5, -1.0, 0, 6.2], [IN + 0.95, 1.9, 0, 6.2], [IN + 1.4, -2.7, 0, 6.2], [COIN + 0.15, -2.55, 0, 6.2], [COIN + 0.6, -2.4, 0, 6.2], [PULL - 0.85, -2.9, 0, 6.2], [PULL - 0.35, top[0] - 1.45, top[1] - 1.0, top[2] + 2.5]];
      if (T < PULL) { let i = S.length - 1; while (i > 0 && T < S[i][0] - 0.38) i -= 1; const a = S[Math.max(0, i - 1)], b = S[i], q = i ? hop(T, b[0] - 0.38, b[0], a.slice(1), b.slice(1), i === 6 ? 2.2 : 0.7) : { x: b[1], y: b[2], z: b[3], s: 0 }; put(you, ...at(q.x, q.y, q.z), 0.75, q.s * 0.5); you.userData.pose(0, 0.1 * Math.sin(T * 6)); }
      else { const land = [0.55, 4.82, 0.7], y = T < FALL ? 9.5 * (1 - seg(T, FALL - 0.38, FALL) ** 2) : 0, off = T < PULL + 0.75 ? hd : null, w = hop(T, TAIL - 0.2, TAIL + 0.25, land, [2.5, 0, 3.3], 1), q = T > TAIL - 0.3 ? [w.x, w.y, w.z] : off ? [off[0] - mix(1.45, 0.1, seg(T, PULL, PULL + 0.35, E.io2)), off[1] - mix(1.0, 0.35, seg(T, PULL, PULL + 0.35)), off[2] + mix(2.5, 0.5, seg(T, PULL, PULL + 0.35))] : [land[0], land[1] + y + h.y * (T > FALL ? 1 : 0), land[2]]; you.visible = T < PULL + 0.75 || T > FALL - 0.38; put(you, ...at(...q), 0.75, T > FALL ? -0.3 * Math.exp(-8 * (T - FALL)) * Math.cos(20 * (T - FALL)) : 0); you.position.y -= 7.5 * go; you.userData.pose(0, 0.12 * Math.sin(T * 5)); }
      face(you, cam);
    },
  };
}
