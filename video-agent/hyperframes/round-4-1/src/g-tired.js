// The teaser: a finished deck, eight slides in an arch, the AI beside it as fresh as at the start. And you, flat on the floor.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, blob, mat, mesh } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const B = [198, 0, -82];
export function tired(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, DECK, LAST, WHY, SIGH } = CUE.tired, OUT = CUE.button.GO;
  const deck = O.DECK.map((k) => add(O.slide(k, { w: 2.05, thin: 0.8 }))), ai = actor(add, P.helper(), { k: 0.84, sh: 2.6 }), you = add(O.cursor()), ysh = add(blob(3.8, 1.5, 0.42)), drops = add(P.sweat(5, 1.9, 1.1, 17, mat.white())), breath = Array.from({ length: 4 }, () => add(mesh(new THREE.SphereGeometry(0.2, 14, 10), mat.flat(PAL.white, { transparent: true })))), X = B[0] - 0.3, A = [X - 2.35, 0, B[2] + 1.4];
  const spot = (i) => { const [x, y, r] = P.fan(i, 3.35, 1.32); return [X + 0.2 + x * 0.98, 1.75 + y * 0.93, B[2] - 1.6 + 0.09 * i, r * 0.55]; };
  return { root, from: IN - 0.1, to: OUT + 0.4, shakes: [[IN + 0.62, 0.4]],
    views: [[IN + 0.42, { look: [X, 2.75, B[2]], d: 37, yaw: 0.1, pitch: 0.16 }, E.io4], [LAST, { look: [X, 2.75, B[2]], d: 36.5, yaw: 0.02, pitch: 0.17 }, E.sine], [OUT - 0.02, { look: [X + 0.05, 2.6, B[2]], d: 35, yaw: -0.08, pitch: 0.18 }, E.sine]],
    update(T) {
      const go = 8 * seg(T, OUT - 0.26, OUT + 0.02, E.in3), hop = jolt(T, DECK, 0.35) + jolt(T, LAST, 0.5, 0.42) + (T > WHY ? 0.16 * Math.abs(Math.sin((T - WHY) * 5.5)) : 0);
      ai.at(A[0], hop - go, A[2]); ai.o.rotation.set(0, 0.12, 0.05 * Math.sin(T * 2.6)); ai.s.visible = go < 0.05;
      // the arm: holds the last slide, then sets it on top of the others, then waves
      const e = spot(7), carry = seg(T, LAST - 0.42, LAST, E.io2), hold = [A[0] + 2.75 * 0.84, 3.1 + hop + 0.1 * Math.sin(T * 3)], at = (p) => [mix(hold[0], e[0], p), mix(hold[1], e[1], p) + 1.2 * p * (1 - p)], sl = at(carry), wave = seg(T, LAST + 0.05, LAST + 0.35), H = [mix((sl[0] - 0.9 - A[0]) / 0.84, 2.9 + 0.5 * Math.sin(T * 9), wave), mix((sl[1] - 0.1 - hop) / 0.84, 4.0, wave)]; ai.u.arm(H, 1, 1 - wave, 0.2);
      deck.forEach((s, i) => { const [x, y, z, r] = spot(i), p = i === 7 ? 1 : pop(T, IN + 0.12 + 0.05 * i), nod = jolt(T, DECK + 0.08 * i, 0.22, 0.4) + (i === 7 ? 0 : jolt(T, LAST + 0.04 * (7 - i), 0.16, 0.3)); s.visible = p > 0.01; s.scale.setScalar(Math.max(0.01, p)); if (i === 7) { s.visible = T > IN - 0.05; s.position.set(sl[0], sl[1] - go, mix(A[2] + 0.9, z, carry)); s.rotation.set(0, 0, mix(0.08 * Math.sin(T * 3), r, carry)); } else { s.position.set(x, y + nod - go, z); s.rotation.set(0, 0, r + 0.02 * Math.sin(T * 1.8 + i)); } });
      // you: fall over, and stay there
      const f = seg(T, IN + 0.36, IN + 0.62, E.in2), b = T > IN + 0.62 ? Math.exp(-7 * (T - IN - 0.62)) * Math.cos(18 * (T - IN - 0.62)) : 0, br = 0.045 * Math.sin(T * 3.4), sg = seg(T, SIGH, SIGH + 0.3, E.io2), up = T > WHY - 0.1 ? 0.2 * Math.sin(Math.PI * seg(T, WHY - 0.1, SIGH)) : 0;
      you.position.set(X + 2.15, mix(0.0, 0.42, f) - 0.05 * sg - go, B[2] + 0.1); you.scale.setScalar(1.22 + 0.22 * f); you.userData.pose(0.26 * f - br - 0.12 * b * f + 0.06 * sg, mix(0.15, 1.5, f) - 0.12 * b * f - up); face(you, cam); you.rotateX(-0.95 * f); ysh.position.set(X + 1.15, 0.012, B[2] + 0.3); ysh.visible = go < 0.05; ysh.material.opacity = 0.42 * f;
      drops.position.set(X + 1.15, 1.3 - go, B[2] + 0.5); drops.userData.run(T, IN + 0.9, OUT - 0.3, 0.1 - drops.position.y);
      breath.forEach((m, i) => { const u = seg(T, SIGH + 0.1 * i, SIGH + 0.1 * i + 0.7); m.visible = u > 0 && u < 1; m.position.set(X - 0.15 - 0.7 * u - 0.1 * i, 0.9 + 0.9 * u - go, B[2] + 1.6); m.scale.setScalar(0.5 + 1.1 * u); m.material.opacity = 0.9 * (1 - u); });
    },
  };
}
