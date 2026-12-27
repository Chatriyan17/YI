// Gamma shows itself and its three big buttons. Keyboard tags everything as AI, Old Computer shakes its tag off: one of them is mine.
// The tags turn over, the cap goes on, the screen sinks and the scanner rises out of the floor.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, drop, shock, burst, ring, stamp, size } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const A = [0, 0, -82];
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { APP, BUTTONS, ALL, NOT, ONE, WHICH, CAP, RISE, STOP } = CUE.hook, END = CUE.intro.SLAM;
  const win = add(P.app()), gate = add(P.gate({ belt: 0 })), g = actor(add, O.gamma(), { k: 0.5, sh: 2.6 }), kb = actor(add, O.keyboard(), { k: 0.46, sh: 2.4 }), pc = actor(add, P.guard({ no: ["NO."], one: ["1 = MINE"], scan: ["SCAN."] }, { on: false }), { k: 0.55, sh: 2.6 }), you = actor(add, O.cursor(), { k: 0.54, sh: 1.1, deep: 0.55, dz: 0.05 });
  const tags = [0, 1, 2].map(() => { const t = P.tag(0.98); return t; }), { board, parts } = win.userData; tags.forEach((t, i) => { parts[i].add(t); t.position.set(0.58, -0.3, 0.42); });
  const big = P.tag(1.25); board.add(big); big.position.set(2.45, 1.66, 0.12); const mine = P.tag(1.35); pc.u.mon.add(mine); const yours = P.tag(0.9); you.u.body.add(yours); yours.position.set(0.3, -0.75, 0.36);
  const rings = [add(shock(PAL.white)), add(shock(PAL.white))], bits = add(burst(22, 5, { size: 0.15, speed: 7, up: 3, colors: [PAL.white, PAL.lav] })), UP = RISE + 0.42;
  return { root, from: -1, to: END, shakes: [[APP + 0.02, 0.4], [NOT + 0.1, 0.45], [UP, 0.7]], quick: [[RISE + 0.1, UP, 3]],
    views: [[0, { look: [A[0] - 0.75, 2.45, A[2]], d: 28.5, yaw: -0.2, pitch: 0.07 }], [APP - 0.15, { look: [A[0] - 0.6, 2.5, A[2]], d: 29.5, yaw: -0.12, pitch: 0.08 }, E.sine], [BUTTONS, { look: [A[0] - 0.2, 2.6, A[2]], d: 34, yaw: 0.04, pitch: 0.09 }, E.io3], [NOT - 0.12, { look: [A[0] - 0.2, 2.6, A[2]], d: 33.5, yaw: 0.12, pitch: 0.1 }, E.sine], [NOT + 0.35, { look: [A[0] + 0.0, 2.6, A[2]], d: 31.5, yaw: 0.06, pitch: 0.09 }, E.io3], [WHICH - 0.35, { look: [A[0] + 0.0, 2.6, A[2]], d: 31, yaw: -0.04, pitch: 0.09 }, E.sine], [WHICH, { look: [A[0] - 0.1, 2.7, A[2]], d: 32, yaw: -0.1, pitch: 0.08 }, E.io3], [RISE - 0.1, { look: [A[0] - 0.1, 2.7, A[2]], d: 32, yaw: -0.02, pitch: 0.09 }, E.sine], [UP + 0.1, { look: [A[0] - 0.1, 3.0, A[2]], d: 37, yaw: 0.06, pitch: 0.06 }, E.io3], [STOP, { look: [A[0] - 0.1, 3.0, A[2]], d: 36, yaw: 0.1, pitch: 0.07 }, E.sine], [STOP + 0.12, { look: [A[0] - 0.1, 3.0, A[2]], d: 31, yaw: 0.1, pitch: 0.08, roll: 0.03 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03), sink = seg(T, RISE - 0.05, RISE + 0.28, E.in3), up = E.back(1.1)(seg(T, RISE + 0.05, UP)), thud = jolt(T, APP + 0.02, 0.22) + jolt(T, ALL + 0.05, 0.25);
      win.position.set(A[0] - 0.1, -5.4 * sink + jolt(T, APP + 0.02, 0.12), A[2] - 1.3); win.visible = sink < 1; win.rotation.y = 0.02 * Math.sin(T * 1.1);
      parts.forEach((p, i) => { const t = BUTTONS + 0.13 * i, x = T - t, dn = x > 0 ? 0.24 * Math.exp(-9 * x) * Math.cos(20 * x) : 0; const near = [0, 1].reduce((s, n) => s + jolt(T, ONE + 0.2 * (i + 3 * n), 1, 0.3), 0); /* one of those: which? */ p.position.z = 0.28 - dn - 0.02 + 0.05 * Math.sin(T * 2 + i) + 0.55 * near; p.scale.setScalar(1 + 0.05 * Math.max(0, dn) + 0.12 * near); const w = WHICH + 0.14 * i, k = tags[i]; size(k, i ? stamp(T, t, 2.4) : 1); k.userData.swing(ring(T, t, 0.5, 1.9, 2.4) + ring(T, NOT + 0.1, 0.3, 2.2, 3) + 0.05 * Math.sin(T * 2.3 + i)); k.userData.turn(E.back(1.6)(seg(T, w - 0.05, w + 0.32))); });
      size(big, T < APP - 0.12 ? 0 : stamp(T, APP, 2.6)); big.userData.swing(ring(T, APP, 0.55, 1.7, 1.8) + 0.05 * Math.sin(T * 2));
      // Gamma, very pleased with itself
      const gx = A[0] - 2.5; g.at(gx, 0.08 + 0.06 * Math.sin(T * 2.4) + thud + jolt(T, NOT + 0.1, 0.3) + jolt(T, WHICH, 0.35) + jolt(T, UP, 0.4), A[2] + 1.5).sway(T, 0.16 - 0.25 * seg(T, NOT, NOT + 0.3, E.io2)).u.talk(T, 1); g.u.float(T);
      // Keyboard jumps from thing to thing and slaps the tags on
      const K = [[-1, [A[0] + 1.75, 0, A[2] + 1.7]], [APP, [A[0] + 1.85, 0, A[2] + 1.7], 1.9], [BUTTONS, [A[0] + 1.6, 0, A[2] + 1.9], 1.1], [ALL + 0.02, [A[0] + 1.75, 0, A[2] + 1.9], 1.6], [NOT + 0.24, [A[0] + 2.3, 0, A[2] + 1.0], 0.6]]; kb.walk(T, K, 0.34); kb.o.position.y += jolt(T, UP, 0.4); kb.o.rotation.set(-0.06, -0.18 + 0.06 * Math.sin(T * 2), 0.05 * Math.sin(T * 3)); kb.u.talk(T, 1);
      // Old Computer: gets a tag on its head, shakes it off, puts its cap on
      const pop1 = NOT + 0.1; pc.at(A[0] + mix(-0.1, 0.3, seg(T, NOT - 0.05, NOT + 0.15, E.io2)), jolt(T, NOT - 0.08, 0.7, 0.2) + thud + jolt(T, WHICH, 0.2) + jolt(T, UP, 0.35), A[2] + mix(0.6, 1.7, seg(T, NOT - 0.1, NOT + 0.1, E.io2)), T > pop1 ? -0.16 * Math.exp(-8 * (T - pop1)) * Math.cos(20 * (T - pop1)) : 0, mix(0.5, 0.62, seg(T, NOT - 0.1, NOT + 0.1))); pc.o.rotation.set(0, -0.06 + 0.5 * seg(T, ONE - 0.1, ONE + 0.2, E.io2) * (1 - seg(T, WHICH - 0.35, WHICH - 0.1, E.io2)), 0.03 * Math.sin(T * 1.9) + ring(T, NOT + 0.25, 0.16, 4, 5)); pc.u.show(T < NOT ? "idle" : T < ONE ? "no" : T < CAP ? "one" : "scan"); pc.u.talk(T, 1); pc.u.wear(T, CAP + 0.05);
      const off = seg(T, NOT + 0.32, NOT + 0.85, E.in2); size(mine, off < 1 ? stamp(T, ALL + 0.05, 2.2) : 0); mine.position.set(1.0 + 1.9 * off, 0.95 + 1.6 * off * (1 - off) * 2 - 4 * off * off, 1.08 + 0.8 * off); mine.userData.swing(ring(T, ALL + 0.05, 0.4, 2, 2.5) - 4 * off); mine.userData.turn(0);
      // you, tagged as well
      you.at(A[0] - 0.95, thud + jolt(T, NOT + 0.1, 0.4) + jolt(T, UP, 0.6), A[2] + 3.0); you.u.pose(0, 0.08 * Math.sin(T * 5) + ring(T, ALL + 0.17, 0.3, 3, 5)); face(you.o, cam); size(yours, T > NOT + 0.6 ? 0 : stamp(T, ALL + 0.17, 2.2)); yours.userData.swing(ring(T, ALL + 0.17, 0.5, 2.2, 2.5));
      gate.visible = T > RISE; gate.position.set(A[0] - 0.1, mix(-6.6, 0, up), A[2] - 1.3); gate.userData.sign(T, [[0, "off"]]);
      rings[0].position.set(A[0] + 0.45, 0.02, A[2] + 1.6); rings[0].userData.run(T, pop1, { to: 4 }); rings[1].position.set(A[0] - 0.1, 0.02, A[2] - 0.6); rings[1].userData.run(T, UP, { from: 1.5, to: 7, dur: 0.8 }); bits.userData.run(T, UP, [A[0], 0.2, A[2] + 0.3]);
    },
  };
}
