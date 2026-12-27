// Part two: by hand. You run along a shelf without an end: search, tap, search, tap, twelve times, faster and faster. Then the stem drops in.
import { THREE, PAL, E, seg, mix, clamp, actor, face, pop, jolt, shock, size, arc } from "./lib.js";
import * as O from "./objects.js";
import { shelf, thing, lamp, cart, lens, BOARD } from "./props.js";
import { CUE } from "./script.js";

const B = [110, 0, -82], GAP = 1.95, X = (i) => B[0] + i * GAP, END = X(11) + 3.75, K = 0.74;
/** where you are, counted in things: you wait in front of one until you've tapped it, then you're off to the next */
const along = (T, R) => { let u = -0.75; R.forEach(([s, p], i) => { const from = i ? R[i - 1][1] + 0.3 * (s - R[i - 1][1]) : s - 0.45; u = mix(u, i, seg(T, from, s, E.io2)); void p; });
  // from the third thing on you no longer stop: a steady glide, always on the thing you're tapping (jumping back and forth would flicker)
  let g = 0; for (let i = 1; i < R.length; i += 1) g = mix(g, i, seg(T, R[i - 1][1], R[i][1], E.lin)); u = mix(u, g, seg(T, R[1][1], R[2][1], E.io2)); return u; };
export function byHand(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, KB, RUN, CLICK, OUT } = CUE.shelf, DONE = RUN[11][1];
  const sh = add(shelf(GAP * 12 + 14)), it = RUN.map((_, i) => add(thing(i))), ct = actor(add, cart(), { k: 0.86, sh: 3.5 }), you = actor(add, O.cursor(), { k: 0.8, sh: 1.3, deep: 0.55, dz: 0.05 }), kb = actor(add, O.keyboard(), { k: 0.5, sh: 2.4 }), coin = actor(add, O.coin(), { k: 0.4, sh: 1.2 }), l = add(lamp()), ln = add(lens(0.62)), ring = add(shock(PAL.white));
  sh.position.set(X(0) - 6, 0, B[2] - 1.2); l.scale.setScalar(K); l.userData.show(2, 0); const v = new THREE.Vector3();
  const cartX = (T) => { let s = 0; for (let k = 0; k < 9; k += 1) s += along(T - 0.045 * k, RUN); return X(s / 9) - 1.25 + 0.9 * seg(T, RUN[1][1], RUN[4][0], E.io2) + 0.9 * seg(T, DONE, DONE + 0.5, E.out2); };
  const eye = (x, d, yaw, pitch = 0.075) => ({ look: [x, 2.55, B[2]], d, yaw, pitch });
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[KB, 0.3], [CLICK, 0.6]],
    views: [[IN + 0.42, eye(X(0) - 0.3, 34, 0.12), E.io4], [RUN[0][0] - 0.1, eye(X(0) - 0.1, 31.5, 0.02), E.sine], [RUN[1][0], eye(X(0.75), 31.5, 0), E.io2], ...RUN.slice(2).map(([a], i) => [a + 0.12, eye(X(i + 1.75), 31.5 + i * 0.25, 0.01 * i), E.lin]), [DONE + 0.35, eye(X(11) + 1.5, 34, 0.1), E.out2], [OUT, eye(X(11) + 1.55, 32, 0.02, 0.09), E.sine]],
    update(T) {
      const go = 11 * seg(T, OUT - 0.14, OUT + 0.2, E.in3); sh.position.y = -go;
      const u = along(T, RUN), n = RUN.filter(([s]) => T >= s).length + RUN.filter(([, p]) => T >= p).length, cx = cartX(T);
      ct.at(cx, -go, B[2] + 2.5, 0.03 * Math.sin(T * 17) * (T > RUN[1][0] && T < DONE)); ct.o.rotation.set(0, 0, 0); ct.u.roll(cx); ct.u.set(Math.min(24, n)); ct.o.updateMatrixWorld(true);
      // each thing: found under the lens, tapped, and off it goes
      it.forEach((o, i) => { const [s, p] = RUN[i], fly = seg(T, p + 0.02, p + 0.36); if (T < p + 0.02) { o.position.set(X(i), BOARD + 0.02 + jolt(T, s, 0.12, 0.2) - go, B[2] - 0.75); o.rotation.set(0, 0, 0); o.scale.setScalar(1.3); } else { const a = [X(i), BOARD + 0.1, B[2] - 0.75], z = ct.u.slot(i); v.set(...z); ct.o.localToWorld(v); const q = arc(fly, a, [v.x, v.y, v.z], 1.1); o.position.set(...q); o.rotation.set(0.25 * fly, (i * 1.3 % 0.9 - 0.45) * fly, -Math.PI * 2 * E.io2(fly) + (i % 2 ? 0.2 : -0.22) * fly); o.scale.setScalar(mix(1.3, 0.84, fly)); } });
      // you: bounding along, up to the board and down again
      const near = u - Math.floor(u), base = T < RUN[0][0] - 0.45 ? 0 : 1, k = Math.round(u), P = RUN[clamp(k, 0, 11)], tap = seg(T, P[1] - 0.07, P[1]) * (1 - seg(T, P[1] + 0.03, P[1] + 0.13)), last = T > DONE + 0.2, puff = last ? 0.09 * Math.sin((T - DONE) * 13) : 0;
      const lie = seg(T, DONE + 0.12, DONE + 0.42, E.io2), yy = base * (0.72 + 0.4 * mix(Math.abs(Math.cos(Math.PI * near)), 0.8, seg(T, RUN[1][1], RUN[2][1]))) * (1 - seg(T, DONE + 0.15, DONE + 0.4, E.in2)) + jolt(T, KB, 0.6) * (T < RUN[0][0] - 0.5), xx = X(u) + 0.62;
      you.at(mix(xx, cx + 0.75, lie), mix(yy, 1.95, lie) + 1.1 * Math.sin(Math.PI * lie) - go, mix(B[2] + 0.9 - 0.5 * tap, B[2] + 3.0, lie), puff + 0.1 * tap); you.u.pose(0, (last ? 1.25 * lie : -0.16 * (T > RUN[0][0] && T < DONE)) + 0.05 * Math.sin(T * 6)); face(you.o, cam); if (T > OUT - 0.1 || T < IN + 0.35) you.show(0); else you.o.visible = true;
      size(ln, pop(T, RUN[0][0] - 0.3, DONE + 0.05)); const li = clamp(u, 0, 11); ln.position.set(X(li) + 0.02, BOARD + 0.7 - go, B[2] + 0.35); face(ln, cam); ln.rotateZ(0.75); ln.scale.multiplyScalar(1 - 0.12 * tap);
      if (T < RUN[0][0] - 0.5) kb.drop(T, KB, [X(0) + 1.05, 0, B[2] + 1.9], 7); else kb.hop(T, RUN[0][0] - 0.45, RUN[0][0] - 0.05, [X(0) + 1.05, 0, B[2] + 1.9], [X(0) + 2.9, 0, B[2] + 3.0], 1.3); kb.o.position.y -= go; kb.sway(T, -0.1); kb.u.talk(T, 1); if (T > RUN[0][0]) kb.u.press(T, 1, 15);
      // the lamp waits where the shelf ends; the stem lands in it
      l.position.set(END - 0.75, jolt(T, CLICK, 0.14, 0.24) - go, B[2] + 1.0); const dn = seg(T, CLICK - 0.26, CLICK, E.in2), show = T > CLICK - 0.26; l.userData.show(1, show); l.userData.part(1, 7 * (1 - dn), 3 * (1 - dn)); l.rotation.y = 0.08 * Math.sin(T * 1.4); ring.position.set(END - 0.75, 0.85, B[2] + 1.0); ring.userData.run(T, CLICK, { from: 0.7, to: 3 });
      coin.at(X(0) + 2.75, 0.8 + jolt(T, IN + 0.9, 0.4) - go, B[2] + 1.9); coin.o.rotation.set(0, -0.2 + 0.1 * Math.sin(T * 1.9), 0.05 * Math.sin(T * 2.6)); coin.u.talk(T, 1); coin.show(T < RUN[0][0] + 0.2); coin.o.position.y -= 4 * seg(T, RUN[0][0] - 0.25, RUN[0][0] + 0.1, E.in2);
    },
  };
}
