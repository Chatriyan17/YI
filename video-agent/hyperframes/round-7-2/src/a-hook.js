// The cover: the robot marches past the three closed boxes with a pizza box over its head, and dinner runs over everybody.
import { THREE, PAL, E, seg, mix, actor, jolt, drop, face, clamp, size } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { march, TURN } from "./march.js";
import { CUE } from "./script.js";

const Z = -76.8;
export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { SHOUT, BACK, PLOP, SPIN, WAVE, KEYS, SPOON, LIKE, KNOCK, DROP, WHY, STOP } = CUE.hook, END = CUE.intro.SLAM;
  const m = march(add), kb = actor(add, O.keyboard(), { k: 0.46, sh: 2.2 }), pc = actor(add, O.computer({ yum: ["GOOD", "SOUP."], why: ["WHY ?"], look: ["C:\\>taste_"] }), { k: 0.44, sh: 1.9 }), you = actor(add, O.cursor(), { k: 0.55, sh: 0.9 });
  const skin = P.soupy(), ball = add(P.plop(skin)), pool = add(P.puddle(6, skin)), loaf = add(P.wave(skin)), ring = add(P.swell(skin)), ring2 = add(P.swell(skin)), gush = add(P.stream(skin, 24, 22)), cap = add(P.dollop(0.62)), sp = add(P.spoon());
  const coat = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), skin); coat.geometry = kb.u.body.children[0].geometry; coat.scale.set(1.035, 1.05, 0.85); coat.position.z = 0.12; kb.u.body.add(coat); const bub = kb.u.keys.map((k, i) => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 12), skin); kb.u.body.add(b); return b; });
  const HIT = WAVE + 0.62, KB = [-1.42, -74.35], order = (i) => KEYS + 0.034 * ((i * 11) % kb.u.keys.length); // when each key comes up again
  const place = (t) => [mix(1.6, 0.12, clamp((t + 0.5) / (SPIN + 0.5)) ), Z], yaw = (t) => TURN + (t < SPIN ? 0 : 3.3 * (() => { const a = Math.min(t, WAVE + 0.7) - SPIN, on = 0.5; return a < on ? (a * a) / (2 * on) : a - on / 2; })()), up = (t) => 0.42 * seg(t, SPIN, SPIN + 0.3, E.io2) * (1 - seg(t, WAVE + 0.5, WAVE + 0.9, E.io2));
  return { root, from: -1, to: END + 0.1, shakes: [[PLOP, 0.35], [HIT, 0.5], [KNOCK, 0.2], [DROP, 0.7]], quick: [[WAVE + 0.3, WAVE + 1, 3]],
    views: [[0, { look: [0.55, 1.75, Z], d: 24.5, yaw: -0.16, pitch: 0.09 }], [BACK, { look: [0.1, 1.7, Z], d: 23, yaw: -0.05, pitch: 0.09 }, E.sine], [BACK + 0.4, { look: [-0.25, 1.55, Z + 0.8], d: 20.5, yaw: 0.05, pitch: 0.13 }, E.io3], [SPIN, { look: [-0.1, 1.6, Z + 0.5], d: 21, yaw: 0.08, pitch: 0.15 }, E.sine], [SPIN + 0.5, { look: [0.2, 1.75, Z], d: 27, yaw: 0.02, pitch: 0.24 }, E.io3], [WAVE, { look: [0.2, 1.7, Z], d: 26.5, yaw: -0.08, pitch: 0.24 }, E.sine], [HIT, { look: [-0.9, 1.2, Z + 1.4], d: 20, yaw: -0.05, pitch: 0.17 }, E.io3], [KEYS + 0.35, { look: [-0.8, 1.25, Z + 1.4], d: 18, yaw: 0.05, pitch: 0.16 }, E.sine], [SPOON + 0.45, { look: [0, 1.6, Z + 0.8], d: 23.5, yaw: 0.08, pitch: 0.13 }, E.io3], [DROP - 0.1, { look: [0, 1.65, Z + 0.6], d: 23, yaw: 0.0, pitch: 0.1 }, E.sine], [WHY, { look: [0, 1.6, Z + 0.4], d: 21, yaw: -0.04, pitch: 0.13 }, E.io3], [STOP, { look: [0, 1.6, Z + 0.4], d: 20, yaw: -0.08, pitch: 0.12 }, E.sine], [STOP + 0.12, { look: [0, 1.7, Z + 0.4], d: 17.5, yaw: -0.08, pitch: 0.12, roll: 0.03 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03), marching = 1 - seg(T, SPIN - 0.1, SPIN + 0.2), empty = T > DROP;
      const q = m.run(T, { place, yaw, y: up, flare: (t) => 1 - seg(t, SPIN, SPIN + 0.2), from: -3.4, to: WAVE + 0.5, fat: 1, walk: marching });
      const spin = seg(T, SPIN, SPIN + 0.25) * (1 - seg(T, WAVE + 0.7, WAVE + 1)), v = m.bot.u.talk(T, 1); void v;
      m.bot.u.arms(mix(2.75, 0.5, spin) - (empty ? 1.2 * seg(T, DROP + 0.25, DROP + 0.6) : 0), 2.75 + 0.3 * spin - (empty ? 1.2 * seg(T, DROP + 0.25, DROP + 0.6) : 0)); m.bot.u.look(0.25 * Math.sin(T * 2.2) * (1 - spin), 0.06 * Math.sin(T * 9) * marching); m.bot.u.wind(T, 0.9 + spin);
      // the bottom gets soft, then it drops out: everything that's left comes down at once
      const soft = seg(T, WAVE + 1, KNOCK, E.io2), knock = [KNOCK, KNOCK + 0.17].reduce((s, t) => s + jolt(T, t, 0.14, 0.2), 0), f = T > DROP - 0.06 ? E.in2(clamp((T - DROP + 0.06) / 0.16)) * (1 - 0.12 * Math.exp(-4 * (T - DROP)) * Math.sin(18 * (T - DROP))) : 0;
      m.box.position.y += 0.06 * knock * 5 - 0.03 * soft + (empty ? 0.06 * Math.exp(-5 * (T - DROP)) * Math.sin(20 * (T - DROP)) : 0); m.box.userData.bottom(0.05 * soft + 0.75 * f); m.box.userData.soup(T < DROP ? 1 : 0); m.box.rotation.x += 0.05 * soft;
      const gd = T - DROP; gush.visible = gd > -0.02 && gd < 0.5; if (gush.visible) { const hi = mix(q.lift + 0.1, 0.1, seg(gd, -0.02, 0.16, E.in2)), top = mix(q.lift + 0.12, 0.15, seg(gd, 0.12, 0.48, E.in2)); gush.userData.run((u) => [q.x + 0.1 * Math.sin(u * 5 + T * 9), mix(top, hi, u), q.z + 0.15], (u) => 1.15 * (1 - 0.25 * Math.sin(u * 3)) * (1 - 0.35 * seg(gd, 0.2, 0.48))); }
      cap.visible = gd > 0.12; if (cap.visible) { const w = m.bot.o; cap.position.set(q.x, 1.74 + w.position.y, q.z); cap.scale.setScalar(E.back(1.6)(seg(gd, 0.12, 0.36))); cap.rotation.z = 0.05 * Math.sin(T * 3); }
      ring.position.set(q.x, 0, q.z); ring.userData.run(T, DROP + 0.12, { from: 0.8, to: 4.4, dur: 0.9 });
      // Keyboard: too close, then back, then under the wave
      kb.walk(T, [[-1, [-0.75, 0, Z + 2.9]], [BACK + 0.36, [KB[0], 0, KB[1]], 1.0]], 0.38); kb.o.position.y += jolt(T, PLOP, 0.35) * (T > BACK + 0.4 ? 1 : 0) + jolt(T, DROP + 0.1, 0.3) + (T > SPIN && T < WAVE ? 0.12 * Math.abs(Math.sin(T * 8)) : 0); kb.o.rotation.set(-0.06, 0.25 + 0.1 * Math.sin(T * 2), 0.05 * Math.sin(T * 5) + 0.12 * seg(T, WAVE, WAVE + 0.3) * (1 - seg(T, HIT, HIT + 0.2))); kb.u.talk(T, 1);
      const wet = T > HIT; coat.visible = wet; kb.u.keys.forEach((k, i) => { const t = order(i), p = seg(T, t, t + 0.14, E.back(2)); if (wet) k.position.z = mix(0.05, 0.47, p) + (k.position.z - 0.3) * p; const b = bub[i], x = (T - t + 0.16) / 0.3; b.visible = wet && x > 0 && x < 1; if (b.visible) { b.position.set(k.position.x, k.position.y, 0.5 + 0.12 * x); b.scale.setScalar(Math.sin(Math.PI * Math.min(1, x * 0.62)) * (x > 0.8 ? 1.25 : 1)); } });
      // the ball next to it
      ball.userData.run(T, PLOP, [0.05, q.lift, Z + 2.9], 0.36, 0.36); ring2.position.set(0.05, 0, Z + 2.9); ring2.userData.run(T, PLOP, { from: 0.3, to: 1.5, dur: 0.6 });
      pool.userData.put(0, 0.05, Z + 2.9, 0.95 * (1 - Math.exp(-6 * Math.max(0, T - PLOP)))); [[KB[0] + 0.2, KB[1] - 0.2, 3.4, HIT - 0.25], [1.5, Z + 1.6, 3.2, WAVE + 0.2], [-2.6, Z + 0.4, 2.6, HIT - 0.1], [q.x, q.z + 0.4, 3.8, DROP + 0.1], [2.8, Z + 0.2, 2.6, DROP + 0.2]].forEach(([x, z, r, t], i) => pool.userData.put(1 + i, x, z, r * (1 - Math.exp(-4.5 * Math.max(0, T - t)))));
      loaf.userData.run(T, mix(5.6, -7.5, seg(T, WAVE - 0.05, WAVE + 1.25)), KB[1] - 0.1, 1.32 * seg(T, WAVE - 0.05, WAVE + 0.15) * (1 - seg(T, WAVE + 0.8, WAVE + 1.15, E.in2)), 2.1);
      // Old Computer tastes it, then knocks
      const px = 1.5, bump = jolt(T, KNOCK - 0.1, 0.62, 0.2) + jolt(T, KNOCK + 0.1, 0.62, 0.2); pc.show(T > SPOON - 0.4); pc.hop(T, SPOON - 0.36, SPOON + 0.02, [6.4, 0, Z + 2.6], [px, 0, Z + 2.6], 1.3); pc.o.position.y += bump + jolt(T, DROP + 0.1, 0.25); pc.o.rotation.set(0, -0.3, 0.03 * Math.sin(T * 3)); pc.u.show(T > WHY - 0.05 ? "why" : T > LIKE ? "yum" : "look"); pc.u.talk(T, 1);
      const dip = seg(T, SPOON, SPOON + 0.25, E.io2), rise = seg(T, SPOON + 0.4, LIKE, E.io2); sp.visible = T > SPOON - 0.4 && T < KNOCK - 0.05; sp.position.set(pc.o.position.x - 1.05 + 0.35 * rise, pc.o.position.y + mix(2.1, 1.75, dip) * (1 - rise) + 0.35 * rise, Z + 3.2); sp.rotation.set(0, 0, mix(Math.PI * 0.93, 0.32, rise)); sp.scale.setScalar(0.92); sp.userData.full(T > SPOON + 0.3 && T < LIKE + 0.1);
      // you ride on the lid, get thrown off, and land in it
      const off = seg(T, WAVE - 0.1, WAVE + 0.45), a = yaw(T) - TURN; you.show(); if (off <= 0) { you.at(q.x + 0.5 * Math.cos(a) , q.lift + 0.4 + 0.12 * Math.abs(Math.sin(T * 9)) * marching, Z + 0.3 - 0.5 * Math.sin(a)); you.s.visible = false; } else you.hop(T, WAVE - 0.1, WAVE + 0.45, [q.x + 0.5, q.lift + 0.4, Z + 0.3], [0.35, 0.1, Z + 3.4], 1.2); you.o.position.y += jolt(T, DROP + 0.1, 0.4) + jolt(T, HIT, 0.3); you.u.pose(0.05 * Math.sin(T * 9), spin * 0.35 * Math.sin(T * 7) + 0.1 * Math.sin(T * 4) - (T > WHY ? 0.12 : 0)); face(you.o, cam);
      void SHOUT; void drop; void size; void PAL;
    },
  };
}
