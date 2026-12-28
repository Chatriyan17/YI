// The hook: a typing machine as big as a house over an empty depth. Its arm slams the answer onto a road of paper, piece by piece, and the paper
// ends in the air. Old Computer keeps its own work under a cloth.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, jumps, shock, burst, size, clamp, mat, mesh, rbox, hash } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const A = [0, 0, -82], { ION, LOOK, CRUMB, TURN, SOUP, PC, PEEK, SHUT, STOP } = CUE.hook, END = CUE.intro.SLAM, R = Math.PI * 2;
const CL = [[-9, -30, 26, 15], [6, -24, 20, 18], [-3, -34, 30, 26], [13, -13, -4, 14], [-14, -11, -6, 14], [5, -40, 34, 14]];
/** the first picture is the cover: the arm hangs over the paper with the second piece, then it slams */
const wind = (T) => 0.8 + 0.012 * Math.sin(T * 14) - 0.08 * seg(T, ION - 0.3, ION - 0.12, E.io2) + 0.28 * seg(T, ION - 0.12, ION, E.in2);
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); root.position.set(...A); const add = (o) => (root.add(o), o), bare = (a) => { root.remove(a.s); return a; }, HB = 1.4;
  const m = add(P.machine()), base = add(P.pillar(5.4, 2.6, mat.solid("#E3CDB4"))), road = add(P.paper(6.0)), on = add(P.piece("On", HB)), ion = add(P.piece("ion", HB)), soup = add(P.piece("soup", HB)), hot = add(P.steam(10, 2.6));
  m.position.z = -1.6; base.position.set(0, -0.45, -1.6 - P.MD / 2);
  const X0 = -2.35, xo = X0 + on.userData.w / 2, xi = X0 + on.userData.w + 0.14 + ion.userData.w / 2, xs = X0 + 0.15 + soup.userData.w / 2, Z0 = 1.0, Z1 = 4.5, M = -1.6, hits = [[ION, [xi, HB, Z0 - M]], [SOUP, [xs, HB, Z1 - M]]];
  const gpt = bare(actor(add, O.chatgpt(), { k: 0.5 })), kb = bare(actor(add, O.keyboard(), { k: 0.42 })), you = bare(actor(add, O.cursor(), { k: 0.8 })), sh = [on, ion, soup].map((b) => add(P.shade(b.userData.w * 1.5, 1.9, 0.42))), sk = add(P.shade(2.7, 1.1)), sy = add(P.shade(1.4, 0.8));
  const ring = add(shock("#CBB9E0")), ring2 = add(shock("#CBB9E0")), crumbs = [0, 1, 2].map((i) => add(mesh(rbox(0.55 - 0.12 * i, 0.08, 0.42 - 0.08 * i, 0.02, 1), mat.flat(PAL.white))));
  const clouds = CL.map(([x, y, z, w]) => { const c = add(P.mist(w, w * 0.42, 0.6)); c.position.set(x, y, z); return c; });
  // the depth: faint frames, one below the other, so the eye falls with the crumb
  const shaft = [5, 11, 19, 30, 45, 66].map((y, i) => { const w = 13, g = new THREE.BufferGeometry(); const l = add(new THREE.Group()), c = mat.flat(new THREE.Color("#C9A981").lerp(new THREE.Color(PAL.bg), i / 7), { fog: false }); [[0, w], [w, 0], [0, -w], [-w, 0]].forEach(([x, z]) => l.add(mesh(new THREE.BoxGeometry(x ? 0.16 : 2 * w + 0.16, 0.04, x ? 2 * w : 0.16), c, P.at(x, 0, z)))); l.position.set(0, -y, 9); return l; });
  // Old Computer's own pillar, and the thing under the cloth
  const PX = 11.2, PZ = 2.4, col = add(P.pillar(5.6, 3.6)), pc = bare(actor(add, O.computer({ no: ["NOT YET."], busy: ["WORKING", "..."] }), { k: 0.66 })), cl = add(P.cloth(2.3, 1.75, 1.9)), sheet = add(mesh(rbox(1.5, 1.2, 1.0, 0.06, 3), mat.lav()));
  return { root, from: -1, to: END, shakes: [[ION, 0.5], [SOUP, 0.6], [PC + 0.3, 0.45], [SHUT, 0.35]], quick: [[ION - 0.3, ION + 0.04, 3], [SOUP - 0.3, SOUP + 0.04, 3]],
    views: [[0, { look: [A[0] - 0.1, 2.15, A[2] + 1], d: 40, yaw: -0.2, pitch: 0.4 }], [LOOK - 0.1, { look: [A[0] - 0.1, 2.45, A[2] + 1], d: 39.5, yaw: -0.08, pitch: 0.4 }, E.sine], [CRUMB - 0.02, { look: [A[0], -0.6, A[2] + 5.4], d: 24, yaw: Math.PI, pitch: 0.92 }, E.io3], [TURN - 0.02, { look: [A[0], -0.9, A[2] + 5.7], d: 21, yaw: Math.PI + 0.06, pitch: 0.98 }, E.sine],
      // once all the way round: the camera never has to unwind (the doors shut before the next set)
      [TURN + 0.75, { look: [A[0] - 0.1, 2.9, A[2] + 2], d: 44.5, yaw: R + 0.12, pitch: 0.46 }, E.io3], [PC - 0.12, { look: [A[0] - 0.1, 3.1, A[2] + 2.4], d: 44, yaw: R + 0.02, pitch: 0.47 }, E.sine], [PC + 0.42, { look: [A[0] + PX - 0.3, 0.9, A[2] + PZ], d: 31, yaw: R + 0.14, pitch: 0.24 }, E.io4], [STOP, { look: [A[0] + PX - 0.3, 0.9, A[2] + PZ], d: 29.5, yaw: R + 0.02, pitch: 0.25 }, E.sine], [STOP + 0.12, { look: [A[0] + PX - 0.3, 1.0, A[2] + PZ], d: 26, yaw: R + 0.02, pitch: 0.25, roll: 0.03 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03); scene.userData.grid.visible = false; // nothing below: no floor
      const edge = mix(4.1, 7.3, seg(T, SOUP - 0.34, SOUP - 0.04, E.back(1.1))); road.position.z = M; road.userData.set(edge - M);
      m.userData.press(T, [ION, SOUP]); m.userData.slam(T, hits, T < 1 ? ION + 0.5 : 0.34, 0.3, T < 1 ? wind : undefined); on.position.set(xo, jolt(T, ION, 0.12), Z0); P.carried(T, ion, m, hits[0], ION + 0.5, wind); P.carried(T, soup, m, hits[1]); [ion, soup].forEach((b) => { b.position.z += M; }); on.scale.setScalar(1); ion.position.y += jolt(T, SOUP, 0.12);
      sh.forEach((s, i) => { const x = [xo, xi, xs][i], t = [-1, ION, SOUP][i]; s.position.set(x, 0.014, [Z0, Z0, Z1][i] + 0.35); s.material.opacity = 0.42 * seg(T, t - 0.2, t, E.in2); });
      ring.position.set(xi, 0.03, Z0); ring.userData.run(T, ION, { from: 1, to: 3.6 }); ring2.position.set(xs, 0.03, Z1); ring2.userData.run(T, SOUP, { from: 1.2, to: 3.4 }); hot.position.set(xs, HB + 0.1, Z1 + 0.2); hot.userData.run(T, T > SOUP ? 1 : 0); 
      // ChatGPT on the roof runs the show, Keyboard drums, you look
      gpt.at(-1.35, P.MH + 0.02 + jolt(T, ION, 0.5) + jolt(T, LOOK, 0.4) + jolt(T, SOUP, 0.6), M - 1.25); gpt.o.rotation.set(-0.22, 0.08 + 0.1 * Math.sin(T * 1.7), 0.04 * Math.sin(T * 2.6)); gpt.u.talk(T, 1); gpt.u.turn(T, [ION, LOOK, SOUP]);
      const kj = jolt(T, 0.2, 0.3) + jolt(T, 0.95, 0.35) + jolt(T, 1.45, 0.3) + jolt(T, TURN + 0.2, 0.5) + jolt(T, SOUP, 0.5), kx = mix(1.55, 1.95, seg(T, SOUP - 0.3, SOUP)); kb.at(kx, 0.02 + kj, 3.05 + 0.4 * seg(T, SOUP - 0.3, SOUP)); kb.o.rotation.set(-0.16, mix(-0.3, 0.25, seg(T, LOOK, LOOK + 0.3)) + 0.05 * Math.sin(T * 3), 0.04 * Math.sin(T * 5)); kb.u.talk(T, 1); if (T < LOOK - 0.2) kb.u.press(T, 1); sk.position.set(kx, 0.013, kb.o.position.z + 0.1); sk.userData.lift(kj);
      const hop = jumps(T, [[0, [-2.2, 0, 3.2]], [ION + 0.24, [-2.4, 0, 3.4], 0.5], [1.5, [-1.9, 0, 3.4], 0.3], [LOOK + 0.22, [-1.0, 0, 3.5], 0.7], [LOOK + 0.55, [-0.1, 0, 3.72], 0.7], [SOUP + 0.22, [1.35, 0, 5.4], 1.5], [PC + 0.12, [1.8, 0, 5.4], 0.6], [PC + 0.62, [PX - 1.5, 0, PZ + 1.35], 2.0], [SHUT + 0.3, [PX - 2.25, 0, PZ + 1.4], 0.8]], 0.32), peer = seg(T, LOOK + 0.55, LOOK + 0.85) * (1 - seg(T, TURN, TURN + 0.2)), peek = seg(T, PEEK, PEEK + 0.2, E.out2) * (1 - seg(T, SHUT - 0.1, SHUT, E.in3));
      you.at(hop.x, hop.y + 0.03, hop.z, hop.s); face(you.o, cam); you.u.pose(0, 0.07 * Math.sin(T * 5) - 0.42 * peer * (1 + 0.16 * Math.sin(T * 9)) - 0.25 * peek); sy.position.set(hop.x, 0.015, hop.z + 0.05); sy.userData.lift(hop.y); if (hop.x > 3.2 && hop.x < PX - 2.9) sy.material.opacity = 0;
      crumbs.forEach((c, i) => { const t = CRUMB + 0.09 * i, x = T - t; c.visible = x > -0.4 && T < TURN + 0.5; const f = Math.max(0, x); c.position.set(-1.15 - 0.5 * i - 0.5 * f, 0.03 - 5 * f * f, 4.0 + 0.25 * i + 1.2 * f); c.rotation.set(f * 5, f * 3 + i, f * 4); });
      shaft.forEach((l) => { l.visible = T > LOOK - 0.1 && T < TURN + 0.45; });
      clouds.forEach((c, i) => { face(c, cam); c.position.x = CL[i][0] + 0.5 * T * (i % 2 ? -0.4 : 0.4); });
      // the cloth: nobody looks before it's finished
      const up = E.back(1.2)(seg(T, PC - 0.1, PC + 0.3)); show([col, pc.o, cl, sheet], T > PC - 0.12); const py = -9 * (1 - up); col.position.set(PX, py, PZ); pc.at(PX - 0.95, py + jolt(T, SHUT, 0.45), PZ - 0.5); pc.o.rotation.set(0, 0.12 + 0.35 * peek, 0.03 * Math.sin(T * 2.4)); pc.u.show(T > PEEK ? "no" : "busy"); pc.u.talk(T, 1);
      cl.position.set(PX + 1.25 + 1.15, py + 0.01, PZ + 0.55); cl.geometry.boundingBox || cl.geometry.translate(-1.15, 0, 0) && cl.geometry.computeBoundingBox(); cl.rotation.z = -0.62 * peek - 0.05 * Math.exp(-7 * Math.max(0, T - SHUT)) * Math.sin(26 * Math.max(0, T - SHUT)) * (T > SHUT); cl.scale.y = 1 + 0.02 * Math.sin(T * 6); sheet.position.set(PX + 1.25, py + 0.62, PZ + 0.5);
    },
  };
}
const show = (o, v) => o.forEach((q) => { q.visible = v; });
