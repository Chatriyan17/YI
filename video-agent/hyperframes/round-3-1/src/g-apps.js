// Your turn: any app has a plug. You pull one after the other, the door swings open, and the AI's work is inside.
import { THREE, PAL, E, seg, mix, actor, face, jolt, burst, drop, jumps } from "./lib.js";
import * as O from "./objects.js";
import { tile, plug, TAIL } from "./props.js";
import { CUE } from "./script.js";

const B = [195, 0, -82], X = -0.35, KP = 0.42;
const APPS = [["mail", "REPLIES", -1.17, 3.55, -1], ["photo", "SEARCHES", 1.17, 3.55, 1], ["music", "PICKS", -1.17, 1.22, -1], ["chat", "ANSWERS", 1.17, 1.22, 1]], ORDER = [0, 1, 2, 3];
export function apps(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, PULLS, OUT } = CUE.apps;
  const A = APPS.map(([icon, word, x, y, s], i) => ({ s, x: B[0] + X + x, y, o: add(tile(icon, word, s)), p: add(plug("")), bits: add(burst(12, 40 + i, { size: 0.12, speed: 5, up: 2, colors: [PAL.lav, PAL.white] })) })), you = actor(add, O.cursor(), { k: 0.62, sh: 0.1 }), sh = add(O.blob(6.4, 2.6, 0.4)); sh.position.set(B[0] + X, 0.012, B[2] + 0.1);
  const at = (i) => { const a = A[ORDER[i]]; return [a.x + a.s * 1.75, a.y - 0.75, B[2] + 2.7]; };
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: PULLS.map((t) => [t, 0.25]),
    views: [[IN + 0.42, { look: [B[0] - 0.2, 2.4, B[2]], d: 33, yaw: -0.12, pitch: 0.06 }, E.io4], [OUT, { look: [B[0] - 0.2, 2.4, B[2]], d: 31, yaw: 0.1, pitch: 0.08 }, E.sine]],
    update(T) {
      root.position.y = -9 * seg(T, OUT - 0.3, OUT - 0.02, E.in3); sh.visible = T < OUT - 0.2;
      A.forEach((a, i) => { const t = PULLS[ORDER.indexOf(i)], d = drop(T, IN + 0.3 + 0.05 * i, 3, { fall: 0.2, bounce: 0.1 }), v = seg(T, t + 0.04, t + 0.42, E.back(1.3)), fly = seg(T, t, t + 0.75), k = 1 + 0.05 * Math.exp(-7 * Math.max(0, T - t)) * Math.sin(20 * Math.max(0, T - t)); a.o.position.set(a.x, a.y + 0.02 + d.y * 0, B[2]); a.o.scale.setScalar(k); a.o.userData.open(v); a.o.rotation.z = 0.012 * Math.sin(T * 2 + i);
        // the plug sits in the side of the app, comes out with a jerk and drops
        const tug = 0.12 * seg(T, t - 0.18, t, E.in2), dx = a.s * (1.1 + tug + 2.6 * fly), dy = 1.6 * 4 * fly * (0.35 - fly) * 0.9 - 2.6 * fly * fly; a.p.visible = fly < 1; a.p.scale.setScalar(KP * (1 - seg(fly, 0.75, 1))); a.p.position.set(a.x + dx, a.y - 0.35 + dy, B[2] + 0.1 + 1.6 * fly); a.p.rotation.set(0, a.s > 0 ? Math.PI : 0, a.s * -1.6 * fly); a.bits.userData.run(T, t + 0.05, [a.x + a.s * 1.1, a.y, B[2] + 0.6]); });
      const q = jumps(T, [[IN, [B[0] - 5, 0, B[2] + 2.7]], ...PULLS.map((t, i) => [t - 0.12, at(i), 0.7])], 0.34), pulling = PULLS.reduce((v, t) => v + Math.exp(-9 * Math.max(0, T - t)) * (T > t), 0), side = A[ORDER[PULLS.filter((t) => T > t - 0.3).length - 1] ?? 0].s; you.at(q.x + side * 0.35 * pulling, q.y + 0.05 * Math.sin(T * 4), q.z, q.s * 0.5); you.s.visible = false; you.u.pose(0, side * -0.45 * pulling + 0.06 * Math.sin(T * 5)); face(you.o, cam);
    },
  };
}
