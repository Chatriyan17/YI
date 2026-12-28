// Mom's birthday. Old Computer has one card, every year. ChatGPT's machine: five balls, five ways, five different cards.
import { THREE, PAL, E, seg, mix, clamp, actor, face, jolt, drop, pop, hop, size, put } from "./lib.js";
import * as O from "./objects.js";
import * as X from "./props.js";
import { CUE } from "./script.js";

const mom = () => { const c = O.cursor("#8E8580"), g = O.glasses(); g.position.set(0.36, -0.72, 0.3); g.scale.setScalar(0.92); g.rotation.z = -0.1; c.children[0].children[0].add(g); return c; };
const A = [98.5, 0, -82], P = [113.5, 0, -82];
export function sameCard(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, CAKE, CARD, TIP, OUT } = CUE.cards;
  const table = add(X.table()), tsh = add(O.blob(8.4, 4.4, 0.4)), cakes = [1, 2, 3].map((n) => add(X.yearCake(n))), cards = [0, 1, 2].map(() => add(X.birthday("same", 1.62, 0.98))), pc = actor(add, O.computer({ hb: ["HAPPY", "BIRTHDAY"] }), { k: 1.42, sh: 4 }), chair = add(X.armchair()), chs = add(O.blob(3, 2.2, 0.4)), m = add(mom()), you = add(O.cursor()), CX = [-1.72, 0, 1.72], X0 = A[0] + 0.75, Z = A[2];
  const view = (x, y, d, yaw = 0, pitch = 0.1) => ({ look: [A[0] + x, y, Z], d, yaw, pitch });
  return { root, from: IN - 0.1, to: OUT + 0.4, shakes: CARD.map((t) => [t, 0.15]),
    views: [[IN + 0.42, view(-0.2, 2.6, 38, 0.12), E.io4], [CARD[0] - 0.4, view(-0.15, 2.55, 37.5, 0.04), E.sine], [CARD[2], view(0, 2.5, 36.5, -0.06), E.sine], [OUT, view(0.3, 2.45, 36, -0.1), E.sine]],
    update(T) {
      const go = seg(T, OUT + 0.08, OUT + 0.38, E.in3), dn = -8 * go, x0 = X0 - 0.35; table.position.set(x0, dn, Z); tsh.position.set(x0, 0.012, Z + 0.1); tsh.visible = chs.visible = go < 0.3; const pull = seg(T, CARD[2] - 0.35, CARD[2] + 0.1, E.io2) * (1 - seg(T, TIP + 0.42, TIP + 0.62, E.in2)); table.userData.drawer(pull);
      cakes.forEach((c, i) => { const s = pop(T, CAKE[i]); size(c, s); c.position.set(x0 + CX[i], X.TB.h + dn, Z - 0.35); c.userData.light(T); });
      pc.at(x0, dn + CARD.reduce((v, t) => v + jolt(T, t - 0.3, 0.14), 0), Z - 2.9).sway(T, 0).u.talk(T, 0.6); pc.s.visible = go < 0.3; pc.u.show(T > CARD[0] - 0.6 ? "hb" : "idle");
      // three times the same card: out of the screen, onto the table. The third one tips into the drawer by itself
      cards.forEach((c, i) => { const q = hop(T, CARD[i] - 0.36, CARD[i], [x0, 3.0, Z - 1.2], [x0 + CX[i], X.TB.h, Z + 0.78], 0.5), g = seg(T, CARD[i] - 0.36, CARD[i] - 0.05); c.visible = g > 0; c.position.set(q.x, q.y + dn, q.z); c.scale.set(mix(0.4, 1, g), mix(0.4, 1, g) * (1 + q.s * 0.5), 1); c.rotation.set(-0.12, 0, 0.03 * Math.sin(T * 2 + i));
        if (i === 2 && T > TIP) { const p = seg(T, TIP, TIP + 0.36, E.in2); c.position.set(q.x, q.y + dn - 1.35 * p * p, q.z + 0.95 * p); c.rotation.x = -0.12 + 1.25 * p; c.scale.setScalar(1 - 0.12 * p); c.visible = T < TIP + 0.5; } });
      // Mom: happy, then less, then she looks away
      const sad = seg(T, CARD[1], CARD[1] + 0.5) * 0.5 + seg(T, CARD[2], CARD[2] + 0.4) * 0.5; chair.position.set(A[0] - 3.45, dn, Z + 1.3); chair.rotation.y = 0.32; chs.position.set(A[0] - 3.45, 0.012, Z + 1.3); put(m, A[0] - 3.4, 1.0 + dn + jolt(T, CAKE[2], 0.5) + jolt(T, CARD[0], 0.35) - 0.08 * sad, Z + 1.75, 0.98, -0.12 * sad); m.userData.pose(-0.05 * sad, 0.05 * Math.sin(T * 4) + 0.42 * sad); face(m, cam);
      const yq = hop(T, CARD[2] + 0.05, CARD[2] + 0.4, [A[0] - 2.2, 0, Z + 3.0], [A[0] + 1.0, 0, Z + 3.0], 0.8); put(you, yq.x, yq.y + dn + jolt(T, CAKE[0], 0.4) + jolt(T, TIP + 0.5, 0.35), yq.z, 0.7, yq.s * 0.4); you.userData.pose(0, 0.08 * Math.sin(T * 5)); face(you, cam);
    },
  };
}

const KIND = ["star", "flower", "moon", "tea", "heart"], WAYS = [[-1, 1, -1, 1, 1, -1], [1, 1, -1, 1, 1, 1], [-1, -1, 1, -1, -1, 1], [1, -1, 1, 1, 1, -1], [-1, -1, -1, 1, -1, -1]]; // cups 2, 4, 1, 3, 0
export function fiveCards(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, UP, OUT } = CUE.poems, Z = P[2], M = [P[0] - 1.3, 0, Z], S = X.BM;
  const m = add(X.ballMachine([[""], [""], [""], [""], [""]])), msh = add(O.blob(9, 4.4, 0.42)), balls = UP.map(() => X.ball(undefined, "")), ways = UP.map((t, i) => X.way(WAYS[i], t, { hop: 0.14, fall: 0.24 })), cards = KIND.map((k) => add(X.birthday(k, 1.72, 1.95))), gpt = actor(add, O.chatgpt(), { k: 0.37, sh: 2 }), chair = add(X.armchair()), chs = add(O.blob(3, 2.2, 0.4)), mm = add(mom()), you = add(O.cursor());
  balls.forEach((b) => m.add(b)); msh.position.set(M[0], 0.012, Z + 0.5); const DIVE = OUT - 0.02, view = (x, y, d, yaw = 0, pitch = 0.07) => ({ look: [P[0] + x, y, Z], d, yaw, pitch });
  const spot = (c) => [M[0] + (c - 2) * 1.12, c % 2 ? 3.55 : 1.25, Z + (c % 2 ? 1.7 : 2.0)];
  return { root, from: IN - 0.1, to: OUT + 0.4, shakes: [], quick: [],
    views: [[IN + 0.42, view(0, 4.05, 48.5, 0.12), E.io4], [UP[4] + 0.9, view(-0.1, 4.05, 48.2, -0.04), E.sine], [DIVE, view(-0.3, 4.05, 48, -0.08), E.sine]],
    update(T) {
      const go = seg(T, OUT + 0.08, OUT + 0.38, E.in3), dn = -10 * go; m.position.set(M[0], dn, M[2]); msh.visible = chs.visible = go < 0.3; m.userData.hit(T, ways);
      balls.forEach((b, i) => { b.visible = T > UP[i] - 0.2 && T < ways[i].end + 0.3; if (!b.visible) return; b.userData.set(ways[i], T); const g = seg(T, UP[i] - 0.2, UP[i], E.out2) * (1 - seg(T, ways[i].end + 0.05, ways[i].end + 0.3)); b.scale.multiplyScalar(Math.max(0.01, g)); });
      cards.forEach((c, i) => { const w = ways[i], t = w.end + 0.02, p = E.back(1.5)(seg(T, t, t + 0.36)), s = spot(w.cup); c.visible = T > t; size(c, c.visible ? mix(0.15, 1, p) : 0); c.position.set(s[0], mix(0.7, s[1], p) + 0.06 * Math.sin(T * 3 + i) + dn, mix(Z + S.z, s[2], p)); c.rotation.set(-0.04, 0, 0.06 * Math.sin(T * 2 + i * 2)); });
      gpt.at(M[0], S.TOP + dn + UP.reduce((v, t, i) => v + jolt(T, ways[i].end, 0.22, 0.26), 0), Z + 0.1).sway(T, 0.05).u.talk(T, 1); gpt.s.visible = false; gpt.u.turn(T, ways.map((w) => w.end));
      const joy = ways.reduce((v, w) => v + jolt(T, w.end + 0.08, 0.55, 0.3), 0); chair.position.set(P[0] + 3.35, dn, Z + 1.2); chair.rotation.y = -0.3; chs.position.set(P[0] + 3.35, 0.012, Z + 1.2); put(mm, P[0] + 3.3, 1.0 + joy + dn, Z + 1.7, 0.98); mm.userData.pose(0, 0.12 * Math.sin(T * 7)); face(mm, cam);
      put(you, P[0] + 1.95, 0.1 * Math.abs(Math.sin(T * 6)) + dn, Z + 3.2, 0.68); you.userData.pose(0, 0.1 * Math.sin(T * 6)); face(you, cam);
    },
  };
}
