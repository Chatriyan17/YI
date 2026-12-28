// How do you test that? One perfect answer in a glass case doesn't help: a whole bucket of balls does. Then the three buttons.
import { THREE, PAL, E, seg, mix, clamp, actor, face, jolt, drop, shock, pop, hop, jumps, size, put, stamp } from "./lib.js";
import * as O from "./objects.js";
import * as X from "./props.js";
import { CUE } from "./script.js";

const B = [179, 0, -82], Z = -82;
const MANY = [[-1, 1, 1, -1, -1, 1], [1, 1, -1, 1, 1, -1], [-1, -1, 1, -1, -1, 1], [1, -1, 1, 1, 1, 1], [-1, -1, -1, 1, -1, -1], [1, 1, 1, -1, -1, 1], [-1, 1, -1, -1, 1, -1]]; // over all five cups
export function test(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, LIST, CASE, AWAY, POUR, RISE, JUMP, OUT } = CUE.test, M = [B[0] - 0.2, 0, Z], S = X.BM;
  const m = add(X.ballMachine()), msh = add(O.blob(9, 4.4, 0.42)), pc = actor(add, O.computer({ t: ["TEST ?"] }), { k: 0.66, sh: 2.9 }), list = add(X.checklist()), roll = Array.from({ length: 5 }, () => ({ b: add(X.ball()), s: add(O.blob(0.9, 0.5, 0.4)) })), glass = add(X.perfect()), gsh = add(O.blob(3.6, 2.4, 0.4)), you = add(O.cursor()), pail = add(X.bucket());
  const pour = MANY.map((d, i) => X.way(d, POUR + 0.34 + 0.1 * i, { hop: 0.155 })), again = JUMP.map((t, i) => X.way([[1, -1, -1, 1, -1, -1], [1, 1, 1, -1, 1, -1], [-1, 1, -1, 1, 1, -1]][i], t, { hop: 0.13, fall: 0.2 })), balls = [...pour, ...again].map(() => X.ball()), before = {}; balls.forEach((b) => m.add(b)); const pile = pour.map((w) => { before[w.cup] = (before[w.cup] || 0) + 1; return before[w.cup] - 1; });
  const btn = [["AGAIN"], ["MORE", "IDEAS"], ["EDIT"]].map((t) => add(X.bigButton(t))), bsh = btn.map(() => add(O.blob(3, 1.8, 0.4))), kb = actor(add, O.keyboard(), { k: 0.42, sh: 2 }), names = [["WAFFLES"], ["NOODLE"], ["MOCHI"]].map((t) => add(X.plate(t, { w: 2.7, h: 0.92 }))), NP = [[-1.35, 5.2, -0.1], [1.3, 4.35, 0.08], [-0.5, 3.45, -0.04]], BX = [-2.55, 0, 2.55], ring = add(shock(PAL.white));
  const view = (x, y, d, yaw = 0, pitch = 0.08) => ({ look: [B[0] + x, y, Z], d, yaw, pitch });
  return { root, from: IN - 0.1, to: OUT + 0.4, shakes: [[CASE + 0.05, 0.3], [RISE[0], 0.25], [RISE[1], 0.25], [RISE[2], 0.25], ...JUMP.map((t) => [t, 0.3])],
    views: [[IN + 0.42, view(-0.3, 3.35, 41.5, 0.12), E.io4], [CASE - 0.1, view(-0.3, 3.35, 41, 0.04), E.sine], [AWAY, view(-0.3, 3.3, 40.5, -0.04), E.sine], [POUR + 0.3, view(-0.1, 4.0, 48.5, 0.04), E.io2], [RISE[0] - 0.3, view(0, 3.9, 47, -0.06), E.sine], [RISE[2], view(0, 3.4, 42, 0), E.io2], [OUT, view(0, 3.35, 41, 0.08), E.sine]],
    update(T) {
      const go = seg(T, OUT + 0.08, OUT + 0.38, E.in3), dn = -10 * go; m.position.set(M[0], dn, Z); msh.position.set(M[0], 0.012, Z + 0.5); msh.visible = go < 0.3;
      // the glass case slides in and pushes Old Computer aside; then you push both of them out
      const inn = seg(T, CASE - 0.35, CASE, E.out3), out = seg(T, AWAY, AWAY + 0.6, E.in2), gx = B[0] + mix(9, 0.1, inn) - 11 * out; glass.visible = gsh.visible = T > CASE - 0.36 && T < AWAY + 0.62; glass.position.set(gx, 0, Z + 3.1); glass.rotation.z = -0.05 * Math.exp(-7 * Math.max(0, T - CASE)) * Math.sin(18 * Math.max(0, T - CASE)) * (T > CASE ? 1 : 0) + 0.06 * Math.sin(Math.PI * clamp(out * 1.5)); gsh.position.set(gx, 0.012, Z + 3.1);
      const px = Math.min(B[0] - 2.75, gx - 2.55), side = -0.45 * seg(T, CASE - 0.15, CASE, E.out3); pc.show(T < AWAY + 0.7); pc.at(Math.min(px, B[0] - 2.35 + side - 0.4), jolt(T, CASE, 0.35), Z + 2.6).sway(T, 0.2).u.talk(T, 1); pc.u.show("t");
      const l = pop(T, LIST, CASE - 0.32); size(list, l * 1.05); list.position.set(B[0] - 0.35, 0.02, Z + 3.0); list.rotation.set(-0.08, -0.05, 0.03 * Math.sin(T * 3));
      // five balls roll past the one box, on all sides
      roll.forEach(({ b, s }, i) => { const u = (T - LIST - 0.12 - i * 0.3) / 1.5, x = mix(7, -8, u), z = [4.4, 1.7, 4.9, 2.0, 4.5][i]; b.visible = s.visible = u > 0 && u < 1 && T < CASE + 0.5; b.position.set(B[0] + x, 0.29 * 1.35, Z + z); b.scale.setScalar(1.35); b.rotation.z = (15 * u) / 0.39 % 6.283; s.position.set(B[0] + x, 0.012, Z + z); });
      // the bucket: up behind the machine's top, it tips, seven balls run down every way there is
      const pu = seg(T, POUR - 0.35, POUR + 0.05, E.out3), tip = seg(T, POUR + 0.05, POUR + 0.4, E.io2), bye = seg(T, POUR + 1.25, POUR + 1.6, E.in2); pail.visible = pu > 0 && bye < 1; pail.position.set(M[0] + mix(7, 1.05, pu) + 8 * bye, mix(4.5, 7.35, pu) - 2 * bye, Z + 0.7); pail.rotation.z = 1.95 * tip * (1 - bye);
      balls.forEach((b, i) => { const p7 = i < 7, w = p7 ? pour[i] : again[i - 7], t0 = p7 ? pour[i].hits[0] - 0.26 : JUMP[i - 7], start = p7 ? t0 - 0.16 : t0 - 0.12, stop = p7 ? RISE[0] - 0.5 + 0.03 * i : 1e9; b.visible = T > start && T < stop + 0.2; if (!b.visible) return; b.userData.set(w, T); if (p7 && T > w.end) { b.position.y += 0.3 * pile[i] * seg(T, w.end, w.end + 0.05); b.position.x += 0.14 * (pile[i] ? 1 : 0); } if (T < t0) { const q = seg(T, start, t0); b.position.set(p7 ? mix(0.45, 0, q) : 0, mix(p7 ? 7.1 : S.START, S.START, q), S.z + (p7 ? 0.35 * (1 - q) : 0)); b.scale.setScalar(p7 ? 1 : Math.max(0.01, q)); } b.scale.multiplyScalar(Math.max(0.01, 1 - seg(T, stop, stop + 0.2))); });
      m.userData.hit(T, [...pour, ...again]);
      // three buttons come up out of the floor in front of it
      btn.forEach((b, i) => { const r = E.back(1.6)(seg(T, RISE[i] - 0.22, RISE[i] + 0.1)), hits = i === 0 ? JUMP : []; b.visible = T > RISE[i] - 0.22; b.position.set(B[0] + BX[i], mix(-2.6, 0, r) + dn, Z + 3.6); bsh[i].visible = b.visible && go < 0.3; bsh[i].position.set(B[0] + BX[i], 0.012, Z + 3.7); b.userData.press(hits.reduce((v, t) => Math.max(v, T > t - 0.03 ? Math.exp(-7 * Math.max(0, T - t)) : 0), 0)); });
      // Keyboard jumps on AGAIN, three times, and every time another name comes
      const land = [B[0] + BX[0], X.bigButton.TOP || 1.75, Z + 3.75], s = [[JUMP[0] - 0.8, [B[0] + 7.5, 0, Z + 5.2], 1], [JUMP[0] - 0.42, [B[0] - 0.2, 0, Z + 5.2], 1.0], ...JUMP.map((t, i) => [t, land, i ? 1.25 : 1.6])], q = jumps(T, s, 0.36); kb.show(T > JUMP[0] - 1.15); kb.at(q.x, q.y + dn, q.z, q.s); kb.o.rotation.set(-0.15, 0.12, 0.05 * Math.sin(T * 9)); kb.u.talk(T, 1); kb.s.position.y = 0.012; kb.s.visible = q.y < 1.2;
      names.forEach((n, i) => { const t = JUMP[i] + 0.16, k = stamp(T, t, 1.5); n.visible = k > 0; n.scale.setScalar(Math.max(0.01, k)); n.position.set(M[0] + NP[i][0], NP[i][1] + dn, Z + 1.4 + 0.3 * i); n.rotation.z = NP[i][2] + 0.03 * Math.sin(T * 5 + i); });
      // you: next to the list, behind the glass case, holding the bucket, in front of the buttons
      const k = 0.7, g = [gx + 1.75, 0, Z + 3.7], up = [M[0] + 1.75, 6.0, Z + 1.3], c = seg(T, POUR - 0.42, POUR, E.io2), d = seg(T, RISE[0] - 0.75, RISE[0] - 0.25, E.io2), a = seg(T, CASE - 0.3, CASE, E.out3), w = [B[0] + 1.75, 0, Z + 3.4], f = [B[0] + 1.3, 0, Z + 5.4], st = T < AWAY + 0.01 ? w : [Math.max(g[0], B[0] - 3.2), 0, g[2]], p0 = [0, 1, 2].map((j) => mix(mix(st[j], up[j], c), f[j], d));
      put(you, p0[0], p0[1] + jolt(T, CASE, 0.4) + 0.12 * Math.abs(Math.sin(T * 5)) * (T > RISE[0] ? 1 : 0) + JUMP.reduce((v, t) => v + jolt(T, t, 0.4), 0) + dn, p0[2], mix(k, 0.52, d)); you.userData.pose(0, 0.07 * Math.sin(T * 5) + 0.35 * Math.sin(Math.PI * clamp(out)) * a - 0.4 * tip * (1 - d)); face(you, cam); ring.position.set(B[0] + 0.1, 0.03, Z + 3.1); ring.userData.run(T, CASE, { to: 4.5 });
    },
  };
}
