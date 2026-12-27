// The teaser: a plain shopping list on a table, and you with an AI sticker in your hand. Where does it go?
import { THREE, PAL, E, seg, mix, actor, face, pop, drop, put, kf, size, mesh, group, rbox, mat, hop, blob } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const B = [243, 0, -82];
export function list(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, LINES, AI, ASK } = CUE.list, OUT = CUE.button.GO;
  const tb = add(group(mesh(rbox(7.2, 0.36, 4.6, 0.14, 4), mat.black(), { x: 0, y: 0.95, z: 0 }), ...[-1, 1].flatMap((x) => [-1, 1].map((z) => mesh(rbox(0.36, 0.9, 0.36, 0.08, 2), mat.black(), { x: x * 3.1, y: 0.42, z: z * 1.8 }))))), sh = add(blob(8.4, 4.6, 0.36)), ls = add(P.shopping()), cup = add(P.tea()), you = add(O.cursor()), st = add(P.sticker(0.72)), q1 = add(O.standing("?", 1.5, { color: "lav" }));
  return { root, from: IN - 0.1, to: OUT + 0.4,
    views: [[IN + 0.42, { look: [B[0], 2.75, B[2]], d: 34, yaw: 0.14, pitch: 0.2 }, E.io4], [AI, { look: [B[0], 2.8, B[2]], d: 32.5, yaw: 0.03, pitch: 0.2 }, E.sine], [OUT - 0.02, { look: [B[0], 2.85, B[2]], d: 31, yaw: -0.08, pitch: 0.2 }, E.sine]],
    update(T) {
      const go = 8 * seg(T, OUT - 0.26, OUT + 0.02, E.in3); tb.position.set(B[0] - 0.2, -go, B[2]); sh.position.set(B[0] - 0.2, 0.012, B[2] + 0.2); sh.visible = go < 0.05;
      const d = drop(T, IN + 0.5, 5, { fall: 0.3, bounce: 0.08 }); ls.position.set(B[0] - 0.55, 3.2 + d.y - go, B[2] - 0.35); ls.rotation.set(-0.3, 0.04 * Math.sin(T * 1.4), 0.02 * Math.sin(T * 1.9)); [0, 1, 2, 3].forEach((i) => ls.userData.write(i, seg(T, LINES + 0.18 * i, LINES + 0.18 * i + 0.16)));
      cup.position.set(B[0] + 2.35, 1.13 - go, B[2] + 1.0); cup.scale.setScalar(1.25); cup.userData.steam(T);
      // you try one place after the other with the sticker, and don't stick it anywhere
      ls.updateWorldMatrix(true, true); const at = (i) => { const [x, y] = ls.userData.row(i); return ls.userData.pap.localToWorld(new THREE.Vector3(x + 0.35, y, 0.75)).toArray(); }, side = [B[0] + 2.4, 3.4, B[2] + 1.2], P0 = [[0, side], [AI + 0.35, side], [AI + 0.62, at(0)], [AI + 0.9, at(0)], [AI + 1.15, at(2)], [AI + 1.4, at(2)], [AI + 1.62, at(1)], [AI + 1.8, at(1)], [OUT - 0.1, side]], m = [0, 1, 2].map((a) => kf(T, ...P0.map(([t, p], i) => [t, p[a], i % 2 ? E.lin : E.io3])));
      m[1] += 0.1 * Math.sin(T * 4); size(st, pop(T, AI - 0.06)); st.position.set(m[0], m[1], m[2]); face(st, cam); st.rotateZ(0.14 * Math.sin(T * 3.1)); st.position.y -= go; put(you, m[0] + 0.95, m[1] - 1.45 - go, m[2] + 0.25, 0.72); you.userData.pose(0, 0.08 * Math.sin(T * 5)); face(you, cam);
      size(q1, 0.001);
    },
  };
}
