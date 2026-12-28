// The hook: your square wheel crashes down. The robot loves it, then it loves the opposite just as much.
import { THREE, PAL, E, seg, mix, actor, face, jolt, drop, jumps, shock, burst, blob } from "./lib.js";
import * as O from "./objects.js";
import { squareWheel } from "./props.js";
import { CUE } from "./script.js";

const A = [0, 0, -82];
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { LAND, KB, PUSH, LEAN, PLANT, SPIN, PC, STOP } = CUE.hook, END = CUE.intro.SLAM;
  const w = add(squareWheel(3.6)), wsh = add(blob(5.2, 2.2, 0.45)), bot = actor(add, O.robot(), { k: 0.8, sh: 2 }), kb = actor(add, O.keyboard(), { k: 0.46, sh: 2.4 }), pc = actor(add, O.computer({ all: ["EVERYBODY ?"] }), { k: 0.72, sh: 3.2 }), you = actor(add, O.cursor(), { k: 0.72, sh: 1.3, deep: 0.55, dz: 0.05 });
  return { root, from: -1, to: END, shakes: [[LAND, 0.6]],
    views: [[0, { look: [A[0], 2.3, A[2]], d: 31, yaw: -0.3, pitch: 0.1 }], [STOP, { look: [A[0], 2.3, A[2]], d: 31, yaw: 0.3, pitch: 0.11 }, E.sine]],
    update(now) {
      const T = Math.min(now, STOP + 0.03);
      w.position.set(A[0], 0, A[2]); wsh.position.set(A[0], 0.012, A[2] + 0.2);
      bot.at(A[0] + 2.6, 0, A[2] + 0.4).sway(T, -0.2); bot.u.arms(2.6, 2.6); bot.u.talk(T);
      you.at(A[0] - 2.5, 0, A[2] + 0.8).sway(T); face(you.o, cam); kb.show(0); pc.show(0);
    },
  };
}
