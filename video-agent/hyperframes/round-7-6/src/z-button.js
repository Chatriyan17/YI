// The end, the same way in every round: the button comes up with five of the cast behind it, and you press it.
// The camera arrives by itself at CUE.button.GO + 0.32, so the scene before it needs a last view at GO - 0.02.
import { THREE, PAL, E, seg, mix, kf, clamp, label, blob, decal, print, face, pop, put, shock, burst, mesh, group, rbox, mat, tint, show } from "./lib.js";
import * as O from "./objects.js";
import { clock } from "./props.js";
import { CUE, DURATION, CHANNEL, PLATFORMS } from "./script.js";

// how big each of them stands on the button
const FIT = new Map([[O.chatgpt, 0.43], [O.claude, 0.41], [O.pin, 0.42], [O.youtube, 0.36], [O.whatsapp, 0.4], [O.gamma, 0.43], [O.powerpoint, 0.38], [O.swiggy, 0.42], [O.gemini, 0.42], [O.photos, 0.41], [O.computer, 0.44], [O.keyboard, 0.34], [O.robot, 0.53], [clock, 0.44]]);
/** button([O.powerpoint, O.chatgpt, O.computer, O.claude, O.keyboard], { x }): five makers from left to right, and where it stands. Take x 20 or more to the right of the last set */
export const button = (cast, { x = 350, z = -82 } = {}) => (scene, { cam, platform }) => {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { GO, PRESS } = CUE.button, Z = [x, 0, z];
  const word = PLATFORMS[platform], after = { SUBSCRIBE: "SUBSCRIBED", FOLLOW: "FOLLOWING" }[word], BW = 6.9, BH = 1.75, bm = mat.brick(), btn = add(group(mesh(rbox(BW, BH, 0.9, 0.42, 6), bm))), say = (t, c) => { const d = decal(BW - 0.4, BH - 0.4, (q, w, h) => { const k = Math.min(0.66, 0.668 * (w - 0.3) / Math.max(1, print(q, t, -99, -99, 0.668, { set: "head" }))); print(q, t, w / 2, h / 2 + k / 2, k, { set: "head", color: c }); }, { ppu: 170 }); d.position.z = 0.47; btn.add(d); return d; }, t1 = say(word, PAL.white), t2 = say(after, PAL.black), base = add(mesh(rbox(BW + 0.5, 0.5, 1.7, 0.2, 4), mat.black())), zsh = add(blob(10, 3, 0.38)), name = add(label(CHANNEL.toUpperCase(), { h: 0.6 }));
  const team = cast.map((make, i) => { const n = cast.length; return { o: add(make()), k: (FIT.get(make) || 0.4) * Math.min(1, 5 / n), x: (i - (n - 1) / 2) * Math.min(1.56, 6.24 / Math.max(1, n - 1)), t: GO + 0.3 + 0.07 * Math.abs(i - (n - 1) / 2), z: -1.1 + 0.25 * (i % 2) }; }), ringB = add(shock(PAL.white, { flat: false, w: 0.045 })), party = add(burst(44, 77, { size: 0.21, speed: 12, up: 5, life: 1.3, colors: [PAL.lav, PAL.white, PAL.black, PAL.brick] })), you = add(O.cursor());
  return { root, from: GO + 0.14, to: DURATION + 1, shakes: [[PRESS, 0.6]], quick: [[PRESS - 0.08, PRESS + 0.1, 3]],
    views: [[GO + 0.32, { look: [Z[0], 2.2, Z[2]], d: 33, yaw: -0.12, pitch: 0.08 }, E.io4], [PRESS, { look: [Z[0], 2.2, Z[2]], d: 32, yaw: -0.02, pitch: 0.09 }, E.sine], [DURATION + 0.5, { look: [Z[0], 2.2, Z[2]], d: 31, yaw: 0.1, pitch: 0.1 }, E.sine]],
    update(T) {
      const bob = (k, f = 7) => Math.abs(Math.sin(T * f + k)), rise = E.back(1.5)(seg(T, GO + 0.1, GO + 0.46)), dn = T > PRESS - 0.06 ? 0.3 * seg(T, PRESS - 0.06, PRESS) * (1 - 0.55 * seg(T, PRESS + 0.06, PRESS + 0.24, E.back(2))) : 0, on = seg(T, PRESS, PRESS + 0.1), hum = T < PRESS ? 0.018 * Math.sin(T * 9) : 0.05 * Math.exp(-6 * (T - PRESS)) * Math.sin(24 * (T - PRESS));
      btn.position.set(Z[0], mix(-2.2, 1.45, rise), Z[2] + 0.35 - dn); btn.scale.set(1 + hum, 1 + hum, 1); base.position.set(Z[0], mix(-1.5, 0.25, rise), Z[2]); zsh.position.set(Z[0], 0.013, Z[2] + 0.4); tint(bm.color, "#A5443D", "#A083C2", on); t1.material.opacity = 1 - on; t2.material.opacity = on; show(on > 0, t2); show(on < 1, t1);
      name.position.set(Z[0], 0.27, Z[2] + 1.05); name.scale.setScalar(Math.max(0.001, pop(T, GO + 0.5)));
      team.forEach((m, i) => {
        const p = E.back(1.9)(seg(T, m.t, m.t + 0.3)), joy = seg(T, PRESS, PRESS + 0.12), u = m.o.userData; put(m.o, Z[0] + m.x, mix(0.1, 2.42, p) + 0.5 * bob(i * 0.8, 7.2) * joy * (1 - 0.6 * seg(T, PRESS + 0.7, PRESS + 1.3)), Z[2] + m.z, m.k); m.o.rotation.z = 0.07 * Math.sin(T * 5 + i);
        if (u.turn) u.turn(T, [GO + 0.55, PRESS, PRESS + 0.45, PRESS + 0.9]); if (u.spark) u.spark(T, { in: m.t + 0.06, flares: [PRESS, PRESS + 0.5] }); if (u.keys) u.press(T, 1); if (u.spin) u.spin(T, [PRESS]); if (u.beat) u.beat(0.5 * bob(i, 6)); if (u.float) u.float(T);
      });
      const go = kf(T, [GO + 0.25, 0], [PRESS - 0.3, 1, E.io2]), tap = T > PRESS - 0.3 ? -0.75 * Math.sin(Math.PI * clamp((T - PRESS + 0.3) / 0.6)) : 0, back = seg(T, PRESS + 0.2, PRESS + 0.6, E.io2); put(you, Z[0] + mix(5.6, 3.1, go) + 0.1 * back, mix(-1.3, -0.28, go) + 0.12 * Math.sin(T * 4) * back, Z[2] + 2.5 + tap, 0.8); you.userData.pose(0, 0.12 * tap + 0.05 * Math.sin(T * 6)); face(you, cam);
      ringB.position.set(Z[0], 1.45, Z[2] + 0.9); ringB.scale.setScalar(1); ringB.userData.run(T, PRESS, { from: 1.5, to: 6.5 }); party.userData.run(T, PRESS + 0.01, [Z[0] + 0.4, 2.0, Z[2] + 1.0]);
    },
  };
};
