// The set of nearly the whole film: three white boxes as big as houses in a row. Their fronts fold down and up again by CUE; what stands inside
// is in the scene files. K(i) = where box i stands, S = how big it is, down(i, T) = how far its front is open (0 to 1)
import { THREE, PAL, E, seg, actor, shock, blob } from "./lib.js";
import * as P from "./props.js";
import { CUE, DURATION } from "./script.js";

export const S = 1.5, Z = -82, FRONT = Z + 1.95, K = (i) => (i - 1) * 4.5;
const { three: R, one: U, both: B, two: T2, sweet: D, mic: M, cards: C } = CUE, OPEN = [[[U.OPEN, 1e9]], [[T2.OPEN, D.SHUT]], [[R.OPEN, R.SHUT], [B.IN + 0.2, 1e9]]];
const fall = (T, t) => { if (T < t) return 0; const p = (T - t) / 0.36; return p < 1 ? p * p : 1 - 0.055 * Math.exp(-5 * (T - t - 0.36)) * Math.abs(Math.sin(15 * (T - t - 0.36))); };
export function down(i, T) { const s = OPEN[i].find(([a, b]) => T >= a && T < b + 0.32); if (!s) return 0; return T < s[1] ? fall(T, s[0]) : 1 - seg(T, s[1], s[1] + 0.3, E.in2); }
/** the moments at which a front hits the floor or shuts */
export const THUDS = OPEN.flat().flatMap(([a, b]) => (b < 1e8 ? [a + 0.36, b + 0.3] : [a + 0.36]));

export function kitchen(scene) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o);
  const box = [0, 1, 2].map((i) => actor(add, P.openBox(i), { k: S, sh: 6.4, deep: 0.8 })), ramp = [0, 1, 2].map(() => add(blob(5.4, 5.6, 0.4)));
  [...box.map((b) => b.s), ...ramp].forEach((o) => { o.material.polygonOffset = false; }); // pulled to the front (as in the kit) they shine through the floor of an open box, more or less by the size of the picture
  return { root, from: -1, to: CUE.tap.IN + 0.5, views: [], shakes: THUDS.map((t) => [t, 0.4]),
    update(T, eye) {
      root.visible = !(T > CUE.titles.IN && T < CUE.titles.GO - 0.2); if (!root.visible) return;
      box.forEach((b, i) => {
        const p = down(i, T), thud = THUDS.reduce((v, t) => v + (T > t && T < t + 0.6 ? 0.012 * Math.exp(-8 * (T - t)) * Math.sin(30 * (T - t)) : 0), 0);
        b.at(K(i), 0, Z, thud); b.u.open(p); b.u.far(seg(eye.position.z - Z, 35, 40), i === 1 && T < T2.OPEN ? seg(T, B.GO, B.GO + 0.2) : 0); /* close up it would stand behind the headline */ const c = seg(T, C.FALL[i] + 0.1, C.FALL[i] + 0.35, E.out2); /* big black letters flicker while the camera flies past them, so they are away for that moment */ const calm = [[R.SHUT - 0.3, U.OPEN + 0.55], [CUE.verdict.IN - 0.1, CUE.verdict.OUT + 0.6], [D.SHUT - 0.2, CUE.tap.IN + 0.6]].reduce((v, [s, e]) => v * (1 - seg(T, s, s + 0.2) * (1 - seg(T, e, e + 0.25))), 1), w = c * calm; b.u.word(w); b.u.front.children[1].visible = w > 0.005 && p < 0.98;
        // the box chews on the microphone, and the lid jumps when something goes in
        let lid = 0; if (i === 0) { const x = T - M.THROW; lid = 0.5 * seg(x, -0.22, -0.02, E.out2) * (1 - seg(x, 0.06, 0.16)) + (x > 0.16 && x < 0.62 ? 0.05 * Math.abs(Math.sin(x * 34)) : 0) + (T > M.SPIT - 0.04 ? 0.6 * Math.exp(-4 * (T - M.SPIT)) * Math.abs(Math.cos(9 * (T - M.SPIT))) : 0); b.o.rotation.z = x > 0.1 && x < 0.62 ? 0.02 * Math.sin(x * 40) : 0; }
        for (let j = 0; j < 5; j += 1) { const t = C.FALL[i] + 0.24 + 0.07 * j; if (j < [5, 4, 3][i] && T > t && T < t + 0.3) lid += 0.05 * Math.sin((Math.PI * (T - t)) / 0.3); }
        b.u.lid(lid); ramp[i].position.set(K(i), 0.012, FRONT + 2); ramp[i].material.opacity = 0.42 * p; ramp[i].visible = p > 0.05;
      });
    },
  };
}
void PAL; void shock; void DURATION;
