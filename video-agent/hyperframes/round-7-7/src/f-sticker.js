// The washing machine squeezes in between you two, with a brand-new sticker on its belly: AGENT. You peel it off, and there's the old dial again.
import { THREE, PAL, E, seg, mix, clamp, actor, face, jolt, shock, blob, hop, jumps, kf } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { M, F, shaking } from "./laundry.js";
import { CUE } from "./script.js";

const K = 0.92; // how big it is here
export const stickerAt = ({ x = 142 } = {}) => (scene, { cam }) => {
  const S = [x, 0, -86], root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, SQUEEZE, STICK, PEEL, OFF, WORD, OUT } = CUE.sticker;
  const m = add(P.washer()), msh = add(blob(12, 8, 0.48)), st = add(P.sticker()), coin = actor(add, O.coin(), { k: 0.55, sh: 2 }), you = actor(add, O.cursor(), { k: 1.05, sh: 1.6, deep: 0.55 }), ring = add(shock(PAL.white, { flat: false, w: 0.05 }));
  const D = [x + M.DX * K, (M.DY - 0.05) * K, S[2] + (F + 0.42) * K];
  return { root, from: IN - 0.1, to: OUT + 0.45, shakes: [[SQUEEZE + 0.3, 0.35], [STICK, 0.4]], quick: [],
    views: [[IN + 0.42, { look: [x + 0.3, 4.4, S[2] + 2], d: 50, yaw: 0.12, pitch: 0.08 }, E.io4], [PEEL, { look: [x + 0.4, 4.4, S[2] + 2], d: 48, yaw: 0.04, pitch: 0.08 }, E.sine], [PEEL + 0.45, { look: [x + 1.3, 5.7, S[2] + 3], d: 34, yaw: -0.05, pitch: 0.04 }, E.io2], [OFF + 0.3, { look: [x + 1.2, 5.7, S[2] + 3], d: 33, yaw: -0.1, pitch: 0.04 }, E.sine], [WORD + 0.2, { look: [x + 0.4, 4.5, S[2] + 2], d: 48, yaw: 0.0, pitch: 0.08 }, E.io2], [OUT, { look: [x + 0.4, 4.5, S[2] + 2], d: 46.5, yaw: 0.08, pitch: 0.08 }, E.sine]],
    update(T) {
      const go = seg(T, OUT + 0.08, OUT + 0.38, E.in3), y = -12 * go, near = E.out2(seg(T, IN - 0.1, SQUEEZE + 0.75)), walk = 1 - seg(T, SQUEEZE + 0.6, SQUEEZE + 0.8), shy = seg(T, OFF - 0.2, OFF + 0.2), u = m.userData;
      m.scale.setScalar(K); m.position.set(x, y, S[2] - 5 * (1 - near)); m.rotation.set(0, 0.05 * Math.sin(T * 1.4) + 0.1 * walk * Math.sin(T * 8), 0); shaking(m, T, 1.1 * walk + 0.35 * seg(T, STICK, STICK + 0.05) * (1 - seg(T, STICK + 0.4, STICK + 0.7))); m.rotation.z += -0.035 * shy; msh.position.set(x, 0.012, m.position.z + 0.8); msh.visible = go < 0.4;
      u.talk(T); u.door(kf(T, [CUE.verdict.OUT + 0.5, 0], [STICK + 0.05, 0.16, E.sine], [STICK + 0.5, 0.0, E.in2])); u.dial(0.2 * jolt(T, OFF + 0.35, 1, 0.3)); u.lamps(...(T > STICK && T < PEEL + 0.4 ? [1, 1, 1] : [0, 0, 0]));
      // the sticker: pressed on, then rolled up from its corner and away
      const fly = seg(T, OFF, OFF + 0.5, E.io2), p = mix(0.12 * E.out2(seg(T, PEEL, PEEL + 0.25)) + 0.72 * E.io2(seg(T, PEEL + 0.3, OFF)), 0.16, fly), far = 1 - seg(T, SQUEEZE + 0.35, STICK, E.in2); st.userData.peel(p); st.scale.setScalar(K * (T < STICK ? mix(1.5, 1, seg(T, SQUEEZE + 0.35, STICK, E.in2)) : 1) * mix(1, 0.8, fly)); st.visible = true;
      const dx = m.position.x - x, dz = m.position.z - S[2]; st.position.set(D[0] + dx - 3.4 * fly, D[1] + m.position.y - 3.3 * fly - 0.0, D[2] + dz + 3.2 * fly + 1.0 * far); st.rotation.set(0, m.rotation.y * (1 - fly), m.rotation.z - 0.06 + 0.5 * fly + 0.05 * fly * Math.sin(T * 3)); ring.position.set(D[0], D[1], D[2] + 0.2); ring.userData.run(T, STICK, { from: 1.6, to: 3.4, dur: 0.5 });
      // the host on the left is pushed aside, and so are you
      const side = E.back(1.6)(seg(T, SQUEEZE + 0.15, SQUEEZE + 0.5)); coin.show(true); coin.at(x - 1.5 - 2.3 * side, 1.07 + jolt(T, SQUEEZE + 0.15, 0.6) + y, S[2] + 6.6); coin.o.rotation.set(0, 0.3 + 0.1 * Math.sin(T * 2), 0.14 * jolt(T, SQUEEZE + 0.2, 1, 0.5) + 0.05 * Math.sin(T * 2.6)); coin.u.talk(T, 1); coin.s.visible = go < 0.4;
      const Y0 = [x + 1.4, 0, S[2] + 6.4], Y1 = [x + 3.5, 0, S[2] + 6.8], r = 1.75 * K, R0 = [D[0] + r * 0.72, D[1] + r * 0.6 - 1.55, D[2] + 0.9], pull = [D[0] - r * 1.15, D[1] - r * 0.9 - 1.55, D[2] + 1.5], yq = jumps(T, [[0, Y0, 0], [SQUEEZE + 0.5, Y1, 0.9], [PEEL + 0.02, R0, 1.4]], 0.4), d = E.io2(seg(T, PEEL + 0.3, OFF));
      you.show(true); if (T < PEEL + 0.02) you.at(yq.x, yq.y, yq.z, yq.s); else { const a = [0, 1, 2].map((i) => mix(R0[i], pull[i], d)), h = hop(T, OFF, OFF + 0.45, a, [x + 0.35, 0, S[2] + 7.4], 0.5); you.at(h.x, h.y, h.z, h.s); } you.o.position.y += y; you.s.visible = go < 0.4 && (T < PEEL - 0.3 || T > OFF + 0.4); you.u.pose(0, (T > PEEL && T < OFF ? 0.3 - 0.5 * d + 0.12 * Math.sin(T * 18) * (1 - d) : 0.08 * Math.sin(T * 5))); face(you.o, cam);
    },
  };
};
