// The room: one set for nearly the whole film. The piano, the clock, Keyboard and you are made once, here; the scenes take turns with them.
// Every scene calls theRoom().clear() first, so nothing is left over from the picture before.
import { THREE, PAL, actor, blob } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { rabbits } from "./rabbits.js";
import { CUE } from "./script.js";

/** where the front edge of the piano stands, and where it stands again for the last part, further along the way */
export const HOME = [0, 0, -78], LATER = 62;
/** three of them have found the rail behind the keys */
export const RAIL = [[-7.3, P.PIANO.H, -8.7, 2.7, 1.15], [-5.6, P.PIANO.H, -8.7, 3.6, 0.95], [7.2, P.PIANO.H, -8.7, 3.5, 1.15]];
let R; export const theRoom = () => R;
export function room(scene) {
  scene.fog.near = 95; scene.fog.far = 190; // all twelve keys in one picture need the camera far back
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o);
  const piano = add(P.piano()), u = piano.userData, shade = add(blob(24, 14, 0.4)), clock = actor(add, P.clock(), { k: 1, sh: 3.6 }), kb = actor(add, O.keyboard(), { k: 0.6, sh: 3 }), you = actor(add, O.cursor(), { k: 0.8, sh: 1.4, deep: 0.5 });
  const all = [clock, kb, you], bun = add(rabbits(8));
  R = { piano, u, clock, kb, you, shade, x: 0,
    /** everything asleep, nobody there. later = the second place of the piano */
    clear(later = false) {
      bun.visible = false;
      R.x = later ? LATER : 0; piano.visible = true; piano.position.set(HOME[0] + R.x, 0, HOME[2]); shade.visible = true; shade.material.opacity = 0.4; shade.position.set(HOME[0] + R.x, 0.006, HOME[2] - 4); u.unroll(1);
      for (let i = 0; i < 12; i += 1) { u.grow(i, 1); u.press(i, 0); u.light(i, 0); u.lift(i, 0); this.names(i, 1); }
      all.forEach((a) => { a.show(false); a.o.rotation.set(0, 0, 0); a.o.scale.setScalar(1); }); const c = clock.u; c.time(7); c.sink(0); c.sign(0); c.ring(0, 0); c.hammer(0); c.snooze(0); c.puff(0); c.walk(0, 0); clock.k = 1; kb.k = 0.6; you.k = 0.8; you.u.pose(0, 0); kb.u.press(0, 0);
    },
    /** rabbits asleep, their backs to you: [[x, y, z, yaw, size], ...], measured from the piano's front edge. off(i) = [dx, dy, dz, roll] while one is thrown about */
    sleep(T, list = RAIL, off) { bun.visible = true; for (let i = 0; i < 8; i += 1) { const q = list[i]; if (!q) { bun.userData.off(i); continue; } const [x, y, z, yaw, s = 1] = q, o = off ? off(i) : null, b = Math.sin(T * 2 + i * 1.7), a = o || [0, 0, 0, 0]; bun.userData.put(i, HOME[0] + R.x + x + a[0], y + a[1], HOME[2] + z + a[2], { s, yaw, roll: a[3], ear: o && a[1] > 0.05 ? -0.4 : 1.15, stretch: o && a[1] > 0.05 ? 0.08 : -0.2 + 0.05 * b, floor: a[4] ?? y }); } bun.userData.done(); },
    alone() { u.unroll(0); shade.visible = false; for (let i = 0; i < 12; i += 1) u.grow(i, i === 7 ? 1 : 0); this.names(7, 0); },
    /** the print on key i, 0 to 1 */
    names(i, p) { const q = u.all[i].key.userData; q.word.visible = p > 0.02; q.word.material.opacity = p; if (p < 1) { q.ic.material.opacity *= p; q.lit.material.opacity *= p; q.ic.visible = q.ic.visible && p > 0.02; } },
    /** on key i, dx to the side and z back from the front edge, as a place in the world. Set the key's press first */
    on(i, dx = 0, z = -1.7, y = 0) { const s = u.spot(i, z); return [HOME[0] + R.x + s[0] + dx, s[1] + y, HOME[2] + s[2]]; },
    /** an actor's shadow lies on the key it stands on, not on the floor */
    ground(a, y) { a.s.position.y = y + 0.02; } };
  return { root, from: -1, to: CUE.button.GO + 0.3, views: [], update(T) { const { things: G, verdict: V, intro: I, keys: K } = CUE; root.visible = !((T > I.SLAM + 0.05 && T < K.IN - 0.1) || (T > G.IN + 0.6 && T < V.OUT - 0.1)); } };
}
/** the small wave of a key that goes down at t and comes back up after hold seconds */
export const tap = (T, t, hold = 0.22) => { const x = T - t; return x < -0.05 ? 0 : x < 0 ? (x + 0.05) / 0.05 : x < hold ? 1 : Math.max(0, 1 - (x - hold) / 0.18); };
export { PAL };
