// The host comes in, the same way in every round: his coin, then DESIGN FOR AI, then UXplained. Then all of it drops away.
// The next scene's first view belongs at CUE.titles.GO + 0.42: the camera leaves from here at GO.
// If the next set stands close by (about 15 further), use titlesAt({ x, close: true }) in scenes.js instead of titles: all of it sinks a little later,
// while the camera leaves, so the next set is in the picture before this one is gone and the stage is never empty.
import { THREE, PAL, E, seg, mix, blob, drop, jolt, shock, burst, rain } from "./lib.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";

export const titlesAt = ({ x = 60, close = false } = {}) => (scene) => {
  const A = [x, 0, -82], root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, DESIGN, FORAI, UX, GO } = CUE.titles;
  const coin = add(O.coin()), csh = add(blob(3, 1.3, 0.4)), one = add(O.standing("DESIGN", 1.05, { track: 0.04 })), two = add(O.standing("FOR AI", 1.05, { track: 0.04 })), ux = add(O.standing("UXplained", 0.88, { track: 0.03, depth: 0.6 })), lsh = add(blob(8, 2.4, 0.36)), s1 = add(shock(PAL.white)), b1 = add(burst(30, 12, { size: 0.17, speed: 9, up: 4, colors: [PAL.white, PAL.black, PAL.lav] }));
  return { root, from: IN - 0.5, to: GO + 0.4, jump: true, shakes: [[DESIGN, 0.3], [FORAI, 0.3], [UX + 0.1, 0.7]], quick: [[UX - 0.2, UX + 0.05, 4]],
    views: [[IN - 0.6, { look: [A[0], 2.3, A[2]], d: 27, yaw: 0.16, pitch: 0.08 }], [DESIGN - 0.25, { look: [A[0], 2.3, A[2]], d: 29, yaw: 0.05, pitch: 0.1 }, E.sine], [UX, { look: [A[0], 2.45, A[2]], d: 32, yaw: -0.08, pitch: 0.1 }, E.sine], [GO, { look: [A[0], 2.0, A[2]], d: 30, yaw: -0.14, pitch: 0.1 }, E.sine]],
    update(T) {
      // the coin spins to a stop, jumps onto each new line, and drops away just as the camera leaves
      const spin = Math.PI * 4 * (1 - seg(T, IN, IN + 0.7, E.out3)), top = T < UX - 0.24 ? Math.max(0, 1.05 * seg(T, DESIGN - 0.05, DESIGN + 0.1) + 1.36 * seg(T, FORAI - 0.05, FORAI + 0.1)) : 2.41 + (0.95 - 2.41) * seg(T, UX - 0.24, UX, E.in2), go = close ? seg(T, GO + 0.07, GO + 0.35, E.in3) : seg(T, GO - 0.1, GO + 0.26, E.in3), k = mix(0.8, 0.62, seg(T, DESIGN - 0.2, DESIGN));
      coin.scale.setScalar(k); coin.position.set(A[0], 1.98 * k + top + jolt(T, DESIGN, 0.7, 0.36) + jolt(T, FORAI, 0.7, 0.36) + jolt(T, UX, 0.8, 0.4) - 7 * go, A[2]); coin.rotation.set(0, spin + 0.14 * Math.sin(T * 1.9), 0.05 * Math.sin(T * 2.6)); coin.userData.talk(T, 1); csh.position.set(A[0], 0.012, A[2] + 0.1); csh.visible = T < DESIGN;
      const off = seg(T, UX - 0.22, UX - 0.02, E.in2); two.position.set(A[0], -1.6 * off, A[2]); one.position.set(A[0], (T < FORAI ? 1.32 * seg(T, FORAI - 0.16, FORAI - 0.02) : 1.32) - 3 * off, A[2]); rain(one, T, DESIGN); rain(two, T, FORAI, -1.4); two.visible = T > FORAI - 0.18 && off < 1; one.visible = off < 1;
      ux.position.set(A[0], -4 * go, A[2]); rain(ux, T, UX); ux.visible = T > UX - 0.25; lsh.position.set(A[0], 0.012, A[2] + 0.2); lsh.visible = T > DESIGN && go < 0.5;
      s1.position.set(A[0], 0.03, A[2]); s1.userData.run(T, UX + 0.06, { from: 1.5, to: 7 }); b1.userData.run(T, UX + 0.06, [A[0], 0.8, A[2] - 0.8]);
    },
  };
};
export const titles = titlesAt();
