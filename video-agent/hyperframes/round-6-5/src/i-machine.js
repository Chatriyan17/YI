// The next film's stars: the ball machine and the cat (post 25). The same ball from the same place, twice: left, then right.
import { THREE, PAL, E, seg, mix, actor, face, jolt } from "./lib.js";
import * as O from "./objects.js";
import { BM, way, ball, ballMachine, cat } from "./p25.js";
import { CUE } from "./script.js";

const B = [252, 0, -82], c = CUE.machine;
export function machine(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); root.position.set(...B); const add = (o) => (root.add(o), o), look = (x, y, z) => [B[0] + x, B[1] + y, B[2] + z], MX = -1.95, CX = 2.75;
  const m = add(ballMachine()), ways = [way([-1, 1, -1, -1, 1, -1], c.ONE, { hop: 0.17, fall: 0.22 }), way([1, 1, -1, 1, 1, 1], c.TWO, { hop: 0.17, fall: 0.22 })], balls = ways.map(() => ball()), gpt = actor(add, O.chatgpt(), { k: 0.5, sh: 0.01 }), you = actor(add, O.cursor(), { k: 0.75, sh: 0.01 }), ca = add(cat()), s1 = add(O.blob(8.2, 3.4, 0.4)), s2 = add(O.blob(6.4, 4.2, 0.42)); m.add(...balls); m.position.x = MX; ca.position.set(CX, 0, 0.9); s1.position.set(MX, 0.012, 0.3); s2.position.set(CX, 0.013, 1.1);
  return { root, from: c.IN - 0.1, to: CUE.button.GO + 0.3, shakes: [], quick: [],
    views: [[c.IN + 0.42, { look: look(0.35, 4.4, 0), d: 55.5, yaw: 0.14, pitch: 0.07 }, E.io4], [CUE.button.GO - 0.02, { look: look(0.35, 4.38, 0), d: 53, yaw: -0.06, pitch: 0.07 }, E.sine]],
    update(T) {
      const go = 12 * seg(T, CUE.button.GO - 0.22, CUE.button.GO + 0.08, E.in3); root.position.y = B[1] - go; m.userData.hit(T, ways, 0); m.userData.mark(0);
      balls.forEach((b, i) => { b.userData.set(ways[i], T); b.visible = i === 0 || T > c.TWO - 0.22; if (i === 1 && T < c.TWO) b.scale.setScalar(E.back(2)(seg(T, c.TWO - 0.22, c.TWO - 0.04))); });
      gpt.at(MX - 0.95, BM.TOP + jolt(T, c.ONE, 0.25) + jolt(T, c.TWO, 0.25) + jolt(T, ways[1].end + 0.1, 0.35), 0.2).sway(T, 0.05); gpt.u.turn(T, [c.ONE, c.TWO, ways[1].end]); you.at(MX + 1.05, BM.TOP + jolt(T, c.ONE - 0.05, 0.3) + jolt(T, c.TWO - 0.05, 0.3) + jolt(T, ways[1].end + 0.05, 0.4), 0.3); you.u.pose(0, 0.09 * Math.sin(T * 5)); face(you.o, cam);
      // the cat follows each ball with its head, and is not surprised
      const w = ways[T < c.TWO ? 0 : 1], q = w.at(T), u = ca.userData, on = seg(T, c.ONE, c.ONE + 0.3); u.head(-0.62 * on + 0.1 * q.x, 0.05 * Math.sin(T * 1.7), mix(0, -0.22 + 0.32 * (1 - (q.y - 1) / 5.4), on)); u.eyes(T > ways[1].end ? 0.95 : T > ways[0].end && T < c.TWO ? 0.35 : 0.7); u.ear(jolt(T, ways[0].end, 1, 0.3), jolt(T, ways[1].end, 1, 0.3) + jolt(T, c.TWO, 0.7, 0.3)); u.tail(T * 1.6, 1); u.breathe(T);
    },
  };
}
