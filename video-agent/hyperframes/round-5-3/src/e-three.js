// What AI is really good at. The robot pushes you along three stations: the milk runs out and a bell rings, the list reads itself, the right bag of flour steps forward.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, arc, clamp, blob, size } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

export const C = [102, 0, -82], GAP = 8.2;
export function three(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); root.position.set(...C); const add = (o) => (root.add(o), o), { IN, MILK, BELL, LIST, LIFT, FLOUR, FIND, OUT } = CUE.three;
  const milk = add(P.bigMilk()), list = add(P.list()), post = [-1, 1].map((s) => add(P.post())), shelf = add(P.flourShelf()), bag = add(P.flour(["NO", "GLUTEN"])), sh = [[1.55, -0.6, 3.4], [1.45 + GAP, 0, 3.6], [1.0 + 2 * GAP, -1.7, 7.4]].map(([x, z, w]) => { const b = add(blob(w, w * 0.6, 0.36)); b.position.set(x, 0.012, z + 0.3); return b; });
  const cart = actor(add, P.trolley(), { k: 0.86, sh: 3.0 }), bot = actor(add, O.robot(), { k: 0.86, sh: 2 }), you = add(O.cursor()), goods = [P.milk(), P.bread(), P.carrots()], G = [[0.85, 0.05], [0.1, -0.2], [0.45, 0.35]]; goods.forEach((g) => cart.o.add(g)); const bs = add(blob(1.9, 1.2, 0.36));
  const go1 = [LIST - 0.22, LIST + 0.3], go2 = [FLOUR - 0.22, FLOUR + 0.3], along = (T) => GAP * (seg(T, ...go1, E.io3) + seg(T, ...go2, E.io3)), L = P.WANTED.length, at = (x, o = 0) => [C[0] + x, 2.45 + o, C[2]];
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[BELL, 0.25], [FIND + 0.3, 0.35]], quick: [[LIFT, LIFT + 1, 2]],
    views: [[IN + 0.42, { look: at(-0.15), d: 33, yaw: 0.12, pitch: 0.08 }, E.io4], [go1[0], { look: at(-0.15, 0.1), d: 31.5, yaw: -0.02, pitch: 0.08 }, E.sine], [go1[1], { look: at(-0.15 + GAP), d: 32.5, yaw: 0.08, pitch: 0.08 }, E.io3], [go2[0], { look: at(-0.15 + GAP), d: 31.5, yaw: -0.04, pitch: 0.08 }, E.sine], [go2[1], { look: at(-0.15 + 2 * GAP), d: 33.5, yaw: 0.06, pitch: 0.08 }, E.io3], [OUT, { look: at(-0.15 + 2 * GAP), d: 31.5, yaw: -0.08, pitch: 0.09 }, E.sine]],
    update(T) {
      const fall = 8 * seg(T, OUT - 0.1, OUT + 0.26, E.in3), down = (b) => -8 * seg(T, b[0] + 0.18, b[1] + 0.12, E.in2), up = (b) => -6 * (1 - seg(T, b[0] - 0.05, b[1] - 0.08, E.out3)); root.position.y = -fall;
      const x = along(T), v = (along(T + 0.02) - along(T - 0.02)) / 0.04, run = clamp(v / 9), lean = clamp(v / 30, 0, 0.4);
      milk.position.set(1.55, down(go1), -0.6); milk.rotation.y = -0.16 + 0.03 * Math.sin(T * 1.5); milk.userData.level(1 - seg(T, MILK, BELL - 0.05, E.io2)); milk.userData.bell(T, BELL); milk.visible = T < go1[1] + 0.1; milk.scale.setScalar(1 + 0.03 * Math.exp(-5 * Math.max(0, T - BELL)) * Math.sin(20 * Math.max(0, T - BELL)));
      const ly = T < go1[1] ? up(go1) : down(go2); list.visible = T > go1[0] - 0.05 && T < go2[1] + 0.1; list.position.set(1.45 + GAP, 2.42 + ly, 0); list.rotation.set(0, -0.14 + 0.04 * Math.sin(T * 1.7), 0.015 * Math.sin(T * 2.1)); post.forEach((p, i) => { p.visible = list.visible; p.position.set(1.45 + GAP + (i ? 1.25 : -1.25), ly, -0.18 + (i ? 0.17 : -0.17)); });
      list.userData.lines.forEach((d, i) => { const t = LIFT + 0.13 * i, a = seg(T, t, t + 0.16, E.out2), b = seg(T, t + 0.3, t + 0.72, E.in2), h = d.userData.home, to = [-2.75, -0.35, 1.2]; d.position.set(...arc(b, [h.x, h.y + 0.05 * a, h.z + 0.55 * a], to, 0.7)); d.scale.setScalar((1 + 0.12 * a) * (1 - 0.92 * b)); d.visible = b < 1; d.rotation.z = d.userData.tilt * (1 - a); });
      shelf.position.set(1.0 + 2 * GAP, up(go2), -1.7); shelf.visible = T > go2[0] - 0.05; const s = seg(T, FIND, FIND + 0.32), p = arc(s, [1.0 + 2 * GAP, 2.54 + up(go2), -1.7], [1.35 + 2 * GAP, 0, 1.3], 0.8), tip = T < FIND ? 0.07 * Math.sin(T * 13) * seg(T, FLOUR + 0.3, FLOUR + 0.5) : 0; bag.visible = shelf.visible; bag.position.set(...p); bag.scale.setScalar(mix(1.08, 1.75, s)); if (T > FIND + 0.32) { const k = 0.14 * Math.exp(-7 * (T - FIND - 0.32)) * Math.cos(20 * (T - FIND - 0.32)); bag.scale.y *= 1 - k; } bag.position.y += jolt(T, FIND + 0.75, 0.35); bag.rotation.set(0, -0.12 * s + 0.04 * Math.sin(T * 2) * s, tip); bs.visible = s > 0.9; bs.position.set(p[0], 0.013, p[2] + 0.1);
      [T < go1[1], T > go1[0] + 0.2 && T < go2[1], T > go2[0] + 0.2].forEach((o, i) => { sh[i].visible = o; sh[i].material.opacity = 0.36 * (i ? seg(T, [0, go1, go2][i][1] - 0.2, [0, go1, go2][i][1]) : 1) * (i < 2 ? 1 - seg(T, [go1, go2][i][0] + 0.1, [go1, go2][i][0] + 0.25) : 1); });
      cart.at(-1.05 + x, jolt(T, BELL + 0.3, 0.16) + jolt(T, LIFT + 0.9, 0.14), 0.75); cart.o.rotation.set(0, 0.06, 0.02 * Math.sin(T * 14) * run); cart.u.roll(x + 0.0); cart.u.squeak(T, 0.3 + 0.7 * run);
      goods.forEach((g, i) => { const t = [BELL + 0.3, LIFT + 0.72, LIFT + 0.95][i], q = seg(T, t - 0.24, t, E.in2); g.visible = q > 0; g.position.set(G[i][0], mix(4.2, P.CART.FLOOR, q) + jolt(T, t, 0.18, 0.2), G[i][1]); g.scale.setScalar(0.92); g.rotation.set(0, [-0.1, 0.5, 0.1][i], [0, 0.06, -0.1][i]); });
      bot.at(-2.95 + x, 0, 0.75 + 0.05); bot.o.rotation.set(0, 0.62 + 0.05 * Math.sin(T * 1.8), -lean); bot.u.walk(T, run > 0.05 ? 1 : 0, 16); const cheer = [BELL, LIFT + 0.4, FIND + 0.3].reduce((a, t) => Math.max(a, seg(T, t, t + 0.12) * (1 - seg(T, t + 0.55, t + 0.8))), 0); bot.u.arms(mix(0.25, 2.5, cheer), mix(0.25, 0.2, cheer)); bot.u.reach(1.2 * (1 - cheer), 1.25); bot.u.look(0.25, 0.05 * Math.sin(T * 4)); bot.u.wind(T, 0.8);
      // you ride along in the trolley
      you.position.set(-1.72 + x, 1.55 + 0.04 * Math.sin(T * 6) + jolt(T, BELL, 0.45) + jolt(T, LIFT + 0.2, 0.3) + jolt(T, FIND + 0.3, 0.45), 0.8); you.scale.setScalar(0.68); you.userData.pose(0, 0.07 * Math.sin(T * 4) + lean); face(you, cam); you.visible = T < OUT - 0.1;
    },
  };
}
