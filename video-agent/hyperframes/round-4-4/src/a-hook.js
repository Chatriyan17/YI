// Night in the museum of everything that already existed. Old Computer is the guard. Gamma and ChatGPT bring what they made, and each time a lamp goes on
// over the same thing, already in a glass case. Then the camera flies down the hall to the one stand that is empty.
import { THREE, PAL, E, seg, mix, actor, face, jolt, shock, burst } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const Z = -82, FAR = -134; // the front of the hall, and where the empty stand waits
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { GO, CLOTH, LIGHT, P: PP, WALK, CART, LIGHT2, S, TAP, FLY, DOWN, STAND, STOP } = CUE.hook, END = CUE.intro.SLAM;
  const museum = add(P.hall({ z0: 2, n: 9, half: 9.4 })); museum.position.z = Z;
  const pc = actor(add, P.guard({ ask: ["NAME ONE", "THING_"], old: ["SEEN IT."], hm: ["AND ?"] }), { k: 0.86, sh: 4 }), gam = actor(add, O.gamma(), { k: 0.56, sh: 2.8 }), ppt = actor(add, O.powerpoint(), { k: 0.58, sh: 2.9 }), gpt = actor(add, O.chatgpt(), { k: 0.58, sh: 2.7 }), swi = actor(add, O.swiggy(), { k: 0.56, sh: 2.2 }), you = actor(add, O.cursor(), { k: 0.6, sh: 1.2, deep: 0.55, dz: 0.05 });
  // Gamma's presentation on wheels, under a cloth; and the same one, in its case since 1987
  const mine = actor(add, deckCart("plain"), { k: 0.84, sh: 2.9 }), cover = add(P.cloth(2.7, 2.62, 0.9)), old = O.slide("title", { w: 2.5, thin: 0.8 }); old.position.y = 1.02; const one = add(P.glassCase(old, ["SINCE 1987"], { w: 3.3, h: 2.3, d: 1.7, foot: 2.7 })); one.position.set(-3.1, 0, Z - 5.6);
  const cart = actor(add, P.trolley(), { k: 0.86, sh: 3.4 }), little = P.shop(); little.scale.setScalar(0.98); const two = add(P.glassCase(little, ["LONG BEFORE AI"], { w: 3.1, h: 2.5, d: 1.7, foot: 2.7 })); two.position.set(5.0, 0, Z - 5.6);
  const lonely = add(P.stand(["IMPOSSIBLE", "BEFORE AI"], { w: 3.7, h: 3.1, k: 0.42, ph: 1.3, ropes: true })), beam = add(P.spot(12, 3.1, { o: 0.75, floor: 0.7, r: 0.5 })), air = add(P.specks(70, 2.7, 7.5)); [lonely, beam, air].forEach((o) => { o.position.x = 0; o.position.z = FAR; });
  const lamp = add(P.spot(12, 4.6, { o: 0.34, floor: 0.5 })), ring = add(shock(PAL.white)) , ring2 = add(shock(PAL.white)), puff = add(burst(18, 4, { size: 0.12, speed: 5, up: 3, colors: [PAL.white, PAL.lav] }));
  return { root, from: -1, to: END, shakes: [[PP, 0.6], [CART, 0.35], [S, 0.4]], quick: [[CLOTH, CLOTH + 0.4, 3], [PP - 0.12, PP + 0.05, 4]],
    views: [[0, { look: [-2.55, 2.45, Z], d: 29, yaw: 0.1, pitch: 0.06 }], [GO, { look: [-2.5, 2.5, Z], d: 27.5, yaw: 0.04, pitch: 0.06 }, E.sine], [GO + 0.55, { look: [-2.35, 2.55, Z - 1], d: 29, yaw: -0.05, pitch: 0.07 }, E.io3], [WALK, { look: [-2.5, 2.5, Z - 1.5], d: 27, yaw: -0.09, pitch: 0.07 }, E.sine],
      [WALK + 0.55, { look: [4.4, 2.55, Z - 1], d: 29.5, yaw: 0.07, pitch: 0.07 }, E.io3], [FLY, { look: [4.5, 2.55, Z - 1.5], d: 28, yaw: 0.02, pitch: 0.07 }, E.sine], [FLY + 0.55, { look: [0, 2.7, Z - 14], d: 27, yaw: 0, pitch: 0.04 }, E.io3], [DOWN, { look: [0, 2.7, Z - 16], d: 27, yaw: 0, pitch: 0.04 }, E.sine], [STAND + 0.1, { look: [0, 2.55, FAR], d: 26.5, yaw: 0, pitch: 0.05 }, E.io2], [STOP + 0.1, { look: [0, 2.5, FAR], d: 24, yaw: 0.05, pitch: 0.05 }, E.sine], [STOP + 0.25, { look: [0, 2.4, FAR], d: 21.5, yaw: 0.05, pitch: 0.06, roll: 0.025 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03); // "Stop.": everybody freezes
      // the guard: asks, steps aside so that the case shows, and waits further down the hall
      const w = [[0, [-4.3, 0, Z]], [GO + 0.5, [-6.6, 0, Z - 1.6], 0.8], [FLY + 0.25, [-1.55, 0, Z - 17], 1.6]]; pc.walk(T, w, 0.42).sway(T, T < GO ? 0.16 : T < FLY ? 0.45 : 0.18); pc.u.talk(T, 1); pc.u.keys2(T, T < GO ? 0.32 : 0.2); pc.u.show(T < GO ? "ask" : T < FLY ? "old" : "hm");
      lamp.position.set(mix(-2.4, 3.6, seg(T, WALK, WALK + 0.5, E.io3)), 0, Z); lamp.userData.on(1 - 0.75 * seg(T, FLY, FLY + 0.5));
      // Gamma rolls its secret in
      const away = 3.6 * seg(T, FLY, FLY + 0.5, E.io2); one.position.x = -3.1 - away; two.position.x = 5.0 + away; const roll = mix(0.9, -0.35, seg(T, -0.6, 1.0, E.out3)), gx = 0.5 + roll * 0.5 - 2.6 * away; gam.at(gx, 0.5 * Math.abs(Math.sin((T - CLOTH) * 6)) * seg(T, CLOTH, CLOTH + 0.1) * (1 - seg(T, LIGHT - 0.2, LIGHT)) + 0.1, Z - 0.6, 0).sway(T, -0.22 + 0.35 * seg(T, LIGHT, LIGHT + 0.3), 1); gam.o.rotation.z += -0.16 * seg(T, PP, PP + 0.15); gam.u.talk(T, 1); gam.u.float(T);
      const mx = -1.5 + roll * 0.5; mine.at(mx, jolt(T, PP, 0.25), Z + 1.6); mine.o.rotation.y = 0.08; mine.u.roll(roll * 0.5); cover.position.set(mx, 0, Z + 1.6); cover.scale.setScalar(0.84); cover.userData.shape(seg(T, CLOTH, CLOTH + 0.75), T); puff.userData.run(T, CLOTH + 0.05, [mx, 2.2, Z + 2]); mine.show(T < FLY + 0.12); gam.show(T < FLY + 0.35);
      // the lamp over the first case, and PowerPoint next to it
      one.userData.light(seg(T, LIGHT, LIGHT + 0.12)); ppt.drop(T, PP, [-4.35, 0, Z - 1.2]).sway(T, 0.2, 2).u.talk(T, 1); ring.position.set(-4.35, 0.02, Z - 1.2); ring.userData.run(T, PP, { to: 4.5 });
      // ChatGPT and the groceries
      const c = seg(T, WALK - 0.1, CART + 0.05, E.out3), cx = mix(11, 4.6, c); cart.at(cx, jolt(T, S, 0.22), Z + 1.5); cart.u.roll(cx); cart.u.food.position.y = 0.99 + jolt(T, CART, 0.5, 0.4); gpt.at(mix(8.4, 2.1, c), 0.35 * Math.abs(Math.sin((T - CART) * 7)) * seg(T, CART, CART + 0.1) * (1 - seg(T, CART + 0.5, CART + 0.8)), Z + 0.3).sway(T, 0.15, 3); gpt.u.talk(T, 1); gpt.u.turn(T, [CART + 0.1]); gpt.o.rotation.z += 0.17 * seg(T, TAP, TAP + 0.3); [gpt, cart].forEach((a) => a.show(T > WALK - 0.15 && T < FLY + 0.35));
      two.userData.light(seg(T, LIGHT2, LIGHT2 + 0.12)); const tap = [0, 0.16].reduce((v, d) => v + jolt(T, TAP - 0.12 + d, 0.35, 0.16), 0); swi.hop(T, S - 0.4, S, [11, 0, Z - 1.6], [6.9, 0, Z - 1.8], 1.7).sway(T, -0.35, 4); swi.o.position.x -= tap; swi.o.rotation.z += 0.3 * tap; swi.u.talk(T, 1); swi.show(T > S - 0.42); ring2.position.set(6.9, 0.02, Z - 1.8); ring2.userData.run(T, S, { to: 4 });
      // the one that's empty
      beam.userData.on(0.55 + 0.45 * seg(T, STAND - 0.05, STAND + 0.25)); air.userData.run(T);
      // you: look at everything, then run down the hall
      const topDeck = 1.96, topGpt = 2.05; // you sit on the covered deck, fly up with the cloth, and later ride on ChatGPT
      if (T < WALK + 0.05) you.at(mx + 0.25, topDeck + 2.6 * Math.max(0, Math.sin(Math.PI * seg(T, CLOTH, CLOTH + 0.75))) + jolt(T, PP, 0.5), Z + 1.7); else if (T < FLY + 0.05) you.hop(T, WALK + 0.05, CART + 0.05, [mx + 0.25, topDeck, Z + 1.7], [gpt.o.position.x, topGpt + gpt.o.position.y, Z + 0.3], 1.2); else if (T < STAND - 0.6) you.hop(T, FLY + 0.05, FLY + 0.55, [2.1, topGpt, Z + 0.3], [1.35, 0, Z - 15], 1.0); else you.hop(T, STAND - 0.5, STAND, [3.2, 0, FAR + 8], [1.95, 0, FAR + 2.3], 1.2); you.u.pose(0, 0.09 * Math.sin(T * 5)); face(you.o, cam);
    },
  };
}
/** a slide on wheels */
function deckCart(theme) {
  const w = 2.6, s = O.slide("title", { w, theme }), h = (w * 9) / 16, b = O.slide("chart", { w: w * 0.96, theme }), base = new THREE.Mesh(P_BOX, BLACK); base.scale.set(w * 0.96, 0.18, 0.86); base.position.y = 0.42; const g = new THREE.Group(), wh = [-1, 1].flatMap((x) => [-1, 1].map((z) => { const m = new THREE.Mesh(WHEEL, BLACK); m.position.set(x * w * 0.36, 0.2, z * 0.32); g.add(m); const k = new THREE.Mesh(P_BOX, WHITE); k.scale.set(0.26, 0.07, 0.15); m.add(k); return m; })); s.position.set(0, 0.68 + h / 2, 0.16); b.position.set(0.16, 0.86 + h / 2, -0.2); b.rotation.z = -0.05; g.add(s, b, base); g.userData = { roll(d) { wh.forEach((m) => { m.rotation.z = -d / 0.2; }); } }; return g;
}
const P_BOX = new THREE.BoxGeometry(1, 1, 1), WHEEL = new THREE.CylinderGeometry(0.2, 0.2, 0.13, 24).rotateX(Math.PI / 2), BLACK = new THREE.MeshStandardMaterial({ color: "#1D191E", roughness: 0.6 }), WHITE = new THREE.MeshStandardMaterial({ color: "#F3EFF2", roughness: 0.75 });
