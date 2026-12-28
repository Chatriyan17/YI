// The next round rolls in: a whiteboard, your rule in its corner, and the lines that will push it off.
import { THREE, PAL, E, seg, mix, actor, face, jolt, jumps, blob } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const B = [273, 0, -82], c = CUE.board, END = CUE.button.GO;
export function board(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); root.position.set(...B); const add = (o) => (root.add(o), o), wb = add(P.whiteboard()), sh = add(blob(8, 2.6, 0.4)), gpt = actor(add, O.chatgpt(), { k: 0.44, sh: 1.5 }), you = actor(add, O.cursor(), { k: 0.82, sh: 1.3, deep: 0.5 });
  return { root, from: c.IN - 0.1, to: END + 0.35, shakes: [[c.STOP, 0.3], [c.EDGE, 0.25]], quick: [],
    views: [[c.IN + 0.42, { look: [B[0] - 0.4, 2.35, B[2]], d: 35, yaw: 0.14, pitch: 0.1 }, E.io4], [END - 0.02, { look: [B[0] - 0.4, 2.4, B[2]], d: 33, yaw: -0.1, pitch: 0.1 }, E.sine]],
    update(T) {
      const go = 8 * seg(T, END - 0.2, END + 0.1, E.in3); root.position.y = -go; const x = mix(9, -0.3, seg(T, c.IN, c.STOP, E.out3)), stop = Math.max(0, T - c.STOP + 0.15); wb.position.set(x, 0, -0.4); wb.userData.roll(x); wb.rotation.z = 0.05 * Math.exp(-5 * stop) * Math.sin(13 * stop); sh.position.set(x, 0.012, -0.2);
      // every new line comes in at the foot and moves the others up by one; the rule already touches the edge
      const push = c.LINES.map((t) => seg(T, t, t + 0.3, E.back(1.6))); [0, 1, 2].forEach((i) => { const up = push.slice(i + 1).reduce((a, b) => a + b, 0); wb.userData.line(i, 0.38 + 0.66 * up, Math.max(0, push[i])); }); wb.userData.line(3, 0.38, 0); const e = Math.max(0, T - c.EDGE); wb.userData.rule(0.34 * seg(T, c.EDGE, c.EDGE + 0.2, E.back(2.5)) + c.LINES.reduce((v, t) => v + jolt(T, t, 0.08, 0.25), 0), T > c.EDGE ? 0.035 * Math.sin(T * 9) * Math.exp(-0.6 * e) - 0.02 : 0);
      const q = jumps(T, [[0, [7, 0, 1.8]], [c.STOP + 0.35, [1.15, 0, 1.9], 1.5], [c.EDGE + 0.3, [1.15, 0, 1.9], 0.5]], 0.4); gpt.at(q.x, q.y, q.z, q.s).sway(T, -0.15); gpt.u.turn(T, [c.STOP + 0.4, c.LINES[1], c.EDGE]);
      const y = jumps(T, [[0, [-3.2, 0, 2.0]], [c.STOP + 0.1, [-2.4, 0, 2.0], 1.2], [c.LINES[0] + 0.3, [-2.0, 0, 2.0], 0.5], [c.LINES[2] + 0.3, [-2.3, 0, 2.0], 0.6], [c.EDGE + 0.35, [-1.8, 0, 2.0], 1.3]], 0.36); you.at(y.x, y.y, y.z, y.s); face(you.o, cam); you.u.pose(0, 0.08 * Math.sin(T * 4.4));
    },
  };
}
