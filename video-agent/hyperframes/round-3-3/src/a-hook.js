// EXAMPLE, to be replaced: how a scene is written. Gamma, PowerPoint and Swiggy arrive, a wish is typed, slides come out of it.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, shock, burst, size, show } from "./lib.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";

const A = [0, 0, -82]; // where this set stands: x to the right, z = -82 for every set
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { G, TYPE, SEND, P, S, STOP } = CUE.hook, END = CUE.intro.SLAM;
  // everything is made once, here ...
  const g = actor(add, O.gamma(), { k: 0.5, sh: 2.6 }), p = actor(add, O.powerpoint(), { k: 0.5, sh: 2.6 }), s = actor(add, O.swiggy(), { k: 0.48, sh: 2 }), you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.55, dz: 0.05 });
  const box = add(O.promptBox(["8 slides on AI", "for young designers"], { w: 4.6 })), deck = O.DECK.map((d) => add(O.slide(d, { w: 1.62, thin: 0.8 }))), ring = add(shock(PAL.white)), bits = add(burst(20, 3, { size: 0.16, speed: 7, up: 3, colors: [PAL.white, PAL.lav] }));
  return { root, from: -1, to: END, shakes: [[G, 0.6], [P, 0.5]], quick: [[G - 0.12, G + 0.06, 4]],
    views: [[0, { look: [A[0], 2.3, A[2]], d: 32, yaw: -0.14, pitch: 0.09 }], [STOP, { look: [A[0], 2.3, A[2]], d: 31, yaw: 0.1, pitch: 0.11 }, E.sine], [STOP + 0.12, { look: [A[0] + 0.1, 2.4, A[2]], d: 26, yaw: 0.1, pitch: 0.11, roll: 0.03 }, E.out3]],
    // ... and here everything gets its place, for any film second T, in any order
    update(now) {
      const T = Math.min(now, STOP + 0.03); // "Stop.": everybody freezes
      g.drop(T, G, [A[0] - 2.2, 0, A[2]]).sway(T, 0.1).u.talk(T, 1); g.u.float(T);
      p.drop(T, P, [A[0] + 0.1, 0, A[2]]).sway(T, 0, 1).u.talk(T, 1);
      s.hop(T, S - 0.4, S, [A[0] + 6, 0, A[2]], [A[0] + 2.3, 0, A[2]], 1.6).sway(T, -0.1, 2).u.talk(T, 1);
      you.at(A[0] - 0.8, jolt(T, P, 0.4), A[2] + 2); you.u.pose(0, 0.08 * Math.sin(T * 5)); face(you.o, cam);
      size(box, pop(T, TYPE - 0.1, SEND + 0.5)); box.position.set(A[0], 3.9, A[2] + 0.5); face(box, cam); box.userData.type(T, TYPE, SEND - 0.1); box.userData.press(T, SEND);
      deck.forEach((d, i) => { size(d, pop(T, SEND + 0.6 + 0.07 * i)); d.position.set(A[0] - 2.75 + (i % 4) * 1.84, 4.5 - Math.floor(i / 4) * 1.18, A[2] - 0.4); });
      ring.position.set(A[0] - 2.2, 0.02, A[2]); ring.userData.run(T, G, { to: 5 }); bits.userData.run(T, G, [A[0] - 2.2, 0.2, A[2] + 0.3]);
    },
  };
}
