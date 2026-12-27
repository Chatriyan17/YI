// PowerPoint has changed sides. A line on the floor, black here and lavender there, and a block that says COPILOT (the word, not its logo).
// Then "Traitor.", half a second of nothing, and Old Computer turns its screen away.
import { THREE, PAL, E, seg, mix, actor, face, jolt, shock, burst, mesh, mat } from "./lib.js";
import * as O from "./objects.js";
import { shout } from "./props.js";
import { CUE } from "./script.js";

const X = 214, Z = -82;
export function traitor(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, HOP, BLOCK, TRAITOR, AWAY, OUT } = CUE.traitor;
  const half = (x, c) => { const m = add(mesh(new THREE.BoxGeometry(4.2, 0.12, 5.4), mat.solid(c), { x: X + x, y: 0, z: Z + 0.4 })); return m; }, L = half(-2.1, "#1D191E"), R = half(2.1, "#A083C2"), H = 0.06;
  const pc = actor(add, O.computer({ hey: shout("!"), dots: shout("..."), traitor: shout("TRAITOR") }), { k: 0.72, sh: 3 }), p = actor(add, O.powerpoint(), { k: 0.44, sh: 2.2 }), block = actor(add, O.plank("COPILOT", { w: 2.9, h: 1.05, d: 1.7, m: mat.white(), ink: PAL.black }), { k: 1, sh: 3.6 }), you = actor(add, O.cursor(), { k: 0.7, sh: 1.2, deep: 0.55, dz: 0.05 }), s1 = add(shock(PAL.white)), b1 = add(burst(22, 51, { size: 0.15, speed: 7, up: 3, colors: [PAL.white, PAL.lav] }));
  return { root, from: IN - 0.1, to: OUT + 0.35, shakes: [[BLOCK, 0.6]], quick: [[BLOCK - 0.2, BLOCK + 0.05, 4]],
    views: [[IN + 0.42, { look: [X + 0.25, 2.3, Z], d: 33, yaw: 0.16, pitch: 0.12 }, E.io4], [TRAITOR - 0.12, { look: [X + 0.3, 2.3, Z], d: 32, yaw: 0.0, pitch: 0.11 }, E.sine], [TRAITOR + 0.12, { look: [X - 0.1, 2.25, Z], d: 29.5, yaw: -0.08, pitch: 0.09 }, E.out3], [AWAY, { look: [X - 0.1, 2.25, Z], d: 29, yaw: -0.08, pitch: 0.09 }, E.sine], [OUT, { look: [X - 0.1, 2.25, Z], d: 29, yaw: -0.04, pitch: 0.1 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.3, OUT - 0.02, E.in3), dn = -8 * go; L.position.y = R.position.y = dn;
      const big = 1.05 + H; block.show(T > BLOCK - 0.28); block.drop(T, BLOCK, [X + 1.62, H, Z], 7, { bounce: 0.1 }); block.o.position.y += dn;
      p.walk(T, [[IN, [X + 0.1, H, Z + 1.0]], [HOP + 0.05, [X + 0.95, H, Z + 1.7], 0.9], [BLOCK + 0.42, [X + 1.62, big, Z], 1.5]]); p.o.position.y += dn + 0.3 * Math.abs(Math.sin((T - BLOCK) * 6)) * seg(T, BLOCK + 0.5, BLOCK + 0.6) * (1 - seg(T, TRAITOR - 0.15, TRAITOR - 0.05)); p.sway(T, -0.1, 1); if (T > TRAITOR) p.o.rotation.z = 0.06 * seg(T, TRAITOR, TRAITOR + 0.15); p.u.talk(T, 1);
      // it looks over, says one word, and turns away
      const a = seg(T, AWAY, AWAY + 0.62, E.io3); pc.at(X - 1.95, H + jolt(T, BLOCK, 0.35) + dn, Z + 0.1); pc.o.rotation.set(0, mix(T < TRAITOR ? 0.42 * seg(T, HOP, HOP + 0.2) + 0.03 * Math.sin(T * 2) : 0.42, -2.7, a), T < TRAITOR ? 0.03 * Math.sin(T * 2.6) : 0); pc.u.show(T < BLOCK ? "hey" : T < TRAITOR ? "dots" : "traitor"); pc.u.talk(T, 1);
      you.walk(T, [[IN, [X - 1.2, H, Z + 2.5]], [BLOCK + 0.3, [X - 0.42, H, Z + 2.4], 0.7], [AWAY + 0.45, [X - 0.3, H, Z + 2.3], 0.6]]); you.o.position.y += dn; you.u.pose(0, T > TRAITOR && T < AWAY ? 0.12 : 0.09 * Math.sin(T * 5)); face(you.o, cam); [pc, p, you].forEach((q) => { q.s.position.y = 0.075; if (go > 0.2) q.s.visible = false; }); if (T > BLOCK + 0.05) p.s.visible = false;
      s1.position.set(X + 1.62, 0.09, Z); s1.userData.run(T, BLOCK, { from: 1.2, to: 5 }); b1.userData.run(T, BLOCK, [X + 1.62, 0.3, Z + 0.8]);
    },
  };
}
