// The ring is in the tap. Everybody's asleep. One last drop swells, trembles, and stays up. A second of silence, and then Old Computer finds the part number.
import { THREE, PAL, E, seg, mix, kf, blob, jolt, put, pop, face, shock, burst } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

export const Z0 = [34, 0, -120];
export function sleep(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); root.position.set(...Z0); const add = (o) => (root.add(o), o), { IN, SWELL, HANG, BACK, LAND, PACK, WAKE, SLIP, OUT } = CUE.sleep;
  const tap = add(P.bigTap()), tsh = add(blob(3.4, 1.5, 0.4)), bed = add(P.pillow(3.7, 2.4)), bsh = add(blob(5, 2.6, 0.42)), kb = add(O.keyboard()), gpt = add(O.chatgpt()), gsh = add(blob(2.6, 1.2, 0.42)), yt = add(O.youtube()), ysh = add(blob(2.6, 1.1, 0.42)), you = add(O.cursor()), pc = add(O.computer({ found: (x, a, b) => ["FOUND", "IT !"].forEach((t, i) => O.print(x, t, a / 2, b / 2 + (i ? 0.62 : -0.1), 0.42)) })), psh = add(blob(3.4, 1.5, 0.45)), pack = add(P.packet()), zz = [0, 1, 2].map(() => add(O.standing("Z", 0.5, { color: "white", depth: 0.16 }))), ring = add(shock(PAL.white)), bits = add(burst(22, 6, { size: 0.17, speed: 8, up: 4, colors: [PAL.white, PAL.lav, PAL.black] }));
  const T0 = { x: 0.95, z: -0.7 };
  return { root, from: IN - 0.1, to: OUT + 0.5, shakes: [[LAND, 0.7]], quick: [[LAND - 0.2, LAND + 0.05, 4]],
    views: [[IN + 0.44, { look: [Z0[0] + 0.1, 2.35, Z0[2]], d: 33, yaw: 0.14, pitch: 0.12 }, E.io4], [HANG - 0.2, { look: [Z0[0] + 0.25, 2.35, Z0[2]], d: 30, yaw: 0.04, pitch: 0.1 }, E.sine], [BACK, { look: [Z0[0] + 0.35, 2.25, Z0[2]], d: 27, yaw: 0.02, pitch: 0.09 }, E.io2], [LAND - 0.22, { look: [Z0[0] + 0.35, 2.25, Z0[2]], d: 26.5, yaw: 0, pitch: 0.09 }, E.sine], [LAND + 0.06, { look: [Z0[0] + 0.05, 2.45, Z0[2]], d: 33, yaw: -0.05, pitch: 0.1 }, E.out3], [OUT, { look: [Z0[0] - 0.1, 2.4, Z0[2]], d: 31, yaw: 0.06, pitch: 0.1 }, E.sine]],
    update(T) {
      const go = seg(T, OUT + 0.08, OUT + 0.4, E.in3), dn = -7 * go, up = seg(T, IN + 0.02, IN + 0.4, E.out3), y0 = dn - 5 * (1 - up), awake = seg(T, WAKE, WAKE + 0.12), nap = 1 - awake, br = Math.sin(T * 2.2), sh = up > 0.9 && go < 0.3, jump = (i) => jolt(T, LAND + 0.02 * i, 0.35, 0.3) + jolt(T, WAKE + 0.03 * i, 1.0, 0.44) + (T > WAKE + 0.5 ? 0.22 * Math.abs(Math.sin((T - WAKE) * 7 + i)) : 0);
      tap.position.set(T0.x, y0 + jolt(T, LAND, 0.12), T0.z); tap.userData.turn(0); tsh.position.set(T0.x + 2.05, 0.012, T0.z + 0.2); tsh.visible = sh;
      // the last drop: it swells, it trembles, it draws back a little, and there it stays
      const p = kf(T, [SWELL, 0.12], [HANG, 1, E.io2], [BACK, 1.04], [BACK + 0.45, 0.62, E.io3], [LAND, 0.62], [LAND + 0.1, 0.8, E.out2], [LAND + 0.5, 0.6, E.io2]), sv = 1.1 * seg(T, HANG - 0.5, HANG + 0.1) * (1 - seg(T, BACK, BACK + 0.35)) + (T > LAND ? 1.2 * Math.exp(-4 * (T - LAND)) : 0); tap.userData.hang(T, p, sv);
      const bx = -2.05, bz = 1.3; bed.position.set(bx, y0, bz); bed.userData.sag(nap * (0.9 + 0.1 * br)); bsh.position.set(bx, 0.013, bz + 0.1); bsh.visible = sh;
      kb.scale.setScalar(0.6); kb.position.set(bx, y0 + 0.72 + 0.02 * br * nap + 0.45 * jump(0), bz + 0.45 * nap); kb.rotation.set(-1.12 * nap, 0.08 * Math.sin(T * 1.3) * awake, 0.03); kb.userData.talk(T, 1); if (nap > 0) kb.userData.keys.forEach((q, i) => { q.position.z = 0.2 + 0.07 * nap * Math.sin(T * 2.2 + i * 0.05); }); else kb.userData.press(T, 1);
      put(gpt, 2.3, y0 + jump(1), 1.7, 0.5, 0.025 * br * nap); gpt.rotation.set(0, -0.1, -0.12 * nap + 0.04 * Math.sin(T * 5) * awake); gpt.userData.talk(T, 1); gpt.userData.turn(T, [WAKE]); gsh.position.set(2.3, 0.013, 1.75); gsh.visible = sh;
      put(yt, 0.42, y0 + jump(2), 2.5, 0.36, 0.03 * Math.sin(T * 2.2 + 1) * nap); yt.rotation.set(0, 0, 0.09 * nap); yt.userData.talk(T, 1); ysh.position.set(0.42, 0.013, 2.55); ysh.visible = sh;
      put(you, bx + 1.15, y0 + 0.5 + 0.02 * br + jump(3), bz + 1.05, 0.55); you.userData.pose(0.02 * br * nap, 1.15 * nap + 0.1 * Math.sin(T * 6) * awake); face(you, cam);
      zz.forEach((z, i) => { const u = (T * 0.42 + i / 3) % 1, on = (1 - seg(T, HANG - 0.2, HANG + 0.1)) * up; z.visible = on > 0.02; z.position.set(bx - 0.5 + 0.9 * u + 0.1 * Math.sin(T * 2 + i), 1.6 + 1.5 * u + dn, bz + 0.3); z.scale.setScalar(Math.max(0.01, on * (0.4 + 0.75 * u) * Math.sin(Math.PI * Math.min(1, u * 1.02)))); z.rotation.z = 0.15 * Math.sin(T * 1.5 + i * 2); });
      // and in comes Old Computer
      const f = seg(T, LAND - 0.24, LAND, E.in2), q = T > LAND ? -0.2 * Math.exp(-8 * (T - LAND)) * Math.cos(21 * (T - LAND)) : 0.1; pc.visible = f > 0; psh.visible = f >= 1 && sh; put(pc, -2.0, mix(1.4, 0, f) + dn + (T > WAKE ? 0.25 * Math.abs(Math.sin((T - WAKE) * 6)) : 0), -1.05, 0.95 * mix(0.35, 1, f), q); pc.rotation.set(0, 0.12, 0.03 * Math.sin(T * 5)); pc.userData.show(T > PACK ? "found" : "idle"); pc.userData.talk(T, 1); psh.position.set(-2.2, 0.012, -0.6);
      const k = pop(T, PACK); pack.visible = k > 0; pack.scale.setScalar(Math.max(0.01, k * 0.98)); pack.position.set(-0.2, 2.35 + 0.12 * Math.sin(T * 7) + dn, 1.75); pack.rotation.set(0, 0.1 * Math.sin(T * 3), 0.1 * Math.sin(T * 8.5) + 0.9 * seg(T, SLIP - 0.12, SLIP + 0.02) * (1 - seg(T, SLIP + 0.2, SLIP + 0.4)));
      ring.position.set(-2.2, 0.03, -0.6); ring.userData.run(T, LAND, { from: 0.8, to: 6.5 }); bits.userData.run(T, LAND, [-2.2, 0.2, 0]);
    } };
}
