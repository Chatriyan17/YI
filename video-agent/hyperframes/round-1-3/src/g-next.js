// What comes next: Claude reads the tower of seven commands with one small slide on top. Then one sentence, and eight slides jump out of it.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, drop, arc, ring, shock, burst, size, blob } from "./lib.js";
import * as O from "./objects.js";
import { block } from "./props.js";
import { CUE } from "./script.js";

const A = [189, 0, -82], WORDS = ["LAYOUT", "BOX", "DRAG", "COLOUR", "TEXT", "SIZE", "LINE IT UP"], BH = 0.44;
const HELLO = (x, w, h) => { O.print(x, "MY SLIDE", w * 0.07, 0.62, 0.3, { set: "head", align: "left", color: PAL.black }); x.fillStyle = PAL.lav; x.strokeStyle = PAL.black; x.lineWidth = 0.07; x.fillRect(w * 0.07, 0.86, w * 0.72, h - 1.12); x.strokeRect(w * 0.07, 0.86, w * 0.72, h - 1.12); O.print(x, "HELLO", w * 0.43, h * 0.5 + 0.62, 0.52, { set: "head", color: PAL.black }); };
export function next(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, CL, READ, SHRUG, BUB, SLIDES, SENT } = CUE.next, OUT = CUE.button.GO;
  const tower = WORDS.map((t) => add(block(t, { w: 2.35, h: BH, big: 0.54 }))), tsh = add(blob(3.4, 1.8, 0.42)), top = add(O.slide(HELLO, { w: 1.9 })), c = actor(add, O.claude(), { k: 0.62, sh: 2.8 }), you = actor(add, O.cursor(), { k: 0.66, sh: 1.2, deep: 0.55, dz: 0.05 }), bub = add(O.bubble("8 slides on AI.", { h: 1.15, side: 1, edge: 0.06 })), deck = O.DECK.map((d) => add(O.slide(d, { w: 1.42, thin: 0.8 }))), r1 = add(shock(PAL.white)), bits = add(burst(24, 21, { size: 0.15, speed: 7, up: 3, colors: [PAL.lav, PAL.white, PAL.black] }));
  return { root, from: IN - 0.1, to: OUT + 0.45, shakes: [[CL, 0.35], [SLIDES, 0.35]],
    views: [[IN + 0.42, { look: [A[0], 2.3, A[2]], d: 31, yaw: -0.16, pitch: 0.08 }, E.io4], [BUB - 0.1, { look: [A[0], 2.3, A[2]], d: 30, yaw: 0.02, pitch: 0.09 }, E.sine], [SLIDES, { look: [A[0], 2.35, A[2]], d: 31.5, yaw: 0.04, pitch: 0.07 }, E.io2], [OUT - 0.02, { look: [A[0], 2.35, A[2]], d: 30.5, yaw: 0.14, pitch: 0.08 }, E.sine]],
    update(T) {
      const sink = 6 * seg(T, BUB - 0.1, BUB + 0.22, E.in3), go = 8 * seg(T, OUT - 0.24, OUT + 0.02, E.in3); // the tower goes, the sentence comes
      tower.forEach((b, i) => { b.visible = sink < 5.9; b.position.set(A[0] - 1.95 + 0.06 * Math.sin(i * 2.4), BH * i + jolt(T, READ + 0.11 * i, 0.16, 0.22) - sink, A[2]); b.rotation.y = 0.08 * Math.sin(i * 3.1) + 0.1; }); tsh.position.set(A[0] - 1.95, 0.012, A[2] + 0.1); tsh.visible = sink < 1;
      top.visible = sink < 5.9; top.position.set(A[0] - 1.95, BH * 7 + 0.62 + jolt(T, READ + 0.8, 0.3) - sink, A[2] + 0.1); top.rotation.set(0, 0.1, 0.05 * Math.sin(T * 2.2));
      const m = seg(T, BUB, BUB + 0.35, E.io2); c.hop(T, CL - 0.36, CL + 0.04, [A[0] + 6, 0, A[2] + 0.6], [A[0] + 1.25, 0, A[2] + 0.6], 1.5); c.o.position.x = mix(c.o.position.x, A[0] - 0.75, m); c.o.position.z += 0.9 * m; c.o.scale.multiplyScalar(mix(1, 0.48, m)); c.o.position.y += 0.7 * Math.sin(Math.PI * m) + jolt(T, SENT, 0.3) - go; c.s.position.x = c.o.position.x; c.s.position.z += 0.9 * m; c.s.visible = go < 1; c.o.rotation.set(0, -0.18 * (1 - m), 0.16 * seg(T, SHRUG, SHRUG + 0.2, E.io2) * (1 - m) + 0.03 * Math.sin(T * 2.4)); c.u.spark(T, { in: CL - 0.15, flares: [CL + 0.05, SLIDES, SENT] }); c.u.talk(T, 1);
      const y = 4.08, bk = pop(T, BUB + 0.1) * (1 + 0.12 * Math.exp(-6 * Math.max(0, T - SENT)) * (T > SENT) * Math.cos(16 * (T - SENT))); size(bub, bk); bub.position.set(A[0] - 0.5, y - go, A[2] + 0.6); face(bub, cam); bub.rotateZ(ring(T, SLIDES, 0.06, 2.4, 5));
      deck.forEach((d, i) => { const t = SLIDES + 0.06 * i, p = seg(T, t, t + 0.34, E.out2), P = arc(p, [-0.5, y - 0.2, 0.3], [-2.75 + (i % 4) * 1.55, 2.95 - 1.03 * Math.floor(i / 4), 0], 0.5); size(d, p > 0 ? mix(0.2, 1, p) + 0.06 * jolt(T, SENT + 0.04 * i, 1) : 0); d.position.set(A[0] + P[0], P[1] - go + 0.03 * Math.sin(T * 3 + i), A[2] + P[2]); d.rotation.set(0, 0, (1 - p) * (i % 2 ? 1.2 : -1.2) + 0.02 * Math.sin(T * 2 + i)); });
      r1.position.set(A[0] + 1.25, 0.03, A[2] + 0.6); r1.userData.run(T, CL, { to: 4 }); bits.userData.run(T, SLIDES, [A[0] - 0.5, y - 0.2, A[2] - 0.9]); if (go > 1) bits.visible = false;
      you.hop(T, BUB + 0.05, BUB + 0.4, [A[0] - 0.25, 0, A[2] + 2.0], [A[0] + 1.45, 0, A[2] + 1.8], 0.9); you.o.position.y += jolt(T, CL, 0.3) + jolt(T, SLIDES, 0.5) - go; you.s.visible = go < 1; you.u.pose(0, 0.08 * Math.sin(T * 5) + (T < BUB ? 0.12 : 0)); face(you.o, cam);
    },
  };
}
