// The lesson: an answer as long as a street and one on a postcard. You turn the dial, and the street rolls itself up.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, jumps, stamp, shock, size, clamp, mat, mesh, rbox } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const B = [251, 0, -82], c = CUE.length;
export function length(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); root.position.set(...B); const add = (o) => (root.add(o), o);
  const st = add(P.street(3.0)), pc = actor(add, P.postcard(), { k: 1.2, sh: 3 }), b1 = add(P.battery(0.42, 1.9)), b2 = add(P.battery(0.42, 1.9)), s1 = add(O.blob(1.7, 0.9, 0.4)), s2 = add(O.blob(1.7, 0.9, 0.4)), dial = add(P.dial()), sd = add(O.blob(4.4, 1.6, 0.4)), tick = add(O.badge("check", 0.5)), you = actor(add, O.cursor(), { k: 0.8, sh: 1.2, deep: 0.5 }), gpt = actor(add, O.chatgpt(), { k: 0.5, sh: 1.6 }), ring = add(shock(PAL.white));
  st.position.set(-2.2, 0.11, 3.0);
  return { root, from: c.IN - 0.1, to: c.OUT + 0.3, shakes: [[c.CARD, 0.3], [c.DONE, 0.55]], quick: [[c.TURN + 0.05, c.DONE, 3]],
    views: [[c.IN + 0.42, { look: [B[0] - 0.35, 1.7, B[2]], d: 35, yaw: 0.16, pitch: 0.3 }, E.io4], [c.DIAL - 0.1, { look: [B[0] - 0.35, 1.7, B[2]], d: 34, yaw: 0.04, pitch: 0.31 }, E.sine], [c.DIAL + 0.45, { look: [B[0] - 0.15, 1.95, B[2] + 1], d: 33.5, yaw: -0.04, pitch: 0.26 }, E.io2], [c.OUT, { look: [B[0] - 0.15, 1.95, B[2] + 1], d: 32.5, yaw: -0.14, pitch: 0.24 }, E.sine]],
    update(T) {
      const go = 8 * seg(T, c.OUT - 0.3, c.OUT - 0.02, E.in3); root.position.y = -go;
      const v = mix(1, 0.1, seg(T, c.TURN, c.DONE - 0.05, E.io2)), far = 3 + 15.5 * seg(T, c.IN + 0.1, c.TURN, (p) => p ** 0.85), l = mix(far, 1.9, seg(T, c.TURN + 0.03, c.DONE, E.io2)); st.userData.set(l, T > c.DONE ? 0.001 : mix(1.2, 0.7, clamp(l / 18.5))); st.position.y = 0.11 + jolt(T, c.DONE, 0.3);
      const cheap = pop(T, c.CHEAP - 0.12); [[b1, s1, 0.1, mix(1 - 0.85 * seg(T, c.IN + 0.3, c.TURN), 0.88, 0)], [b2, s2, 2.0, 0.94]].forEach(([b, s, x, lv], i) => { const z = 1.4; size(b, cheap * (T > c.DIAL ? 1 - seg(T, c.DIAL, c.DIAL + 0.2, E.in2) : 1)); b.position.set(x, 0, z); b.userData.level(lv, 0.05 * Math.sin(T * 6 + i)); s.position.set(x, 0.012, z + 0.1); s.visible = b.visible; });
      pc.drop(T, c.CARD, [1.45, 0, -4.4], 7); pc.o.rotation.set(-0.14, -0.12 + 0.05 * Math.sin(T * 1.8), 0.02 * Math.sin(T * 2.4)); { const go2 = 7 * seg(T, c.DIAL - 0.05, c.DIAL + 0.3, E.in2); pc.o.position.x += go2; if (pc.s) { pc.s.position.x += go2; } } size(tick, stamp(T, c.FAST) * (1 - seg(T, c.DIAL - 0.1, c.DIAL + 0.1, E.in2))); tick.position.set(2.85, 2.2, -4.0); face(tick, cam);
      const d = E.back(1.4)(seg(T, c.DIAL, c.DIAL + 0.35)); dial.visible = sd.visible = d > 0; dial.position.set(0.95, -4.5 * (1 - d) + 0.001 + jolt(T, c.DONE, 0.2), 3.0); dial.rotation.y = -0.12; dial.userData.turn(v); sd.position.set(0.95, 0.012, 3.2); ring.position.set(-2.2, 0.13, 2.4); ring.userData.run(T, c.DONE, { from: 1.4, to: 4 });
      gpt.at(-2.2, 0.13 + jolt(T, c.DONE, 0.9, 0.42) + jolt(T, c.CARD, 0.3), mix(1.4, 1.9, seg(T, c.TURN, c.DONE))); gpt.s.visible = false; gpt.show(T > c.DIAL + 0.05); gpt.s.visible = false; gpt.o.scale.multiplyScalar(pop(T, c.DIAL + 0.05)); gpt.o.rotation.set(0, 0.2, 0.05 * Math.sin(T * 3) + 0.25 * Math.sin(Math.PI * seg(T, c.TURN, c.DONE))); gpt.u.turn(T, [c.TURN + 0.2, c.DONE]);
      const tip = dial.userData.tip(v), H = [0.95 + tip[0] + 0.42, tip[1] - 1.05, 4.0], y = jumps(T, [[0, [0.4, 0, 2.4]], [c.CARD + 0.3, [0.9, 0, 0.6], 0.8], [c.FAST + 0.2, [1.3, 0, 0.6], 0.7], [c.CHEAP + 0.2, [1.22, 0, 3.3], 0.6]], 0.34), g = seg(T, c.DIAL + 0.2, c.TURN - 0.05, E.io2), off = seg(T, c.DONE + 0.1, c.DONE + 0.5, E.io2); you.at(mix(mix(y.x, H[0], g), 1.75, off), mix(mix(y.y, H[1], g), 0, off) + 0.8 * Math.sin(Math.PI * g) + 0.9 * Math.sin(Math.PI * off), mix(mix(y.z, H[2], g), 4.3, off), y.s); if (g > 0) you.s.visible = false; face(you.o, cam); you.u.pose(0, 0.07 * Math.sin(T * 4.4));
    },
  };
}
