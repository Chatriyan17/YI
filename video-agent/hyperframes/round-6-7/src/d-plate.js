// One wheel, two questions. The whole stage is one plate on a ball, and it leans towards whoever asks. Then the question that stops the wheel.
import { THREE, PAL, E, seg, mix, clamp, actor, face, pop, jolt, jumps, shock, burst, blob, stamp as stampAt, size } from "./lib.js";
import * as O from "./objects.js";
import { squareWheel, rolling, rollTo, tumble, plate as makePlate, leaning, sign, terms, door as makeDoor } from "./props.js";
import { CUE } from "./script.js";

const S = 2.15;
/** the plate with the cast that both scenes need. Things on the plate are placed on its own floor, so they lean with it by themselves */
function stage(root, B) {
  const add = (o) => (root.add(o), o), pl = add(makePlate()), deck = pl.userData.deck, on = (o) => (deck.add(o), o), under = add(blob(13, 7, 0.5)); pl.position.set(...B); under.position.set(B[0], 0.012, B[2]);
  const w = on(squareWheel(S)), wsh = on(blob(3.1, 1.3, 0.4));
  return { add, on, pl, deck, w, wsh, under, bot: actor(on, O.robot(), { k: 0.6, sh: 1.5 }), kb: actor(on, O.keyboard(), { k: 0.38, sh: 2.0 }), pc: actor(on, O.computer(), { k: 0.52, sh: 2.4 }), you: actor(on, O.cursor(), { k: 0.56, sh: 1.0, deep: 0.55, dz: 0.05 }),
    wheel(q, x0) { const r = rollTo(w, q, x0); wsh.position.set(x0 + r.x, 0.014, 0.15); return r; } };
}
/** how far the front of the wheel reaches beyond its middle while it turns */
const reach = (q) => { const f = (q - Math.floor(q)) * Math.PI / 2, R = S * 0.13; return (S / 2 - R) * (Math.cos(f) + Math.sin(f)) + R; };
const LEAN = 7; // how far the set drops when the camera leaves

export function plate(scene, { cam }) {
  const root = new THREE.Group(), B = [84, 0, -82], { IN, LIFT, GOOD, YES1, BUMP1, BAD, YES2, BUMP2, CARD, OUT } = CUE.plate; scene.add(root);
  const { add, on, pl, w, bot, kb, pc, you, wheel, under } = stage(root, B), X0 = -0.45, z = B[2] - 4.6;
  const good = add(sign(["GOOD ?"], { y: 4.8, h: 1.15, w: 3.7, shift: 0.42 })), bad = add(sign(["BAD ?"], { y: 4.8, h: 1.15, w: 3.7, shift: 0.42 })), yes = [0, 1].map(() => add(sign(["YES !"], { w: 2.3, h: 1.0, y: 0, k: 0.5, fill: PAL.lav, post: false }))), coin = add(O.coin()), card = add(terms()), SX = [-2.85, 2.75];
  const rings = [BUMP1, ...BUMP2].map(() => on(shock(PAL.lav, { w: 0.09 }))), bits = [BUMP1, ...BUMP2].map((_, i) => on(burst(12, 20 + i, { size: 0.13, speed: 4.5, up: 2, colors: ["#E3C49C", PAL.black] })));
  const LEANS = [[LIFT + 0.42, 0.045, 1.2, 0.2], [LIFT + 0.75, -0.045, 1.0, 0.3], [YES1, -0.1], [BUMP1, -0.045, 1.1, 0.3], [YES2, 0.27, 0.7, 0.42], [BUMP2[0], 0.035, 1.1, 0.35], [BUMP2[1], 0.035, 1.1, 0.35], [BUMP2[2], 0.03, 1.1, 0.35]];
  const FALLS = [[YES1 + 0.06, BUMP1, -1], [YES2 + 0.1, BUMP2[0]], [BUMP2[0] + 0.1, BUMP2[1]], [BUMP2[1] + 0.06, BUMP2[2]]], qAt = (T) => tumble(T, FALLS);
  const look = (x, y, d, yaw, pitch) => ({ look: [B[0] + x, y, B[2]], d, yaw, pitch });
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[LIFT + 0.42, 0.25], [BUMP1, 0.45], [BUMP2[0], 0.45], [BUMP2[1], 0.5], [BUMP2[2], 0.6]], quick: [[YES2 + 0.4, BUMP2[2] + 0.05, 3]],
    views: [[IN + 0.42, look(-0.4, 2.0, 40, 0.2, 0.2), E.io4], [LIFT + 0.6, look(-0.4, 2.9, 45, 0.12, 0.17), E.sine], [GOOD, look(-0.4, 3.0, 44, 0.04, 0.17), E.sine], [GOOD + 0.5, look(-1.75, 3.2, 38, -0.2, 0.17), E.io3], [BAD, look(-1.75, 3.2, 37, -0.24, 0.17), E.sine], [BAD + 0.5, look(1.35, 3.2, 38, 0.2, 0.17), E.io3], [YES2, look(1.4, 3.2, 37.5, 0.24, 0.17), E.sine], [BUMP2[0], look(1.5, 3.45, 37, 0.5, 0.18), E.sine], [BUMP2[2], look(2.5, 3.4, 36, 0.62, 0.17), E.sine], [BUMP2[2] + 0.55, look(2.6, 3.35, 35, 0.64, 0.17), E.sine], [BUMP2[2] + 1.15, look(-0.35, 3.2, 44, 0.06, 0.16), E.io3], [OUT, look(-0.35, 3.1, 41, -0.08, 0.15), E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.1, OUT + 0.26, E.in3), rise = seg(T, LIFT - 0.05, LIFT + 0.42, E.back(1.8)), a = leaning(T, LEANS) + 0.008 * Math.sin(T * 2.1); pl.userData.rise(rise); pl.userData.tip(a); pl.position.y = -LEAN * go; under.userData.lift(rise * 1.6); under.visible = go < 0.2;
      const q = qAt(T), r = wheel(q, X0), x = X0 + r.x, thud = jolt(T, BUMP1, 0.16) + BUMP2.reduce((v, t) => v + jolt(T, t, 0.22, 0.28), 0) + jolt(T, LIFT + 0.05, 0.3, 0.45);
      [BUMP1, ...BUMP2].forEach((t, i) => { const px = X0 + rolling(i ? i - 1 : -1, S).x; rings[i].position.set(px, 0.03, 0); rings[i].userData.run(T, t, { from: 0.9, to: 2.6 }); bits[i].userData.run(T, t, [px, 0.1, 0.5]); });
      // the robot says yes to everything, and loves the ride
      const cheer = Math.max(seg(T, YES1 - 0.06, YES1 + 0.1) * (1 - seg(T, BAD, BAD + 0.3)), seg(T, YES2 - 0.06, YES2 + 0.1)), bx = mix(mix(1.25, 0.3, seg(T, YES1, YES1 + 0.7, E.io2)), 1.0, seg(T, YES2 + 0.1, YES2 + 1.1, E.io2)); bot.at(bx, thud + jolt(T, YES1, 0.55, 0.4) + jolt(T, YES2, 0.6, 0.4) + [0.7, 1.15, 1.6, 2.3, 2.8].reduce((v, d) => v + jolt(T, YES2 + d, 0.3), 0), -1.9); bot.o.rotation.set(0, (T < BAD ? -0.35 : 0.35) * seg(T, GOOD, GOOD + 0.3) + 0.08 * Math.sin(T * 1.9), 0); bot.u.walk(T, 0.5 * cheer); bot.u.arms(mix(0.3, 2.6, cheer) + 0.18 * Math.sin(T * 12) * cheer, mix(0.3, 2.6, cheer) - 0.18 * Math.sin(T * 12) * cheer); bot.u.look(0, 0.1 * Math.sin(T * 2.4)); bot.u.talk(T); bot.u.wind(T, 0.6);
      // Keyboard slides, Old Computer stands
      const kx = mix(mix(1.9, -1.9, seg(T, YES1 + 0.15, BUMP1 + 0.25, E.io2)), 2.7, seg(T, YES2 + 0.35, BUMP2[2] + 0.1, E.io2)), slip = seg(T, YES1 + 0.1, YES1 + 0.2) * (1 - seg(T, BUMP1 + 0.2, BUMP1 + 0.4)) - seg(T, YES2 + 0.3, YES2 + 0.4) * (1 - seg(T, BUMP2[2], BUMP2[2] + 0.3)); kb.at(kx, thud * 0.7, 2.75); kb.o.rotation.set(0, 0.05 * Math.sin(T * 2), 0.16 * slip + 0.03 * Math.sin(T * 9) * Math.abs(slip)); kb.u.talk(T); kb.u.press(T, Math.abs(slip), 15);
      pc.at(-4.25, thud * 0.35, 2.3, 0, 0.45); pc.o.rotation.set(0, 0.3, 0.012 * Math.sin(T * 2)); pc.u.mon.rotation.z = a * 0.5;
      // you: proud on the plate, then the wheel comes after you, and it only just misses you
      const chase = seg(T, YES2 + 0.3, YES2 + 0.55), start = 1.35, front = x + reach(q) + 0.5, yx = T < YES2 ? mix(start, 0.9, seg(T, BUMP1, BUMP1 + 0.4)) : Math.max(0.9, mix(0.9, front, chase)), run = chase * (1 - seg(T, BUMP2[2], BUMP2[2] + 0.1)), end = seg(T, BUMP2[2], BUMP2[2] + 0.2); you.at(yx, 0.42 * Math.abs(Math.sin((T - YES2) * 11)) * run + thud * (1 - run) + jolt(T, GOOD + 0.2, 0.2), mix(0.9, 0.35, chase)); you.u.pose(0, 0.08 * Math.sin(T * 4) - 0.32 * run + end * 0.22 * Math.sin((T - BUMP2[2]) * 8) * Math.exp(-0.7 * Math.max(0, T - BUMP2[2])) - a * 0.4); face(you.o, cam); you.show(T < OUT - 0.1);
      // the two signs come up behind the plate; YES is stamped under each
      [good, bad].forEach((s, i) => { const t = [GOOD, BAD][i], p = seg(T, t - 0.08, t + 0.26, E.back(1.5)); s.visible = T > t - 0.08; s.position.set(B[0] + SX[i], -6 * (1 - p) * 0.55 - LEAN * go, z); s.scale.setScalar(Math.max(0.01, seg(T, t - 0.08, t + 0.16))); s.rotation.set(0, i ? -0.12 : 0.12, 0.02 * Math.sin(T * 2 + i)); const y = yes[i], ty = [YES1, YES2][i]; size(y, stampAt(T, ty)); y.position.set(B[0] + SX[i] + 0.45, 3.86 - LEAN * go, z + 0.35); y.rotation.set(0, i ? -0.12 : 0.12, 0.05 * (i ? -1 : 1)); });
      good.userData.print.position.x = -0.42 * seg(T, BAD - 0.1, BAD + 0.2, E.io2); const c = jumps(T, [[0, [SX[0] - 1.3, 4.85, 0]], [BAD + 0.12, [SX[1] - 1.3, 4.85, 0], 0.35]], 0.42), kc = 0.23 * pop(T, GOOD + 0.05); coin.visible = kc > 0.002; coin.scale.setScalar(Math.max(0.001, kc)); coin.position.set(B[0] + c.x, c.y - LEAN * go, z + 0.55); coin.rotation.set(0, 0.25 * Math.sin(T * 1.9) + (T < BAD + 0.12 ? seg(T, BAD - 0.3, BAD + 0.12, E.io2) : 0) * Math.PI * 2, 0.06 * Math.sin(T * 2.6)); coin.userData.talk(T, 1);
      size(card, pop(T, CARD) * 0.92); card.userData.lit(T > CARD + 0.05 ? 1 : 0); card.position.set(B[0] - 1.3, 2.35 + 0.06 * Math.sin(T * 2) - LEAN * go, B[2] + 5.6); face(card, cam);
    },
  };
}

export function sure(scene, { cam }) {
  const root = new THREE.Group(), B = [132, 0, -82], { IN, LIFT, DROP, BANG, OUT } = CUE.sure; scene.add(root);
  const { on, pl, bot, kb, pc, you, wheel, under } = stage(root, B), X0 = -2.75, DX = 3.2, dr = on(makeDoor()), dsh = on(blob(4.6, 3.6, 0.35)), ring = on(shock(PAL.white, { w: 0.08 })), bits = on(burst(20, 41, { size: 0.15, speed: 5.5, up: 2.5, life: 0.6, colors: ["#E3C49C", PAL.black, PAL.white] }));
  const T1 = mix(LIFT, DROP, 0.36), T2 = mix(LIFT, DROP, 0.68), LEANS = [[-9, 0.17], [T1, 0.03, 1.1, 0.35], [T2, 0.03, 1.1, 0.35], [DROP + 0.16, 0.02, 1.4, 0.3], [BANG, -0.05, 1.3, 0.25]], FALLS = [[LIFT - 0.5, T1], [T1 + 0.16, T2]], look = (x, y, d, yaw, pitch) => ({ look: [B[0] + x, y, B[2]], d, yaw, pitch });
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[T1, 0.4], [T2, 0.45], [DROP + 0.17, 0.5], [BANG, 0.7]], quick: [[DROP - 0.02, DROP + 0.2, 4]],
    views: [[IN + 0.42, look(-0.9, 3.0, 39, -0.24, 0.18), E.io4], [T2, look(0.1, 3.0, 38, -0.3, 0.18), E.sine], [DROP + 0.2, look(1.35, 3.4, 40.5, -0.34, 0.16), E.sine], [BANG + 0.1, look(1.4, 3.4, 40, -0.36, 0.16), E.sine], [OUT, look(1.6, 3.5, 39, -0.4, 0.15), E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.1, OUT + 0.26, E.in3), a = leaning(T, LEANS); pl.userData.tip(a); pl.position.y = -LEAN * go; under.userData.lift(1.6); under.visible = go < 0.2;
      // the wheel tumbles twice, lifts off again, and bangs against the door
      const k = seg(T, T2 + 0.35, BANG, E.in2), back = T > BANG ? Math.exp(-7 * (T - BANG)) * Math.abs(Math.cos(9 * (T - BANG))) : 1, q = tumble(T, FALLS) + 0.2 * (T < BANG ? k : back), r = wheel(q, X0), x = X0 + r.x, thud = jolt(T, T1, 0.2) + jolt(T, T2, 0.2) + jolt(T, DROP + 0.17, 0.22) + jolt(T, BANG, 0.3);
      const p = seg(T, DROP - 0.02, DROP + 0.17, E.in2); dr.position.set(DX, 0, 0); dr.rotation.y = -0.72; dr.userData.leaf.visible = p > 0; dr.userData.up(p); dr.userData.leaf.rotation.z = 0; if (T > BANG) dr.userData.leaf.rotation.x = 0.05 * Math.exp(-8 * (T - BANG)) * Math.cos(26 * (T - BANG)) * -1; dsh.position.set(DX + 0.6, 0.013, 0); dsh.visible = p > 0.5;
      ring.position.set(DX - 0.5, 0.03, 0); ring.userData.run(T, DROP + 0.17, { from: 0.8, to: 3.4 }); bits.userData.run(T, BANG, [DX - 1.2, 1.5, 0.2]);
      // Old Computer says it calmly. It doesn't move at all
      pc.at(-2.45, thud * 0.2, 3.95, 0, 0.5); pc.o.rotation.set(0, -0.05, 0); pc.u.talk(T); pc.u.mon.rotation.y = 0.25 * seg(T, DROP - 0.3, DROP) - 0.1 * seg(T, BANG + 0.3, BANG + 0.6);
      // the robot follows with its arms up, and then it has no answer
      const hush = seg(T, BANG + 0.05, BANG + 0.25), up = 1 - hush; bot.at(mix(-4.1, -3.3, seg(T, T1, T2)), thud + up * jolt(T, T1 + 0.4, 0.3) + up * jolt(T, T2 + 0.35, 0.3), -0.9); bot.o.rotation.set(0, 0.5, 0); bot.u.walk(T, 0.5 * up); bot.u.arms(mix(0.2, 2.6, up) + 0.16 * up * Math.sin(T * 12), mix(0.2, 2.6, up) - 0.16 * up * Math.sin(T * 12)); bot.u.look(0.3 * hush, 0.32 * seg(T, BANG + 0.3, BANG + 0.55, E.back(2)) + 0.06 * up * Math.sin(T * 4)); bot.u.wind(T * (T < BANG ? 1 : BANG / T), 0.6);
      kb.at(mix(-1.2, 0.6, seg(T, LIFT, BANG, E.io2)), thud * 0.7, -3.2); kb.o.rotation.set(0, -0.35, -0.08 * up + 0.02 * Math.sin(T * 3)); kb.u.press(T, up, 14);
      // you run in front of it, and jump aside when the door comes up
      const front = x + reach(q) + 0.5, side = seg(T, DROP - 0.22, DROP + 0.12, E.io2), run = 1 - side; you.at(mix(front, 1.9, side), 0.42 * Math.abs(Math.sin((T - IN) * 10)) * run + 4 * 0.8 * side * (1 - side) + thud * side * 0.8, mix(0.3, 2.35, side)); you.u.pose(0, -0.3 * run + 0.1 * Math.sin(T * 3) * side); face(you.o, cam); you.show(T < OUT - 0.1);
    },
  };
}
