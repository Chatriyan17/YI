// How long is the next answer? Old Computer runs its tape into the fog. ChatGPT looks out of it, and when the fog lifts, the paper simply ends behind it.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, jumps, clamp, print } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const B = [185, 0, -82], c = CUE.fog, RY = -0.4, L = 10.5, END = [3.35, 0.02, -8.2]; // the far end of the paper, and which way it comes
export function fog(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); root.position.set(...B); const add = (o) => (root.add(o), o), on = (l, x = 0) => [END[0] + Math.sin(RY) * l + Math.cos(RY) * x, 0.03, END[2] + Math.cos(RY) * l - Math.sin(RY) * x];
  const road = add(P.paper(3.8)), sh = add(O.blob(6, 13, 0.3)), tape = add(P.tape(16)), pc = actor(add, O.computer({ long: ["HOW LONG", "IS IT?"], q: (x, w, h) => print(x, "?", w / 2, h / 2 + 0.45, 0.9, { set: "head" }) }), { k: 0.82, sh: 3.4 }), gpt = actor(add, O.chatgpt(), { k: 0.78, sh: 2.4 }), you = actor(add, O.cursor(), { k: 0.8, sh: 1.3, deep: 0.5 });
  road.position.set(...END); road.rotation.y = RY; road.userData.set(L); sh.position.set(...on(L / 2)); sh.position.y = 0.011; sh.rotation.z = RY;
  const M = [[2.6, 2.2, -4.6, 9, 6], [5.6, 2.4, -5.4, 9, 7], [-0.6, 1.8, -6.0, 9, 5.5], [3.6, 3.0, -7.2, 13, 8], [-3.8, 1.6, -7.4, 9, 5], [7.4, 1.6, -4.4, 8, 5], [2.2, 0.9, -3.7, 7, 2.8], [4.6, 1.0, -4.0, 7, 3]].map(([x, y, z, w, h], i) => { const m = add(P.mist(w, h, 0.95)); m.userData.p = [x, y, z]; m.renderOrder = 12 + i; return m; });
  return { root, from: c.IN - 0.1, to: c.OUT + 0.3, shakes: [[c.SNAP + 0.16, 0.4]], quick: [[c.SNAP - 0.02, c.SNAP + 0.2, 4]],
    views: [[c.IN + 0.42, { look: [B[0] - 0.2, 2.2, B[2] - 1], d: 34, yaw: 0.14, pitch: 0.24 }, E.io4], [c.GPT, { look: [B[0] - 0.1, 2.2, B[2] - 1.4], d: 32.5, yaw: 0.04, pitch: 0.25 }, E.sine], [c.BACK + 0.1, { look: [B[0], 2.1, B[2] - 2.4], d: 32, yaw: -0.04, pitch: 0.27 }, E.io2], [c.OUT, { look: [B[0] - 0.1, 2.1, B[2] - 2.6], d: 30.5, yaw: -0.14, pitch: 0.3 }, E.sine]],
    update(T) {
      const go = 8 * seg(T, c.OUT - 0.3, c.OUT - 0.02, E.in3); root.position.y = -go; const lift = seg(T, c.BACK, c.BACK + 0.6, E.io2);
      M.forEach((m, i) => { const [x, y, z] = m.userData.p; m.position.set(x + 0.4 * Math.sin(T * 0.8 + i * 1.7) + (i % 2 ? 7 : -7) * lift, y + 0.15 * Math.sin(T * 1.1 + i), z - 1.2); m.material.opacity = 0.95 * (1 - lift) * seg(T, c.IN + 0.05, c.IN + 0.4) * (go > 0 ? 0 : 1); m.visible = m.material.opacity > 0.01; face(m, cam); });
      // the tape runs out and out, then snaps back with nothing on it
      const out = 0.5 + 14 * seg(T, c.IN + 0.35, c.GPT + 0.2, E.io2), len = mix(out, 0.25, seg(T, c.SNAP, c.SNAP + 0.16, E.in2)), hit = Math.max(0, T - c.SNAP - 0.16) * (T > c.SNAP + 0.16); tape.position.set(...on(L - 1.0, -0.2)); tape.rotation.y = RY; tape.userData.pull(len); tape.userData.box.scale.set(1 + 0.2 * Math.exp(-8 * hit) * Math.sin(26 * hit), 1 - 0.2 * Math.exp(-8 * hit) * Math.sin(26 * hit), 1);
      pc.at(-2.75, jolt(T, c.IN + 0.55, 0.3) + jolt(T, c.SNAP + 0.16, 0.7, 0.4), -0.6).sway(T, 0.25); pc.u.show(T > c.SNAP + 0.16 ? "q" : "long"); pc.u.talk(T, 1); pc.o.rotation.y -= 0.12 * seg(T, c.IN + 0.4, c.GPT);
      // ChatGPT comes out of the white and shrugs
      const q = jumps(T, [[0, on(-0.4)], [c.GPT + 0.02, on(5.0, 0.3), 1.6], [c.SNAP + 0.1, on(4.7, 0.3), 0.5], [c.BACK + 0.25, on(1.5), 0.9]], 0.34); gpt.show(T > c.GPT - 0.34); gpt.at(q.x, q.y, q.z, q.s, 0.78 * pop(T, c.GPT - 0.34, 1e9, 0.2)); gpt.s.position.y = 0.04; const shrug = Math.sin(Math.PI * seg(T, c.GPT + 0.1, c.GPT + 0.6)) - Math.sin(Math.PI * seg(T, c.SNAP, c.SNAP + 0.5)); gpt.o.rotation.set(0, 0.1 * Math.sin(T * 1.7), 0.2 * shrug + 0.03 * Math.sin(T * 2.6)); gpt.u.talk(T, 1); gpt.u.turn(T, [c.GPT + 0.1, c.BACK]);
      const y = jumps(T, [[0, on(9.0, 1.25)], [c.IN + 0.65, on(8.2, 1.25), 0.6], [c.PULL + 0.45, on(7.4, 1.25), 0.6], [c.GPT + 0.3, on(8.6, 1.25), 0.9], [c.BACK + 0.55, on(7.4, 1.25), 0.8]], 0.34); you.at(y.x, y.y, y.z, y.s); you.s.position.y = 0.04; face(you.o, cam); you.u.pose(0, 0.08 * Math.sin(T * 4.4) - 0.2 * seg(T, c.BACK + 0.5, c.BACK + 0.8));
    },
  };
}
