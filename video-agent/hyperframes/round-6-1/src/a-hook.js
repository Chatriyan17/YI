// Three towers, three heads. One is still under its cloth, and you hold the corner. ChatGPT flexes, Old Computer leans over, and then the third roof clears its throat.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, burst, hop, size, clamp, ring as wobble } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const Z = -82, RY = P.ROOF + 0.09;
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { FLEX, YES, MINE, CLOTH, FIRST, KB, BANG, STOP } = CUE.hook, END = CUE.intro.SLAM, UP = CLOTH + 0.42;
  const tw = [0, 1, 2].map((i) => { const t = add(P.tower(i, { shut: true })); return t; }), sh = add(O.blob(11, 5, 0.4)), br = add(P.brain()), pc = add(O.computer({ yes: ["YES."], mine: ["MINE."], who: ["?"] })), gpt = add(O.chatgpt()), cl = add(P.cloth()), you = add(O.cursor()), lift = add(P.lift(3.2)), kb = add(O.keyboard()), dust = [0, 1, 2].map((i) => add(burst(9, 20 + i, { size: 0.14, speed: 4.5, up: 1.5, colors: [PAL.white, "#D9C8B4"] })));
  const v = (x, y, d, yaw, pitch, roll = 0) => ({ look: [x + 0.012 * d, y, Z], d, yaw, pitch, roll });
  return { root, from: -1, to: END, shakes: BANG.map((t, i) => [t, 0.35 + 0.1 * i]), quick: [],
    views: [[0, v(0, 10.0, 38, -0.16, -0.17)], [YES - 0.1, v(0.05, 10.45, 34, -0.04, -0.13), E.sine], [MINE + 0.15, v(0.25, 10.9, 31.5, 0.08, -0.1), E.io2], [CLOTH - 0.1, v(0.2, 10.9, 31.5, 0.08, -0.1), E.sine], [CLOTH + 0.5, v(-0.35, 10.85, 32, -0.1, -0.08), E.io3], [KB - 0.05, v(-0.45, 11.0, 29.5, -0.14, -0.07), E.sine], [KB + 0.5, v(-0.1, 10.05, 38, 0.02, -0.08), E.io3], [STOP, v(-0.1, 10.05, 37, 0.08, -0.07), E.sine], [STOP + 0.12, v(0, 10.3, 32, 0.08, -0.07, 0.03), E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03), hitAt = [BANG[0], BANG[1], BANG[2]], sway = (i) => wobble(T, hitAt[i], 0.02, 3.2, 6);
      tw.forEach((t, i) => { t.position.set(P.TX(i), 0, Z); t.rotation.z = sway(i); }); sh.position.set(0, 0.012, Z + 0.4);
      const bump = (i) => jolt(T, hitAt[i], 0.45, 0.32), turnL = seg(T, UP, UP + 0.25, E.back(1.6)) * (1 - 0.8 * seg(T, KB, KB + 0.3));
      // ChatGPT in the middle of a flex
      const fl = 0.13 * Math.sin(Math.PI * clamp((T - FLEX + 0.1) / 0.5)) + 0.05 * Math.sin(T * 3.1); gpt.position.set(P.TX(2), RY + bump(2) + jolt(T, 0.25, 0.35, 0.4) + jolt(T, MINE, 0.25), Z); gpt.scale.set(0.58 * (1 + fl * 0.6), 0.58 * (1 + fl), 0.58); gpt.rotation.set(0, -0.22 - 0.55 * turnL + 0.08 * Math.sin(T * 1.6), 0.05 * Math.sin(T * 2.4) - sway(2)); gpt.userData.talk(T, 1); gpt.userData.turn(T, [0.5, FLEX, UP + 0.1]);
      const lean = seg(T, YES - 0.05, YES + 0.2, E.back(1.5)) * (1 - seg(T, UP - 0.1, UP + 0.15)); pc.position.set(P.TX(1), RY + bump(1) + jolt(T, MINE, 0.3), Z); pc.scale.setScalar(0.58); pc.rotation.set(0, 0.1 + 0.35 * lean - 0.75 * turnL + 0.06 * Math.sin(T * 1.9), -0.17 * lean + 0.02 * Math.sin(T * 2.7)); pc.userData.show(T > UP ? "who" : T > MINE - 0.06 ? "mine" : T > YES ? "yes" : "idle"); pc.userData.talk(T, 1);
      // the third head: a lump under a cloth, asleep; it clears its throat, the cloth slides off, and it sits up
      const wake = seg(T, UP - 0.1, UP + 0.24, E.back(2.2)), off = seg(T, CLOTH, CLOTH + 0.62, E.in2), br0 = 0.025 * Math.sin(T * 2.6) * (1 - wake); br.visible = T > CLOTH - 0.05; br.position.set(P.TX(0), RY + jolt(T, FIRST, 0.4) + bump(0), Z); br.scale.set(1.02 + 0.06 * (1 - wake), mix(0.74, 1.04, wake), 1.0); br.rotation.set(0, 0.3 * wake + 0.12 * Math.sin(T * 2.2), 0.05 * Math.sin(T * 3.4) * wake); br.userData.talk(T, 1);
      cl.visible = off < 1; cl.position.set(P.TX(0) - 3.6 * off, RY + 1.7 * Math.sin(Math.PI * off * 0.8) - 1.5 * off, Z + 0.7 * off); cl.scale.set(1 + 0.25 * off + 0.02 * Math.sin(T * 2.6), 1 + br0 * 2 + jolt(T, 1.9, 0.07, 0.3) + jolt(T, MINE + 0.25, 0.1, 0.3) - 0.2 * off, 1 - 0.3 * off); cl.rotation.z = 0.7 * off;
      // you: first at the corner of the cloth, then on the roof with your own brain, at last on the lift
      const rest = [P.TX(0) - 0.72, RY, Z + 1.0], c0 = [P.TX(0) - 0.85, RY - 0.42 + 0.06 * Math.sin(T * 5), Z + 1.55], q = T < CLOTH ? { x: c0[0], y: c0[1], z: c0[2], s: 0 } : T < CLOTH + 0.62 ? hop(T, CLOTH, CLOTH + 0.5, c0, [P.TX(0) + 1.12, RY + 0.1, Z + 1.2], 1.8) : { x: P.TX(0) + 1.12, y: RY + 0.1 + jolt(T, FIRST, 0.5) + bump(0) + 0.06 * Math.sin(T * 4), z: Z + 1.2, s: 0 };
      you.position.set(q.x, q.y, q.z); you.scale.setScalar(0.62); you.userData.pose(q.s, 0.1 * Math.sin(T * 5) - 0.25 * (T < CLOTH ? 1 : 0)); face(you, cam);
      // Keyboard comes up in a lift and bangs on all three
      const y = mix(1.5, 7.3, seg(T, KB, KB + 0.42, E.back(1.1))), stops = [[KB + 0.4, 0], [BANG[0], P.TX(0)], [BANG[1], P.TX(1)], [BANG[2], P.TX(2) - 0.2]]; let x = 0; for (let i = 1; i < 4; i += 1) x = mix(x, stops[i][1], seg(T, Math.max(stops[i - 1][0] + 0.05, stops[i][0] - 0.3), stops[i][0] - 0.03, E.io2)); const slam = BANG.reduce((a, t) => a + (T > t - 0.12 ? (T < t ? seg(T, t - 0.12, t, E.in2) : Math.exp(-14 * (T - t))) : 0), 0), up = T > KB - 0.05;
      lift.visible = kb.visible = up; lift.position.set(x, y - 0.1, Z + 2.9); lift.rotation.z = 0.02 * Math.sin(T * 6); kb.position.set(x, y, Z + 3.1 - 0.75 * slam); kb.scale.setScalar(0.56); kb.rotation.set(-0.35 * slam, 0.1 * Math.sin(T * 2), 0.04 * Math.sin(T * 8)); kb.userData.talk(T, 1); kb.position.y += 0.14 * slam;
      dust.forEach((d, i) => d.userData.run(T, BANG[i], [P.TX(i), 7.9, Z + 1.5]));
    },
  };
}
