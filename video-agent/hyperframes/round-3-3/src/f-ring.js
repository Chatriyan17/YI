// "Control Z. Undefeated." The giant key is a boxing ring, Keyboard is the champion, Claude hands over the towel. And then everybody has a rest.
import { THREE, PAL, E, seg, mix, actor, face, jolt, shock, burst, put, jumps, arc, clamp, print } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const B = [190, 0, -82];
export function ring(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, BELL, CHAMP, CLAUDE, TOWEL, CATCH, OUT } = CUE.ring;
  const key = add(P.bigKey("Z", { w: 5.5, l: 3.6, tilt: 0.34, icon: (x, a, b) => print(x, "Z", a / 2, b * 0.93, b * 0.46, { set: "head", color: PAL.black }) })), rp = add(P.ropes(6.0, 3.6, 1.5, 2.3)), kb = actor(add, O.keyboard(), { k: 0.8, sh: 0.1 }), cl = actor(add, O.claude(), { k: 0.4, sh: 1.8 }), tw = add(P.towel(1.15, 2.5)), you = add(O.cursor());
  const party = add(burst(34, 14, { size: 0.18, speed: 9, up: 5, life: 1.3, colors: [PAL.white, PAL.black, PAL.lav] })), rg = add(shock(PAL.white));
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[CHAMP, 0.6]],
    views: [[IN + 0.42, { look: [B[0] + 0.1, 2.5, B[2]], d: 35, yaw: 0.2, pitch: 0.1 }, E.io4], [CHAMP - 0.1, { look: [B[0] + 0.1, 2.7, B[2]], d: 32, yaw: 0.06, pitch: 0.08 }, E.sine], [CHAMP + 0.1, { look: [B[0] + 0.1, 2.85, B[2]], d: 29.5, yaw: 0.02, pitch: 0.06 }, E.out3], [CLAUDE - 0.1, { look: [B[0] + 0.1, 2.75, B[2]], d: 30.5, yaw: -0.05, pitch: 0.07 }, E.sine], [CATCH + 0.2, { look: [B[0] - 0.1, 2.6, B[2]], d: 32, yaw: -0.12, pitch: 0.09 }, E.sine], [OUT, { look: [B[0] - 0.1, 2.6, B[2]], d: 31, yaw: -0.16, pitch: 0.09 }, E.sine]],
    update(T) {
      const go = 8 * seg(T, OUT - 0.32, OUT - 0.02, E.in3), sinkIn = T > CHAMP ? 0.55 * Math.exp(-5 * (T - CHAMP)) + 0.1 : seg(T, CHAMP - 0.02, CHAMP) * 0.6;
      key.position.set(B[0], -go, B[2]); key.userData.push(sinkIn); rp.position.set(B[0], -go, B[2] - 0.4); const f = key.userData.stand(0, -0.95);
      // footwork, then one big jump, then champion
      const box = seg(T, BELL, BELL + 0.2) * (1 - seg(T, CHAMP - 0.42, CHAMP - 0.36)), step = Math.sin((T - BELL) * 8.5), jump = T < CHAMP ? 4 * 1.5 * clamp((T - CHAMP + 0.4) / 0.4) * (1 - clamp((T - CHAMP + 0.4) / 0.4)) : 0, rest = seg(T, CATCH + 0.05, CATCH + 0.5, E.io2), land = T > CHAMP ? -0.2 * Math.exp(-8 * (T - CHAMP)) * Math.cos(20 * (T - CHAMP)) : 0;
      kb.at(f[0] + 0.55 * step * box, f[1] + 0.32 * Math.abs(Math.cos((T - BELL) * 8.5)) * box + jump + 0.22 * Math.abs(Math.sin((T - CHAMP) * 6)) * seg(T, CHAMP + 0.15, CHAMP + 0.25) * (1 - seg(T, CHAMP + 0.8, CHAMP + 1.2)), f[2], land - 0.06 * rest); kb.o.rotation.set(0.1 * rest, 0.28 * step * box, 0.14 * step * box + 0.03 * Math.sin(T * 2.4)); kb.u.talk(T, 1); if (box > 0.3 || (T > CHAMP && T < CHAMP + 0.8)) kb.u.press(T, 1, 10);
      // Claude hops in beside the ring with the towel, dry as ever
      const cz = B[2] + 3.1, cp = [B[0] - 2.35, 0, cz]; cl.show(T > CLAUDE - 0.45); cl.walk(T, [[0, [B[0] - 7, 0, cz]], [CLAUDE, cp, 1.8], [TOWEL, cp, 0.5]], 0.4).sway(T, 0.15); cl.u.talk(T, 1); cl.u.spark(T, { flares: [TOWEL] }); cl.o.position.y -= go;
      const hold = [cl.o.position.x + 1.25, 1.75 + cl.o.position.y + go, cz + 0.35], neck = [kb.o.position.x - 1.0, kb.o.position.y + go + 2.12 * 0.8 + 0.06, kb.o.position.z + 0.2], p = seg(T, TOWEL, CATCH + 0.1), at = arc(p, hold, neck, 1.0); tw.visible = T > CLAUDE - 0.4; tw.userData.shape(p <= 0 ? 0.86 : p < 1 ? mix(0.86, 0.1, Math.sin(Math.PI * p)) * (p < 0.5 ? 1 : 1) + 0.14 * E.in3(p) : 1, T); tw.position.set(at[0] - (p <= 0 ? 0 : 0), at[1] - go, at[2]); tw.rotation.set(0, 0.12 + 0.6 * Math.sin(Math.PI * p), p < 1 ? 0.3 * Math.sin(Math.PI * p) : 0.02 * Math.sin(T * 3));
      // you cheer from the corner post
      const post = [B[0] + 2.75, 1.5 + 2.3 - 0.05, B[2] - 1.9], q = jumps(T, [[0, post], [BELL + 0.3, post, 0.5], [CHAMP + 0.25, post, 1.0], [CHAMP + 0.65, post, 0.8], [CHAMP + 1.05, post, 0.5], [CATCH + 0.4, post, 0.6]], 0.34); put(you, q.x, q.y - go, q.z, 0.62, q.s); you.userData.pose(0, 0.14 * Math.sin(T * 7)); face(you, cam);
      party.userData.run(T, CHAMP + 0.02, [B[0], 3.2, B[2] + 0.5]); rg.position.set(B[0], 0.03, B[2] + 0.4); rg.userData.run(T, CHAMP, { from: 3, to: 7 });
    },
  };
}
