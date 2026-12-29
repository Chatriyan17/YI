// Taken at its word: a washing machine as big as a house stands across the track, and the train runs into its round door like a noodle.
import { THREE, PAL, E, seg, mix, clamp, actor, face, jolt, blob, jumps, hash, show, shock, kf } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { M, F, KK, N, PITCH, RAIL, way, shaking, suds, squeeze, pour } from "./laundry.js";
import { CUE } from "./script.js";

const A = [0, 0, -84];
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { SHUT, DRUM, AND, SPIN, DING, TOOT, STOP } = CUE.hook, END = CUE.intro.SLAM;
  const m = add(P.washer()), msh = add(blob(13, 9, 0.5)), train = add(P.chain(N)), rail = add(P.rails(2.2, 40)), tiny = add(P.chain(4)), kb = actor(add, O.keyboard(), { k: 0.74, sh: 4 }), you = actor(add, O.cursor(), { k: 0.95, sh: 1.6, deep: 0.55 }), bag = add(P.suitcase(1.7, 1.25)), lamps = [-8.6, 7.8].map((x) => { const l = add(P.lamp(8.2)); l.position.set(x, 0, A[2] - 2.6); return l; }), f = add(P.foam(34 + 30 + 170)), fsh = add(blob(13, 7.5, 0.42)), tsh = add(blob(4, 1.6, 0.4)), ring = add(shock(PAL.white, { flat: false, w: 0.05 }));
  rail.position.set(A[0], 0, A[2] + F + RAIL); lamps[0].rotation.y = 0; lamps[1].rotation.y = Math.PI;
  const HEAD0 = way.L + 1.7, V1 = (way.L + (N - 1) * PITCH + 1.4 - HEAD0) / (SHUT - 0.1), head = (T) => HEAD0 + V1 * Math.min(T, SHUT) + (T > SHUT ? 2.6 * (Math.min(T, SPIN) - SHUT) : 0) + (T > SPIN ? 7.0 * (T - SPIN) - 1.2 * (1 - Math.exp(-3 * (T - SPIN))) : 0);
  return { root, from: -1, to: END, shakes: [[SHUT, 0.6], [SPIN + 0.1, 0.35], [SPIN + 0.55, 0.35], [DING + 0.3, 0.4]], quick: [[SHUT - 0.14, SHUT + 0.04, 4]],
    views: [[0, { look: [1.5, 4.55, A[2] + F], d: 50, yaw: 0.2, pitch: 0.1 }], [SHUT, { look: [1.0, 4.5, A[2] + F], d: 49, yaw: 0.02, pitch: 0.1 }, E.io2], [DRUM + 0.2, { look: [0.6, 4.2, A[2] + F], d: 45, yaw: -0.1, pitch: 0.07 }, E.io2], [SPIN, { look: [0.3, 4.4, A[2] + F], d: 47, yaw: 0.04, pitch: 0.08 }, E.sine], [DING, { look: [0.3, 4.4, A[2] + F], d: 46, yaw: 0.0, pitch: 0.09 }, E.sine], [TOOT + 0.1, { look: [0.2, 4.45, A[2] + F], d: 45.5, yaw: -0.1, pitch: 0.12 }, E.io2], [STOP, { look: [0.2, 4.4, A[2] + F], d: 44.5, yaw: -0.18, pitch: 0.13 }, E.sine], [STOP + 0.12, { look: [0.2, 3.9, A[2] + F], d: 40, yaw: -0.18, pitch: 0.13, roll: 0.03 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03), u = m.userData, pleased = seg(T, SHUT + 0.1, SHUT + 0.2) * (1 - seg(T, SHUT + 0.55, SHUT + 0.75)), spin = seg(T, SPIN, SPIN + 0.25) * (1 - seg(T, DING - 0.08, DING));
      m.position.set(A[0], A[1] + jolt(T, SHUT, 0.12, 0.2), A[2]); m.rotation.set(0, 0, 0); shaking(m, T, 0.35 * (1 - seg(T, SHUT - 0.1, SHUT)) + 0.8 * pleased + 1.25 * spin); msh.position.set(A[0], 0.012, A[2] + 0.8);
      u.talk(T); u.door(kf(T, [SHUT - 0.16, 1], [SHUT, 0, E.in2], [DING, 0], [DING + 0.18, 1.04, E.out2], [DING + 0.4, 0.96, E.io2])); u.dial(2 * E.back(1.8)(seg(T, SPIN - 0.12, SPIN + 0.05))); if (T > DING && T < DING + 0.7) u.lamps(1, 1, 1);
      // the train: in, round, round faster
      const H = head(T); train.visible = T < DING + 0.12; train.position.set(m.position.x, m.position.y, A[2]); train.rotation.z = m.rotation.z; train.userData.run((s) => { const p = way(s); if (s < way.L - 0.5) { p[1] += 0.1 * Math.sin(T * 9 + s * 1.3) * seg(s, way.L - 9, way.L - 6); } return p; }, H, KK);
      // soap
      const at = [m.position.x, m.position.y, A[2]], k = seg(T, DRUM - 0.3, SPIN) * 0.45 + 0.5 * seg(T, SPIN, SPIN + 0.4); let i = suds(f, 0, T, k * (1 - seg(T, DING + 0.1, DING + 0.35)), at, 0.4 + spin); i = squeeze(f, i, T, seg(T, SPIN + 0.05, DING), at, seg(T, DING, DING + 0.3)); pour(f, i, 170, T, DING + 0.1, at, { deep: 4.6 }); f.userData.done(); fsh.position.set(A[0], 0.014, A[2] + F + 3.4); fsh.material.opacity = 0.42 * seg(T, DING + 0.4, DING + 1.0); fsh.visible = T > DING + 0.4;
      // as small as a shoe
      const q = seg(T, DING + 0.12, TOOT - 0.1, E.out2), tx = mix(0.4, 2.6, q), ty = mix(2.6, 2.75, E.in2(q)) + 0.8 * 4 * q * (1 - q) * 0.4 + 0.07 * Math.sin(T * 4) + jolt(T, TOOT, 0.35, 0.22) + jolt(T, TOOT + 0.22, 0.35, 0.22), tz = A[2] + mix(F - 0.8, F + 3.2, q); tiny.visible = T > DING + 0.12; tiny.userData.run((s) => [tx + s, ty + 0.06 * Math.sin(s * 2 + T * 5), tz, 0, 1, 0], 0, 0.54 * seg(T, DING + 0.12, DING + 0.3)); tsh.visible = false;
      ring.position.set(tx + 0.5, ty + 0.6, tz); ring.userData.run(T, TOOT, { from: 0.3, to: 2.4, dur: 0.5 });
      // Keyboard: jumps up and down, drums on the glass, is carried off by the foam
      const KS = [3.35, 0, A[2] + F + 7.2], KG = [2.7, 0, A[2] + F + 2.3], KF = [-2.5, 1.9, A[2] + F + 2.6], w = jumps(T, [[0, KS, 0], [DRUM - 0.05, KG, 2.2], [DING + 0.65, KF, 1.7]], 0.42), up = T < DRUM - 0.5 ? 0.75 * Math.abs(Math.sin(T * 6.3)) : T < SPIN ? 0.5 * Math.abs(Math.sin((T - DRUM) * 11)) * seg(T, DRUM, DRUM + 0.1) : T < DING + 0.2 ? 0.16 * Math.abs(Math.sin(T * 14)) : 0.05 * Math.sin(T * 3);
      kb.at(w.x, w.y + up, w.z, w.s); kb.o.rotation.set(0, T < DRUM - 0.5 ? -0.35 : T < DING ? -0.55 : 0.25, 0.06 * Math.sin(T * 9)); kb.u.talk(T, 1); if (T > DRUM - 0.05 && T < DRUM + 1.1) kb.u.press(T, 1); if (T > DING + 0.5) kb.s.visible = false;
      bag.position.set(5.2, 0.35 * Math.abs(Math.sin(T * 6.3 + 0.6)) * (1 - seg(T, DRUM - 0.5, DRUM)), A[2] + F + 6.4); bag.rotation.set(0, -0.2, 0.05 * Math.sin(T * 7));
      // you hold on to the last wagon, and let go when the door comes
      const s = H - N * PITCH + 0.1, hp = way(s), YG = [-3.4, 0, A[2] + F + 3.4], YF = [2.0, 3.32, A[2] + F + 3.1]; const LET = SHUT - 0.42;
      if (T < LET) { you.at(hp[0] + 0.55, hp[1] - 1.05 + 0.1 * Math.sin(T * 12), A[2] + hp[2] + 0.45, 0.12); you.s.visible = false; you.u.pose(0.15, -0.75 + 0.18 * Math.sin(T * 11)); }
      else { const h0 = way(head(LET) - N * PITCH + 0.1), y = jumps(T, [[0, [h0[0] + 0.55, h0[1] - 1.05, A[2] + h0[2] + 0.45], 0], [LET + 0.5, YG, 1.6], [DING + 0.8, YF, 2.4]], 0.5); you.show(true); you.at(y.x, y.y + (spin > 0.1 ? 0.15 * Math.abs(Math.sin(T * 15)) : 0) + (T > DING + 0.8 ? 0.05 * Math.sin(T * 3 + 1) : 0), y.z, y.s); if (T > DING + 0.6) you.s.visible = false; you.u.pose(0, (T < LET + 0.5 ? -7.0 * (1 - seg(T, LET, LET + 0.45)) : 0) + 0.12 * Math.sin(T * 5)); }
      face(you.o, cam); lamps.forEach((l, j) => l.userData.swing((j ? -1 : 1) * (0.05 * Math.sin(T * 2.2 + j) + 0.32 * spin * Math.sin(T * 11 + j) + 0.12 * Math.exp(-3 * Math.max(0, T - SHUT)) * (T > SHUT) * Math.sin(12 * (T - SHUT)))));
    },
  };
}
