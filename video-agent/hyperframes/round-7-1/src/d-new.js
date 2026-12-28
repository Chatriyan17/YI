// The new team's three finds: Gemini reads your handwriting and paints what it says, Claude clicks through a shop for you and stops before it pays.
// Then the notepad again: two against three.
import { THREE, E, PAL, seg, mix, kf, actor, face, pop, jolt, size, show, clamp, burst } from "./lib.js";
import * as O from "./objects.js";
import * as Q from "./things.js";
import { cone } from "./props.js";
import { CUE } from "./script.js";
import { S } from "./town.js";

/** a place in front of a house, seen from the side the camera comes from: right, up, and towards the lens */
const from = (x, z, a) => (r, u, f) => S(x + r * Math.cos(a) + f * Math.sin(a), u, z - r * Math.sin(a) + f * Math.cos(a));
export function gemini(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, ROOF, NOTE, READ, DRAW, DONE } = CUE.gemini, OUT = CUE.claude.IN, a = 0.27, P = from(-5.35, -0.6, a);
  const g = actor(add, O.gemini(), { k: 0.5, sh: 0.1 }), n = add(Q.note(["SOUP AT", "GRANDMA'S", "7 PM"])), fr = add(Q.frame()), you = actor(add, O.cursor(), { k: 0.55, sh: 1.1, deep: 0.55 }), light = add(cone(13, 3.7)), glit = add(burst(18, 8, { size: 0.12, speed: 4, up: 2.5, colors: [PAL.white, PAL.lav] }));
  return { root, from: IN - 0.05, to: OUT + 0.4, shakes: [],
    views: [[IN + 0.45, { look: P(-0.3, 2.45, 1.9), d: 31.5, yaw: a + 0.02, pitch: 0.15 }, E.io3], [OUT, { look: P(-0.3, 2.45, 1.9), d: 30, yaw: a - 0.1, pitch: 0.16 }, E.sine]],
    update(T) {
      light.position.set(...P(0, 0.05, 1.6)); light.userData.set(0.8 * seg(T, IN + 0.1, IN + 0.5)); const r = E.back(1.4)(seg(T, ROOF + 0.12, ROOF + 0.6)), turn = (o, y = 0) => { o.rotation.order = "YXZ"; o.rotation.y = a + y; o.rotation.x = -0.08; }; g.o.rotation.order = "YXZ";
      g.show(T > ROOF + 0.1); g.at(...P(-0.15, mix(0.4, 2.45, r) + 0.12 * Math.sin(T * 1.9) + jolt(T, DONE, 0.3), 0.3), 0, 0.5 * Math.min(1, 0.35 + r)); g.s.visible = false; g.o.rotation.set(-0.13, a + 0.16 * Math.sin(T * 1.3), 0.05 * Math.sin(T * 1.8)); g.u.talk(T, 1);
      const np = pop(T, NOTE), rd = seg(T, READ, READ + 0.85, E.io2); const gone = 1 - seg(T, OUT - 0.02, OUT + 0.2, E.in2); size(n, 0.86 * np * gone); n.position.set(...P(-2.0, 1.45 + 0.06 * Math.sin(T * 2.2) + 1.2 * (1 - Math.min(1, np)), 3.0)); turn(n, 0.12); n.rotation.z = mix(0.16, -0.03, rd) + 0.02 * Math.sin(T * 2); n.userData.flat(rd);
      const fp = pop(T, NOTE + 0.18); size(fr, 0.8 * fp * gone); fr.position.set(...P(0.85, 0.02, 2.7)); turn(fr, -0.1); fr.scale.y *= 1 + 0.05 * Math.sin(Math.PI * seg(T, DONE, DONE + 0.25)); fr.userData.grow(seg(T, DRAW, DONE + 0.1), T); glit.userData.run(T, DONE, P(0.8, 1.6, 3.0));
      you.hop(T, IN + 0.2, IN + 0.6, P(3.6, 0, 7), P(-0.75, 0, 4.0), 1.2); you.o.position.y += jolt(T, READ + 0.8, 0.45) + jolt(T, DONE, 0.6); you.u.pose(0, 0.09 * Math.sin(T * 4) + kf(T, [READ, 0.12], [DRAW, 0.12], [DRAW + 0.3, -0.25])); face(you.o, cam); you.show(T < OUT + 0.2); void clamp; void show;
    },
  };
}
export function claude(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, ROOF, OPEN, PICK, CART } = CUE.claude, OUT = CUE.count.IN, a = -0.27, P = from(5.35, -0.6, a), K = 0.76;
  const c = actor(add, O.claude(), { k: 0.4, sh: 0.1 }), w = add(Q.shop()), hand = O.cursor(PAL.lav), you = actor(add, O.cursor(), { k: 0.66, sh: 1.2, deep: 0.55 }), light = add(cone(13, 4)); w.add(hand);
  const to = (p) => [p[0] + 0.55, p[1] - 1.36], CLICK = OPEN + 0.12, ADD = PICK + 0.12, path = [[IN, [3.4, -0.4]], [CLICK, to(Q.SHOP.BAG)], [CLICK + 0.15, to(Q.SHOP.BAG)], [ADD, to(Q.SHOP.ADD)], [ADD + 0.2, to(Q.SHOP.ADD)], [CART + 0.4, to([1.75, 2.4])]];
  return { root, from: IN - 0.05, to: OUT + 0.4, shakes: [[ROOF + 0.35, 0.25]],
    views: [[IN + 0.68, { look: P(-0.2, 2.5, 2.6), d: 32, yaw: a - 0.02, pitch: 0.13 }, E.io2], [OUT, { look: P(-0.2, 2.5, 2.6), d: 30.5, yaw: a + 0.1, pitch: 0.14 }, E.sine]],
    update(T) {
      light.position.set(...P(0, 0.05, 2)); light.userData.set(0.7 * seg(T, IN + 0.1, IN + 0.5)); const g = E.back(1.2)(seg(T, ROOF + 0.05, ROOF + 0.4)); size(w, K * g); w.position.set(...P(-0.1, 0.12, mix(0.4, 2.8, g))); w.rotation.order = c.o.rotation.order = "YXZ"; w.rotation.set(-0.06, a + 0.03 * Math.sin(T * 1.3), 0);
      const pick = kf(T, [ADD + 0.08, 0], [CART, 1, E.lin], [CART + 0.5, 1.7]), hit = seg(T, ADD - 0.05, ADD) * (1 - seg(T, ADD + 0.06, ADD + 0.2)); w.userData.step(seg(T, CLICK, CLICK + 0.35, E.back(1.3)) * 1, pick, hit);
      const hx = kf(T, ...path.map(([t, p]) => [t, p[0], E.io3])), hy = kf(T, ...path.map(([t, p]) => [t, p[1], E.io3])), tap = Math.max(seg(T, CLICK - 0.08, CLICK) * (1 - seg(T, CLICK + 0.05, CLICK + 0.15)), hit); hand.position.set(hx, hy, 1.75 - 0.3 * tap); hand.scale.setScalar(0.85 - 0.1 * tap); hand.userData.pose(0, 0.04 * Math.sin(T * 5));
      // Claude on top of the window, calm; one hop when it's done
      const up = E.back(1.6)(seg(T, ROOF + 0.3, ROOF + 0.7)); c.show(T > ROOF + 0.28); c.at(...P(-1.35, mix(2.2, 0.16 + 0.98 * K * (Q.SHOP.h + 0.1), up) + jolt(T, CART + 0.05, 0.3), 3.0), 0, 0.36); c.s.visible = false; c.o.rotation.set(-0.1, a + 0.12, 0.03 * Math.sin(T * 1.6)); c.u.talk(T, 1); c.u.spark(T, { flares: [CART + 0.05] });
      // you lean back and only watch
      you.hop(T, IN + 0.2, IN + 0.6, P(-6, 0, 7), P(-2.75, 0, 4.6), 1.1); const lean = seg(T, OPEN + 0.2, OPEN + 0.7, E.io2); you.o.position.y += jolt(T, CART + 0.05, 0.5); you.u.pose(-0.05 * lean, 0.1 + 0.28 * lean + 0.05 * Math.sin(T * 2.4)); face(you.o, cam); you.show(T > IN + 0.2);
    },
  };
}
export function count(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, ONE, TWO } = CUE.count, OUT = CUE.verdict.IN;
  const pad = add(Q.notepad()), c = actor(add, O.claude(), { k: 0.36, sh: 1.5 }), g = actor(add, O.gemini(), { k: 0.4, sh: 0.1 }), you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.55 }), light = add(cone(14, 3.6));
  return { root, from: IN - 0.1, to: OUT + 0.35, shakes: [[TWO + 0.18, 0.25]], views: [[IN + 0.42, { look: S(-0.3, 2.75, 9.6), d: 30, yaw: -0.08, pitch: 0.1 }, E.io3], [OUT, { look: S(-0.25, 2.8, 9.6), d: 29, yaw: 0.05, pitch: 0.1 }, E.sine]],
    update(T) {
      pad.position.set(...S(0.45, 0, 9.4)); pad.scale.setScalar(0.84 * (1 + 0.04 * Math.exp(-7 * Math.max(0, T - TWO - 0.16)) * Math.sin(24 * Math.max(0, T - TWO - 0.16)))); pad.rotation.set(-0.06, 0.05 * Math.sin(T * 1.4), 0); pad.userData.until(T); light.position.set(...S(0, 0.05, 9.8)); light.userData.set(0.8);
      c.hop(T, IN + 0.1, IN + 0.55, S(-6.5, 0, 9), S(-2.7, 0, 8.8), 1.4); c.o.position.y += jolt(T, ONE, 0.5); c.sway(T, 0.15); c.u.spark(T, { flares: [ONE + 0.1] }); g.at(...S(-2.75, 2.35 + 0.12 * Math.sin(T * 2) + jolt(T, ONE + 0.1, 0.4), 9.0)); g.s.visible = false; g.sway(T, 0.15); g.u.talk(T, 1);
      Q.writeOn(you, pad, T, 0.6); you.u.pose(0, 0.03 * Math.sin(T * 5)); face(you.o, cam);
    },
  };
}
