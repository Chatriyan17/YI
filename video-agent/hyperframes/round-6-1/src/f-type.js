// The rehook: a typing machine as big as a house. ChatGPT jumps on a key, one single letter lands on the paper, and then nothing. Keyboard waits.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, hop, shock, burst, ring as wobble } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const X = 142, Z = -82;
export function type(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, GPT, HIT } = CUE.type, END = CUE.button.GO;
  const m = add(P.typewriter()), sh = add(O.blob(11, 7, 0.42)), gpt = add(O.chatgpt()), kb = actor(add, O.keyboard(), { k: 0.44, sh: 0.1 }), you = add(O.cursor()), ring = add(shock(PAL.lav, { flat: false, w: 0.05 })), U = m.userData, K = U.KEY;
  const v = (x, y, d, yaw, pitch = 0.1) => ({ look: [X + x + 0.02 * d, y, Z], d, yaw, pitch });
  return { root, from: IN - 0.1, to: END + 0.35, shakes: [[HIT, 0.6]], quick: [[HIT - 0.12, HIT + 0.05, 4]],
    views: [[IN + 0.46, v(0, 4.7, 45, -0.2), E.io4], [HIT - 0.05, v(0, 4.8, 43, -0.08), E.sine], [HIT + 0.4, v(-0.1, 4.9, 41, -0.02), E.io2], [END - 0.02, v(-0.1, 4.95, 39.5, 0.05), E.sine]],
    update(T) {
      const go = 12 * seg(T, END - 0.1, END + 0.26, E.in3); root.position.y = -go; m.position.set(X, 0, Z); sh.position.set(X, 0.012, Z + 0.3); m.scale.setScalar(1); m.rotation.z = wobble(T, HIT, 0.008, 3, 6);
      const p = seg(T, HIT - 0.08, HIT) * (1 - 0.6 * seg(T, HIT + 0.12, HIT + 0.3)), s = seg(T, HIT - 0.12, HIT, E.in2) * (1 - seg(T, HIT + 0.08, HIT + 0.4, E.io2)); U.press(p); U.strike(s); U.letter.visible = T > HIT - 0.02; U.letter.scale.setScalar(1 + 0.25 * Math.exp(-9 * Math.max(0, T - HIT)) * Math.cos(20 * (T - HIT))); U.caret.visible = T < HIT || Math.sin((T - HIT) * 5.2) > -0.2; U.caret.position.x = T < HIT ? -1.45 : -0.62;
      const from = [X + K[0] - 1.0, 8.6, Z + 5], at = [X + K[0], K[1] + 0.1, Z + K[2] + 0.1], q = T < HIT - 0.42 ? null : hop(T, HIT - 0.42, HIT, [X + 4.6, 5.0, Z + 5.5], at, 1.6); gpt.visible = !!q; if (q) { gpt.position.set(q.x, q.y - 0.16 * p + 0.04 * Math.sin((T - HIT) * 3), q.z); gpt.scale.set(0.5 * (1 - 0.5 * q.s), 0.5 * (1 + q.s), 0.5); gpt.rotation.set(0, 0.1 * Math.sin(T * 1.7), 0.05 * Math.sin(T * 2.6)); gpt.userData.turn(T, [HIT]); }
      const tap = T > HIT + 0.35 ? 0.16 * Math.abs(Math.sin((T - HIT - 0.35) * 5)) : 0; kb.at(X - 1.2, 7.02 + tap + jolt(T, HIT, 0.35), Z - 1.3); kb.o.rotation.set(-0.12, 0.12 + 0.05 * Math.sin(T * 2), 0.05 * Math.sin(T * 3)); kb.u.press(T, 0);
      you.position.set(X + 1.75, 7.0 + jolt(T, HIT, 0.5) + 0.05 * Math.sin(T * 4), Z - 1.3); you.scale.setScalar(0.7); you.userData.pose(0, 0.1 * Math.sin(T * 4) + 0.35 * seg(T, HIT + 0.2, HIT + 0.5, E.back(2))); face(you, cam); you.visible = T < END - 0.02;
      ring.position.set(X - 1.45, 5.65, Z - 1.1); ring.userData.run(T, HIT, { from: 0.6, to: 2.2, dur: 0.5 });
    },
  };
}
