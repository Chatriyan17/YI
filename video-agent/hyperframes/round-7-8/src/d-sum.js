// The sum for everybody without sound: 1,000 × 0 = 0, in numbers as tall as houses. The last 0 rolls in, stops, and rolls out again.
import { THREE, PAL, E, seg, mix, actor, face, jolt, drop, blob, shock, burst, rbox, mat, mesh, text3, group } from "./lib.js";
import * as O from "./objects.js";
import { dust } from "./props.js";
import { CUE } from "./script.js";

const B = [75, 0, -82], S = 2.0;
export function sum(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, HITS, ROLL, STILL, AWAY, OUT } = CUE.sum;
  const big = (t, m, size = S) => { const g = text3(t, m, { size, depth: 0.9, bevel: 0.1, track: 0.04 }), q = group(g); g.position.y = size / 2; q.userData.w = g.userData.width; return q; };
  // the back row stands on a long white block, so both rows can be read
  const step = add(mesh(rbox(9.4, S + 0.18, 1.7, 0.16, 4), mat.white(), { x: B[0], y: S / 2 + 0.09, z: B[2] - 1.5 })), ssh = add(blob(11, 4, 0.36)), top = S + 0.18, n = big("1,000", mat.lav(), 2.05), x = big("×", mat.black(), 1.75), o = big("0", mat.black()), eq = big("=", mat.black(), 1.9), z = big("0", mat.brick());
  const ALL = [[n, 0, top, -0.8], [x, -2.95, 0, 0.4], [o, -1.2, 0, 0.4], [eq, 0.6, 0, 0.4]], END = 2.45, zs = add(blob(2.2, 1.2, 0.4)), sh = ALL.map(([g]) => { add(g); return add(blob(g.userData.w * 1.2, 1.5, 0.38)); }); add(z); ssh.position.set(B[0], 0.012, B[2] - 1.0);
  const you = actor(add, O.cursor(), { k: 0.34, sh: 0.8, deep: 0.55, dz: 0.05 }), kb = actor(add, O.keyboard(), { k: 0.27, sh: 1.5 }), coin = add(O.coin()), puffs = HITS.map((_, i) => add(dust(12, 3 + i, i ? 1.3 : 3.2))), ring = add(shock(PAL.white));
  return { root, from: IN - 0.1, to: OUT + 0.44, shakes: [[HITS[0], 0.7], [HITS[1], 0.35], [HITS[2], 0.45], [HITS[3], 0.35], [STILL, 0.25]], quick: [[HITS[0] - 0.2, HITS[0], 3]],
    views: [[IN + 0.42, { look: [B[0] - 0.1, 1.5, B[2]], d: 41, yaw: 0.12, pitch: 0.1 }, E.io4], [ROLL, { look: [B[0], 1.5, B[2]], d: 39.5, yaw: -0.02, pitch: 0.11 }, E.sine], [OUT, { look: [B[0] + 0.1, 1.5, B[2]], d: 38, yaw: -0.12, pitch: 0.11 }, E.sine]],
    update(T) {
      const go = seg(T, OUT + 0.08, OUT + 0.4, E.in3), dn = -7.5 * go, all = HITS.reduce((v, t) => v + jolt(T, t, 0.22), 0);
      step.position.y = S / 2 + 0.09 + dn; ssh.visible = go < 0.4;
      ALL.forEach(([g, px, py, pz], i) => { const t = HITS[i], d = drop(T, t, i ? 4.2 : 2.0, { fall: 0.26, bounce: 0.16, amp: 0.16 }), k = seg(T, t - 0.26, t - 0.12, E.out2); g.visible = k > 0; g.position.set(B[0] + px, py + d.y + dn, B[2] + pz); g.scale.set(k * (1 - d.s * 0.4), k * (1 + d.s), k); if (i === 2 && T > STILL) g.rotation.z = 0.05 * Math.sin((T - STILL) * 9) * Math.exp(-3 * (T - STILL)); sh[i].position.set(B[0] + px, py + 0.02 + dn, B[2] + pz + 0.1); sh[i].visible = T > t && go < 0.4; puffs[i].position.set(B[0] + px, py + dn, B[2] + pz + 0.6); puffs[i].userData.run(T, t, 0.8); });
      // the answer rolls in from the right on its round side, stops, thinks, and rolls out again; you run after it
      const r = S / 2, inn = seg(T, ROLL - 0.15, STILL, E.out3), out = seg(T, AWAY, OUT + 0.3, E.in2), zx = mix(9.5, END, inn) + 9 * out, wob = T > STILL ? 0.12 * Math.exp(-4 * (T - STILL)) * Math.sin(15 * (T - STILL)) : 0, lean = out > 0 ? -((zx - END) / r) : -((zx - END) / r); z.visible = T > ROLL - 0.15; z.children[0].position.y = 0; z.position.set(B[0] + zx, r + dn, B[2] + 0.4); z.rotation.z = lean + wob; zs.position.set(B[0] + zx, 0.012, B[2] + 0.5); zs.visible = z.visible && go < 0.4;
      const chase = seg(T, AWAY + 0.05, OUT + 0.4, E.in2); you.at(B[0] + mix(1.0, 6.5, chase), 0.3 * Math.abs(Math.sin(T * 9)) * (chase > 0 ? 1 : 0) + all + jolt(T, STILL, 0.5) + dn, B[2] + 3.9); you.u.pose(0, 0.1 * Math.sin(T * 5) - 0.25 * chase); face(you.o, cam); you.s.visible = go < 0.4;
      kb.at(B[0] - 2.6, all + jolt(T, STILL + 0.1, 0.4) + dn, B[2] + 4.2).sway(T, 0.2, 1); kb.u.press(T, T > STILL ? 0.6 : 0, 6); kb.s.visible = go < 0.4;
      const k = 0.27; coin.scale.setScalar(k); coin.position.set(B[0] - 0.9, 1.98 * k + all * 0.8 + dn, B[2] + 4.2); coin.rotation.set(0, 0.2 * Math.sin(T * 1.9), 0.05 * Math.sin(T * 2.6)); coin.userData.talk(T, 1);
      ring.position.set(B[0], 0.03, B[2]); ring.userData.run(T, HITS[0], { from: 2, to: 9 });
    },
  };
}
