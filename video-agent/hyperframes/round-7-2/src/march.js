// The picture that comes twice: the robot marches with a pizza box as big as a car over its head, and soup runs out of all four corners.
// The hook uses it, and so does line 16 (e-boxes.js): the same object, the same drips, only this time everybody knows why.
import { THREE, E, seg, mix, actor, size } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";

const G = 7, V0 = 0.7, HOLD = 2.04; // how fast thick soup falls, and how high the box rides
export const W = 3.7, TURN = -0.2; // TURN: how the box is turned, so that one corner runs left and one right of the robot
export function march(add, { n = 26, hat = false } = {}) {
  const bot = actor(add, O.robot(), { k: 0.62, sh: 1.9 }), box = add(P.pizzaBox(W)), skin = P.soupy(), arms = [0, 1, 2, 3].map(() => add(P.stream(skin, 44))), pool = add(P.puddle(4 * n, skin));
  if (hat) bot.u.head.add(P.cookHat());
  bot.u.hand.forEach((a) => a.scale.set(1.05, 1.56, 1.05));
  return { bot, box, arms, pool,
    /** place(t) -> [x, z], yaw(t), y(t) = how high the box is over the hands, from / to = when soup runs, fat = how thick, first = when the oldest puddle was made */
    run(T, { place, yaw = () => TURN, flare = () => 1, y = () => 0, from = -4, to = 1e9, fat = 1, step = 0.34, walk = 1, tilt = 0 }) {
      const [x, z] = place(T), a = yaw(T), lift = HOLD + y(T) + 0.05 * Math.abs(Math.sin(T * 9)) * walk;
      bot.at(x, 0, z); bot.o.rotation.set(0, 0, 0); bot.u.walk(T, walk); bot.u.wind(T, 0.8);
      box.position.set(x, lift, z); box.rotation.set(tilt * Math.sin(T * 9) * 0.03, a, 0.025 * Math.sin(T * 9) * walk);
      const corner = (t, c) => { const [px, pz] = place(t), q = yaw(t) + Math.PI / 4 + (c * Math.PI) / 2, r = W * 0.693; return [px + r * Math.sin(q), pz + r * Math.cos(q), Math.sin(q), Math.cos(q)]; };
      const e = 0.02, shot = (t, c, age) => { const p = corner(t, c), b = corner(t + e, c), d = corner(t - e, c), w = Math.abs(yaw(t + e) - yaw(t - e)) / (2 * e), out = 0.28 + 0.42 * w, vx = ((b[0] - d[0]) / (2 * e)) * 0.5 + p[2] * out, vz = ((b[1] - d[1]) / (2 * e)) * 0.5 + p[3] * out; return [p[0] + vx * age, HOLD + y(t) + 0.12 - V0 * age - 0.5 * G * age * age, p[1] + vz * age]; };
      arms.forEach((m, c) => {
        const H = HOLD + 0.1 + y(T), long = (-V0 + Math.sqrt(V0 * V0 + 2 * G * H)) / G, hi = Math.min(long, T - from), lo = Math.max(0, T - to); m.visible = hi - lo > 0.02; /* the puddles below stay when the stream has run out, so they are set in every picture */
        if (m.visible) m.userData.run((u) => { const g = mix(lo, hi, u); return shot(T - g, c, g); }, (u) => { const g = mix(lo, hi, u); const q = g / long; return 0.21 * fat * (1.25 - 0.45 * q + 1.5 * q ** 9 * (hi >= long ? 1 : 0) * flare(T)) * (1 + 0.17 * Math.sin((T - g) * 13 + c * 2) + 0.12 * Math.sin((T - g) * 7.3 + c)); });
        for (let j = 0; j < n; j += 1) { const t = Math.max(from, T - long - n * step) + 0; void t; const k = Math.floor((T - long - from) / step) - j, born = from + k * step; const on = k >= 0 && born < to; const s = on ? shot(born, c, long) : [0, 0, 0]; pool.userData.put(c * n + j, s[0], s[2], on ? 0.95 * fat * (1 - Math.exp(-1.5 * (T - long - born))) : 0); }
      });
      return { x, z, lift, top: lift + 0.36, corner, long: (-V0 + Math.sqrt(V0 * V0 + 2 * G * HOLD)) / G };
    } };
}
void E; void seg; void size; void THREE;
