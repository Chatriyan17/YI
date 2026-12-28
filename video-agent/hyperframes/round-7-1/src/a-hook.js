// Night on your phone. Keyboard is sure that AI only chats, then somebody turns on a light behind it.
import { THREE, E, seg, mix, clamp, actor, face, pop, jolt, size, show, arc, hash, put } from "./lib.js";
import * as O from "./objects.js";
import * as Q from "./things.js";
import { cone } from "./props.js";
import { CUE } from "./script.js";
import { S, theTown } from "./town.js";

export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { CHAT, LIT, OUT1, OUT2, JUMP, BEAM, ROOF, UP, SORT, SIGN, WIDE, LIGHTS, STOP } = CUE.hook, END = CUE.intro.SLAM;
  const kb = actor(add, O.keyboard(), { k: 0.78, sh: 4 }), you = actor(add, O.cursor(), { k: 0.8, sh: 1.5, deep: 0.55 }), ph = actor(add, O.photos(), { k: 0.46, sh: 0.1 }), list = add(Q.listCard()), tor = add(Q.torch()), sign = add(O.plank("SINCE 2015", { w: 2.9, h: 0.5, d: 0.16 })), beamA = add(cone(13, 3.4)), beamB = add(cone(13, 3.2));
  // the photos: the first two float out of the chimney, the others fly onto their piles when the roof is open
  const PILE = { gran: -6.05, cat: -4.3, beard: -2.55 }, KIND = ["gran", "gran", "cat", "gran", "beard", "gran", "cat", "gran", "beard", "gran", "cat"], n = {}, shots = KIND.map((k, i) => { n[k] = (n[k] || 0) + 1; return { o: add(Q.snap(k, n[k] - 1)), k, i, up: n[k] - 1, t: i < 2 ? [OUT1, OUT2][i] : SORT - 0.3 + 0.13 * (i - 2) }; });
  const seat = (s, last = 0) => S(PILE[s.k] + 0.12 * (hash(s.i + 4) - 0.5), 0.78 + 0.05 * s.up, 9.6 + 0.09 * s.up + last);
  return { root, from: -1, to: END, shakes: [[JUMP + 0.42, 0.2], [SIGN, 0.3]],
    views: [[0, { look: S(-0.45, 2.3, 11), d: 33, yaw: -0.1, pitch: 0.13 }], [LIT - 0.1, { look: S(-0.55, 2.3, 10.5), d: 31, yaw: 0.04, pitch: 0.14 }, E.sine], [LIT + 0.5, { look: S(-3.75, 2.35, 8), d: 31.5, yaw: 0.08, pitch: 0.14 }, E.io3], [ROOF, { look: S(-3.75, 2.35, 8), d: 31, yaw: 0.02, pitch: 0.15 }, E.sine], [WIDE - 0.1, { look: S(-3.9, 2.35, 8), d: 31, yaw: -0.06, pitch: 0.18 }, E.sine], [WIDE + 0.5, { look: S(0, 0, 1.6), d: 60, yaw: -0.08, pitch: 0.4 }, E.io3], [STOP, { look: S(0, 0, 1.6), d: 58.5, yaw: 0.04, pitch: 0.42 }, E.sine], [STOP + 0.12, { look: S(0, 0.3, 2), d: 54, yaw: 0.04, pitch: 0.4, roll: 0.02 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03), far = seg(T, LIT, LIT + 0.4, E.io2), gone = T > JUMP ? 1 : 0;
      beamA.position.set(...S(-0.6, 0.03, 11.6)); beamA.userData.set(1 - far); beamB.position.set(...S(-4.3, 0.2, 7.6)); beamB.userData.set(0.8 * seg(T, UP - 0.1, UP + 0.4) * (1 - seg(T, WIDE, WIDE + 0.3)));
      // Keyboard: proud at the edge, then it turns round, comes closer, and jumps back when the voice answers
      kb.k = mix(0.78, 0.44, far); if (!gone) kb.hop(T, LIT + 0.05, LIT + 0.5, S(-0.75, 0, 11.6), S(-2.0, 0, 10.0), 1.1); else kb.hop(T, JUMP, JUMP + 0.4, S(-2.0, 0, 10.0), S(-1.25, 0, 9.6), 1.5); if (T > WIDE) { kb.k = 0.66; kb.hop(T, WIDE + 0.1, WIDE + 0.55, S(-1.25, 0, 9.6), S(0.35, 0, 6.6), 1.6); } kb.o.position.y += jolt(T, CHAT, 0.5) + jolt(T, SIGN, 0.2); kb.sway(T, 0.14 - 0.5 * far * (1 - gone) - 0.3 * gone + (T > WIDE ? 0.45 * Math.sin((T - WIDE) * 3.2) : 0)); kb.u.talk(T, 1);
      const lp = pop(T, 0.05 - 1, LIT + 0.05); size(list, lp); list.position.set(...S(-0.7, 1.55 + jolt(T, CHAT + 0.02, 0.45, 0.42), 11.2)); list.rotation.set(-0.05, 0, 0.05 * Math.sin(T * 3) + 0.12 * Math.exp(-6 * Math.max(0, T - CHAT)) * Math.sin(20 * Math.max(0, T - CHAT))); list.scale.multiplyScalar(1.12 + 0.14 * seg(T, CHAT, CHAT + 0.12));
      // you: listening first, then the torch goes on
      you.k = mix(0.62, 0.72, far); you.hop(T, LIT + 0.1, LIT + 0.5, S(-3.1, 0, 12.4), S(-6.5, 0, 10.9), 0.9); if (T > WIDE) you.hop(T, WIDE + 0.05, WIDE + 0.5, S(-6.5, 0, 10.9), S(-0.7, 0, 10.6), 1.4); you.o.position.y += jolt(T, JUMP + 0.05, 0.6); you.u.pose(0, 0.08 * Math.sin(T * 4) - 0.1 * far); face(you.o, cam); show(T < WIDE + 0.25 || T > WIDE + 0.25, you.o);
      const a = T > BEAM - 0.1 ? seg(T, BEAM - 0.1, BEAM + 0.05) : 0, off = 1 - seg(T, UP, UP + 0.4), aim = S(-3.7, mix(1.4, 2.6, seg(T, ROOF, UP)), 8.6); tor.position.set(you.o.position.x + 0.62, you.o.position.y + 0.85, you.o.position.z + 0.25); tor.lookAt(...aim); size(tor, 0.7 * pop(T, JUMP - 0.05, WIDE)); tor.userData.on(a * off, 4.6, 1.25);
      // the house: who is it?
      const house = S(-4.3, 0, 7.2), r = E.back(1.5)(seg(T, UP - 0.05, UP + 0.4)); ph.show(T > UP - 0.06); ph.at(house[0], house[1] + mix(0.2, 2.15, r) + 0.1 * Math.sin(T * 2.1), house[2] + 0.35, 0, 0.46 * Math.min(1, 0.4 + r)); ph.s.visible = false; ph.sway(T, 0); ph.u.talk(T, 1); ph.u.spin(T, [UP + 0.1]);
      const ch = theTown().userData.H.photos.userData.chimney, C = [house[0] + ch[0], house[1] + ch[1], house[2] + ch[2]];
      shots.forEach((s) => { const end = seat(s), o = s.o; o.visible = T > s.t; if (!o.visible) return; const wide = s.k === "gran" ? 1 : 0.95;
        if (s.i < 2) { // out of the chimney, up, and down in front of you so that you see Grandma; later onto her pile
          const hold = S([-5.75, -2.95][s.i], 1.7, [10.4, 10.2][s.i]), p = seg(T, s.t, s.t + 0.85, E.io2), q = seg(T, SORT - 0.25, SORT + 0.05, E.io2), A = arc(p, C, hold, 0.55); if (q > 0) A.splice(0, 3, ...arc(q, hold, end, 0.5)); A[1] += 0.1 * Math.sin(T * 2.4 + s.i) * p * (1 - q); o.position.set(...A); o.rotation.set(mix(-0.1, -0.5, q), 2 * Math.PI * (1 - p) + 0.15 * Math.sin(T * 1.8 + s.i), 0.16 * Math.sin(T * 2 + s.i * 2) * (1 - q)); o.scale.setScalar(mix(0.35, 1.05, p) * mix(1, 0.95, q)); return; }
        const p = seg(T, s.t, s.t + 0.42, E.io2), A = arc(p, [house[0], house[1] + 2.2, house[2] + 0.4], end, 1.0); o.position.set(...A); o.rotation.set(-0.5 * p, Math.PI * 2 * (1 - p), 0.25 * (hash(s.i) - 0.5)); o.scale.setScalar(mix(0.3, 0.95, p) * wide); });
      const z = seg(T, SIGN - 0.2, SIGN, E.in2); sign.visible = z > 0; sign.position.set(house[0], house[1] + 1.5, house[2] + 1.55 + 2.5 * (1 - z)); sign.scale.setScalar(1 + 0.5 * (1 - z)); void LIGHTS; void put; void clamp;
    },
  };
}
