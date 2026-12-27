// The hook: eight slides by tomorrow, and the moon comes up. Gamma floats in, takes one sentence, and five jobs do themselves.
// Then the old computer looks for whoever gave the orders. The boss's chair turns round: empty.
import { THREE, PAL, E, seg, mix, kf, actor, face, pop, jolt, shock, burst, size, show, ring as wob } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const A = [0, 0, -82], GX = 13.5; // PowerPoint's place, and where Gamma works
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { STOMP, MOON, G, SAY, NOT, OPEN, PARTS, DONE, PC, CHAIR, TURN, STOP } = CUE.hook, END = CUE.intro.SLAM;
  const moon = add(P.moon(2.75)), ppt = actor(add, O.powerpoint(), { k: 0.68, sh: 3.6 }), empty = O.DECK.map(() => add(O.slide("empty", { w: 1.72, thin: 0.8 }))), you = actor(add, O.cursor(), { k: 0.66, sh: 1.2, deep: 0.55, dz: 0.05 });
  const gam = actor(add, O.gamma(), { k: 0.6, sh: 2.8 }), say = add(O.bubble("ONE SENTENCE", { h: 1.0, side: 1 })), jobs = P.jobs().map(add), deck = O.DECK.map((d) => add(O.slide(d, { w: 1.72, thin: 0.8, theme: "bubblegum" })));
  const pc = actor(add, O.computer({ who: ["WHO ?"], none: ["NOBODY", "HERE."] }), { k: 0.56, sh: 2.7 }), ch = actor(add, P.chair(), { k: 0.74, sh: 2.8 }), r1 = add(shock(PAL.white)), r2 = add(shock(PAL.white, { flat: false })), bits = add(burst(26, 5, { size: 0.16, speed: 8, up: 3, colors: [PAL.white, PAL.lav] }));
  return { root, from: -1, to: END, shakes: [[STOMP, 0.7], [NOT, 0.45], [PC, 0.35], [CHAIR, 0.4]], quick: [[STOMP - 0.12, STOMP + 0.05, 3], [DONE - 0.05, DONE + 0.4, 3], [TURN, TURN + 0.45, 3]],
    views: [[0, { look: [A[0] - 0.1, 2.75, A[2]], d: 34, yaw: -0.16, pitch: 0.07 }], [G, { look: [A[0], 2.8, A[2]], d: 36, yaw: 0.04, pitch: 0.06 }, E.sine], [G + 0.95, { look: [A[0] + 2.6, 2.65, A[2]], d: 41, yaw: 0.1, pitch: 0.08 }, E.io3], [OPEN, { look: [A[0] + 2.6, 2.65, A[2]], d: 39.5, yaw: 0, pitch: 0.09 }, E.sine], [OPEN + 0.5, { look: [A[0] + GX, 2.65, A[2]], d: 36, yaw: -0.12, pitch: 0.08 }, E.io3], [PC - 0.25, { look: [A[0] + GX, 2.65, A[2]], d: 35, yaw: 0.03, pitch: 0.09 }, E.sine], [PC + 0.3, { look: [A[0] + GX - 0.2, 2.6, A[2]], d: 38, yaw: 0.08, pitch: 0.09 }, E.io3], [TURN, { look: [A[0] + GX, 2.5, A[2]], d: 36, yaw: 0, pitch: 0.1 }, E.sine], [STOP, { look: [A[0] + GX, 2.55, A[2]], d: 35, yaw: -0.05, pitch: 0.1 }, E.io2], [STOP + 0.12, { look: [A[0] + GX + 0.3, 2.3, A[2]], d: 33, yaw: -0.05, pitch: 0.1, roll: 0.03 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03);
      moon.position.set(A[0] + 0.9, mix(0.9, 3.5, seg(T, MOON, MOON + 1.1, E.io3)) - 0.4 * seg(T, G, G + 1), A[2] - 6); face(moon, cam);
      // PowerPoint with eight empty slides on its back; every stomp shakes them. When Gamma comes it steps aside
      const aside = seg(T, G + 0.1, G + 0.7, E.io2), px = mix(-0.2, 0.3, aside), leap = kf(T, [STOMP - 0.42, 0], [STOMP - 0.2, 1, E.out2], [STOMP, 0, E.in2]), up = 0.8 * leap + jolt(T, NOT, 0.7, 0.36) + jolt(T, SAY, 0.12), hit = T > STOMP ? -0.2 * Math.exp(-8 * (T - STOMP)) * Math.cos(20 * (T - STOMP)) : 0;
      ppt.at(A[0] + px, up, A[2], hit + 0.05 * leap).sway(T, 0.12 * aside).u.talk(T, 1);
      empty.forEach((s, i) => { const [x, y, a] = P.fan(i, mix(2.95, 2.5, aside), 1.36), w = wob(T, STOMP + 0.02 * i, 0.12, 3.2, 5) + wob(T, NOT + 0.02 * i, 0.08, 3.2, 5); s.position.set(A[0] + px + x, 1.55 + y + up * 0.8 + w + 0.04 * Math.sin(T * 2 + i), A[2] - 1.1 - 0.12 * (i % 2)); face(s, cam); s.rotateZ(a + w * 0.7 + 0.025 * Math.sin(T * 2.3 + i)); });
      r1.position.set(A[0] + (T < NOT ? -0.2 : 0.3), 0.02, A[2] + 0.5); r1.userData.run(T, T < NOT ? STOMP : NOT, { from: 0.8, to: 6 });
      // Gamma never lands: it glides in on a long curve and hovers
      const g = seg(T, G - 0.3, G + 1.7, E.out2), work = seg(T, OPEN, OPEN + 0.6, E.io3), back = seg(T, PC, PC + 0.5, E.io3), gx = mix(mix(9.5, 4.75, g) - 1.1 * Math.sin(Math.PI * g) * (1 - g), GX, work), gy = mix(6.4, 0.75, g) + 0.45 * Math.sin(Math.PI * 2 * g) * (1 - g) + 0.9 * work + 0.55 * back + 0.13 * Math.sin(T * 2.2) + 0.35 * Math.sin(Math.PI * work) + jolt(T, TURN + 0.05, 0.35, 0.4); gam.show(T > G - 0.35);
      gam.at(A[0] + gx - 0.1 * back, gy, A[2] + 0.6 * (1 - work), 0, mix(0.6, 0.52, back)); gam.o.rotation.set(0, -0.12 * (1 - work) + 0.08 * Math.sin(T * 1.4), -0.5 * (1 - g) * Math.cos(Math.PI * 1.5 * g) + 0.05 * Math.sin(T * 1.9) + 0.22 * Math.sin(Math.PI * work)); gam.u.talk(T, 1); gam.u.float(T);
      size(say, 1.12 * pop(T, SAY, PARTS[0] - 0.06, 0.3)); say.position.set(A[0] + gx + mix(-1.35, 0, work), gy + 2.95 + jolt(T, NOT, 0.3), A[2] + 1.2); face(say, cam); say.rotateZ(wob(T, NOT, 0.14, 3, 5));
      jobs.forEach((j, i) => { // out of the sentence, one after the other, into a ring over Gamma; then all of them become the deck
        const t = PARTS[i], [x, y] = P.fan(i, 2.55, 1.3, 5), p = seg(T, t - 0.02, t + 0.34, E.back(1.3)), q = seg(T, DONE - 0.16, DONE + 0.02, E.in2), k = 1.12 * pop(T, t - 0.02, 1e9, 0.3) * (1 - q); size(j, k); const X = mix(0, x, p) * (1 - q), Y = mix(2.0, y, p) * (1 - q) + 0.6 * q; j.position.set(A[0] + GX + X, 2.05 + Y + 0.05 * Math.sin(T * 2.4 + i), A[2] + 0.9); face(j, cam); j.rotateY(0.45 * Math.sin(T * 1.5 + i) + 3 * (1 - p)); j.rotateZ(-0.1 * (i - 2) * p); });
      deck.forEach((s, i) => { const t = DONE + 0.05 * Math.abs(i - 3.5) - 0.02, p = seg(T, t, t + 0.4, E.back(1.5)), [x, y, a] = P.fan(i, 2.75 * p, 1.36 * p); size(s, pop(T, t, 1e9, 0.3)); s.position.set(A[0] + GX + x, 2.05 + y + 0.04 * Math.sin(T * 2 + i), A[2] - 1.1 - 0.12 * (i % 2)); face(s, cam); s.rotateZ(a + 0.025 * Math.sin(T * 2.3 + i)); });
      r2.position.set(A[0] + GX, 2.6, A[2] - 1.6); r2.quaternion.copy(cam.quaternion); r2.userData.run(T, DONE, { from: 0.8, to: 5.5 }); bits.userData.run(T, DONE, [A[0] + GX, 2.6, A[2] - 1.8]);
      // the old computer looks left, right, and at the chair
      pc.hop(T, PC - 0.42, PC, [A[0] + GX - 7, 0, A[2] + 2], [A[0] + GX - 2.1, 0, A[2] + 1.9], 1.9).show(T > PC - 0.42); const look = T > PC + 0.15 ? 0.5 * Math.sin((T - PC) * 4.2) * (1 - seg(T, CHAIR, CHAIR + 0.2)) + 0.42 * seg(T, CHAIR, CHAIR + 0.2) : 0; pc.o.rotation.set(0, look, 0.03 * Math.sin(T * 3)); pc.u.show(T > TURN + 0.4 ? "none" : T > PC + 0.3 ? "who" : "idle"); pc.u.talk(T, 1);
      ch.drop(T, CHAIR, [A[0] + GX + 1.55, 0, A[2] + 2.0], 7, { fall: 0.32, bounce: 0.12 }); ch.u.top.rotation.y = Math.PI + 0.25 * Math.sin(T * 2) * (T < TURN ? 0.25 : 0) + (Math.PI + 0.12) * seg(T, TURN, TURN + 0.5, E.back(1.6));
      // you: shaken by the stomp, then along with Gamma, and last to look into the chair
      const run = seg(T, OPEN + 0.05, OPEN + 0.65), yx = T < G + 0.2 ? 2.0 : mix(mix(2.0, 2.45, seg(T, G + 0.2, G + 0.6)), GX + mix(2.75, 0.05, seg(T, CHAIR - 0.1, CHAIR + 0.3, E.io2)), run); you.at(A[0] + yx, jolt(T, STOMP, 0.85, 0.45) + jolt(T, NOT, 0.5) + jolt(T, SAY, 0.35) + 0.5 * Math.abs(Math.sin(run * Math.PI * 3)) + jolt(T, DONE, 0.7, 0.45) + jolt(T, TURN + 0.42, 0.45), A[2] + 2.3 + 0.9 * seg(T, CHAIR - 0.1, CHAIR + 0.3)); you.u.pose(T > STOMP ? -0.25 * Math.exp(-6 * Math.max(0, T - STOMP - 0.45)) * seg(T, STOMP + 0.4, STOMP + 0.45) : 0, 0.09 * Math.sin(T * 5) - 0.3 * seg(T, MOON, MOON + 0.3) * (1 - seg(T, G, G + 0.3))); face(you.o, cam);
    },
  };
}
