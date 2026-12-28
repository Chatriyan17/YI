// The rehook: the typing machine the next film opens with, as big as a house. Its arm slams one single letter onto the paper, and then nothing.
// ChatGPT stands on the roof, Keyboard waits.
import { THREE, PAL, E, seg, mix, mat, actor, face, jolt, hop, shock, text3, ring as wobble } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const X = 142, Z = -82, M = -1.6, LETTER = [-1.35, 0.26, 1.35];
export function type(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, GPT, HIT } = CUE.type, END = CUE.button.GO;
  const m = add(P.machine()), road = add(P.paper(6.0)), sh = add(O.blob(12, 7, 0.42)), gpt = add(O.chatgpt()), kb = actor(add, O.keyboard(), { k: 0.46, sh: 0.4 }), you = add(O.cursor()), ysh = add(O.blob(1.2, 0.7, 0.4)), ring = add(shock("#CBB9E0"));
  const letter = add(new THREE.Group()), t3 = text3("T", mat.black(), { size: 1.7, depth: 0.22, bevel: 0.03 }); t3.rotation.x = -Math.PI / 2; t3.position.set(0, 0.03, 0.85); letter.add(t3); // it lies on its back, its foot towards you
  const v = (x, y, d, yaw, pitch = 0.4) => ({ look: [X + x + 0.03 * d, y, Z + 1], d, yaw, pitch }), hits = [[HIT, [LETTER[0], LETTER[1], LETTER[2] - M]]];
  return { root, from: IN - 0.1, to: END + 0.35, shakes: [[GPT, 0.25], [HIT, 0.6]], quick: [[HIT - 0.3, HIT + 0.05, 4]],
    views: [[IN + 0.46, v(0, 3.4, 49, -0.2), E.io4], [HIT - 0.05, v(0, 3.4, 47.5, -0.08), E.sine], [HIT + 0.4, v(-0.05, 3.35, 46, -0.02), E.io2], [END - 0.02, v(-0.05, 3.3, 45, 0.05), E.sine]],
    update(T) {
      const go = 14 * seg(T, END - 0.1, END + 0.26, E.in3), L = LETTER; root.position.y = -go; m.position.set(X, 0.12, Z + M); m.rotation.z = wobble(T, HIT, 0.006, 3, 6); sh.position.set(X, 0.012, Z + M - 1.5);
      road.position.set(X, 0.12, Z + M); road.userData.set(mix(2.2, 6.6, seg(T, IN + 0.25, GPT, E.out2))); m.userData.press(T, [HIT]); m.userData.slam(T, hits, 0.34, 0.3);
      P.carried(T, letter, m, hits[0]); letter.visible = T > HIT - 0.035; /* not while the arm is up behind the headline or passing ChatGPT */ letter.position.x += X; letter.position.y += 0.12; letter.position.z += Z + M;
      const q = T < GPT - 0.42 ? null : hop(T, GPT - 0.42, GPT, [X + 6.5, 4.5, Z + 3], [X - 1.35, 0.12 + P.MH + 0.02, Z + M - 1.25], 1.8); gpt.visible = !!q; if (q) { gpt.position.set(q.x, q.y + jolt(T, HIT, 0.5), q.z); gpt.scale.set(0.5 * (1 - 0.5 * q.s), 0.5 * (1 + q.s), 0.5); gpt.rotation.set(-0.22, 0.08 + 0.1 * Math.sin(T * 1.7), 0.04 * Math.sin(T * 2.6)); gpt.userData.turn(T, [HIT]); }
      const tap = T > HIT + 0.35 ? 0.16 * Math.abs(Math.sin((T - HIT - 0.35) * 5)) : 0; kb.at(X + 1.5, 0.14 + tap + jolt(T, HIT, 0.4), Z + 3.0); kb.o.rotation.set(-0.16, -0.25 + 0.05 * Math.sin(T * 2), 0.04 * Math.sin(T * 5)); kb.u.press(T, 0);
      const yj = jolt(T, HIT, 0.5); you.position.set(X - 2.35, 0.14 + yj, Z + 3.5); you.scale.setScalar(0.74); you.userData.pose(0, 0.08 * Math.sin(T * 4) + 0.3 * seg(T, HIT + 0.2, HIT + 0.5, E.back(2))); face(you, cam); you.visible = T < END - 0.02; ysh.visible = you.visible; ysh.position.set(X - 2.35, 0.135, Z + 3.55); ysh.userData.lift(yj);
      ring.position.set(X + L[0], 0.15, Z + L[2]); ring.userData.run(T, HIT, { from: 0.8, to: 3.0, dur: 0.5 });
    },
  };
}
