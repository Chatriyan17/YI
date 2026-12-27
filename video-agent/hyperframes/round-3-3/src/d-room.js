// The round room: four dark doors, you and the timeline in the middle, the coin as the judge. One after the other the signs come on and the doors open.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, drop, shock, burst, put, jumps, stamp, size, blob, hop } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const B = [95, 0, -82], R = 7.2, ANG = [-0.455, -0.152, 0.152, 0.455], NAMES = ["GO BACK", "TRY AGAIN", "BY HAND", "NO AI"];
/** a spot in front of door i: r = how far from the wall towards the middle */
const spot = (i, r, side = 0) => { const a = ANG[i], q = R - r; return [B[0] + q * Math.sin(a) + side * Math.cos(a), 0, B[2] + 3 - q * Math.cos(a) + side * Math.sin(a)]; };
export function room(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, WALL, COIN, WAYS, ALL, CARD, OUT } = CUE.room, [W1, W2, W3, W4] = WAYS;
  const doors = NAMES.map((t, i) => add(P.doorway(t, i > 1))), rings = WAYS.map(() => add(shock(PAL.white)));
  const tl = actor(add, O.slide("timeline", { w: 2.9 }), { k: 1, sh: 3 }), dec = add(P.mark("DECIDED", 0.5)), you = actor(add, O.cursor(), { k: 0.56, sh: 0.9, deep: 0.55, dz: 0.05 }), coin = actor(add, O.coin(), { k: 0.4, sh: 1.8 });
  const old = actor(add, O.slide(P.MINE, { w: 2.15 }), { k: 1, sh: 2.2 }), neu = actor(add, P.cart("diagram", 1.95), { k: 1, sh: 2.2 }), bd = actor(add, P.board(2.1), { k: 1, sh: 2.2 }), pc = actor(add, O.computer({ no: ["NO, THANKS."] }), { k: 0.44, sh: 1.9 }), pg = actor(add, P.page(0.8, 1.05), { k: 1, sh: 0.9 }), cup = actor(add, P.tea(), { k: 0.8, sh: 0.9 });
  const g = actor(add, O.gamma(), { k: 0.33, sh: 1.4 }), kb = actor(add, O.keyboard(), { k: 0.32, sh: 1.5 }), card = add(O.term("Heuristic 09/70", "User control", "and freedom")), ringC = add(shock(PAL.white, { flat: false }));
  const wide = (t, d, yaw, e) => [t, { look: [B[0] + 0.35, 1.75, B[2] - 1.0], d, yaw, pitch: 0.24 }, e], pair = (t, x, d, yaw, e = E.io3) => [t, { look: [B[0] + x, 1.62, B[2] - 2.4], d: d + 1, yaw, pitch: 0.15 }, e];
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [...[0, 1, 2, 3].map((i) => [WALL + 0.38 + 0.09 * i, 0.3]), ...WAYS.map((w) => [w.N, 0.28]), [CARD, 0.5]],
    views: [wide(IN + 0.42, 38, 0.1, E.io4), wide(COIN, 36.5, -0.05, E.sine), wide(W1.LIT - 0.3, 36, -0.08, E.sine), pair(W1.LIT + 0.12, -1.95, 27, 0.05), pair(W2.LIT, -1.95, 26, -0.04, E.sine), pair(W2.N + 0.35, -1.95, 25.4, -0.08, E.sine),
      pair(W3.LIT + 0.12, 2.3, 27, 0.08), pair(W4.LIT, 2.3, 26, 0, E.sine), pair(W4.N + 0.3, 2.3, 25.4, -0.05, E.sine), wide(ALL + 0.42, 38, 0.06, E.io4), wide(CARD, 37, 0, E.sine), wide(OUT, 35.5, -0.07, E.sine)],
    update(T) {
      const go = 8 * seg(T, OUT - 0.32, OUT - 0.02, E.in3), sink = (a) => { a.o.position.y -= go; a.s.visible = a.s.visible && go < 0.02; };
      doors.forEach((d, i) => { const a = ANG[i], q = E.back(1.2)(seg(T, WALL + 0.09 * i, WALL + 0.09 * i + 0.42)), w = WAYS[i]; d.position.set(B[0] + R * Math.sin(a), mix(-5.2, 0, q) - go, B[2] + 3 - R * Math.cos(a)); d.rotation.y = -a; d.userData.light(seg(T, w.LIT, w.LIT + 0.22), T - w.LIT); d.userData.open(E.back(1.1)(seg(T, w.OPEN, w.OPEN + 0.5))); rings[i].position.set(...spot(i, 1.4)); rings[i].position.y = 0.03; rings[i].userData.run(T, w.N, { from: 0.6, to: 2.6 }); });
      // the middle: the timeline with its stamp, you, and the coin
      const M = [B[0] - 1.45, 0.86, B[2] + 2.3], away = 6 * seg(T, W1.LIT - 0.25, W1.LIT + 0.1, E.in3); tl.show(T > IN - 0.05 && away < 6); tl.at(M[0], M[1] - away + jolt(T, COIN + 0.2, 0.25), M[2]); tl.o.rotation.set(-0.06, 0.1, 0.02 * Math.sin(T * 2)); tl.s.visible = away < 0.1; dec.visible = tl.o.visible; dec.position.set(M[0] + 0.1, M[1] + 0.2 - away + jolt(T, COIN + 0.2, 0.25), M[2] + 0.22); dec.rotation.z = 0.13;
      coin.drop(T, COIN + 0.2, [B[0] + mix(1.95, 0.6, seg(T, W1.LIT, W1.LIT + 0.1)), 0.79, B[2] + 2.2], 7); coin.o.rotation.set(0, -0.15 + 0.12 * Math.sin(T * 1.6) + 6.283 * E.out3(seg(T, COIN + 0.2, COIN + 1.2)), 0.05 * Math.sin(T * 2.3)); coin.o.position.y -= 5 * (seg(T, W1.LIT - 0.2, W1.LIT + 0.1, E.in3) - seg(T, ALL + 0.1, ALL + 0.4, E.out3)); coin.s.visible = coin.s.visible && coin.o.position.y > 0.4; coin.u.talk(T, 1); sink(coin);
      // the four ways out
      const come = (a, i, t0, t1, r0, r1, h, y = 0, side = 0) => { a.show(T > t0 - 0.02); const q = hop(T, t0, t1, spot(i, r0, side), spot(i, r1, side), h); a.at(q.x, q.y + y, q.z, q.s * 0.6); a.o.rotation.set(0, -ANG[i] * 0.8, 0.025 * Math.sin(T * 2.4 + i)); return a; };
      come(old, 0, W1.OPEN + 0.28, W1.OPEN + 0.72, -1.0, 1.5, 0.7, 0.72, -0.3 * seg(T, W1.OPEN + 0.3, W1.OPEN + 0.7)); old.o.position.y += jolt(T, W1.N, 0.45); sink(old);
      const r = E.back(1.2)(seg(T, W2.OPEN + 0.2, W2.OPEN + 0.8)); neu.show(T > W2.OPEN + 0.18); neu.at(...spot(1, mix(-1.1, 1.5, r))); neu.o.rotation.set(0, -ANG[1], 0); neu.u.roll(2.6 * r); neu.o.position.y += jolt(T, W2.N, 0.35); sink(neu);
      come(bd, 2, W3.OPEN + 0.1, W3.OPEN + 0.42, -1.0, 1.3, 0.4, 0.86); const pl = seg(T, W3.OPEN + 0.62, W3.N - 0.02, E.io3); bd.u.place(pl); sink(bd);
      come(pc, 3, W4.OPEN + 0.1, W4.OPEN + 0.42, -1.0, 0.95, 0.4); pc.u.show(T > W4.N - 0.1 ? "no" : "idle"); pc.u.talk(T, 1); sink(pc); come(pg, 3, W4.OPEN + 0.5, W4.OPEN + 0.8, 0.9, 1.9, 0.9, 0.58, -0.55); pg.o.rotation.x = -0.12; sink(pg); come(cup, 3, W4.OPEN + 0.7, W4.OPEN + 1.0, 0.9, 2.1, 1.1, 0, 0.45); cup.u.steam(T); sink(cup);
      // Gamma and Keyboard say what's behind their doors
      const gs = [B[0] + 0.62, 0, B[2] - 1.6], ks = [B[0] - 0.55, 0, B[2] - 1.0]; g.show(T > W1.LIT - 0.1 && T < W3.OPEN); g.at(gs[0], 0.25 + 0.1 * Math.sin(T * 2.4) + 5 * (1 - E.out3(seg(T, W1.LIT - 0.05, W1.LIT + 0.35))), gs[2]).sway(T, 0.1).u.talk(T, 1); g.u.float(T);
      kb.show(T > W3.LIT - 0.3 && T < ALL + 0.3); kb.hop(T, W3.LIT - 0.25, W3.LIT + 0.12, [B[0] + 7, 0, ks[2]], ks, 1.5).sway(T, 0.1).u.talk(T, 1);
      // you run from door to door; at the third one you move the block yourself
      bd.o.updateWorldMatrix(true, true); const hand = bd.u.mine.localToWorld(new THREE.Vector3(0.22 + 0.38, -0.36 - 0.86, 0.3)).toArray(), s1 = spot(0, 2.6, 0.85), s2 = [spot(1, 1.5)[0], 1.78 + jolt(T, W2.N, 0.35), spot(1, 1.5)[2]], s4 = spot(3, 2.9, -0.25), mid = [B[0] + 0.75, 0, B[2] + 1.4], end = [B[0] - 2.1, 0, B[2] + 2.3], top = [B[0] - 2.3, 0, B[2] + 2.5];
      const q = jumps(T, [[0, mid], [COIN + 0.55, mid, 0.5], [W1.OPEN + 0.5, s1, 1.6], [W1.N, s1, 0.7], [W2.OPEN + 0.9, s2, 1.0], [W2.N, s2, 0.7], [W3.OPEN + 0.55, hand, 1.4], [W3.N + 0.42, [hand[0] + 0.5, 0, hand[2] + 0.6], 0.8], [W4.OPEN + 0.6, s4, 1.2], [W4.N, s4, 0.7], [ALL + 0.45, end, 1.8], [ALL + 0.9, end, 0.8], [ALL + 1.35, end, 0.8], [CARD + 0.4, top, 1.0], [CARD + 0.95, top, 0.6], [CARD + 1.5, top, 0.6]], 0.36);
      you.show(T > IN - 0.05); you.at(q.x, q.y, q.z, q.s); you.u.pose(0, T < W1.LIT ? 0.22 * Math.sin(T * 3.2) : 0.1 * Math.sin(T * 6)); face(you.o, cam); sink(you);
      size(card, stamp(T, CARD, 1.8)); card.position.set(B[0] - 0.1, 2.25 - go, B[2] + 1.6); face(card, cam); ringC.position.set(B[0], 2.3, B[2] + 1.4); ringC.userData.run(T, CARD, { from: 2, to: 5.5 });
    },
  };
}
