// The town on the phone, once for the whole film: which lights are on and which roofs are open, at every second. The other files only bring their cast.
import { THREE, E, seg } from "./lib.js";
import * as P from "./props.js";
import { CUE, dusk } from "./script.js";

/** where the town lies. S(x, y, z) = a place in the world, measured from the middle of the glass */
export const HOME = [0, 0, -82], S = (x, y, z) => [HOME[0] + x, P.TOWN.Y + y, HOME[2] + z];
let T0; /** the town itself, for the other scenes: their cast stands at its houses */
export const theTown = () => T0;
const LATE = ["gemini", "claude", "mail", "note", "clock", "torch"];
export function town(scene) {
  const root = new THREE.Group(); scene.add(root); const t = (T0 = P.phoneTown()); root.add(t); t.position.set(...HOME); const u = t.userData, { hook: H, gemini: G, claude: K, big: B, morning: M, lamp: L, boxes: X, intro: I, ask: A, titles: C } = CUE;
  const lamp = P.cone(14, 4); lamp.position.set(27, 0.02, -82); root.add(lamp); const flick = (T, t0) => seg(T, t0, t0 + 0.22, E.out2) * (1 + 0.16 * Math.exp(-7 * Math.max(0, T - t0)) * Math.sin(20 * Math.max(0, T - t0)));
  return { root, from: -1, to: X.IN + 0.5, views: [],
    update(T) {
      root.visible = !(T > I.SLAM + 0.05 && T < C.GO - 0.05); if (!root.visible) return;
      u.light("photos", flick(T, H.LIT)); LATE.forEach((n, i) => u.light(n, flick(T, H.LIGHTS + 0.17 * i) * 0.92)); u.light("chatgpt", flick(T, B.LIT)); u.day(1 - dusk(T));
      const lid = (n, a, b = 1e9, d = 0.42) => { const p = seg(T, a, a + d, E.back(1.25)) * (1 - seg(T, b, b + 0.35, E.in2)); u.open(n, p); };
      lid("photos", H.ROOF, H.STOP + 5); if (T > A.IN - 1) lid("photos", A.IN - 1, G.IN - 0.1); if (T > M.IN - 1) lid("photos", M.IN - 1); lid("gemini", G.ROOF); lid("claude", K.ROOF - 0.25); lid("chatgpt", B.LIT + 0.08); ["mail", "clock", "note"].forEach((n, i) => lid(n, M.DAWN + 1.15 + 0.14 * i)); lid("torch", L.ROOF);
      // the two in front would stand in the way of the houses behind them: like apps they close while you're elsewhere, and open again in the morning
      ["photos", "torch"].forEach((n, i) => { const k = 1 - seg(T, G.IN + 0.02, G.IN + 0.26, E.in2) + (T > M.IN ? E.back(1.4)(seg(T, M.DAWN + 0.15 + 0.1 * i, M.DAWN + 0.6 + 0.1 * i)) : 0) - (i ? 0 : seg(T, L.IN, L.IN + 0.22, E.in2)); u.H[n].visible = k > 0.01; u.H[n].scale.setScalar(Math.max(0.01, k)); });
      { const k = 1 - seg(T, K.IN - 0.02, K.IN + 0.24, E.in2) + (T > B.IN ? E.back(1.3)(seg(T, B.IN + 0.12, B.IN + 0.6)) : 0); u.H.chatgpt.visible = k > 0.01; u.H.chatgpt.scale.setScalar(Math.max(0.01, k)); }
      // on the flight from Gemini to Claude nothing small may race past the lens: the back row ducks too, and is up again when you've arrived
      ["mail", "clock", "note"].forEach((n, i) => { const k = 1 - seg(T, K.IN - 0.04, K.IN + 0.2, E.in2) + (T > K.IN + 0.5 ? seg(T, K.IN + 0.95 + 0.12 * i, K.IN + 1.45 + 0.12 * i, E.out2) : 0); u.H[n].visible = k > 0.01; u.H[n].scale.setScalar(Math.max(0.01, k)); });
      lamp.userData.set(T > CUE.verdict.IN - 0.1 && T < CUE.verdict.OUT + 0.3 ? 0.9 : 0);
      const h = u.H.photos.userData; h.shadow(Math.sin((T - H.LIT) * 3.4), seg(T, H.LIT, H.LIT + 0.2) * (1 - seg(T, H.ROOF, H.ROOF + 0.2)));
    },
  };
}
