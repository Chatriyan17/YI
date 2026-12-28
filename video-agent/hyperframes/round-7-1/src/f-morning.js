// Morning: every roof is open. You tear your page off and hang it up, and there's a clean one for your own three apps. Then the last house: a lamp.
import { THREE, E, PAL, seg, mix, actor, face, pop, jolt, size, mesh, mat, group, put } from "./lib.js";
import * as O from "./objects.js";
import * as Q from "./things.js";
import { CUE } from "./script.js";
import { S, theTown } from "./town.js";

const HOUSE = { photos: [O.photos, 0.4], gemini: [O.gemini, 0.42], claude: [O.claude, 0.42], chatgpt: [O.chatgpt, 0.5] };
export function morning(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, DAWN, TEAR, HANG, OPEN, WRITE } = CUE.morning, L = CUE.lamp, END = L.END;
  const pad = add(Q.notepad()), you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.55 }), coin = actor(add, O.coin(), { k: 0.4, sh: 1.6 }), kb = actor(add, O.keyboard(), { k: 0.44, sh: 2.2 }), lamp = add(Q.bulb());
  const cast = Object.entries(HOUSE).map(([n, [make, k]], i) => ({ n, k, i, a: actor(add, make(), { k, sh: 1.7 }) })), page = pad.userData.page, pz = page.position.z;
  const cord = add(O.cord(Array.from({ length: 9 }, (_, i) => S(-8 + i * 1.5, 4.55 + 0.012 * (i - 4) ** 2, 9.0)), { r: 0.045, color: PAL.black, seg: 60 })), pegs = add(group(...[-0.6, 0.6].map((x) => mesh(new THREE.BoxGeometry(0.13, 0.4, 0.16), mat.brick(), { x, y: 0, z: 0 })))), old = add(new THREE.Group()), more = ["gran", "cat"].map((k, i) => { const o = add(Q.snap(k, 1 + i, 1.05)); o.userData.x = [2.75, 4.2][i]; return o; });
  // where they stand round the last house, and where they look when the bulb is out
  const SPOT = { photos: [1.1, 0, 5.6], gemini: [1.55, 2.75, 5.2], chatgpt: [6.35, 0, 4.9], claude: [6.35, 2.7, 4.6] };
  return { root, from: IN - 0.1, to: END + 0.5, shakes: [[L.POINT + 0.3, 0.2]],
    views: [[IN + 0.45, { look: S(-0.3, 1.4, 5), d: 45, yaw: -0.1, pitch: 0.3 }, E.io3], [TEAR - 0.1, { look: S(-0.5, 2.4, 9), d: 34, yaw: 0.02, pitch: 0.15 }, E.io2], [L.IN, { look: S(-0.45, 2.6, 9.2), d: 31, yaw: 0.06, pitch: 0.12 }, E.sine], [L.IN + 0.5, { look: S(3.55, 2.35, 7.6), d: 31, yaw: 0.03, pitch: 0.17 }, E.io3], [L.BULB + 0.2, { look: S(3.65, 2.4, 7.6), d: 28.5, yaw: -0.03, pitch: 0.17 }, E.sine], [END, { look: S(3.5, 2.35, 7.6), d: 27.5, yaw: -0.05, pitch: 0.17 }, E.sine]],
    update(T) {
      const move = seg(T, L.IN, L.IN + 0.5, E.io2), town = theTown().userData, stare = seg(T, L.LOOK, L.LOOK + 0.22, E.io2);
      pad.visible = T < L.IN + 0.45; pad.position.set(...S(0.45 - 5 * move, 0, 9.6)); pad.scale.setScalar(0.84); pad.rotation.set(-0.06, 0.04 * Math.sin(T * 1.4), 0); pad.userData.until(T);
      // the written page tears off and flies to the line
      const p = seg(T, TEAR, TEAR + 0.16, E.in2), q = seg(T, TEAR + 0.12, HANG, E.io2); if (T < TEAR + 0.12 || p < 1) { if (page.parent !== pad) pad.add(page); page.position.set(0, -0.12 * p, pz + 0.25 * p); page.rotation.set(-0.12 * p, 0, -0.06 * p); page.scale.setScalar(1); } else { if (page.parent !== old) old.add(page); page.position.set(0, 0, 0); page.rotation.set(0, 0, 0); page.scale.setScalar(1); }
      const A = S(0.45, -0.1, 9.95), B = S(-2.95, 1.92, 9.15), swing = 0.05 * Math.sin((T - HANG) * 3.4) * (T > HANG ? 1 : 0) + 0.12 * Math.exp(-3 * Math.max(0, T - HANG)) * Math.sin(8 * Math.max(0, T - HANG)); old.visible = q > 0 || p >= 1; old.position.set(mix(A[0], B[0], q), mix(A[1], B[1], q) + 0.9 * Math.sin(Math.PI * q) * 0.5, mix(A[2], B[2], q) + 0.8 * Math.sin(Math.PI * q)); old.scale.setScalar(mix(0.84, 0.47, q)); old.rotation.set(0, 0.5 * Math.sin(Math.PI * q), -0.25 * Math.sin(Math.PI * q) + swing * 0.5); old.visible = old.visible && T < L.IN + 0.45;
      pegs.position.set(...S(-2.95, 4.52, 9.22)); size(pegs, pop(T, HANG - 0.06)); const c = T < L.IN + 0.45; cord.visible = c; pegs.visible = pegs.visible && c; more.forEach((o, i) => { o.visible = c; o.position.set(...S(o.userData.x, 3.92, 9.05)); o.rotation.z = 0.06 * Math.sin(T * 2 + i * 2); });
      // you write; then you're at the last house and lift its roof
      if (T < L.IN) { if (T > TEAR - 0.15 && T < HANG + 0.1) { const m = Q.PAD; you.at(old.position.x + 0.3, old.position.y + (q > 0 ? m.h * old.scale.x * 0.72 : 3.0) - 0.9, old.position.z + 0.7, 0, 0.62); you.s.visible = false; } else Q.writeOn(you, pad, T, 0.62); } else if (T < L.ROOF - 0.35) you.hop(T, L.IN, L.IN + 0.5, S(0.5, 0, 10.4), S(3.0, 0, 10.2), 1.5); else { you.hop(T, L.ROOF - 0.35, L.ROOF, S(3.0, 0, 10.2), S(4.2, 2.35, 9.2), 0.9); const u = seg(T, L.ROOF, L.ROOF + 0.4, E.io2), d = seg(T, L.BULB + 0.1, L.BULB + 0.45, E.io2); put(you.o, ...S(mix(mix(4.2, 4.6, u), 5.9, d), mix(mix(2.35, 3.3, u), 0, d) + 1.2 * d * (1 - d), mix(mix(9.2, 8.4, u), 10.2, d)), 0.6); }
      you.u.pose(0, 0.07 * Math.sin(T * 4) + 0.32 * stare); face(you.o, cam); you.s.visible = you.s.visible && T < L.ROOF - 0.35;
      coin.at(...S(mix(-2.9, 0.9, move), 0.78 + 0.9 * Math.sin(Math.PI * move), mix(11.4, 9.9, move)), 0, 0.4); coin.sway(T, 0.2); coin.u.talk(T, 1);
      // everybody at home; then they all come to the last house
      cast.forEach(({ n, k, i, a }) => { const h = town.at(n), y = town.H[n].userData.WALL, home = S(h[0], y - 0.02 + 0.1 * Math.abs(Math.sin(T * 3 + i)), h[2] + 0.3), t = L.IN + 0.12 + 0.07 * i, to = S(...SPOT[n]); a.k = mix(k, 0.32, seg(T, t, t + 0.5)); a.hop(T, t, t + 0.5, home, to, 1.6); a.s.visible = T > t + 0.4 && SPOT[n][1] < 1; if (T > t + 0.5) a.o.position.y += SPOT[n][1] > 1 ? 0.08 * Math.sin(T * 2 + i) : jolt(T, L.BULB + 0.1, 0.12); a.o.rotation.set(0.1 * stare, mix(0.1 * Math.sin(T * 1.7 + i), (i < 2 ? -0.35 : -0.75), stare), 0.12 * stare * (i % 2 ? 1 : -1)); a.u.talk(T, 1); if (a.u.spark) a.u.spark(T, { flares: [DAWN + 0.4] }); if (a.u.turn) a.u.turn(T, [DAWN + 0.6]); });
      // Keyboard points at it, and then it would rather not have asked
      kb.show(T > L.IN + 0.05); kb.hop(T, L.POINT - 0.12, L.POINT + 0.25, S(-1.5, 0, 11), S(2.05, 0, 11.0), 1.6); kb.o.scale.multiplyScalar(1 - 0.16 * stare); kb.sway(T, 0.35 * (1 - stare)); kb.o.rotation.z += -0.09 * stare; kb.u.talk(T, 1); const key = kb.u.keys[7], f = seg(T, L.DROP, L.DROP + 0.34, E.in2); key.position.y = 0.68 - 2.0 * f + 0.25 * Math.abs(Math.sin(Math.PI * seg(T, L.DROP + 0.34, L.DROP + 0.6))); key.position.z = 0.3 + 0.75 * seg(T, L.DROP, L.DROP + 0.12); key.rotation.z = -1.2 * f;
      const up = E.back(1.3)(seg(T, L.BULB - 0.1, L.BULB + 0.25)); lamp.visible = T > L.ROOF + 0.05; lamp.position.set(...S(4.3, mix(-0.1, 1.05, up), 7.2)); lamp.scale.setScalar(0.66); lamp.rotation.z = 0.05 * Math.sin(T * 3) * up; lamp.userData.glow(0.55 * up); void OPEN; void WRITE;
    },
  };
}
