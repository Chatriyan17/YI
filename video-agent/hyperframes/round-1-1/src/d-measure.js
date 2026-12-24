// The contest. The measure is a weighing scale: whatever you must learn first lands on your shoulders, and the needle counts it.
// The old interface weighs four. Then you slip out from under it, stand on the New AI's scale, and the needle falls to zero.
import { THREE, PAL, E, seg, mix, kf, clamp, ring, spring, label, blob, text3, face, pop, drop, hop, jolt, put, shock, burst, floor, mesh, group, mat } from "./lib.js";
import * as O from "./objects.js";
import { at } from "./script.js";

export const C1 = [318, 0, -68], C2 = [336, 0, -68], ZP = [C2[0] - 0.2, 2.75, C2[2] + 9], TAU = Math.PI * 2;
/** the moment the camera starts through the zero, and where you fly while it does */
export const DIVE = () => at("me7") - 0.3;
export function measure(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o);
  const IN = at("me5") - 0.12, DROP = at("me5", 1) + 0.03, MUST = at("me5", 4), LEARN = at("me5", 5), HIT = [at("kb3", 2), at("kb3", 3), at("kb3", 4), at("kb3", 7)].map((t) => t + 0.07), FOUR = at("me6", 1), SLIP = at("gpt2") - 0.24, TALK = at("gpt2", 1), LIKE = at("gpt2", 4), FRIEND = at("gpt2", 6), ZERO = at("zero"), GO = DIVE();
  add(floor(C1[0] + 14, C1[2], 100, 60));
  const s1 = add(O.scale()), s1h = add(blob(6.6, 3.2, 0.4)), slabs = [0, 1, 2, 3].map((i) => add(O.slab(i))), kb = add(O.keyboard()), ksh = add(blob(3.2, 1.3, 0.36)), wave = add(shock(PAL.white)), dust = add(burst(22, 8, { size: 0.16, speed: 8, up: 2, spread: [1, 0.35, 0.8], colors: [PAL.white] })), sweat = Array.from({ length: 8 }, () => add(mesh(new THREE.SphereGeometry(0.09, 12, 10), mat.flat(PAL.white))));
  const s2 = add(O.scale(mat.lav())), s2h = add(blob(5.6, 2.8, 0.36)), g = add(O.chatgpt()), gsh = add(blob(4.4, 2, 0.38)), hi = add(O.bubble("hi!", { h: 0.95, fill: PAL.brick, ink: PAL.white, side: 1 })), hey = add(O.bubble("hey!", { h: 1.1, fill: PAL.lav, side: 1, edge: 0.05 }));
  const nil = add(text3("0", mat.lav(), { size: 1, depth: 0.24, bevel: 0.03, curve: 20 })), ringZ = add(shock(PAL.white, { flat: false, w: 0.05 })), bz = add(burst(30, 21, { size: 0.2, speed: 10, up: 3, colors: [PAL.white, PAL.lav, PAL.black] }));
  const you = add(O.cursor()), ush = add(blob(1.3, 0.7, 0.4)), TOP = s1.userData.TOP, K2 = 0.9, S2 = [C2[0] - 1.35, 0, C2[2]], Z0 = ZP;
  // how tall you still are with n things on your head
  const TALL = [1, 0.74, 0.54, 0.4, 0.27], tall = (T) => { let v = 1; HIT.forEach((t, i) => { if (T >= t) v = TALL[i + 1] - (TALL[i] - TALL[i + 1]) * 0.75 * Math.exp(-9 * (T - t)) * Math.cos(22 * (T - t)); }); return v; };
  const needle = (T) => { let v = 4 * Math.sin(Math.PI * seg(T, DROP + 0.05, DROP + 0.62)) ** 0.8; if (T > LEARN) v = 0.9 * Math.exp(-6 * (T - LEARN)) * Math.abs(Math.sin(13 * (T - LEARN))); HIT.forEach((t, i) => { if (T >= t) v = i + spring(T, t, 3.1, 0.32); }); if (T > FOUR) v += 0.09 * Math.sin(T * 38) * (1 - seg(T, FOUR + 0.7, FOUR + 1)); return clamp(v, -0.15, 4.35); };

  return { root, from: IN - 0.3, to: GO + 0.62, shakes: [[DROP, 1.1], ...HIT.map((t, i) => [t, 0.5 + 0.12 * i]), [ZERO, 0.6]], quick: [[DROP - 0.16, DROP + 0.08, 4], ...HIT.map((t) => [t - 0.14, t + 0.06, 4]), [SLIP, SLIP + 0.45, 6], [ZERO, ZERO + 0.16, 5]],
    views: [
      [IN + 0.3, { look: [C1[0], 1.78, C1[2]], d: 27, yaw: TAU - 0.2, pitch: 0.1 }, E.io3], [LEARN, { look: [C1[0], 1.72, C1[2]], d: 25, yaw: TAU - 0.04, pitch: 0.13 }, E.sine], [HIT[0] - 0.1, { look: [C1[0] - 0.25, 2.15, C1[2]], d: 30, yaw: TAU, pitch: 0.12 }, E.io2],
      [HIT[2], { look: [C1[0] - 0.2, 2.65, C1[2]], d: 33, yaw: TAU + 0.12, pitch: 0.1 }, E.sine], [HIT[3], { look: [C1[0] - 0.15, 3.0, C1[2]], d: 38, yaw: TAU + 0.16, pitch: 0.09 }, E.sine], [SLIP - 0.02, { look: [C1[0], 3.0, C1[2]], d: 37.5, yaw: TAU - 0.08, pitch: 0.08 }, E.sine],
      [SLIP + 0.46, { look: [C2[0] + 0.3, 2.3, C2[2]], d: 33, yaw: TAU + 0.14, pitch: 0.09 }, E.io3], [FRIEND + 0.38, { look: [C2[0] + 0.3, 2.3, C2[2]], d: 31.5, yaw: TAU + 0.02, pitch: 0.1 }, E.sine], [ZERO - 0.1, { look: [S2[0], 1.45, S2[2] + 1], d: 11.5, yaw: TAU, pitch: 0.05 }, E.io3],
      [ZERO + 0.24, { look: Z0, d: 22.5, yaw: TAU, pitch: 0.02 }, E.out3], [GO, { look: Z0, d: 20, yaw: TAU, pitch: 0 }, E.sine],
    ],
    update(T) {
      const show = (v, ...o) => { o.forEach((q) => { q.visible = v; }); return v; };
      // weighing the old way
      const h = tall(T), slip = T > SLIP, base = TOP + (slip ? 0.02 + 0.26 * Math.max(0, 1 - ((T - SLIP) / 0.09) ** 2) : 1.02 * h);
      if (show(T < SLIP + 0.7, s1, s1h, kb, ksh)) {
        const d = drop(T, DROP, 8, { fall: 0.3, amp: 0.1 }); put(s1, C1[0], d.y, C1[2], 1, d.s); s1.userData.set(needle(T)); s1.userData.press(HIT.reduce((v, t) => v + (T > t ? 0.03 + 0.1 * Math.exp(-10 * (T - t)) : 0), T > LEARN ? 0.09 * Math.exp(-9 * (T - LEARN)) : 0)); s1h.position.set(C1[0], 0.012, C1[2] + 0.2); s1h.userData.lift(d.y);
        const on = [HIT[0] - 0.55, HIT[0] - 0.15], q = hop(T, on[0], on[1], [C1[0] - 7, 0, C1[2] + 1.2], [C1[0] - 3.5, 0, C1[2] + 1.1], 1.6), j = HIT.reduce((v, t) => v + jolt(T, t - 0.02, 0.55, 0.32), 0); show(T > on[0] - 0.1, kb, ksh); put(kb, q.x, q.y + j, q.z, 0.45, q.s); kb.rotation.set(-0.08, 0.34, 0.06 * Math.sin(T * 7)); kb.userData.talk(T, 1); ksh.position.set(q.x, 0.012, q.z + 0.1); ksh.userData.lift(q.y + j);
      }
      wave.position.set(C1[0], 0.03, C1[2]); wave.userData.run(T, DROP, { from: 1, to: 8 }); dust.userData.run(T, DROP, [C1[0], 0.1, C1[2] + 0.8]);
      const sway = seg(T, HIT[1], HIT[3]) * 0.05 + seg(T, FOUR, FOUR + 0.2) * 0.05;
      slabs.forEach((o, i) => { if (!show(T > HIT[i] - 0.32 && T < SLIP + 0.7, o)) return; const y = base + i * O.SLAB, d = T < HIT[i] ? 7.5 * (1 - ((T - HIT[i] + 0.32) / 0.32) ** 2) : 0, up = HIT.slice(i + 1).reduce((v, t) => v + jolt(T, t, 0.1, 0.2), 0), w = sway * (i + 0.6) * (slip ? Math.exp(-6 * (T - SLIP)) : 1); o.position.set(C1[0] + w * Math.sin(T * 6.5 - i * 0.55) * 1.6, y + d + up, C1[2]); o.rotation.z = -w * 0.5 * Math.cos(T * 6.5 - i * 0.55); o.rotation.y = [0.05, -0.06, 0.08, -0.04][i]; });
      sweat.forEach((o, i) => { const c = 0.62, x = ((T * 1.0 + i * 0.137) % c) / c, k = i % 2 ? 1 : -1; o.visible = T > HIT[1] && T < SLIP; o.position.set(C1[0] + k * (0.55 + 1.5 * x + 0.1 * i), base - 0.25 + 1.4 * x - 2.4 * x * x, C1[2] + 1.2); o.scale.setScalar(1 - x * 0.7); });
      // and the new way: nothing to weigh
      if (show(T > SLIP - 0.1 && T < GO, s2, s2h, g, gsh)) {
        const LAND = SLIP + 0.52, out = seg(T, ZERO - 0.03, ZERO + 0.1, E.in2), v = T < LAND ? 0 : T < ZERO ? 2.3 * Math.exp(-2.2 * (T - LAND)) * Math.cos(9.5 * (T - LAND)) ** 2 + 0.55 * seg(T, LAND + 0.3, LAND + 0.8) : 0.55 * Math.exp(-26 * (T - ZERO)); put(s2, S2[0], -1.2 * out, S2[2], Math.max(0.001, K2 * (1 - out))); s2.userData.set(v + (T > LAND && T < ZERO ? 0.05 * Math.sin(T * 31) : 0)); s2.userData.press(T > LAND ? 0.08 * Math.exp(-8 * (T - LAND)) : 0); s2h.position.set(S2[0], 0.012, S2[2] + 0.2); s2h.material.opacity = 0.36 * (1 - out);
        const b = 0.3 * Math.abs(Math.sin((T - TALK) * 6.2)) * seg(T, TALK, TALK + 0.1) * (1 - seg(T, FRIEND + 0.3, FRIEND + 0.6)); put(g, C2[0] + 2.55, b - 0.8 * out, C2[2] - 0.6, Math.max(0.001, 0.98 * (1 - out)), 0); g.rotation.y = -0.3; g.rotation.z = 0.05 * Math.sin(T * 5); g.userData.talk(T, 1); gsh.position.set(C2[0] + 2.55, 0.012, C2[2] - 0.4); gsh.userData.lift(b); gsh.material.opacity *= 1 - out;
        hi.position.set(S2[0] - 1.25, 4.15, S2[2] + 0.6); hi.scale.setScalar(Math.max(0.001, pop(T, LIKE, FRIEND + 0.42))); hey.position.set(C2[0] + 1.0, 4.35, C2[2] + 0.4); hey.scale.setScalar(Math.max(0.001, pop(T, FRIEND - 0.02, FRIEND + 0.46))); face(hi, cam); face(hey, cam);
      } else { hi.scale.setScalar(0.001); hey.scale.setScalar(0.001); }
      // zero: out of the dial, in front of everything, and the camera goes through it
      if (show(T > ZERO - 0.02 && T < GO + 0.6, nil)) { const p = seg(T, ZERO - 0.02, ZERO + 0.2, E.out4), k = mix(0.12, 3.35, p) * (1 + 0.07 * Math.exp(-8 * Math.max(0, T - ZERO - 0.14)) * Math.sin(24 * Math.max(0, T - ZERO - 0.14))); nil.position.set(mix(S2[0], Z0[0], p), mix(1.2, Z0[1], p), mix(S2[2] + 1.4, Z0[2], p)); nil.scale.setScalar(k); nil.rotation.y = -2 * Math.PI * (1 - seg(T, ZERO, ZERO + 0.42, E.out3)); }
      ringZ.position.set(Z0[0], Z0[1], Z0[2] - 1); ringZ.userData.run(T, ZERO + 0.08, { from: 2, to: 7 }); bz.userData.run(T, ZERO + 0.06, [Z0[0], Z0[1], Z0[2]]);
      // you
      let q; const L2 = [S2[0], TOP * K2, S2[2] + 0.1], LAND = SLIP + 0.52;
      if (T < LEARN - 0.02) q = T < DROP + 0.12 ? (T < DROP - 0.16 ? hop(T, IN - 0.06, IN + 0.24, [C1[0] + 5, 0, C1[2] + 1], [C1[0], 0, C1[2] + 1], 1.2) : hop(T, DROP - 0.16, DROP + 0.12, [C1[0], 0, C1[2] + 1], [C1[0] + 2.75, 0, C1[2] + 2], 1.0)) : T < MUST + 0.1 ? hop(T, DROP + 0.12, DROP + 0.44, [C1[0] + 2.75, 0, C1[2] + 2], [C1[0] + 2.65, 0, C1[2] + 2.1], 0.7) : hop(T, MUST + 0.12, LEARN, [C1[0] + 2.65, 0, C1[2] + 2.1], [C1[0], TOP, C1[2] + 0.2], 1.5);
      else if (T < SLIP) q = { x: C1[0] + (T > HIT[1] ? 0.03 * Math.sin(T * 47) : 0), y: TOP, z: C1[2] + 0.2, s: h - 1 + (T < HIT[0] ? -0.2 * Math.exp(-9 * (T - LEARN)) * Math.cos(20 * (T - LEARN)) : 0) };
      else if (T < ZERO + 0.02) q = hop(T, SLIP, LAND, [C1[0], TOP, C1[2] + 0.2], L2, 2.6);
      else q = hop(T, ZERO + 0.04, GO, L2, [Z0[0], Z0[1] - 0.45, Z0[2] - 3], 1.0);
      const flat = T > LEARN && T <= SLIP; put(you, q.x, q.y, q.z, 0.72); you.userData.pose(flat ? clamp(q.s, -0.78, 0.3) : q.s, (T > SLIP && T < LAND ? -0.9 * Math.sin(Math.PI * seg(T, SLIP, LAND)) : 0) + 0.06 * Math.sin(T * 6) * (flat && T > HIT[0] ? 0 : 1)); face(you, cam); you.visible = T < GO; ush.position.set(q.x, q.y > TOP * K2 - 0.05 ? q.y : 0.014, q.z + 0.03); ush.visible = q.y < 0.05 || flat || T > LAND && T < ZERO; ush.scale.setScalar(0.8);
    },
  };
}
