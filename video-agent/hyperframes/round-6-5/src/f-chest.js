// Why it's always so sure: you open the gauge on the robot's chest, and the fact checker's chair is empty. Then the robot heaves in its source, and that's empty too.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, stamp, shock, burst, size, kf } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const B = [176, 0, -82], c = CUE.chest, K = 1.28;
export function chest(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); root.position.set(...B); const add = (o) => (root.add(o), o), look = (x, y, z) => [B[0] + x, B[1] + y, B[2] + z];
  const bot = actor(add, P.sureRobot(), { k: K, sh: 3.4 }), you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.5 }), card = add(O.term("Term 17/70", "Hallucination")), book = add(P.bigBook()), bsh = add(O.blob(4.6, 2.2, 0.42)), moth = add(P.moth(0.95)), kb = actor(add, O.keyboard(), { k: 0.46, sh: 2.3 });
  const ring = add(shock(PAL.white)), dust = add(P.dustRing(2.8, 0.9, 16, 12, 0.8)), sneeze = add(P.dustRing(1.6, 0.4, 9, 31, 1.5)), CY = (0.62 + 0.63) * K, R0 = [0.35, 0, 0], BX = [0.05, 0, 0.6];
  return { root, from: c.IN - 0.1, to: c.OUT + 0.3, shakes: [[c.CARD, 0.4], [c.SHUT, 0.3], [c.BOOK, 0.6]], quick: [],
    views: [[c.IN + 0.42, { look: look(0.1, 2.15, 0), d: 27, yaw: 0.2, pitch: 0.08 }, E.io4], [c.OPEN + 0.05, { look: look(0.1, 2.1, 0), d: 25, yaw: 0.16, pitch: 0.08 }, E.sine], [c.CHAIR + 0.05, { look: look(0.3, CY - 0.05, 0.4), d: 12, yaw: 0.05, pitch: 0.05 }, E.io3], [c.CARD - 0.72, { look: look(0.3, CY - 0.08, 0.4), d: 10.6, yaw: -0.05, pitch: 0.04 }, E.sine], [c.CARD - 0.14, { look: look(0, 2.05, 0), d: 27, yaw: -0.1, pitch: 0.09 }, E.io3], [c.SHUT, { look: look(0, 2.05, 0), d: 26, yaw: -0.02, pitch: 0.09 }, E.sine], [c.BOOK, { look: look(0, 2.05, 0), d: 29.5, yaw: 0.1, pitch: 0.09 }, E.io2], [c.PAGE + 0.2, { look: look(-0.35, 2.05, 0), d: 30, yaw: 0.06, pitch: 0.1 }, E.io2], [c.OUT, { look: look(-0.35, 2.05, 0), d: 28.5, yaw: -0.06, pitch: 0.1 }, E.sine]],
    update(T) {
      const go = 9 * seg(T, c.OUT - 0.28, c.OUT + 0.02, E.in3); root.position.y = B[1] - go;
      // the robot stands still like at the doctor's; its gauge is a door. When it's shut again it marches off and comes back with the book
      const OFF = c.RUN + 0.02, back = c.BOOK - 0.46; if (T < OFF) bot.at(...R0); else if (T < back) bot.at(mix(R0[0], 6.4, seg(T, OFF, OFF + 0.36, E.in2)), 0, 0); else bot.at(mix(6.4, 2.72, seg(T, back, c.BOOK, E.out2)), jolt(T, c.BOOK + 0.12, 0.4) + jolt(T, c.BOOK + 0.55, 0.3), mix(0, -0.5, seg(T, back, c.BOOK)), 0, mix(K, 0.8, seg(T, back - 0.05, back)));
      bot.o.rotation.set(0, T < OFF ? 0.04 * Math.sin(T * 1.8) : T < back ? 1.3 : -0.45, 0.012 * Math.sin(T * 2.4)); const open = seg(T, c.OPEN, c.OPEN + 0.42, E.back(1.3)) * (1 - seg(T, c.SHUT - 0.12, c.SHUT, E.in3)); bot.u.door(open); bot.u.talk(T, 1); bot.u.sure(T, T > c.OPEN ? 0.8 : 0.3); bot.u.walk(T, T > OFF && T < c.BOOK ? 1 : 0, 18); bot.u.wind(T, T > OFF ? 1.5 : 0.35); const glad = seg(T, c.BOOK, c.BOOK + 0.15) * (1 - 0.75 * seg(T, c.MOTH + 0.4, c.MOTH + 0.7)); bot.u.arms(T < OFF ? 0.55 + 0.15 * open : 0.3 + 2.3 * glad, T < OFF ? 0.55 : 0.3 + 2.3 * glad); bot.u.reach(T > back && T < c.BOOK ? 1.4 : 0); bot.u.look(T < c.OPEN || T > c.SHUT ? 0 : -0.25, 0.09 * Math.sin(T * 2) * open);
      // the card with the word for it
      size(card, stamp(T, c.CARD) * 0.98); if (T > c.BOOK + 0.2) card.visible = false; const kick = seg(T, c.BOOK - 0.18, c.BOOK + 0.2, E.in2); card.position.set(-0.35 - 8.5 * kick, 1.25 + 0.9 * Math.sin(Math.PI * kick), 2.6); face(card, cam); card.rotateZ(-0.03 + 0.7 * kick);
      // the book
      inn = seg(T, back + 0.02, c.BOOK, E.in2), y = T < c.BOOK ? 0.5 * (1 - inn) : jolt(T, c.BOOK, 0.12, 0.2); book.visible = bsh.visible = T > back; book.position.set(mix(5.6, BX[0], inn), y, BX[2]); book.rotation.set(0, 0.02 * Math.sin(T * 2), T < c.BOOK ? -0.16 * (1 - inn) - 0.05 : 0.05 * Math.exp(-6 * (T - c.BOOK)) * Math.cos(20 * (T - c.BOOK))); bsh.position.set(book.position.x, 0.012, BX[2] + 0.1);
      const p = c.PAGE; book.userData.open(seg(T, p, p + 0.36, E.io2)); [0, 1, 2, 3, 4].forEach((i) => book.userData.page(i, seg(T, p + [0.2, 0.36, 0.52, 1.35, 1.8][i], p + [0.52, 0.68, 0.84, 1.75, 2.2][i], E.io2)));
      ring.position.set(BX[0], 0.03, BX[2]); ring.userData.run(T, c.BOOK, { from: 1.2, to: 5.5 }); dust.position.set(BX[0], 0, BX[2] + 0.2); dust.userData.run(T, c.BOOK, 0.9); sneeze.position.set(BX[0] + 0.3, 1.3, BX[2] + 0.7); sneeze.userData.run(T, c.MOTH - 0.05, 0.9);
      // the moth: out of the white page, round in a loop and away to the left, below the headline
      const m = T - c.MOTH; moth.visible = m > 0; if (moth.visible) { const u = Math.min(1, m / 2.2), a = m * 3.1; moth.position.set(BX[0] + 0.1 - 0.55 * m - 0.8 * Math.sin(a) * Math.min(1, m * 2), 1.7 + 0.75 * u + 0.32 * Math.sin(m * 7), BX[2] + 0.8 + 0.7 * Math.min(1, m)); moth.scale.setScalar(1.35 * seg(m, 0, 0.25, E.out2)); face(moth, cam); moth.rotateZ(0.5 * Math.sin(m * 4)); moth.userData.fly(T); }
      // Keyboard comes in from the left, turns the pages with a shove
      kb.show(T > c.BOOK + 0.12); kb.hop(T, c.BOOK + 0.14, p - 0.04, [-6.2, 0, 2.2], [-1.95, 0, 2.3], 1.6); kb.o.position.y += jolt(T, p + 0.36, 0.2) + jolt(T, c.MOTH + 0.1, 0.4); kb.o.rotation.set(-0.12, 0.35, 0.05 * Math.sin(T * 5)); kb.u.talk(T, 1);
      // you hang on the door, look in, get swept up by the card, and look for a word on the pages
      const A1 = [-1.0, 0, 1.6], IN = [-0.42, 0.9, 1.35]; you.walk(T, [[c.IN, A1], [c.OPEN, [-0.75, 0, 1.6], 0.35], [c.CHAIR + 0.05, [-0.24, 0.93, 0.68], 0.4], [c.CARD + 0.08, [-2.55, 0, 3.2], 0.5], [c.BOOK + 0.3, [-2.15, 0, 1.6], 0.6], [c.PAGE + 0.1, [1.2, 0, 2.6], 1.0], [c.MOTH + 0.3, [1.45, 0, 2.8], 0.6]], 0.36); you.o.scale.multiplyScalar(1 - 0.38 * seg(T, c.CHAIR - 0.31, c.CHAIR) * (1 - seg(T, c.CARD, c.CARD + 0.4))); you.u.pose(0, 0.09 * Math.sin(T * 5) + (T > c.CHAIR && T < c.CARD - 0.3 ? -0.12 : 0)); face(you.o, cam);
    },
  };
}
