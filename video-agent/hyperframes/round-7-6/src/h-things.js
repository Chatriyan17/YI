// Take the twelve keys along and hold them against anything: a fridge, a doorbell, a washing machine. One or two light up, and the dark ones begin to glimmer.
import { THREE, PAL, E, seg, mix, clamp, drop, jumps, jolt, face, actor, blob, group, mesh, rbox, mat } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { tap } from "./room.js";
import { CUE } from "./script.js";

const X0 = 19, GAP = 10, STEP = 1.5, Z = -82;
export function things(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, AT, GLIM, THINK, OUT } = CUE.things;
  const all = [[P.fridge, [7, 0]], [P.bellPush, [7]], [P.washer, [7, 4]]].map(([make, keys], i) => ({ o: add(make()), b: add(group(mesh(rbox(4.6, STEP, 3.4, 0.16, 4), mat.white(), { x: 0, y: STEP / 2, z: 0 }), mesh(rbox(4.62, 0.14, 3.42, 0.05, 2), mat.lav(), { x: 0, y: STEP - 0.3, z: 0 }))), s: add(blob(8, 6, 0.42)), x: X0 + GAP * i, keys })), K = 0.33, row = add(P.piano()), u = row.userData, rsh = add(blob(6.4, 2.2, 0.36)), you = actor(add, O.cursor(), { k: 0.8, sh: 1.3, deep: 0.5 }), stars = Array.from({ length: 11 }, () => add(P.glint(0.42)));
  row.scale.setScalar(K); const S = 0.46, view = (i, t, d, yaw, e) => [t, { look: [X0 + GAP * i + 0.1, 3.7, Z + 1], d, yaw, pitch: 0.13 }, e];
  return { root, from: IN, to: OUT + 0.36, shakes: AT.map((t) => [t, 0.25]), quick: [],
    views: [view(0, IN + 0.52, 44, 0.1, E.io4), view(0, AT[1] - S, 42.5, 0.02, E.sine), view(1, AT[1] - 0.02, 44, 0.06, E.io3), view(1, AT[2] - S, 42.5, 0, E.sine), view(2, AT[2] - 0.02, 44, 0.04, E.io3), view(2, GLIM - 0.55, 42.5, -0.04, E.sine), [GLIM + 0.15, { look: [X0 + GAP * 2 + 0.1, 2.95, Z + 1.6], d: 38.5, yaw: -0.02, pitch: 0.26 }, E.io3], [OUT, { look: [X0 + GAP * 2 + 0.1, 2.95, Z + 1.6], d: 37, yaw: 0.1, pitch: 0.28 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.1, OUT + 0.28, E.in3), rise = (i) => E.back(1.2)(seg(T, IN + 0.14 + 0.1 * i, IN + 0.5 + 0.1 * i));
      all.forEach((q, i) => { const r = rise(i), hop = jolt(T, AT[i], 0.45, 0.34), v = T > AT[i] && T < AT[i] + 0.5 ? -0.08 * Math.exp(-8 * (T - AT[i])) * Math.cos(20 * (T - AT[i])) : 0; q.o.visible = r > 0.01; q.o.position.set(q.x, hop - 7 * go, Z - 0.6); q.o.position.y += STEP * r; q.b.visible = r > 0.01; q.b.position.set(q.x, -7 * go - STEP * (1 - r), Z - 0.6); q.o.scale.set(r * (1 - 0.5 * v), r * (1 + v), r); q.o.rotation.set(0, 0.03 * Math.sin(T * 1.5 + i), 0.02 * Math.sin(T * 2.2 + i)); q.s.visible = r > 0.5 && go < 0.3; q.s.position.set(q.x, 0.012, Z - 0.3); });
      all[1].o.userData.push(tap(T, AT[1], 0.3)); all[1].o.userData.bell.rotation.z = T > AT[1] ? 0.35 * Math.exp(-2.5 * (T - AT[1])) * Math.sin(18 * (T - AT[1])) : 0; all[2].o.userData.spin(T);
      // you carry the row from one to the next and hold it up against it
      const st = [[IN, [X0 - 7.5, 0.5, Z + 3.0], 0], ...AT.map((t, i) => [t, [X0 + GAP * i, 0.62, Z + 2.5], 0.9])], q = jumps(T, st, 0.42), near = Math.max(...AT.map((t) => tap(T, t, 0.35))), up = E.back(1.2)(seg(T, GLIM - 0.5, GLIM)); row.visible = T > IN + 0.05; row.position.set(q.x - 0.35, q.y + 0.05 * Math.sin(T * 3) + 0.12 * up - 7 * go, q.z + 0.55 - 0.3 * near); row.rotation.set(0.5 + 0.16 * up, 0, -0.03 + 0.03 * Math.sin(T * 2.1)); rsh.position.set(q.x - 0.35, 0.014, q.z - 0.5); rsh.userData.lift(q.y + 6 * go);
      const glow = Array(12).fill(0), dn = Array(12).fill(0); all.forEach(({ keys }, i) => { const a = seg(T, AT[i], AT[i] + 0.12), b = i < 2 ? 1 - seg(T, AT[i + 1] - 0.4, AT[i + 1] - 0.2) : 1; keys.forEach((k) => { glow[k] = Math.max(glow[k], a * b); dn[k] = Math.max(dn[k], a * b); }); });
      let n = 0; for (let i = 0; i < 12; i += 1) { if (T > GLIM - 0.1 && dn[i] < 0.5) { const t = GLIM + 0.1 * ((i * 5) % 12), g = seg(T, t, t + 0.4, E.io2) * (0.42 + 0.2 * Math.sin((T - t) * 3.2)); glow[i] = Math.max(glow[i], g); const s = stars[n]; if (s) { const w = clamp((T - t - 0.15) / 1.3), c = u.all[i], z = c.black ? -4.4 : -1.4; s.visible = w > 0 && w < 1; const v = new THREE.Vector3(c.x, c.top + 0.3 + 2.4 * w, z).multiplyScalar(K).applyEuler(row.rotation).add(row.position); s.position.copy(v); s.quaternion.copy(cam.quaternion); s.scale.setScalar(Math.max(0.01, Math.sin(Math.PI * w))); } n += 1; } u.light(i, glow[i]); u.press(i, dn[i]); } if (T <= GLIM - 0.1) stars.forEach((s) => { s.visible = false; });
      you.show(T > IN + 0.05); you.at(q.x + 2.25, q.y - 0.25 + 0.1 * up - 7 * go, q.z + 1.35, q.s); you.s.visible = false; you.u.pose(0, 0.1 * Math.sin(T * 5) + 0.18 * near); face(you.o, cam);
    },
  };
}
