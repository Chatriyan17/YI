// Nobody wins: the step throws Swiggy off, the score cards only shiver. Dinner wins: the biryani lands on the first step and the cup lands on it.
import { THREE, PAL, E, seg, mix, actor, face, jolt, drop, hop, shock, burst, mat, mesh, group, rbox, decal, print, ring as wobble } from "./lib.js";
import * as O from "./objects.js";
import * as R from "./props.js";
import { CUE, at } from "./script.js";

const B = [140, 0, -82];
const block = (n, w, h, d, m, ink) => { const g = group(mesh(rbox(w, h, d, 0.12, 4), m, { x: 0, y: h / 2, z: 0 })), k = Math.min(0.62, h * 0.62), f = decal(1, h - 0.04, (x, a, b) => print(x, String(n), a / 2, b / 2 + k / 2, k, { set: "head", color: ink }), { ppu: 220 }); f.position.set(n === 1 ? -0.42 : 0, h / 2, d / 2 + 0.012); g.add(f); return g; };
export function dinner(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, NOBODY, FLIP, CUP, ASK, CLAP, OUT } = CUE.verdict, X = B[0], Z = B[2], C = X - 0.6, H1 = 1.15;
  const board = actor(add, O.scoreboard([1, 4], [1, 4], { legs: 3.1 }), { k: 0.78, sh: 5.6, deep: 0.3 }), one = add(block(1, 3.3, H1, 2.3, mat.black(), PAL.white)), two = add(block("", 1.7, 0.72, 2.1, mat.white(), PAL.black)), three = add(block("", 1.7, 0.5, 2.1, mat.white(), PAL.black)), dish = add(R.biryani()), cup = add(O.trophy());
  const s = actor(add, O.swiggy(), { k: 0.48, sh: 1.8 }), pin = actor(add, O.pin(), { k: 0.44, sh: 1.4 }), g = actor(add, O.gamma(), { k: 0.38, sh: 1.6 }), kb = actor(add, O.keyboard(), { k: 0.36, sh: 1.9 }), you = actor(add, O.cursor(), { k: 0.62, sh: 1.1, deep: 0.5 });
  const ring = add(shock(PAL.white)), party = add(burst(44, 31, { size: 0.19, speed: 10, up: 5, life: 1.2, colors: [PAL.white, PAL.black, PAL.lav, PAL.brick] }));
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[FLIP, 0.8], [CUP, 0.4]], quick: [[FLIP - 0.14, FLIP + 0.05, 4]],
    views: [[IN + 0.42, { look: [C, 2.75, Z], d: 38, yaw: 0.14, pitch: 0.07 }, E.io4], [FLIP - 0.1, { look: [C, 2.75, Z], d: 36.5, yaw: 0.04, pitch: 0.08 }, E.sine], [CUP + 0.5, { look: [C, 2.75, Z], d: 35.5, yaw: -0.05, pitch: 0.08 }, E.sine], [CUP + 0.95, { look: [C - 1.0, 2.5, Z], d: 27.5, yaw: -0.16, pitch: 0.08 }, E.io3], [CLAP - 0.1, { look: [C - 0.95, 2.5, Z], d: 26, yaw: -0.12, pitch: 0.09 }, E.sine], [CLAP + 0.3, { look: [C, 2.65, Z], d: 34, yaw: 0.02, pitch: 0.09 }, E.io3], [OUT, { look: [C, 2.65, Z], d: 33, yaw: 0.06, pitch: 0.09 }, E.sine]],
    update(T) {
      const go = 8 * seg(T, OUT - 0.08, OUT + 0.19, E.in3), clap = (i) => 0.3 * Math.abs(Math.sin((T - CLAP) * 9 + i * 1.1)) * seg(T, CLAP, CLAP + 0.08), bump = jolt(T, FLIP, 0.5), buck = T > NOBODY - 0.12 ? 0.22 * Math.exp(-6 * Math.max(0, T - NOBODY)) * Math.max(0, Math.cos((T - NOBODY) * 13)) * seg(T, NOBODY - 0.12, NOBODY) : 0;
      const fall = seg(T, FLIP + 0.02, FLIP + 0.5, E.in2); board.at(C, -go, Z - 2.5).show(fall < 1); board.o.rotation.set(-1.6 * fall, 0.03 * Math.sin(T * 1.7), 0); board.o.userData.flip(T, NOBODY); // the biryani lands so hard that the scoreboard falls over
      one.position.set(C, -go + buck, Z); two.position.set(C - 2.42, -go, Z - 0.1); three.position.set(C + 2.42, -go, Z - 0.1);
      // the star: falls onto the first step, and the cup falls onto it
      const d = drop(T, FLIP, 8, { fall: 0.3, bounce: 0.18 }), hat = drop(T, CUP, 7, { fall: 0.28, bounce: 0.1 }), dip = T > CUP ? -0.1 * Math.exp(-8 * (T - CUP)) * Math.cos(20 * (T - CUP)) : 0, sq = d.s * 0.7 + dip, proud = 1 + 0.02 * Math.sin(T * 5); dish.visible = T > FLIP - 0.3; dish.position.set(C, H1 + d.y - go, Z + 0.1); dish.scale.set(0.86 * (1 - 0.45 * sq), 0.86 * (1 + sq) * proud, 0.86 * (1 - 0.45 * sq)); dish.rotation.y = 0.12 * Math.sin(T * 1.4); dish.userData.wobble(wobble(T, FLIP, 0.13, 3, 5) + wobble(T, ASK + 0.42, 0.05, 3, 6)); dish.userData.steam(T, T > FLIP ? 1 : 0);
      cup.visible = T > CUP - 0.28; cup.position.set(C + 0.12, H1 + 0.86 * 1.84 * (1 + sq) + hat.y - go, Z + 0.15); cup.scale.set(0.4, 0.4 * (1 + 0.6 * hat.s), 0.4); cup.rotation.set(0, 0.1 * Math.sin(T * 1.4), 0.05 * Math.sin(T * 2.4) - 0.07);
      ring.position.set(C, H1 + 0.04 - go, Z); ring.userData.run(T, FLIP, { from: 1, to: 6 }); party.userData.run(T, CUP + 0.02, [C, 3.2, Z + 0.6]);
      // the four who thought it was about them. Swiggy is already up there
      const turn = seg(T, ASK + 0.38, ASK + 0.62, E.back(1.6)) * (1 - seg(T, CLAP, CLAP + 0.2)), sulk = seg(T, FLIP + 0.1, FLIP + 0.5, E.io2) * (1 - 0.6 * seg(T, CLAP, CLAP + 0.2));
      s.hop(T, NOBODY - 0.04, NOBODY + 0.46, [C - 0.1, H1, Z + 0.3], [C - 3.3, 0, Z + 1.9], 0.9); s.o.position.y += bump + clap(0) - go + (T < NOBODY - 0.04 ? 0.22 * Math.abs(Math.sin(T * 7)) : 0); s.o.rotation.set(0, 0.1 + 0.62 * turn + 0.08 * Math.sin(T * 1.7), 0.04 * Math.sin(T * 3) - 0.2 * turn - 0.05 * sulk + 4 * 0.12 * seg(T, NOBODY, NOBODY + 0.2) * (1 - seg(T, NOBODY + 0.25, NOBODY + 0.46))); s.u.talk(T, 1); s.show(true);
      pin.at(C - 1.95, bump + clap(1) - go, Z + 1.75).show(true); pin.sway(T, 0.2, 2); pin.o.rotation.z -= 0.07 * sulk; pin.u.talk(T, 1);
      g.at(C + 1.72, 0.78 + 0.06 * Math.sin(T * 2.6) + clap(2) - go, Z + 1.3).show(true); g.sway(T, -0.2, 3); g.u.float(T); g.o.rotation.z += 0.07 * sulk;
      kb.at(C + 1.72, bump * 0.7 + clap(3) - go, Z + 2.0).show(true); kb.sway(T, -0.2, 1); kb.u.press(T, seg(T, CLAP, CLAP + 0.1));
      const joy = 0.45 * Math.abs(Math.sin((T - FLIP) * 6.5)) * seg(T, FLIP, FLIP + 0.08) * (1 - seg(T, FLIP + 1.4, FLIP + 1.7)); you.at(C + 0.42, joy + clap(4) - go, Z + 2.0).show(true); you.u.pose(0, 0.1 * Math.sin(T * 5)); face(you.o, cam);
    },
  };
}
