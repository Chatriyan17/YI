// The host's own story. The coin jumps into one of its own reels, on a phone as tall as a door. People hear it and nod, then they look at the letters.
// Then the wish: the caption comes out of the phone, and under it there's an empty one for the same words in letters they can read.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, hop, shock, card, size, mat, text3, decal, rr } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const X = 80, Z = -82, PX = X - 0.35;
export function phone(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, COIN, DIVE, CROWD, SPEAK, CANT, CARD, WHAT, OUTCARD, SLOT, ABC, OUT } = CUE.phone;
  const ph = actor(add, O.phone({ none: P.SCREENS.none, telugu: P.SCREENS.telugu }, P.REEL), { k: 1, sh: 4.6 }), coin = add(O.coin()), csh = add(O.blob(2.6, 1.1, 0.4)), ring = add(shock(PAL.white)), waves = [0, 1, 2].flatMap((i) => [-1, 1].map((s) => { const m = new THREE.Mesh(new THREE.RingGeometry(0.94, 1, 40, 1, s > 0 ? -0.5 : Math.PI - 0.5, 1.0), new THREE.MeshBasicMaterial({ color: PAL.black, transparent: true, depthWrite: false })); m.userData = { i, s }; return add(m); }));
  const folk = [[-3.0, 1.6, 0.62], [-2.15, 2.8, 0.7], [2.4, 1.2, 0.6]], people = add(O.crowd(folk.length)), shades = folk.map(([, , k]) => add(O.blob(1.5 * k, 0.8 * k, 0.4))), you = actor(add, O.cursor(), { k: 0.66, sh: 1.3, deep: 0.55, dz: 0.05 }), marks = folk.map(() => add(text3("?", mat.brick(), { size: 0.56, depth: 0.2, bevel: 0.03 })));
  // the two captions: Telugu on black, and the one that doesn't exist yet
  const W = 5.5, H = 1.75, tel = add(card(W, H, 0.42, (x) => { x.fillStyle = PAL.black; x.fillRect(0, 0, W, H); P.telugu2(x, W / 2, 0.78, 1.42, 0.39, PAL.white); }, { fill: PAL.black, edge: 0.06, rim: 0.05, gap: 0.05, depth: 0.2 }));
  const slot = add(new THREE.Group()), hole = decal(W + 0.2, H + 0.2, (x) => { x.setLineDash([0.26, 0.17]); x.lineCap = "round"; x.lineWidth = 0.09; x.strokeStyle = PAL.black; rr(x, 0.1, 0.1, W, H, 0.42); x.fillStyle = "rgba(255,255,255,.5)"; x.fill(); x.stroke(); }, { ppu: 150 }), caret = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.95), mat.flat(PAL.black)); slot.add(hole, caret); caret.position.z = 0.03; caret.position.x = -W / 2 + 0.5;
  const keys = ["A", "B", "C"].map((t, i) => add(O.keycap(t, { w: 1.25, h: 1.25, d: 0.62, m: i === 1 ? mat.lav() : mat.white() })));
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[COIN, 0.5], ...ABC.map((t) => [t, 0.25])], quick: [[OUTCARD, OUTCARD + 0.3, 3]],
    views: [[IN + 0.42, { look: [X - 0.2, 2.75, Z], d: 35, yaw: 0.2, pitch: 0.06 }, E.io4], [CROWD, { look: [X - 0.35, 2.75, Z], d: 34, yaw: 0.05, pitch: 0.06 }, E.sine], [CANT - 0.25, { look: [X - 0.35, 2.7, Z], d: 33, yaw: -0.1, pitch: 0.07 }, E.sine], [CANT + 0.25, { look: [X - 0.35, 2.75, Z], d: 31, yaw: -0.04, pitch: 0.05 }, E.io3], [OUTCARD - 0.05, { look: [X - 0.3, 2.7, Z], d: 29.5, yaw: 0.04, pitch: 0.05 }, E.sine],
      [OUTCARD + 0.45, { look: [X - 0.35, 2.6, Z + 2], d: 30, yaw: 0.07, pitch: 0.06 }, E.io3], [OUT, { look: [X - 0.35, 2.55, Z + 2], d: 28.5, yaw: -0.08, pitch: 0.07 }, E.sine]],
    update(T) {
      const leave = 1 - seg(T, OUT - 0.24, OUT - 0.02, E.in2), go = seg(T, OUT - 0.1, OUT + 0.26, E.in3), off = -7 * go, sink = seg(T, OUTCARD + 0.02, OUTCARD + 0.4, E.in2), inside = T > DIVE;
      // the phone rises out of the floor; the coin lands in front of it and hops into the picture
      const up = E.back(1.2)(seg(T, IN + 0.1, IN + 0.5)), hum = jolt(T, DIVE + 0.3, 0.25) + 0.12 * Math.abs(Math.sin((T - SPEAK) * 6)) * seg(T, SPEAK, SPEAK + 0.1) * (1 - seg(T, CANT - 0.2, CANT)); ph.at(PX, mix(-6.2, 0, up) + hum + off - 8 * sink, Z).sway(T, -0.03, 1); ph.o.rotation.z *= 0.5; ph.u.show(T > CROWD + 0.1 ? "telugu" : "none");
      const land = O_drop(T, COIN), sc = { x: PX, y: 4.62 + hum + off, z: Z + 0.42 }, q = hop(T, DIVE, DIVE + 0.36, [PX - 0.2, 1.98 * 0.62, Z + 2.6], [sc.x, sc.y, sc.z], 1.1), k = mix(0.62, 0.42, seg(T, DIVE, DIVE + 0.36));
      coin.visible = T > COIN - 0.3; coin.scale.setScalar(k * (1 + 0.14 * Math.exp(-8 * Math.max(0, T - DIVE - 0.36)) * (T > DIVE + 0.36 ? Math.cos(22 * (T - DIVE - 0.36)) : 0))); const w = hop(T, OUTCARD + 0.05, OUTCARD + 0.45, [sc.x, 4.62, Z + 0.42], [X - 2.75, 1.98 * 0.36, Z + 4], 0.5); if (T > OUTCARD + 0.05) { coin.position.set(w.x, w.y + off, w.z); coin.scale.setScalar(0.36); } else coin.position.set(q.x, inside ? q.y : 1.98 * 0.62 + land, q.z); coin.rotation.set(0, Math.PI * 2 * seg(T, DIVE, DIVE + 0.36, E.io2) + 0.2 * Math.sin(T * 2.2), 0.09 * Math.sin(T * 5)); coin.userData.talk(T, 1); csh.position.set(PX - 0.2, 0.013, Z + 2.7); csh.visible = T < DIVE + 0.2 && coin.visible; ring.position.set(PX - 0.2, 0.02, Z + 2.6); ring.userData.run(T, COIN, { to: 4 });
      waves.forEach((m) => { const { i, s } = m.userData, on = seg(T, DIVE + 0.5, DIVE + 0.7) * (1 - seg(T, CANT, CANT + 0.2)), u = (T * 1.1 + i / 3) % 1; m.visible = on > 0; m.scale.setScalar(1.8 + 1.5 * u); m.position.set(PX + s * 0.1, 4.5 + off, Z + 0.1); m.material.opacity = 0.75 * on * Math.sin(Math.PI * u); });
      // everybody nods along; then they lean in to the letters, and shrug
      const nod = (i) => 0.42 * Math.abs(Math.sin((T - SPEAK) * 6.4 + i * 0.5)) * seg(T, SPEAK, SPEAK + 0.12) * (1 - seg(T, CANT - 0.1, CANT + 0.1)), shrug = seg(T, WHAT, WHAT + 0.2), apart = seg(T, OUTCARD - 0.05, OUTCARD + 0.35, E.in2);
      folk.forEach(([x, z, s], i) => { const p = pop(T, CROWD + 0.09 * i), y = nod(i) + jolt(T, WHAT + 0.06 * i, 0.35) - 6 * apart; people.userData.put(i, X + x, y, Z + z, s * p, (i < 2 ? -1 : 1) * 0.1 + 0.1 * Math.sin(T * 4 + i) + (i < 2 ? 0.28 : -0.28) * shrug); shades[i].position.set(X + x, 0.012, Z + z); shades[i].visible = p > 0.5 && apart < 0.05; }); people.userData.done(); people.visible = apart < 1;
      const yx = mix(1.45, 2.1, seg(T, OUTCARD - 0.05, OUTCARD + 0.35, E.io2)); you.show(T > CROWD + 0.1 && T < OUT - 0.1); you.at(X + yx, nod(5) + jolt(T, WHAT, 0.4) + (ABC.reduce((v, t) => v + jolt(T, t, 0.4, 0.26), 0)) + off, Z + 3.4, 0, 0.66 * pop(T, CROWD + 0.12)); you.u.pose(0, 0.08 * Math.sin(T * 5) + 0.24 * shrug); face(you.o, cam);
      marks.forEach((m, i) => { const f = folk[i]; size(m, pop(T, WHAT + 0.07 * i, OUTCARD - 0.2)); m.position.set(X + f[0], 1.62 * f[2] + 0.5 + 0.07 * Math.sin(T * 5 + i), Z + f[1]); m.rotation.y = 0.4 * Math.sin(T * 3 + i); });
      // the caption, out of the phone, and the empty one below it
      const o = seg(T, CARD, CARD + 0.3, E.back(1.4)), o2 = seg(T, OUTCARD, OUTCARD + 0.4, E.io2); tel.visible = T > CARD; tel.position.set(mix(PX, X - 0.4, o), mix(mix(0.95, 3.0, o), 3.8, o2) + 0.05 * Math.sin(T * 2.2) + off, mix(mix(Z + 0.3, Z + 1.5, o), Z + 3, o2)); tel.scale.setScalar(Math.max(0.01, mix(mix(0.45, 0.96, o), 0.9, o2) * leave)); tel.rotation.set(0, 0.05 * Math.sin(T * 1.5), 0.012 * Math.sin(T * 2));
      size(slot, 0.9 * pop(T, SLOT) * leave); slot.position.set(X - 0.4, 1.7 + 0.05 * Math.sin(T * 2.2 + 1) + off, Z + 3); caret.visible = T < ABC[0] && Math.sin(T * 9) > 0;
      keys.forEach((c, i) => { const t = ABC[i], d = O_drop(T, t, 5, 0.22); c.visible = T > t - 0.22 && leave > 0.02; c.scale.setScalar(Math.max(0.01, leave)); c.position.set(X - 0.4 + (i - 1) * 1.45, 1.7 + d + 0.05 * Math.sin(T * 2.2 + 1) + off, Z + 3.4); c.rotation.z = [0.07, -0.05, 0.06][i] + 0.03 * Math.sin(T * 3 + i); });
    },
  };
}
/** height of something that falls and lands at t */
const O_drop = (T, t, h = 7, fall = 0.28) => (T < t ? h * (1 - Math.min(1, Math.max(0, (T - t + fall) / fall)) ** 2) : jolt(T, t, 0.45, 0.3));
