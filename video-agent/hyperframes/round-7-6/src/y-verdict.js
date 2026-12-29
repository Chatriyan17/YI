// The verdict, for any round: the winners jump in front of the scoreboard, their card turns, the cup lands next to them.
// Use it as it is, dress it up, or take only O.scoreboard() into a scene of your own.
import { THREE, PAL, E, seg, actor, mix, hop, jolt, face, shock, burst, put } from "./lib.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";

/** verdict({ won: [makers], lost: [makers], before: [old, new], after: [old, new], x }): up to two makers a side, from the middle outwards.
 *  apart: how far from the middle the winners stand, the outer one first; away: the others, the inner one first. Big characters need more, or the cup hides them.
 *  prize: a maker that gets O.trophy; with won = [] the cup then goes to you.
 *  won = [] means a draw: up to two in lost stand left and right of the middle.
 *  CUE.verdict.ALL (if there is one) makes both sides jump twice, for a line like "Four all". The next scene's first view belongs at CUE.verdict.OUT + 0.4 */
export const verdict = ({ won = [], lost = [], before, after, x = 300, z = -82, k = 0.34, prize, apart = [1.98, 1.06], away = [1.0, 1.92] }) => (scene, { cam }) => {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, WIN, FLIP, OUT, ALL } = CUE.verdict, B = [x, 0, z];
  const sc = O.scoreboard(before, after), board = actor(add, sc, { k: 0.82, sh: 6.4, deep: 0.36 }), side = sc.userData.won || -1, cup = actor(add, prize ? prize(O.trophy) : O.trophy(), { k: 0.34, sh: 1.2 }), you = add(O.cursor()), SPOT = -0.65; // the row in front stands a little to the left: the phone's own buttons lie over the right edge
  const W = won.map((make, i) => ({ a: actor(add, make(), { k, sh: 1.8 }), x: SPOT + side * apart[i] })), L = lost.map((make, i) => ({ a: actor(add, make(), { k, sh: 1.8 }), x: won.length ? SPOT - side * away[i] : SPOT + (prize ? [-1.85, 2.45] : [-1.3, 1.45])[i] })), cx = prize ? SPOT + 0.85 : SPOT, tie = !won.length, CUP = FLIP + 0.3;
  const again = (T, i) => (ALL ? jolt(T, ALL + 0.06 * i, 0.55, 0.38) + jolt(T, ALL + 0.4 + 0.06 * i, 0.3, 0.3) : 0);
  const ring = add(shock(PAL.white)), party = add(burst(40, 31, { size: 0.19, speed: 10, up: 5, life: 1.2, colors: [PAL.white, PAL.black, PAL.lav, PAL.brick] }));
  const moves = (o, T, on) => { const u = o.userData; u.talk(T, 1); if (u.turn) u.turn(T, on ? [FLIP, CUP] : []); if (u.spark) u.spark(T, { flares: on ? [FLIP, CUP] : [] }); if (u.keys && on) u.press(T, T > FLIP ? 1 : 0); if (u.float) u.float(T); };
  return { root, from: IN - 0.1, to: OUT + 0.42, shakes: [[FLIP, 0.6], ...(won.length || prize ? [[CUP, 0.4]] : [])], quick: [[FLIP - 0.3, FLIP + 0.05, 4]],
    views: [[IN + 0.42, { look: [B[0], 2.55, B[2]], d: prize ? 34 : 37, yaw: 0.14, pitch: 0.07 }, E.io4], [FLIP, { look: [B[0], 2.55, B[2]], d: prize ? 32.5 : 35.5, yaw: 0.02, pitch: 0.08 }, E.sine], [OUT, { look: [B[0], 2.55, B[2]], d: prize ? 31 : 34, yaw: -0.1, pitch: 0.09 }, E.sine]],
    update(T) {
      const go = prize ? seg(T, OUT - 0.02, OUT + 0.32, E.in3) : seg(T, OUT - 0.3, OUT - 0.02, E.in3); // everything sinks away before the camera leaves: flying past it would flicker
      board.at(B[0], -7 * go + 0.0001, B[2] - 0.6).sway(T, 0); sc.userData.flip(T, FLIP); board.o.rotation.z = ALL ? 0.02 * Math.exp(-6 * Math.max(0, T - ALL)) * Math.sin(22 * Math.max(0, T - ALL)) : 0;
      W.forEach((w, i) => { const t = WIN + 0.08 * i; w.a.show(T > t - 0.36); const z = B[2] + 1.9 - 0.75 * i; w.a.hop(T, t - 0.3, t + 0.06, [B[0] + side * 6.5, 0, z], [B[0] + w.x, 0, z], 1.6); w.a.o.position.y += 0.45 * Math.abs(Math.sin((T - FLIP) * 7 + i)) * seg(T, FLIP, FLIP + 0.1) * (1 - 0.5 * seg(T, FLIP + 0.8, FLIP + 1.4)) + again(T, i) - 7 * go; w.a.o.rotation.set(0, -side * 0.12, 0.04 * Math.sin(T * 5 + i)); moves(w.a.o, T, 1); });
      L.forEach((l, i) => { // the outer one stands a step behind, or the two would cut into each other
        const out = tie ? 0 : seg(T, FLIP, FLIP + 0.25, E.out3); l.a.show(T > IN - 0.05); l.a.at(B[0] + l.x - side * 0.12 * out, jolt(T, FLIP, 0.3) + again(T, i) - 7 * go, B[2] + 1.9 - (tie ? 0 : 0.75 * i), -0.06 * out); l.a.o.rotation.set(0, -side * 0.5 * out, side * 0.09 * out); moves(l.a.o, T, 0); });
      cup.show((won.length || prize) && T > CUP - (prize ? 0.12 : 0.16)); /* it comes out from behind the headline's black bar, never across its first line */ if (cup.o.visible) { cup.drop(T, CUP, [B[0] + cx, 0, B[2] + 2.7], prize ? 3.4 : 7); cup.o.position.y -= 7 * go; }
      // you jump onto the board, on the side that won, and dance there; on a draw you land right in the middle
      const q = hop(T, WIN - 0.1, WIN + 0.3, [B[0] - side * 1.1, sc.userData.TOP * 0.82, B[2] - 0.8], [B[0] + (tie ? 0 : side * 1.1), sc.userData.TOP * 0.82 + (prize ? 0.1 : 0), B[2] - (prize ? 0.6 : 0.8)], prize ? 0.35 : 1.1); put(you, q.x, q.y + 0.5 * Math.abs(Math.sin((T - FLIP) * 6)) * seg(T, FLIP, FLIP + 0.1) * (1 - seg(T, FLIP + 0.9, FLIP + 1.4)) - 8 * go, q.z, prize ? 0.42 : 0.56, q.s * 0.5); you.userData.pose(0, 0.09 * Math.sin(T * 5)); if (prize && T > FLIP - 0.12) { // nobody wins: you jump down in front of everybody, and the cup lands next to you
        const w = hop(T, FLIP - 0.1, CUP - 0.02, [B[0], sc.userData.TOP * 0.82 + 0.1, B[2] - 0.6], [B[0] + cx - 1.05, 0, B[2] + 3.1], 0.6); put(you, w.x, w.y + 0.75 * Math.abs(Math.sin((T - CUP) * 7)) * seg(T, CUP, CUP + 0.1) * (1 - 0.6 * seg(T, CUP + 0.8, CUP + 1.2)) - 8 * go, w.z, mix(0.42, 0.85, seg(T, FLIP - 0.1, CUP)), w.s * 0.5); }
      face(you, cam); you.visible = T < OUT + (prize ? 0.3 : -0.1); party.position.y = -7 * go; // from here the travelling pointer takes over (t-travel.js): never two at once
      ring.position.set(B[0] + (won.length || prize ? cx : 0), 0.03, B[2] + 2.6); ring.userData.run(T, won.length || prize ? CUP : FLIP, { from: 0.6, to: 6 }); if (!tie) party.userData.run(T, FLIP + 0.02, [B[0] + side * 1.1, 3.6, B[2] + 0.4]); else if (prize) party.userData.run(T, CUP + 0.02, [B[0] + cx - 0.4, 1.6, B[2] + 3.0]);
    },
  };
};
