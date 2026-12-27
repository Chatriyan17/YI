// Claude walks through a dark house, and with every idea a lamp comes on. ChatGPT turns up with a bulb that fits nowhere. Then the lamps go out,
// one after the other, and one corner is left: a stand with nothing on it.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, size, jumps, hop, kf, put } from "./lib.js";
import * as O from "./objects.js";
import { pendant, labels, refill, table15, corner, bulb, foot, stem } from "./props.js";
import { relit } from "./logos.js";
import { CUE } from "./script.js";

const B = [228, 0, -82], ST = [0, 6.2, 12.6, 19.2], CX = 27, slow = (T, t, d = 0.5) => seg(T, t, t + d, E.io2);
const { LAMPS, RUNS, OFF } = CUE.rooms;
/** how bright each of the four lamps is */
export const lit = (T) => [...LAMPS, RUNS - 0.3].map((t, i) => slow(T, t) * (1 - slow(T, OFF[i], 0.42)));
export const HANG = ST.map((x) => [B[0] + x, 4.1, B[2] + 1.6]);
export function rooms(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, JOKE, NO, PARTS, CORNER, ASK } = CUE.rooms, OUT = CUE.button.GO;
  const lamps = ST.map(() => add(pendant(4.75, 2.6))), wall = add(labels()), carton = add(refill()), tb = add(table15()), cl = actor(add, relit(O.claude(), 1.75), { k: 0.42, sh: 1.8 }), you = actor(add, O.cursor(), { k: 0.74, sh: 1.2, deep: 0.55, dz: 0.05 }), gpt = actor(add, relit(O.chatgpt(), 1.75), { k: 0.46, sh: 2.3 }), idea = add(bulb({ capless: true })), sw = actor(add, relit(O.swiggy(), 1.75), { k: 0.48, sh: 1.8 }), three = [add(foot()), add(stem()), add(bulb())], cn = add(corner());
  const X = (i) => B[0] + ST[i]; lamps.forEach((l, i) => l.position.set(X(i), 0, B[2] - 0.1)); wall.position.set(X(0) + 0.25, 0, B[2] - 0.6); carton.position.set(X(1) + 0.35, 0, B[2] - 0.4); tb.position.set(X(2), 0, B[2] - 0.4); cn.position.set(B[0] + CX, 0, B[2]);
  const eye = (x, y, d, yaw, pitch, z = 0) => ({ look: [x, y, B[2] + z], d, yaw, pitch });
  return { root, from: IN - 0.1, to: OUT + 0.4, shakes: [[RUNS + 0.5, 0.3]],
    views: [[IN + 0.42, eye(X(0) - 0.1, 2.6, 34, 0.12, 0.08), E.io4], [LAMPS[0], eye(X(0) - 0.05, 2.6, 32, 0.04, 0.08), E.sine], [LAMPS[1] - 0.42, eye(X(0) + 0.1, 2.6, 30.5, -0.02, 0.08), E.sine], [LAMPS[1], eye(X(1) + 0.0, 2.6, 33, 0.05, 0.08), E.io3], [LAMPS[2] - 0.42, eye(X(1) + 0.05, 2.6, 31.5, -0.02, 0.08), E.sine], [LAMPS[2], eye(X(2) - 0.05, 2.35, 34, 0.04, 0.2), E.io3], [RUNS - 0.35, eye(X(2), 2.35, 32, -0.03, 0.22), E.sine], [RUNS + 0.1, eye(X(3) - 0.05, 2.7, 35, 0.05, 0.08), E.io3], [NO, eye(X(3) - 0.05, 2.7, 34, 0.0, 0.08), E.sine], [OFF[0] - 0.12, eye(X(3) - 0.05, 2.65, 33, -0.05, 0.08), E.sine], [OFF[0] + 0.42, eye(X(1) + 2.6, 3.0, 66, -0.02, 0.1), E.io3], [CORNER, eye(X(1) + 5.0, 3.0, 64, -0.03, 0.1), E.sine], [ASK - 0.2, eye(B[0] + CX - 0.1, 2.7, 33, 0.08, 0.09), E.io3], [OUT - 0.02, eye(B[0] + CX - 0.05, 2.75, 30.5, -0.05, 0.09), E.sine]],
    update(T) {
      const on = lit(T); lamps.forEach((l, i) => { l.userData.on(on[i]); l.userData.top.rotation.z = 0.025 * Math.sin(T * 1.6 + i * 1.7); });
      wall.userData.find(seg(T, LAMPS[0] + 0.2, LAMPS[0] + 0.55, E.back(1.4))); carton.userData.fill(kf(T, [LAMPS[1] + 0.12, 0.04], [LAMPS[1] + 0.85, 0.97, E.io2])); for (let i = 0; i < 15; i += 1) tb.userData.seat(i, pop(T, LAMPS[2] + 0.12 + 0.05 * i));
      // Claude goes from room to room with neat hops
      const z = B[2] + 2.1, y = 0, c = jumps(T, [[0, [X(0) - 6, y, z]], [IN + 0.65, [X(0) - 2.1, y, z], 1.4], [LAMPS[1] + 0.04, [X(1) - 2.1, y, z], 2.6], [LAMPS[2] + 0.04, [X(2) - 2.5, y, z + 0.6], 2.6], [RUNS - 0.02, [X(3) - 2.75, y, z - 1.2], 1.2]], 0.34); cl.at(c.x, c.y + jolt(T, PARTS[2] + 0.5, 0.25), c.z, c.s); cl.o.rotation.set(0, 0.14, 0.03 * Math.sin(T * 2.2)); cl.u.spark(T, { flares: LAMPS }); cl.u.talk(T, 1);
      // you follow it, and end up alone in front of the corner
      const u = jumps(T, [[0, [X(0) - 7, 0, z + 0.6]], [IN + 0.8, [X(0) + 1.7, 0, z + 0.4], 1.6], [LAMPS[1] + 0.1, [X(1) + 2.0, 0, z], 2.0], [LAMPS[2] + 0.12, [X(2) + 1.75, 0, z + 1.0], 2.0], [RUNS + 0.05, [X(3) + 0.35, 0, z + 1.2], 1.8], [CORNER + 0.25, [B[0] + CX - 3.4, 0, z], 1.6], [ASK - 0.05, [B[0] + CX - 1.5, 0, z + 0.4], 1.2]], 0.42); you.at(u.x, u.y + jolt(T, LAMPS[0] + 0.5, 0.45) + jolt(T, RUNS + 0.6, 0.5) + jolt(T, ASK + 0.1, 0.5), u.z, u.s); you.u.pose(u.s * 0.5, 0.08 * Math.sin(T * 5)); face(you.o, cam);
      // ChatGPT comes running with a bulb that has no thread. It stays dark, of course
      const g = jumps(T, [[0, [X(3) + 8, 0, B[2] + 1.0]], [RUNS + 0.06, [X(3) + 5.2, 0, B[2] + 1.0], 0.8], [RUNS + 0.3, [X(3) + 3.0, 0, B[2] + 1.0], 0.8], [RUNS + 0.54, [X(3) + 1.6, 0, B[2] + 1.0], 0.8]], 0.24), shame = seg(T, PARTS[2] + 0.3, PARTS[2] + 0.7, E.io2); gpt.show(T > RUNS - 0.35); gpt.at(g.x, g.y + jolt(T, JOKE + 0.25, 0.3), g.z, g.s - 0.12 * shame); gpt.o.rotation.set(0, -0.15, 0.04 * Math.sin(T * 3) - 0.1 * shame); gpt.u.talk(T, 1); gpt.u.turn(T, [RUNS + 0.54, JOKE + 0.3]);
      idea.visible = T > RUNS - 0.35; idea.scale.setScalar(0.5); idea.position.set(g.x + 0.05, g.y * 0.7 + 1.36 - 0.3 * shame + 0.07 * Math.sin(T * 3), g.z + 0.1); idea.rotation.set(0, 0, 0.12 * Math.sin(T * 5) + 0.3 * shame);
      // Swiggy only holds up the three parts
      const s = hop(T, NO - 0.32, NO, [X(3) - 6, 0, z + 0.2], [X(3) - 1.2, 0, z + 0.2], 1.5); sw.show(T > NO - 0.32); sw.at(s.x, s.y + PARTS.reduce((v, t) => v + jolt(T, t, 0.16, 0.2), 0), s.z, s.s); sw.o.rotation.set(0, Math.atan2(cam.position.x - sw.o.position.x, cam.position.z - sw.o.position.z) + 0.05 * Math.sin(T * 1.9), 0.04 * Math.sin(T * 2.7)); sw.u.talk(T, 1);
      const KS = [0.52, 0.74, 0.42]; three.forEach((p, i) => { size(p, KS[i] * pop(T, PARTS[i])); p.position.set(X(3) + [-2.95, -1.7, -0.6][i], [2.5, 2.45, 2.2][i] + 0.06 * Math.sin(T * 3 + i), z + 0.3); p.rotation.y = 0.1 * Math.sin(T * 2 + i); });
      // the last corner
      const q = cn.userData.q, a = pop(T, ASK, 1e9, 0.4); size(q, a); q.position.set(0, cn.userData.TOP + 1.45 + 0.09 * Math.sin(T * 2.2), 0); q.rotation.y = 0.35 * Math.sin(T * 1.5); const go = 11 * seg(T, OUT - 0.26, OUT + 0.02, E.in3); cn.position.y = -go; cn.visible = T > CORNER - 0.05; void mix; void put; void PAL;
      if (go) you.o.position.y -= go;
    },
  };
}
