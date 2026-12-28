// The cat decides. All the names stand on a shelf in front of it. One paw, four names over the edge, slowly. BISCUIT stays.
import { THREE, PAL, E, seg, mix, clamp, actor, face, jolt, drop, shock, pop, hop, size, put } from "./lib.js";
import * as O from "./objects.js";
import * as X from "./props.js";
import { CUE } from "./script.js";

const B = [266, 0, -82], Z = -82, TAGS = [[["PROFESSOR", "PAWS"], -3.18, 1.62], [["MOCHI"], -1.72, 1.1], [["BISCUIT"], -0.18, 1.72], [["WAFFLES"], 1.46, 1.36], [["SIR MEOWS", "A LOT"], 3.12, 1.72]], ORDER = [4, 3, 1, 0];
export function decides(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, TAG, SHUT, PUSH, OUT } = CUE.shelf, F = Z + 2.95, H = X.SH.h;
  const cat = add(X.cat()), csh = add(O.blob(6.6, 4.2, 0.42)), sh = add(X.shelf()), ssh = add(O.blob(9.6, 2.4, 0.42)), tags = TAGS.map(([t, , w], i) => add(X.plate(t, { w, h: 0.98, d: 0.42, k: 0.36, m: i === 2 ? undefined : undefined }))), arm = add(X.arm()), gpt = actor(add, O.chatgpt(), { k: 0.4, sh: 2 }), kb = actor(add, O.keyboard(), { k: 0.4, sh: 2.2 }), you = add(O.cursor()), ring = add(shock(PAL.white));
  const view = (x, y, d, yaw = 0, pitch = 0.08) => ({ look: [B[0] + x, y, Z], d, yaw, pitch }), late = ORDER.map((i) => i);
  return { root, from: IN - 0.1, to: OUT + 0.4, shakes: [[TAG, 0.3], ...PUSH.map((t) => [t + 0.52, 0.14])],
    views: [[IN + 0.42, view(-0.1, 2.75, 38, 0.1), E.io4], [SHUT, view(0.1, 2.75, 37, 0.02), E.sine], [PUSH[0], view(0, 2.7, 36.5, -0.04), E.sine], [OUT, view(-0.1, 2.75, 35, 0.04), E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.02, OUT + 0.3, E.in3), dn = -8 * go, c = cat.userData; cat.position.set(B[0] + 0.1, dn, Z); csh.position.set(B[0] + 0.2, 0.012, Z + 0.3); sh.position.set(B[0], dn, F); ssh.position.set(B[0], 0.012, F); csh.visible = ssh.visible = go < 0.3;
      c.breathe(T); c.tail(T, 0.8); c.legs[1].visible = T < PUSH[0] - 0.3; const shut = seg(T, SHUT, SHUT + 0.35, E.io2) * (1 - seg(T, PUSH[0] - 0.35, PUSH[0] - 0.05, E.io2)); c.eyes(mix(0.55, 0, shut)); c.ear(0, 0);
      // which name it is busy with: the paw goes there, pushes, and goes on
      let n = -1; PUSH.forEach((t, i) => { if (T > t - 0.3) n = i; }); const tx = (i) => B[0] + TAGS[ORDER[i]][1], home = [B[0] + 1.35, 1.2, Z + 1.7], REST = [B[0] + TAGS[2][1] + 0.1, H + 0.42, F - 1.0], done = seg(T, PUSH[3] + 0.34, PUSH[3] + 0.75, E.io2);
      const go2 = n < 0 ? 0 : seg(T, PUSH[n] - 0.3, PUSH[n] - 0.02, E.io2), a0 = n <= 0 ? home : [tx(n - 1), H + 0.5, F + 0.0], a1 = n < 0 ? home : [tx(n), H + 0.5, F - 0.72], push = n < 0 ? 0 : seg(T, PUSH[n], PUSH[n] + 0.24, E.io2), p = [0, 1, 2].map((j) => mix(a0[j], a1[j], go2)); p[1] += 0.75 * Math.sin(Math.PI * go2); p[2] += 0.72 * push; const q = p.map((v, j) => mix(v, REST[j], done));
      arm.visible = T > PUSH[0] - 0.3; arm.userData.reach([B[0] + 0.55 + (q[0] - B[0]) * 0.22, 2.35 + dn, Z + 0.75], [q[0], q[1] + dn, q[2]]);
      const look = n < 0 ? 0 : clamp((mix(a0[0], a1[0], go2) - B[0]) / 6, -0.5, 0.5) * (1 - done); c.head(look, 0.05 * Math.sin(T * 0.7) + 0.06 * shut, 0.1 * shut + (n < 0 ? 0 : 0.14 * (1 - done)));
      tags.forEach((t, i) => { const [, x, ] = TAGS[i], o = ORDER.indexOf(i); let y = H, z = F, rx = 0, s = 0, vis = true; if (i === 4) { const d = hop(T, TAG - 0.42, TAG, [B[0] - 4.2, 1.6, Z + 4.6], [B[0] + x, H, F], 0.75); t.position.set(d.x, d.y + dn, d.z); s = d.s; vis = T > TAG - 0.42; }
        if (o >= 0 && T > PUSH[o]) { const e = T - PUSH[o], sl = seg(e, 0, 0.24, E.io2), f = seg(e, 0.24, 0.52, E.in2); z = F + 0.72 * sl + 0.85 * f; y = mix(H, 0.14, f); rx = 1.45 * f; t.position.set(B[0] + x, y + dn, z); } else if (i !== 4) t.position.set(B[0] + x, y + dn + (i === 2 ? jolt(T, PUSH[3] + 0.6, 0.35) : jolt(T, TAG, 0.12)), z);
        t.visible = vis; const g = i === 4 ? seg(T, TAG - 0.42, TAG - 0.1) : 1; t.scale.set(g * (1 - 0.3 * s), g * (1 + s * 0.6), g); t.rotation.set(rx, 0, i === 4 && T < TAG ? 0.5 * (1 - seg(T, TAG - 0.42, TAG)) : 0); });
      gpt.at(B[0] - 4.35, jolt(T, TAG - 0.4, 0.5) + dn, Z + 4.4).sway(T, 0.15).u.talk(T, 1); gpt.o.rotation.z += 0.16 * seg(T, PUSH[0] + 0.5, PUSH[0] + 0.8); gpt.u.turn(T, [TAG]); gpt.s.visible = go < 0.3;
      kb.at(B[0] + 2.35, jolt(T, PUSH[0] - 0.4, 0.4) + jolt(T, PUSH[3] + 0.6, 0.6) + dn, Z + 5.3).sway(T, -0.15, 1).u.talk(T, 1); kb.s.visible = go < 0.3;
      const h = seg(T, PUSH[3] + 0.45, PUSH[3] + 0.85, E.io2); put(you, B[0] + mix(-2.55, -1.5, h), 0.1 * Math.abs(Math.sin(T * 5)) + dn, Z + 5.4, 0.68); you.userData.pose(0, 0.09 * Math.sin(T * 5)); face(you, cam); ring.position.set(B[0] + 3.1, H + 0.03 + dn, F); ring.userData.run(T, TAG, { to: 1.6 });
    },
  };
}
