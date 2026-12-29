// The next Sunday: the clock takes a deep breath, sees the calendar, and tiptoes out. Then four keys go down by themselves, and a train rolls in behind the piano.
import { THREE, PAL, E, seg, mix, clamp, hop, jumps, jolt, face, shock, actor, kf } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { theRoom, tap, HOME, LATER } from "./room.js";
import { CUE } from "./script.js";

const X = HOME[0] + LATER, Z = HOME[2], BX = X - 0.55, BZ = Z + 2.6, FOUR = [0, 4, 7, 10], YAW = 1.0;
const BUN = [[2.75, 1.42, 2.45, 3.5, 0.95], [-4.15, 1.95, 2.3, 2.5, 0.8], [-3.9, 0, 5.0, 3.7, 1.15], [3.9, 0, 5.1, 2.6, 1.2]]; // on the bed and in front of it
export function sunday(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, BREATH, SEE, TIP } = CUE.sunday, F = CUE.four, END = CUE.button.GO + 0.3;
  const bed = add(P.bed()), bsh = add(O.blob(12, 5.4, 0.42)), leaf = add(P.leaf()), peg = add(P.stand()), zz = [0, 1, 2].map(() => add(P.zed())), train = add(P.train()), puffs = [-4.2, 4.2].map((x, i) => { const d = add(P.dust(12, 40 + i * 9, 3)); d.position.set(X + x, 0.3, Z - 11); return d; }), tones = [0, 1, 2, 3].map((i) => add(P.tone(i === 3))), ring = add(shock(PAL.white));
  return { root, from: IN - 0.1, to: END, shakes: [[F.CHORD, 0.35], [F.STOP, 0.45]], quick: [],
    views: [[IN + 0.42, { look: [X + 0.25, 3.95, Z], d: 40, yaw: -0.14, pitch: 0.12 }, E.io4], [SEE, { look: [X + 0.4, 4.0, Z], d: 39, yaw: -0.04, pitch: 0.12 }, E.sine], [F.IN, { look: [X + 0.9, 3.7, Z], d: 38, yaw: 0.06, pitch: 0.12 }, E.sine], [F.PRESS + 0.1, { look: [X + 0.1, 2.3, Z - 3], d: 63, yaw: 0.1, pitch: 0.42 }, E.io2], [F.TRAIN - 0.05, { look: [X + 0.1, 2.4, Z - 3], d: 61, yaw: -0.04, pitch: 0.38 }, E.sine], [F.TRAIN + 0.5, { look: [X + 0.1, 4.3, Z - 4], d: 66.5, yaw: -0.1, pitch: 0.17 }, E.io2], [CUE.button.GO - 0.02, { look: [X + 0.1, 4.3, Z - 4], d: 64, yaw: -0.14, pitch: 0.17 }, E.sine]],
    update(T) {
      const R = theRoom(), { clock: c, kb, you, u } = R; R.clear(true); if (T < F.IN + 0.45) { const k = 15 * seg(T, F.IN - 0.15, F.IN + 0.45, E.in2); R.sleep(T, BUN.map(([x, ...r]) => [x - k, ...r])); }
      // the bed rolls out of the way before the camera looks at the keys
      const away = seg(T, F.IN - 0.15, F.IN + 0.45, E.in2), bx = BX - 15 * away, there = away < 1; bed.visible = bsh.visible = there; bed.position.set(bx, 0, BZ); bsh.position.set(bx, 0.008, BZ + 0.3); const br = Math.sin(T * 2.2); bed.userData.cover(T, 0.62 + 0.05 * br, -1.35, 1);
      kb.k = 0.68; kb.show(there); kb.at(bx - 1.35, P.BED.M - 0.2 + 0.03 * br, BZ - 0.05, 0.02 * br); kb.s.visible = false; kb.o.rotation.set(0, 0.06, 0.05);
      you.k = 0.78; you.show(there); you.at(bx + 0.75, P.BED.M - 0.05 + 0.04 * Math.sin(T * 2.2 + 1), BZ - 0.1, 0); you.s.visible = false; you.u.pose(0.03 * Math.sin(T * 2.2 + 1), -1.0 + 0.04 * Math.sin(T * 1.6)); face(you.o, cam);
      zz.forEach((z, i) => { const w = (T * 0.45 + i / 3) % 1; z.visible = there && T > IN + 0.2; z.position.set(bx - 0.3 + 0.5 * w + 0.15 * Math.sin(T * 2 + i), P.BED.M + 1.25 + 1.9 * w, BZ + 0.2); z.scale.setScalar(Math.max(0.01, 0.9 * Math.sin(Math.PI * w) * (0.6 + 0.6 * w))); });
      peg.visible = leaf.visible = there; const lx = bx - 2.35; peg.position.set(lx, 0, BZ - 1.9); leaf.position.set(lx, 4.55, BZ - 1.75); leaf.scale.setScalar(0.92); leaf.rotation.set(0, 0.1, 0.02 * Math.sin(T * 1.7));
      // the clock: breathes in, hammer up, on its toes ... and then it sees it
      const s = R.on(7), inn = E.io2(seg(T, BREATH - 0.1, SEE - 0.12)), let_ = E.io2(seg(T, SEE + 0.35, SEE + 1.0)), hold = inn * (1 - let_), look = E.back(1.6)(seg(T, SEE - 0.1, SEE + 0.12)) * (1 - seg(T, TIP - 0.1, TIP + 0.15)), t = Math.max(0, T - TIP - 0.05), walk = seg(T, TIP, TIP + 0.2) * (1 - 0), far = 3.4 * t + 1.6 * t * t;
      c.show(T < TIP + 1.75); const on = Math.min(far, 6.2), dropp = seg(far, 6.0, 8.2); c.at(s[0] + far, mix(P.PIANO.TOP, 0, E.in2(dropp)) + 0.3 * hold + 0.5 * Math.sin(Math.PI * dropp), s[2] + 0.2 * on * 0.2, 0.1 * hold); R.ground(c, dropp > 0.8 ? 0 : P.PIANO.TOP); c.s.visible = dropp === 0; c.u.puff(0.9 * hold); c.u.hammer(0.75 * hold - 0.12 * let_); c.u.sink(0.45 * let_ - 0.1 * hold); c.u.walk(T, walk, 11); c.o.rotation.set(0, -0.65 * look + 0.55 * seg(T, TIP, TIP + 0.25), 0.03 * Math.sin(T * 2) + 0.12 * look - 0.06 * walk); c.u.time(7);
      // four keys go down together: a question
      const p = seg(T, F.PRESS, F.PRESS + 0.2, E.out2) * 0.45 + seg(T, F.CHORD - 0.06, F.CHORD, E.in2) * 0.55; FOUR.forEach((k, i) => { u.press(k, p); u.light(k, seg(T, F.PRESS + 0.05 * i, F.PRESS + 0.25 + 0.05 * i) * 0.6 + 0.4 * seg(T, F.CHORD - 0.04, F.CHORD + 0.1)); const x = T - F.CHORD - 0.05 * i, q = clamp(x / 1.3), w = R.on(k, 0, k === 10 ? -4.2 : -0.6), n = tones[i]; n.visible = x > 0 && q < 1; if (n.visible) { n.scale.setScalar(1.15 * E.back(2)(clamp(x / 0.18)) * (1 - seg(q, 0.7, 1, E.in2))); n.position.set(w[0] + 0.4 * Math.sin(x * 5 + i), w[1] + 0.9 + 1.9 * E.out2(q), w[2] + 0.6); n.rotation.z = 0.25 * Math.sin(x * 6 + i); } });
      ring.position.set(X, 0.04, Z - 3.5); ring.userData.run(T, F.CHORD, { from: 7, to: 14 });
      // you come back for it, alone
      if (T > F.PRESS - 0.2) { const y = jumps(T, [[0, [X - 11.5, 0, Z - 6], 0], [F.CHORD + 0.4, [X - 6.3, P.PIANO.H + 0.12, Z - 8.45], 1.6], [F.STOP + 0.1, [X - 6.3, P.PIANO.H + 0.12, Z - 8.45], 0.6]], 0.45); you.k = 1.05; you.show(T > F.CHORD - 0.1); you.at(y.x, y.y, y.z, y.s); R.ground(you, P.PIANO.H); you.u.pose(0, 0.08 * Math.sin(T * 5)); face(you.o, cam); }
      const roll = E.out3(seg(T, F.TRAIN + 0.3, F.STOP)); train.visible = T > F.TRAIN + 0.3; train.rotation.y = -YAW; const dist = 46 * (1 - roll); train.position.set(X - 1.2 + Math.sin(YAW) * dist, 0.03 * Math.abs(Math.sin(T * 14)) * (1 - roll), Z - 12.2 - Math.cos(YAW) * dist + (T > F.STOP ? 0.25 * Math.exp(-6 * (T - F.STOP)) * Math.sin(16 * (T - F.STOP)) : 0)); train.scale.setScalar(0.95); train.userData.lamps(0.35 + 0.65 * seg(T, F.STOP - 0.2, F.STOP + 0.2)); puffs.forEach((d, i) => d.userData.run(T, F.STOP + 0.04 * i, 1.6));
    },
  };
}
