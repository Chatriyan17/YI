// Lines a1 to a6. A square button as big as a car, Keyboard on its corners, the chat pulled down to its torn end, Old Computer as a detective.
import { THREE, PAL, E, seg, mix, actor, face, jolt, drop, hop, shock, burst, put, show, pop, size, jumps } from "./lib.js";
import * as O from "./objects.js";
import * as R from "./props.js";
import { CUE, at } from "./script.js";

const A = [0, 0, -82];
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { LAND, KB, CORNER, CLICK, PULL, TORN, PC, LENS, STOP } = CUE.hook, END = CUE.intro.SLAM, Z = A[2];
  const big = add(R.okButton(1.95)), sh = add(O.blob(5.4, 2.4, 0.42)), g = actor(add, O.chatgpt(), { k: 0.5, sh: 2.6 }), kb = actor(add, O.keyboard(), { k: 0.37, sh: 2.2 }), pc = actor(add, O.computer({ who: ["WHO", "DELETED", "IT ?"] }), { k: 0.56, sh: 2.8 }), you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.55, dz: 0.05 });
  const paper = add(R.drawing(1.75)), chat = add(R.chat()), heap = add(R.heap()), hsh = add(O.blob(5.2, 2.6, 0.4)), lens = add(R.lens(0.72)), smear = add(R.smear()), sponge = add(R.sponge()), spsh = add(O.blob(2.1, 1.3, 0.4)), ring = add(shock(PAL.white)), bits = add(burst(20, 3, { size: 0.17, speed: 8, up: 3, colors: [PAL.white, PAL.lav] })), sparks = CORNER.map((_, i) => add(burst(9, 20 + i, { size: 0.12, speed: 5, up: 2, life: 0.7, colors: [PAL.white, PAL.brick] })));
  big.userData.shape(1); const bx = 1.0, TOP = 3.9, cx = 8.2;
  return { root, from: -1, to: END, shakes: [[LAND, 0.7], [CORNER[1], 0.2], [PC, 0.4]], quick: [[-0.02, LAND, 3], [PULL + 0.25, TORN, 5]],
    views: [[0, { look: [-0.1, 2.45, Z], d: 34, yaw: -0.12, pitch: 0.09 }], [KB - 0.1, { look: [-0.1, 2.45, Z], d: 34, yaw: -0.02, pitch: 0.1 }, E.sine], [KB + 0.5, { look: [0.1, 2.75, Z], d: 36, yaw: 0.08, pitch: 0.07 }, E.io3], [CLICK - 0.35, { look: [0.1, 2.75, Z], d: 35.5, yaw: 0.1, pitch: 0.07 }, E.sine], [CLICK, { look: [-1.35, 1.9, Z], d: 27, yaw: -0.06, pitch: 0.07 }, E.io3], [PULL - 0.05, { look: [-1.4, 1.9, Z], d: 26, yaw: -0.08, pitch: 0.07 }, E.sine],
      [PULL + 0.42, { look: [cx - 0.5, 2.6, Z], d: 35, yaw: 0.12, pitch: 0.05 }, E.io4], [TORN + 0.2, { look: [cx - 0.5, 2.6, Z], d: 34, yaw: 0.0, pitch: 0.07 }, E.sine], [PC - 0.15, { look: [cx - 0.5, 2.6, Z], d: 33, yaw: -0.04, pitch: 0.08 }, E.sine], [LENS + 0.1, { look: [cx + 0.7, 1.05, Z + 1.6], d: 30, yaw: -0.08, pitch: 0.3 }, E.io3], [STOP, { look: [cx + 0.7, 1.0, Z + 1.6], d: 29, yaw: -0.11, pitch: 0.31 }, E.sine], [STOP + 0.12, { look: [cx + 0.7, 1.05, Z + 1.6], d: 26, yaw: -0.11, pitch: 0.31, roll: 0.03 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03);
      // the button is already in the air when the film starts
      const q = T < LAND ? { y: 0.95 * (1 - (Math.max(0, T) / LAND) ** 2), s: 0.03 } : drop(T, LAND, 1, { bounce: 0.12, amp: 0.1 }), tip = CORNER.reduce((v, t, i) => v + (i ? -1 : 1) * 0.05 * Math.max(0, Math.exp(-7 * Math.max(0, T - t)) * Math.sin(20 * Math.max(0, T - t))), 0);
      put(big, bx, 1.95 * (1 + q.s) + q.y, Z, 1, q.s); big.rotation.set(0, -0.12 + 0.03 * Math.sin(T * 1.3), 0.13 * (1 - seg(T, 0, LAND, E.in2)) + tip); sh.position.set(bx, 0.012, Z + 0.1); sh.userData.lift(q.y);
      ring.position.set(bx, 0.02, Z); ring.userData.run(T, LAND, { from: 1.5, to: 6 }); bits.userData.run(T, LAND, [bx, 0.2, Z + 0.8]);
      // ChatGPT: flexes, then doesn't know what they are talking about
      const gw = jumps(T, [[0, [-2.75, 0, Z + 0.5]], [TORN - 0.55, [2.6, 0, Z + 0.8], 1.6], [TORN - 0.1, [cx - 3.0, 0, Z + 0.9], 1.6]], 0.42), a1 = at("a1", 0);
      g.at(gw.x, gw.y + jolt(T, LAND, 0.35) + jolt(T, a1, 0.4) + jolt(T, at("a1", 2), 0.5), gw.z, gw.s).sway(T, 0.16); g.u.talk(T, 1); g.u.turn(T, [a1, at("a1", 3), CLICK, at("a5", 0), at("a5", 2)]);
      // Keyboard: onto the button, corner, corner; then down to the paper
      if (kb.show(T > KB - 0.5)) {
        const w = jumps(T, [[KB - 0.45, [bx + 5, 0.5, Z]], [KB + 0.02, [bx, TOP, Z], 1.2], [CORNER[0], [bx - 1.45, TOP, Z], 0.55], [CORNER[1], [bx + 1.45, TOP, Z], 0.7], [PULL - 0.02, [bx + 3.6, 0, Z + 1], 1.2], [PULL + 0.3, [cx, 0.1, Z + 1.75], 1.1], [PC + 0.05, [cx - 1.7, 0, Z + 1.75], 0.8]], 0.4), on = T > CORNER[0] && T < PULL - 0.4, pull = T > PULL + 0.3 && T < TORN;
        kb.at(w.x, w.y + (pull ? 0.16 * Math.abs(Math.sin((T - PULL) * 9)) : 0), w.z, w.s); kb.o.rotation.set(pull ? 0.16 * Math.sin((T - PULL) * 9) : 0, 0.05 * Math.sin(T * 2), on ? (T > CORNER[1] ? -0.24 * seg(T, CORNER[1], CORNER[1] + 0.12) : T > CORNER[0] && T < CORNER[1] - 0.4 ? 0.24 * seg(T, CORNER[0], CORNER[0] + 0.12) : 0) : 0.03 * Math.sin(T * 5)); kb.u.talk(T, 1); kb.s.visible = w.y < 1.5;
      }
      CORNER.forEach((t, i) => sparks[i].userData.run(T, t, [bx + (i ? 1.9 : -1.9), 3.9, Z + 0.3]));
      // the chat comes down and down, until its torn end shows. You ride on it
      const p = seg(T, PULL + 0.3, TORN, E.io2), y = mix(19.6, 4.3, p) - 1.1 * seg(T, PC - 0.05, LENS, E.io2) - 0.25 * Math.exp(-6 * Math.max(0, T - TORN)) * Math.sin(16 * Math.max(0, T - TORN)), on = T > PULL - 0.15;
      show(on, chat, heap, hsh); chat.position.set(cx, y, Z + 0.35); chat.rotation.z = 0.012 * Math.sin(T * 3); heap.position.set(cx, 0, Z + 0.95); heap.userData.grow(p); chat.userData.ink(seg(T, TORN - 0.3, TORN + 0.05)); hsh.position.set(cx, 0.012, Z + 1);
      const ride = T > PULL + 0.4;
      if (ride) { const f = seg(T, PC - 0.1, PC + 0.35, E.in2); you.at(mix(cx + 0.55, cx - 1.5, f), f ? mix(y - 0.45, 0, f) + 1.6 * f * (1 - f) : y - 0.45 + 0.05 * Math.sin(T * 5), f ? mix(Z + 0.3, Z + 3.3, f) : Z + 0.3); you.s.visible = f > 0.6; you.u.pose(0, 0.12 * Math.sin(T * 6)); }
      else { you.at(-1.2, jolt(T, LAND, 0.55) + jolt(T, at("a2", 4), 0.45) + jolt(T, at("a2", 1), 0.3), Z + 1.9); you.s.visible = true; you.u.pose(0, 0.07 * Math.sin(T * 5)); }
      face(you.o, cam); paper.visible = !ride; if (paper.visible) { paper.position.set(-2.12, 2.95 + you.o.position.y + 0.05 * Math.sin(T * 4), Z + 1.8); face(paper, cam); paper.rotateZ(0.06 + 0.05 * Math.sin(T * 3.1)); paper.scale.setScalar(1 + 0.12 * Math.exp(-5 * Math.max(0, T - at("a2", 4))) * (T > at("a2", 4) ? 1 : 0)); }
      // Old Computer, and what the sponge left behind
      if (pc.show(T > PC - 0.3)) { pc.hop(T, PC - 0.3, PC, [cx + 7, 0, Z + 1.0], [cx + 2.0, 0, Z + 1.0], 1.2).sway(T, -0.22); pc.u.show("who"); pc.u.talk(T, 1); }
      smear.position.set(cx + 0.35, 0, Z + 4.0); smear.visible = sponge.visible = spsh.visible = T > PULL + 0.3; sponge.position.set(cx + 2.05, 0.32, Z + 3.5); sponge.rotation.y = -0.35; spsh.position.set(cx + 2.05, 0.012, Z + 3.6);
      size(lens, pop(T, LENS - 0.16)); lens.position.set(cx + mix(-0.5, 0.5, 0.5 + 0.5 * Math.sin((T - LENS) * 2.2)), 0.95, Z + 4.9); face(lens, cam); lens.rotateZ(0.08 * Math.sin(T * 3));
    },
  };
}
