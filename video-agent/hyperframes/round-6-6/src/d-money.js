// Money: Old Computer's own machine is the opposite of the big one. A steel ruler, no pegs: three balls, three times the same way, the same cup, the same sound.
import { THREE, PAL, E, seg, mix, mat, actor, face, jolt, drop, shock, pop, hop, size, put } from "./lib.js";
import * as O from "./objects.js";
import * as X from "./props.js";
import { CUE } from "./script.js";

const B = [84, 0, -82];
export function moneyRail(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, PC, CUPS, BELL, SLIP, OUT } = CUE.money, end = OUT + 0.35;
  const all = new THREE.Group(); root.add(all); const put3 = (o, x, y, z) => { all.add(o); o.position.set(B[0] + x, y, B[2] + z); return o; };
  const r = put3(X.rail(), 0, 0, 0), rsh = add(O.blob(8, 2.6, 0.36)), balls = CUPS.map(() => X.money()), plates = CUPS.map(() => put3(X.plate(["500"], { w: 2.1, h: 0.72, d: 0.9, k: 0.4, m: mat.black(), ink: PAL.white }), -0.95, 0, 1.2)), pc = actor(add, O.computer({ go: ["500", "500", "500"], yes: ["EXACT."] }), { k: 0.56, sh: 2.8 }), you = add(O.cursor()), bell = put3(X.bell(1.15), 0, 0, 0), slip = put3(X.receipt(), 0, 0, 0), ring = add(shock(PAL.white, { flat: false })), chart = add(O.blob(2.6, 1.6, 0.36));
  balls.forEach((b) => r.add(b)); rsh.position.set(B[0] - 0.4, 0.012, B[2]); const S = r.userData.START, view = (x, y, d, yaw = 0, pitch = 0.09) => ({ look: [B[0] + x, y, B[2]], d, yaw, pitch });
  return { root, from: IN - 0.1, to: OUT + 0.4, shakes: CUPS.map((t) => [t, 0.18]),
    views: [[IN + 0.42, view(-0.2, 2.4, 35.5, 0.16), E.io4], [CUPS[0] - 0.7, view(-0.2, 2.4, 35, 0.06), E.sine], [CUPS[2], view(-0.1, 2.4, 34.5, -0.06), E.sine], [BELL - 0.05, view(-0.1, 2.4, 34.5, -0.08), E.sine], [SLIP + 0.1, view(-0.1, 2.35, 34, -0.02), E.io2], [OUT, view(-0.1, 2.35, 33.3, 0.08), E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.22, OUT + 0.12, E.in3), dn = -8 * go; all.position.y = dn; rsh.visible = chart.visible = go < 0.3;
      balls.forEach((b, i) => { const t = CUPS[i], prev = i ? CUPS[i - 1] - 0.05 : IN - 1; b.visible = T > prev && T < t + 0.12; if (!b.visible) return; const q = r.userData.roll(T, t), wait = T < t - 0.68; b.position.set(q[0], q[1] - 0.3 * seg(T, t, t + 0.12), wait ? 0.1 : q[2] + 0.1); b.scale.setScalar(wait && i ? pop(T, prev) : 1); b.rotation.z = q[3] % (Math.PI * 2); });
      r.userData.hit(T, CUPS);
      // every ball that arrives puts the same plate on the pile
      plates.forEach((p, i) => { const t = CUPS[i] + 0.12, d = drop(T, t, 1.5, { fall: 0.12, bounce: 0.1, amp: 0.2 }); p.visible = T > t - 0.12; p.position.y = i * 0.74 + d.y; p.scale.set(1, 1 + d.s * 0.6, 1); });
      pc.at(B[0] - 3.0, dn + CUPS.reduce((v, t) => v + jolt(T, t, 0.18), 0) + jolt(T, BELL + 0.2, 0.4), B[2] + 1.2).sway(T, 0.16).u.talk(T, 1); pc.s.visible = go < 0.3; pc.u.show(T > BELL ? "yes" : T > CUPS[0] - 0.7 ? "go" : "idle");
      // you send, three times, then ring the bell and nod at the receipt
      const k = 0.7, tap = CUPS.reduce((v, t) => v + Math.sin(Math.PI * seg(T, t - 0.8, t - 0.55)), 0), j = hop(T, CUPS[2] + 0.1, BELL, [B[0] + S[0] + 0.95, S[1] - 1.42, B[2] + 1.1], [B[0] + 2.75, 2.0, B[2] + 3.2], 0.9), nod = T > SLIP + 0.6 ? Math.max(0, Math.sin((T - SLIP - 0.6) * 9)) * (T < SLIP + 1.7 ? 1 : 0) : 0;
      put(you, j.x + 0.35 * tap, j.y + dn - 0.18 * nod, j.z, k, j.s * 0.5); you.userData.pose(-0.1 * nod, 0.07 * Math.sin(T * 5) - 0.35 * tap + 0.22 * nod); face(you, cam);
      const bin = seg(T, BELL - 0.75, BELL - 0.35, E.out3); bell.visible = bin > 0; bell.position.set(B[0] + mix(8, 2.1, bin), 0, B[2] + 2.9); bell.userData.ring(T, BELL); chart.position.set(bell.position.x, 0.012, B[2] + 2.9); ring.position.set(B[0] + 2.1, 1.9 + dn, B[2] + 3.6); ring.userData.run(T, BELL, { from: 0.6, to: 3.4 });
      // the receipt comes up from below, in front of the pile
      const u = E.back(1.3)(seg(T, SLIP - 0.1, SLIP + 0.3)); slip.visible = T > SLIP - 0.1; slip.position.set(B[0] - 0.55, mix(-0.4, 4.05, u), B[2] + 3.0); slip.rotation.set(-0.05, 0.03 * Math.sin(T * 2), -0.05 + 0.02 * Math.sin(T * 2.6));
    },
  };
}
