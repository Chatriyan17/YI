// PowerPoint's wall: FONT, BACKGROUND, ALIGN, TEMPLATES slam open around one tiny slide. Then the switch, one sentence, and the
// points slide onto a line. PowerPoint puts its best template back into its box.
import { THREE, PAL, E, seg, mix, clamp, actor, face, pop, jolt, shock, burst, size, hop, drop, ring } from "./lib.js";
import * as O from "./objects.js";
import { emptyBox, wallSwitch, lever, lightCord, pool, panel, planSlide } from "./props.js";
import { S, G, hang } from "./d-room.js";
import { CUE } from "./script.js";

export function wall(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { OFF, GO, OPT, RUN, ON, TYPE, SEND, DONE, BOX, IN, LID, OUT } = CUE.wall, z = S[2];
  const sw = actor(add, wallSwitch(), { k: 1, sh: 4.6 }), p = actor(add, O.powerpoint(), { k: 0.44, sh: 2.4 }), g = actor(add, O.gamma(), { k: 0.39, sh: 1.9 }), you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.55, dz: 0.05 }), plan = add(planSlide());
  // the four walls: each on a hinge at its outer edge. [kind, width, height, hinge x, bottom y, side]
  const W = [["FONT", 2.75, 2.42, -4.35, 2.72, 1], ["BACKGROUND", 2.75, 2.42, -4.35, 0.14, 1], ["ALIGN", 2.5, 2.42, 3.42, 2.72, -1], ["TEMPLATES", 2.35, 2.42, 2.85, 0.14, -1]].map(([k, w, h, x, y, s]) => { const f = panel(k, w, h), hinge = new THREE.Group(); f.position.set((s * w) / 2, y + h / 2, 0); hinge.add(f); hinge.position.set(G + x, 0, z + 0.5); add(hinge); return { f, hinge, s, w, x, y, h }; });
  const box = add(O.promptBox(["Make this a timeline"], { w: 4.3, size: 0.32 })), glow = add(pool(13)), cord = add(lightCord([[S[0] + 1.2, 0.09, z + 0.35], [S[0] + 1.9, 0.09, z + 1.3], [S[0] + 4, 0.09, z + 0.7], [G - 3.4, 0.09, z + 1.4], [G - 1.0, 0.09, z + 1.0], [G + 1.6, 0.09, z + 1.5], [G + 3.6, 0.09, z + 0.9], [G + 5, 0.09, z - 2]])), r1 = add(shock(PAL.white)), rs = OPT.map(() => add(shock(PAL.white, { flat: false })));
  // the template's box stands on its back, mouth up
  const tb = add(new THREE.Group()), crate = emptyBox("", { w: 2.6, h: 1.3, d: 1.75, flap: 0.62 }), tag = O.decal(2.4, 0.5, (x) => O.print(x, "TEMPLATES", 1.2, 0.37, 0.27, { set: "head", color: PAL.black }), { ppu: 200 }), tsh = add(O.blob(3.8, 1.7, 0.4)); crate.rotation.x = -Math.PI / 2; crate.position.y = 0.88; tag.position.set(0, 0.85, 0.7); tb.add(crate, tag); const tpl = add(O.slide("timeline", { w: 2.2 }));
  return { root, from: GO + 0.1, to: OUT + 0.3, shakes: [...OPT.map((t, i) => [t, 0.3 + 0.08 * i]), [ON, 0.7], [BOX + 0.12, 0.35]], quick: [[ON - 0.12, ON + 0.04, 4]],
    views: [[GO + 0.4, { look: [G - 0.05, 2.45, z], d: 38.5, yaw: 0.14, pitch: 0.06 }, E.io4], [RUN - 0.02, { look: [G - 0.05, 2.45, z], d: 37, yaw: -0.06, pitch: 0.07 }, E.sine], [RUN + 0.42, { look: [S[0] + 0.4, 2.3, z], d: 26.5, yaw: -0.24, pitch: 0.04 }, E.io4], [ON + 0.16, { look: [S[0] + 0.4, 2.2, z], d: 25, yaw: -0.3, pitch: 0.03 }, E.sine],
      [ON + 0.62, { look: [G + 0.1, 2.55, z], d: 34, yaw: 0.1, pitch: 0.08 }, E.io4], [DONE + 0.45, { look: [G + 0.1, 2.55, z], d: 31.5, yaw: -0.04, pitch: 0.09 }, E.sine], [BOX - 0.3, { look: [G + 0.1, 2.55, z], d: 31, yaw: -0.07, pitch: 0.09 }, E.sine], [BOX + 0.36, { look: [G, 1.95, z], d: 29, yaw: 0.14, pitch: 0.13 }, E.io3], [OUT, { look: [G - 0.05, 1.45, z], d: 26, yaw: 0, pitch: 0.14 }, E.sine]],
    update(T) {
      const lit = seg(T, ON + 0.04, ON + 0.7, E.io2), go = seg(T, OUT - 0.3, OUT - 0.02, E.in3), v = lever(T, [[ON, 1]]) + (T > ON - 0.42 && T < ON - 0.1 ? 0.05 + 0.03 * Math.sin((T - ON) * 30) : 0);
      sw.at(S[0], 0, z - 0.2); sw.u.set(v); cord.userData.run(0, lit); glow.position.set(mix(S[0] + 1, S[0] + 5.2, lit), 0.006, z + 0.6); glow.userData.run(lit, 0.42);
      // the walls swing open, fidget, and fold up again as soon as the light arrives
      W.forEach((w, i) => { const t = OPT[i], o = T < t ? E.in2(seg(T, t - 0.22, t)) : 1 + 0.12 * Math.exp(-8 * (T - t)) * Math.sin(20 * (T - t)), f0 = ON + (i < 2 ? 0.06 : 0.6), sh = seg(T, f0, f0 + (i < 2 ? 0.24 : 0.3), E.in2), a = mix(1.65, 0.2, o * (1 - sh)); w.hinge.visible = T > t - 0.22 && sh < 1; w.hinge.rotation.y = -w.s * -a * 1; w.hinge.position.y = 0; w.f.userData.play(Math.min(T, RUN)); rs[i].position.set(G + w.x + (w.s * w.w) / 2, w.y + w.h / 2, z + 0.4); rs[i].userData.run(T, t, { from: 1.0, to: 2.6 }); });
      // one slide: tiny between the walls, big when they are gone, and out when PowerPoint takes over
      const big = seg(T, ON + 0.8, ON + 1.2, E.back(1.2)), gone = seg(T, BOX - 0.28, BOX + 0.02, E.in2), k = mix(0.36, 0.86, big); plan.visible = T > GO + 0.1 && gone < 1; size(plan, k * pop(T, GO + 0.1) * (1 - gone)); plan.position.set(G - 0.35, mix(3.75, 3.34, big) + 0.05 * Math.sin(T * 2) + OPT.reduce((q, t) => q + jolt(T, t, 0.12), 0), z + mix(0.2, 0, big)); plan.rotation.z = OPT.reduce((q, t, i) => q + ring(T, t, i % 2 ? -0.05 : 0.05, 3, 6), 0); plan.userData.set(T, DONE);
      size(box, 0.85 * pop(T, ON + 0.95, BOX - 0.34)); box.position.set(G + 0.3, 0.86, z + 1.7); face(box, cam); box.userData.type(T, TYPE, SEND - 0.16); box.userData.press(T, SEND);
      // Gamma beside the box, floating
      const gi = seg(T, ON + 0.75, ON + 1.1, E.out3), gx = seg(T, BOX - 0.32, BOX - 0.04, E.in2); g.show(T > ON + 0.75 && gx < 1); g.at(mix(G - 9, G - 2.6, gi) - 5 * gx, 0.18 + 0.08 * Math.sin(T * 2.4) + jolt(T, DONE, 0.4), z + 1.8); g.sway(T, 0.22, 1); g.u.talk(T, 1); g.u.float(T);
      // PowerPoint: in the middle of his wall, then at the box
      if (T < RUN + 0.5) { p.show(true); p.hop(T, GO + 0.02, GO + 0.38, [G - 6, 0, z + 1.4], [G - 0.62, 0, z + 1.4], 2); p.o.position.y += OPT.reduce((q, t) => q + jolt(T, t - 0.05, 0.4), 0); }
      else if (T < BOX - 0.24) p.show(false); else { p.show(true); p.hop(T, BOX - 0.24, BOX + 0.12, [G - 7, 0, z + 1.9], [G - 2.25, 0, z + 1.9], 2); p.o.position.y -= 7 * go; }
      p.sway(T, T > BOX - 0.3 ? 0.3 : 0, 1); const sad = seg(T, LID, LID + 0.5, E.io2); p.o.rotation.z += -0.13 * sad; if (T > BOX - 0.3 && T < LID) p.o.rotation.z += 0.05 * seg(T, IN, LID); p.u.talk(T, 1);
      // the template goes into the box, slowly; the lid shuts; a last little hop
      const bx = G + 0.86, up = pop(T, BOX + 0.02), dn = seg(T, IN, LID - 0.1, E.io2), shut = seg(T, LID - 0.02, LID + 0.16, E.in2); tb.visible = tsh.visible = T > BOX; tb.position.set(bx, drop(T, BOX + 0.14, 5).y + 0.6 * jolt(T, LID + 0.5, 0.3) - 7 * go, z + 1.7); tb.scale.set(1, 1 - 0.1 * Math.exp(-9 * Math.max(0, T - LID - 0.14)) * (T > LID + 0.14 ? 1 : 0), 1); tsh.position.set(bx, 0.012, z + 1.8); tsh.visible = T > BOX + 0.1 && go < 0.3; crate.userData.gape(mix(0.95, 0, shut));
      size(tpl, up * (shut >= 1 ? 0 : 1)); tpl.position.set(bx + 0.03 * Math.sin(T * 9) * (1 - dn), mix(3.35, 0.92, dn), z + 1.68); tpl.rotation.set(0, 0, 0.06 * Math.sin(T * 2.4) * (1 - dn));
      // you: pushed from button to button, then the jump, then your one sentence, then a goodbye
      let q, lean = 0.08 * Math.sin(T * 5); const stops = [[G - 2.2, 2.75, z + 1.9], [G - 2.4, 0.3, z + 2.2], [G + 1.05, 2.4, z + 1.9], [G + 0.75, -0.1, z + 2.3]], run = [S[0] + 1.6, 0, z + 3];
      if (T < RUN + 0.02) { const n = OPT.filter((t) => T > t - 0.05).length; if (!n) q = hop(T, GO + 0.05, GO + 0.4, [G - 5, 0, z + 2.4], [G + 0.95, 0, z + 2.4], 1.2); else { q = hop(T, OPT[n - 1] - 0.05, OPT[n - 1] + 0.26, n > 1 ? stops[n - 2] : [G + 0.95, 0, z + 2.4], stops[n - 1], 0.6); q.y += 0.12 * Math.abs(Math.sin((T - OPT[n - 1]) * 14)); lean = 0.22 * Math.sin(T * 13); } }
      else if (T < ON + 0.85) q = hang(T, ON, run); else if (T < BOX) { q = hop(T, ON + 0.85, ON + 1.15, [G - 4, 0, z + 2], [G + 2.0, 1.35, z + 1.8], 1.4); if (T > SEND - 0.3) { const a = seg(T, SEND - 0.25, SEND, E.io2), b = seg(T, SEND + 0.08, DONE + 0.1, E.io2); q = { x: G + 2.0 + 0.45 * a * (1 - b), y: mix(1.35, -0.45, a * (1 - b)) + jolt(T, DONE + 0.1, 0.6) + 0.3 * Math.abs(Math.sin((T - DONE) * 7)) * seg(T, DONE + 0.4, DONE + 0.5), z: z + 1.8 + 0.6 * a * (1 - b), s: 0 }; } }
      else { q = hop(T, BOX, BOX + 0.35, [G + 2.0, 1.35, z + 3.0], [G - 0.62, 0, z + 3.0], 1); q.y += jolt(T, LID + 0.16, 0.3) - 7 * go; const wv = seg(T, LID + 0.25, LID + 0.35); lean = 0.05 * Math.sin(T * 3) + wv * 0.22 * Math.sin((T - LID) * 12); }
      you.at(q.x, q.y, q.z, q.s); you.u.pose(0, lean); face(you.o, cam);
      r1.position.set(S[0], 2.0, z + 1.8); r1.rotation.x = 0; r1.userData.run(T, ON, { from: 0.8, to: 3.4 });
    },
  };
}
