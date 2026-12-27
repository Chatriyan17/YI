// The cover: eight finished slides like a halo around Gamma, and you flat on the floor. Then Old Computer pulls a lever, and a scale as big as
// a house comes up through the floor and takes you along.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, shock, burst, size, show, blob, spring } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const A = [0, 0, -82], YOU = [-0.9, 0, A[2] + 2.3], SC = [YOU[0] + P.B.R, 0, YOU[2]], FLAT = 1.15; // where you lie is where the left pan comes up
const arch = (i, R = 2.5, w = 1.32) => { const a = mix(-w, w, i / 7); return [R * Math.sin(a), R * Math.cos(a), -a * 0.72]; };
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { THINK, TYPE, KB, GREAT, PC, PULL, STOP } = CUE.hook, END = CUE.intro.SLAM, UP = PULL + 0.28, LAND = PULL + 0.85;
  const g = actor(add, O.gamma(), { k: 0.56, sh: 2.8 }), kb = actor(add, O.keyboard(), { k: 0.5, sh: 2.4 }), pc = actor(add, O.computer({ scale: ["PUT IT", "ON THE", "SCALE."] }), { k: 0.6, sh: 2.8 }), you = actor(add, O.cursor(), { k: 1.05, sh: 2.3, deep: 0.5 }), deck = O.DECK.map((d) => add(O.slide(d, { w: 1.5, thin: 0.8 })));
  const floor = add(P.under(60)), holes = [[0, 2.35], [-P.B.R, 2.0], [P.B.R, 2.0]].map(([x, r]) => { const h = add(P.hatch(r)); h.position.set(SC[0] + x, 0, SC[2] - (x ? 0 : 0.1)); return h; }), bal = add(P.balance()), lv = add(P.lever()), lsh = add(blob(1.8, 0.9)), ring = add(shock(PAL.white)), ring2 = add(shock(PAL.white)), bits = add(burst(26, 3, { size: 0.17, speed: 8, up: 3, colors: [PAL.white, PAL.black, PAL.lav] }));
  floor.position.x = A[0] + 2; floor.position.z = A[2]; holes.forEach((h) => { h.renderOrder = 0; });
  return { root, from: -1, to: END, shakes: [[KB, 0.3], [PC, 0.45], [LAND, 0.7]], quick: [[UP, LAND + 0.05, 4]],
    views: [[0, { look: [A[0] - 0.2, 1.7, A[2] + 0.5], d: 27, yaw: -0.1, pitch: 0.1 }], [KB - 0.3, { look: [A[0] - 0.2, 1.7, A[2] + 0.5], d: 25.5, yaw: 0.05, pitch: 0.11 }, E.sine], [KB + 0.35, { look: [A[0] + 0.15, 1.4, A[2] + 1.4], d: 24, yaw: 0.1, pitch: 0.13 }, E.io3], [GREAT, { look: [A[0] + 0.05, 1.7, A[2] + 0.8], d: 26, yaw: -0.02, pitch: 0.1 }, E.io2], [PC - 0.25, { look: [A[0] + 0.1, 1.7, A[2] + 0.8], d: 27, yaw: -0.1, pitch: 0.1 }, E.sine], [PC + 0.3, { look: [A[0] + 1.2, 1.9, A[2] + 1.5], d: 34, yaw: -0.08, pitch: 0.1 }, E.io3], [PULL - 0.1, { look: [A[0] + 1.2, 1.9, A[2] + 1.5], d: 34.5, yaw: -0.06, pitch: 0.09 }, E.sine], [PULL + 0.42, { look: [SC[0] + 0.1, 4.0, SC[2]], d: 50, yaw: 0.05, pitch: 0.035 }, E.io3], [STOP, { look: [SC[0] + 0.1, 4.0, SC[2]], d: 48.5, yaw: 0.14, pitch: 0.03 }, E.sine], [STOP + 0.12, { look: [SC[0] - 0.6, 3.6, SC[2]], d: 41, yaw: 0.14, pitch: 0.03, roll: 0.03 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03);
      // the scale: up through the floor, a little too far, and it sways because of you
      const rise = mix(-10.5, 0, seg(T, UP, LAND, E.out2)) + 0.45 * Math.sin(Math.PI * seg(T, LAND - 0.12, LAND + 0.22)), a = 0.2 * spring(T, LAND - 0.05, 0.75, 0.2) + 0.08; bal.visible = T > UP; bal.position.set(SC[0], rise, SC[2]); bal.userData.set(a, T);
      holes.forEach((h, i) => size(h, pop(T, PULL + 0.02 + 0.04 * i, 1e9, 0.16))); floor.visible = T > PULL - 0.1;
      const [px, py] = P.panAt(-1, a), pan = [SC[0] + px, rise + py, SC[2]], on = rise + py > 0 && T > UP;
      // the deck: a halo that breathes, then the slides fold away one by one
      const lap = seg(T, GREAT, GREAT + 0.95, E.io2), away = (i) => seg(T, PC + 0.05 + 0.05 * i, PC + 0.3 + 0.05 * i, E.in2);
      deck.forEach((d, i) => { const [x, y, r] = arch(i), w = 0.05 * Math.sin(T * 2.2 + i * 0.7), hop = 0.22 * Math.exp(-6 * Math.max(0, T - (i < 4 ? THINK : TYPE) - 0.05 * (i % 4))) * (T > (i < 4 ? THINK : TYPE) + 0.05 * (i % 4)); size(d, 1 - away(i)); d.position.set(A[0] + x * (1 + 0.1 * hop), 0.72 + y + w + hop, A[2] - 0.6 + 0.06 * (i % 2)); d.rotation.set(0, 0, r + 0.02 * Math.sin(T * 1.8 + i)); });
      // Gamma: floats, shines, flies one lap of honour, and watches from above
      const back = seg(T, UP - 0.1, LAND + 0.1, E.io2), up = 0.62 + 0.13 * Math.sin(T * 2.5) + jolt(T, THINK, 0.4) + jolt(T, TYPE, 0.4);
      g.at(mix(A[0] + 1.5 * Math.sin(lap * Math.PI * 2), SC[0] + 3.2, back), mix(up + 0.9 * Math.sin(lap * Math.PI), 3.5 + 0.15 * Math.sin(T * 2.5), back), mix(A[2], SC[2] - 1.2, back)); g.o.rotation.set(0, 0.1 * Math.sin(T * 1.7), -0.32 * Math.sin(lap * Math.PI * 2) + 0.03 * Math.sin(T * 2.2)); g.u.talk(T, 1); g.u.float(T);
      // Keyboard lands beside you and bends over you
      const bend = seg(T, KB + 0.25, KB + 0.6, E.io2) * (1 - seg(T, GREAT - 0.1, GREAT + 0.2)), off = seg(T, PC - 0.1, PC + 0.25, E.io2); kb.show(T > KB - 0.4);
      kb.hop(T, KB - 0.36, KB, [A[0] + 6, 0, A[2] + 2.4], [A[0] + 1.55, 0, A[2] + 2.2], 1.5); kb.o.position.x += 4.4 * off; kb.s.position.x += 4.4 * off; kb.o.position.z += 2.2 * off; kb.s.position.z += 2.2 * off; kb.o.position.y += 1.2 * Math.sin(Math.PI * off) + jolt(T, LAND, 0.5); kb.o.rotation.set(0.2 * bend, -0.3, 0.2 * bend + 0.03 * Math.sin(T * 3)); kb.u.talk(T, 1);
      // Old Computer and the lever
      pc.drop(T, PC, [A[0] + 2.45, 0, A[2] + 4.6], 8); pc.o.position.y += jolt(T, LAND, 0.4); pc.o.rotation.set(0, -0.18, 0.02 * Math.sin(T * 2)); pc.u.show(T > PC ? "scale" : "idle"); pc.u.talk(T, 1);
      const L = pop(T, PC + 0.08); size(lv, L); lv.position.set(A[0] + 4.15, 0, A[2] + 4.6); lv.userData.pull(seg(T, PULL - 0.14, PULL + 0.06, E.in2)); show(L > 0.01, lsh); lsh.position.set(A[0] + 4.15, 0.012, A[2] + 4.7);
      // you: flat. You breathe, you don't move, not even when the pan takes you along
      const br = 0.05 * Math.sin(T * 3.2); you.at(pan[0] + (on ? 0.62 : 0.62), (on ? pan[1] : 0) + 0.56 + jolt(T, KB, 0.25) + jolt(T, PC, 0.3) + jolt(T, LAND, 0.9, 0.44), YOU[2] + 0.2); if (!on) you.o.position.x = YOU[0] + 0.62; you.s.position.x = you.o.position.x - 0.8; you.s.visible = !on; face(you.o, cam); you.u.pose(br, FLAT + 0.04 * Math.sin(T * 1.6) + (T > UP ? 0.1 * Math.sin((T - UP) * 5) * Math.exp(-1.5 * (T - UP)) : 0));
      ring.position.set(A[0] + 1.45, 0.02, A[2] + 2.4); ring.userData.run(T, KB, { to: 3.4 }); ring2.position.set(SC[0], 0.03, SC[2] + 0.4); ring2.userData.run(T, LAND, { from: 2, to: 9 }); bits.userData.run(T, LAND - 0.1, [SC[0], 0.2, SC[2] + 1.6]);
    },
  };
}
