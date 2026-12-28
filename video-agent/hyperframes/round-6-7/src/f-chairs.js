// The second lean: you order a round, lavender chair, and you get the one that everybody has. The camera pulls back, and everybody has it.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, blob, hash, size } from "./lib.js";
import { chair, roundChair, maker, sign, terms, SHOP } from "./props.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";

export function chairs(scene, { cam }) {
  const root = new THREE.Group(), B = [186, 0, -82], { IN, FIRST, MORE, ALL, CARD, OUT } = CUE.chairs; scene.add(root); const add = (o) => (root.add(o), o);
  const M = [-1.55, 0, -1.7], shop = add(maker()), shsh = add(blob(5.6, 3, 0.4)), mine = actor(add, roundChair(), { k: 0.86, sh: 2.2 }), wish = add(sign(["LIKE THIS,", "PLEASE"], { w: 2.3, h: 1.15, y: 3.35, k: 0.3 })), you = actor(add, O.cursor(), { k: 0.62, sh: 1.1, deep: 0.55, dz: 0.05 }), card = add(terms());
  // the first two come out of the machine; the others are simply everywhere: a few big ones, in rows that get smaller
  const out = [0, 1].map(() => actor(add, chair(), { k: 0.86, sh: 2.2 })), G = []; [[1.9, 5], [-4.6, 5], [-8.6, 6], [-13, 7], [-18, 8]].forEach(([z, n], r) => { for (let i = 0; i < n; i += 1) { const x = (i - (n - 1) / 2) * 3.0 + (r % 2 ? 0.9 : 0); if (r === 0 && x > -3.4 && x < 4.4) continue; if (r === 1 && Math.abs(x + 1.5) < 1.4) continue; G.push({ x, z: z + 0.5 * (hash(i + r * 9) - 0.5), t: 0.06 * r + 0.05 * Math.abs(x) / 3 + 0.05 * hash(i * 3 + r), a: 0.3 * (hash(i + 7 * r) - 0.5) }); } }); const rest = G.map(() => actor(add, chair(), { k: 0.86, sh: 2.2 }));
  const look = (x, y, z, d, yaw, pitch) => ({ look: [B[0] + x, y, B[2] + z], d, yaw, pitch });
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[FIRST + 0.3, 0.35], [MORE + 0.3, 0.35]],
    views: [[IN + 0.42, look(0.1, 2.3, 0, 33.5, 0.16, 0.12), E.io4], [ALL - 0.12, look(-0.1, 2.3, 0, 32.5, 0.1, 0.13), E.sine], [ALL + 1.0, look(0.1, 2.5, -2.5, 52, -0.06, 0.3), E.io3], [OUT, look(0.1, 2.5, -2.5, 54, -0.12, 0.31), E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.1, OUT + 0.26, E.in3), dn = -9 * go, busy = seg(T, IN + 0.2, IN + 0.35) * (1 - seg(T, MORE + 0.5, MORE + 0.8)), rumble = 0.025 * Math.sin(T * 24) * busy; shop.position.set(B[0] + M[0], dn, B[2] + M[2]); shop.userData.body.scale.set(1 - rumble * 0.5, 1 + rumble, 1); shsh.position.set(shop.position.x, 0.012, shop.position.z + 0.2); shsh.visible = go < 0.1;
      shop.userData.open(seg(T, FIRST - 0.12, FIRST + 0.06, E.out2) * (1 - 0));
      // out they come, one pushes the other along
      out.forEach((c, i) => { const t = [FIRST, MORE][i], p = seg(T, t - 0.04, t + 0.3, E.out3), push = i ? 0 : seg(T, MORE + 0.06, MORE + 0.34, E.out3); if (!c.show(T > t - 0.05)) return; c.at(B[0] + M[0] - 0.05 - 2.1 * push, dn + jolt(T, t + 0.16, 0.3, 0.3) + 0.1 * push * (1 - push) * 4, B[2] + mix(M[2] + 0.5, 1.55, p) + 0.25 * push, 0); c.o.rotation.set(0, 0.12 + 0.35 * push + 0.03 * Math.sin(T * 2 + i), 0.12 * Math.sin(Math.PI * p)); c.s.visible = go < 0.1; });
      rest.forEach((c, i) => { const g = G[i], k = pop(T, ALL + 0.12 + g.t, 1e9, 0.34); if (!c.show(k > 0.01)) return; c.at(B[0] + g.x, dn, B[2] + g.z, 0, 0.86 * k); c.o.rotation.set(0, g.a, 0); c.s.scale.setScalar(k); c.s.visible = go < 0.1; });
      // yours, with its sign; you jump up and down next to it, then you just look
      const amaze = seg(T, ALL, ALL + 0.4); mine.at(B[0] + 2.0, dn + jolt(T, IN + 0.5, 0.25), B[2] + 1.2); mine.o.rotation.set(0, -0.3 + 0.08 * Math.sin(T * 1.8), 0); mine.s.visible = go < 0.1; wish.position.set(B[0] + 2.05, dn, B[2] - 0.6); wish.rotation.set(0, -0.12, 0.02 * Math.sin(T * 2.2)); wish.userData.hang.scale.setScalar(1);
      you.at(B[0] + 3.35, dn + jolt(T, IN + 0.55, 0.45) + jolt(T, FIRST + 0.25, 0.7, 0.42) + jolt(T, MORE + 0.3, 0.4) + jolt(T, ALL + 0.7, 0.5), B[2] + 1.9); you.u.pose(0, 0.12 * Math.sin(T * 5) + 0.3 * amaze * Math.sin(T * 2.4)); face(you.o, cam); you.show(T < OUT - 0.1); if (go > 0.1) you.s.visible = false;
      size(card, 0.98 * pop(T, CARD)); card.userData.lit(T > CARD + 0.05 ? 2 : 0); card.position.set(B[0] - 2.35, 3.75 + 0.06 * Math.sin(T * 2) + dn, B[2] + 7.5); face(card, cam);
    },
  };
}
