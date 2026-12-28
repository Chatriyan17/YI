// The biggest house of all is still dark. ChatGPT lives there, and it understands you the way you talk. Then Keyboard remembers its list.
import { THREE, E, seg, mix, actor, face, pop, jolt, size } from "./lib.js";
import * as O from "./objects.js";
import * as Q from "./things.js";
import { cone } from "./props.js";
import { CUE } from "./script.js";
import { S } from "./town.js";

export function big(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, FORGET, LIT, TYPE, SENT, GOT, W, KB, PROUD } = CUE.big, OUT = CUE.morning.IN;
  const gpt = actor(add, O.chatgpt(), { k: 0.5, sh: 0.1 }), you = actor(add, O.cursor(), { k: 0.7, sh: 1.3, deep: 0.55 }), tor = add(Q.torch()), say = add(Q.plainWords(["WIFI BOX THING", "BLINKING", "WHY"])), box = add(Q.router()), pad = add(Q.notepad()), kb = actor(add, O.keyboard(), { k: 0.6, sh: 3 }), list = add(Q.listCard()), light = add(cone(14, 4.2));
  return { root, from: IN - 0.1, to: OUT + 0.45, shakes: [[LIT + 0.12, 0.35], [KB, 0.4]],
    views: [[IN + 0.5, { look: S(0, 2.0, 1), d: 40, yaw: 0.14, pitch: 0.2 }, E.io3], [LIT - 0.1, { look: S(0, 2.35, 1.6), d: 30, yaw: -0.02, pitch: 0.15 }, E.sine], [LIT + 0.5, { look: S(-0.2, 2.75, 2.2), d: 29.5, yaw: 0.02, pitch: 0.14 }, E.out3], [W - 0.05, { look: S(-0.2, 2.75, 2.2), d: 28.5, yaw: 0.08, pitch: 0.15 }, E.sine], [KB - 0.1, { look: S(-0.15, 2.7, 3), d: 28.5, yaw: 0.02, pitch: 0.12 }, E.sine], [OUT, { look: S(-0.2, 2.7, 3), d: 27, yaw: -0.08, pitch: 0.12 }, E.sine]],
    update(T) {
      const on = seg(T, LIT, LIT + 0.25), rise = E.back(1.5)(seg(T, LIT + 0.25, LIT + 0.65)), inPad = seg(T, W - 0.42, W - 0.08, E.out3), outPad = seg(T, KB - 0.35, KB - 0.02, E.in3); light.position.set(...S(0, 0.05, -0.4)); light.userData.set(0.75 * on);
      gpt.show(T > LIT + 0.22); gpt.at(...S(0.25, mix(0.6, 2.95, rise) + 0.08 * Math.sin(T * 2) + jolt(T, GOT, 0.35), -0.8), 0, 0.56 * Math.min(1, 0.4 + rise)); gpt.s.visible = false; const stare = seg(T, KB + 0.15, KB + 0.4); gpt.o.rotation.set(0.12 * stare, 0.1 * Math.sin(T * 1.5) * (1 - stare) - 0.25 * stare, 0.1 * stare); gpt.u.talk(T, 1); gpt.u.turn(T, T < KB ? [LIT + 0.7, GOT] : [LIT + 0.7, GOT]);
      // your sentence, crooked as it is, and the box it is about
      const p = pop(T, TYPE - 0.12, W - 0.3); size(say, 0.74 * p); say.position.set(...S(-1.2, 1.72 + 0.04 * Math.sin(T * 2.3), 4.2)); say.rotation.z = 0.025 * Math.sin(T * 1.8); say.userData.type(seg(T, TYPE, SENT)); const calm = seg(T, GOT + 0.1, GOT + 0.6);
      const b = pop(T, LIT + 0.15, W - 0.28); size(box, 0.66 * b); box.position.set(...S(1.35, 0.02, 5.3)); box.rotation.y = -0.18; box.userData.blink(T, calm); box.position.y += jolt(T, GOT + 0.1, 0.35);
      // you: with the torch in front of the dark house, then you just say it, then you write it down, right across the page
      pad.visible = T > W - 0.42 && outPad < 1; pad.scale.setScalar(0.86); pad.position.set(...S(-0.35 + 7.5 * (1 - inPad) - 8 * outPad, 0, 5.6)); pad.rotation.set(-0.06, 0.4 * (1 - inPad) - 0.5 * outPad, 0); pad.userData.until(T);
      if (T < W - 0.42) { you.hop(T, LIT + 0.1, LIT + 0.5, S(-0.9, 0, 5.4), S(-3.05, 0, 6.2), 1); you.o.position.y += jolt(T, FORGET, 0.4) + jolt(T, GOT + 0.15, 0.7); you.k = 0.66; } else if (T < KB - 0.35) Q.writeOn(you, pad, T, 0.62); else you.hop(T, KB - 0.35, KB, S(1.3, 1, 6.4), S(1.45, 0, 7.4), 0.8); you.u.pose(0, 0.07 * Math.sin(T * 4) + 0.2 * stare); face(you.o, cam);
      tor.position.set(you.o.position.x + 0.62, you.o.position.y + 0.85, you.o.position.z + 0.2); tor.lookAt(...S(0.9 * Math.sin((T - IN) * 1.7), 1.5, 1)); size(tor, 0.75 * pop(T, IN - 1, LIT)); tor.userData.on(1 - on, 5.2, 1.7);
      // Keyboard, with its list from the beginning
      kb.show(T > KB - 0.4); kb.hop(T, KB - 0.36, KB, S(-7, 0, 6.6), S(-0.95, 0, 6.6), 1.7); kb.o.position.y += jolt(T, PROUD, 0.4); kb.sway(T, 0.08); kb.u.talk(T, 1); const l = pop(T, KB + 0.02); size(list, 1.12 * l * (1 + 0.1 * seg(T, PROUD, PROUD + 0.15, E.back(2)))); list.position.set(...S(-0.95, 1.36 + jolt(T, PROUD, 0.65) , 6.3)); list.rotation.z = 0.05 * Math.sin(T * 3.4);
    },
  };
}
