// What it means for you: design for what people already know. Then the computer that does exactly what it's told, and the button.
import { THREE, PAL, E, seg, mix, kf, clamp, ring, label, blob, card, decal, print, rr, face, pop, drop, hop, jolt, put, size, shock, burst, floor, mesh, group, rbox, mat, tint } from "./lib.js";
import * as O from "./objects.js";
import { CUE, DURATION, CHANNEL, PLATFORMS } from "./script.js";

const B = [310, 0, -82], N = [330, 0, -82], Z = [350, 0, -82], PI = Math.PI, TAU = 0;
/** one slide, after n commands: layout, rectangle, colour, typing, size, lining up */
const slide = (n) => (x, w, h) => {
  x.strokeStyle = "#CDBBA6"; x.lineWidth = 0.035; x.setLineDash([0.12, 0.09]); if (n >= 1 && n < 6) { x.strokeRect(0.35, 0.3, w - 0.7, h - 0.6); x.beginPath(); x.moveTo(w / 2, 0.3); x.lineTo(w / 2, h - 0.3); x.stroke(); } x.setLineDash([]);
  const off = n >= 6 ? 0 : 0.28, rw = 3.7, rh = 1.15, X = w / 2 - rw / 2 + off, Y = h / 2 - rh / 2 - off * 0.6; if (n >= 2) { rr(x, X, Y, rw, rh, 0.14); if (n >= 3) { x.fillStyle = PAL.black; x.fill(); } x.lineWidth = 0.06; x.strokeStyle = PAL.black; x.stroke(); }
  if (n >= 4) { const k = n >= 5 ? 0.46 : 0.22; print(x, "HELLO", X + rw / 2, Y + rh / 2 + k / 2, k, { set: "head", color: PAL.white }); }
};
export function next(scene, { cam, platform }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o);
  const { IN, DESIGN, PEOPLE, KNOW, PC, TOLD, NEXT, STEP, SLIDE, GO, PRESS } = CUE.next;
  add(floor(B[0] + 20, B[2], 108, 60));
  // ---- the canvas: a screen with one big thing on it that everybody already knows
  const bd = add(card(5.6, 3.3, 0.3, (x, w, h) => { x.fillStyle = "#DCCDBC"; for (let a = 0.25; a < w; a += 0.42) for (let b = 0.23; b < h; b += 0.42) { x.beginPath(); x.arc(a, b, 0.03, 0, 7); x.fill(); } })), bsh = add(blob(7, 2.2, 0.3)), chip = add(group(mesh(rbox(3.7, 1.15, 0.3, 0.42, 6), mat.black()), decal(3.6, 1.05, (x, w, h) => print(x, "JUST TALK", w / 2, h / 2 + 0.2, 0.4, { set: "head" }), { ppu: 180 }))), tag = add(label("DESIGNER", { h: 0.5, fill: PAL.brick })), ok = add(O.badge("check", 0.62)); chip.children[1].position.z = 0.16;
  const old = O.parents().map(add), osh = old.map(() => add(blob(1.6, 0.8, 0.4))), hi = add(O.bubble("oh, easy!", { h: 0.85, fill: PAL.white, side: -1, edge: 0.05 }));
  // ---- the old computer builds one slide, command by command
  const pc = add(O.computer()), psh = add(blob(3.8, 1.7, 0.4)), slides = [0, 1, 2, 3, 4, 5, 6].map((n) => add(card(5.0, 2.5, 0.2, slide(n), { edge: 0.07, rim: 0.05, gap: 0.05 }))), cmds = [1, 2, 3, 4, 5, 6].map((n) => add(label("COMMAND " + n, { h: 0.66, fill: PAL.brick }))), many = add(label("HOW MANY ?", { h: 0.72, fill: PAL.brick }));
  // ---- the button
  const word = PLATFORMS[platform], after = { SUBSCRIBE: "SUBSCRIBED", FOLLOW: "FOLLOWING" }[word], BW = 6.9, BH = 1.75, bm = mat.brick(), btn = add(group(mesh(rbox(BW, BH, 0.9, 0.42, 6), bm))), say = (t, c) => { const d = decal(BW - 0.4, BH - 0.4, (x, w, h) => { const k = Math.min(0.66, 0.668 * (w - 0.3) / Math.max(1, print(x, t, -99, -99, 0.668, { set: "head" }))); print(x, t, w / 2, h / 2 + k / 2, k, { set: "head", color: c }); }, { ppu: 170 }); d.position.z = 0.47; btn.add(d); return d; }, t1 = say(word, PAL.white), t2 = say(after, PAL.black), base = add(mesh(rbox(BW + 0.5, 0.5, 1.7, 0.2, 4), mat.black())), zsh = add(blob(10, 3, 0.38)), name = add(label(CHANNEL.toUpperCase(), { h: 0.6 }));
  const team = [[O.whatsapp(), 0.4, -3.05], [O.chatgpt(), 0.43, -1.5], [O.computer(), 0.44, 0.1], [O.claude(), 0.41, 1.65], [O.keyboard(), 0.34, 3.12]].map(([o, k, x], i) => { add(o); return { o, k, x, t: GO + 0.3 + 0.07 * [2, 1, 0, 1, 2][i], z: -1.1 + 0.25 * (i % 2) }; }), ringB = add(shock(PAL.white, { flat: false, w: 0.045 })), party = add(burst(44, 77, { size: 0.21, speed: 12, up: 5, life: 1.3, colors: [PAL.lav, PAL.white, PAL.black, PAL.brick] }));


  const you = add(O.cursor()), ush = add(blob(1.3, 0.7, 0.4));
  return { root, from: IN - 0.25, to: DURATION + 1, shakes: [[PC + 0.3, 0.5], [SLIDE, 0.5], [PRESS, 0.6]], quick: [[PRESS - 0.08, PRESS + 0.1, 3]],
    views: [
      [IN + 0.42, { look: [B[0] + 0.3, 2.45, B[2]], d: 34.5, yaw: 0.16, pitch: 0.08 }, E.io4], [PC - 0.1, { look: [B[0] + 0.3, 2.45, B[2]], d: 33.5, yaw: -0.04, pitch: 0.09 }, E.sine], [PC + 0.28, { look: [N[0], 1.9, N[2]], d: 27, yaw: 0.14, pitch: 0.08 }, E.io4], [NEXT - 0.1, { look: [N[0], 1.9, N[2]], d: 26, yaw: 0.04, pitch: 0.09 }, E.sine],
      [NEXT + 0.35, { look: [N[0], 2.6, N[2]], d: 32.5, yaw: 0.04, pitch: 0.08 }, E.io3], [GO - 0.02, { look: [N[0], 2.6, N[2]], d: 31, yaw: -0.12, pitch: 0.08 }, E.sine], [GO + 0.32, { look: [Z[0], 2.2, Z[2]], d: 33, yaw: -0.12, pitch: 0.08 }, E.io4], [PRESS, { look: [Z[0], 2.2, Z[2]], d: 32, yaw: -0.02, pitch: 0.09 }, E.sine], [DURATION + 0.5, { look: [Z[0], 2.2, Z[2]], d: 31, yaw: 0.1, pitch: 0.1 }, E.sine],
    ],
    update(T) {
      const show = (v, ...o) => { o.forEach((x) => { x.visible = v; }); return v; }, bob = (k, f = 7) => Math.abs(Math.sin(T * f + k)), a = T < PC + 0.2, z = T >= GO + 0.14, b = T > PC - 0.05 && !z; let q = null, k = 0.62, lean = 0, st = 0; ush.visible = true;
      show(a, bd, bsh, chip, ...old, ...osh); show(b, pc, psh); show(z, btn, base, zsh, name, ...team.map((t) => t.o));
      if (a) {
        const p = seg(T, DESIGN + 0.05, PEOPLE - 0.06, E.io2), up = 3.35; bd.position.set(B[0], up + 0.04 * Math.sin(T * 2), B[2]); bsh.position.set(B[0], 0.012, B[2]); chip.position.set(B[0] + mix(1.5, 0, p), up + mix(-1.1, 0, p), B[2] + 0.3 + 0.35 * Math.sin(PI * p)); chip.rotation.z = -0.24 * (1 - p); chip.scale.setScalar(1 + 0.08 * Math.exp(-9 * Math.max(0, T - PEOPLE)) * Math.sin(20 * Math.max(0, T - PEOPLE)));
        const cx = chip.position.x + 1.55, cy = chip.position.y - 0.4; q = { x: cx + 0.69 * k, y: cy - 1.56 * k, z: B[2] + 1.2, s: 0 }; ush.visible = false; size(tag, pop(T, DESIGN + 0.2, PC - 0.05)); tag.position.set(q.x + 0.75, q.y - 0.05, q.z + 0.1); face(tag, cam);
        old.forEach((o, i) => { const h = hop(T, PEOPLE + 0.02 + 0.08 * i, PEOPLE + 0.36 + 0.08 * i, [B[0] - 6, 0, B[2] + 1.8], [B[0] - 2.4 + i * 1.3, 0, B[2] + 1.8], 1.1); put(o, h.x, h.y + 0.3 * bob(i) * seg(T, KNOW, KNOW + 0.15), h.z, 0.86); o.userData.pose(h.s, 0.06 * Math.sin(T * 5 + i)); face(o, cam); osh[i].position.set(h.x, 0.012, h.z + 0.05); osh[i].userData.lift(h.y); });
      } else tag.visible = false;
      size(ok, pop(T, KNOW, PC)); ok.position.set(B[0] + 2.7, 4.95, B[2] + 0.8); face(ok, cam); size(hi, pop(T, KNOW + 0.1, PC)); hi.position.set(B[0] + 0.75, 1.5, B[2] + 2.2); face(hi, cam);
      if (b) {
        const d = drop(T, PC + 0.3, 6, { fall: 0.3 }), m = seg(T, NEXT, NEXT + 0.32, E.io2), kk = mix(1.05, 0.68, m), x = N[0] - 1.6 * m, hit = STEP.reduce((v, t) => v + jolt(T, t, 0.16, 0.18), 0); put(pc, x, d.y + hit, N[2] + 0.3 * m, kk, d.s); pc.userData.show(T < TOLD ? "idle" : "told"); pc.userData.talk(T, 1); psh.position.set(x, 0.012, N[2] + 0.4); psh.userData.lift(d.y);
        q = hop(T, NEXT, NEXT + 0.36, [N[0] + 2.35, 0, N[2] + 1.6], [N[0] + 0.4, 0, N[2] + 1.6], 0.9); q.y += hit * 1.4; k = 0.7;
      }
      const n = STEP.filter((t) => T >= t).length; slides.forEach((o, i) => { size(o, b && i === n ? pop(T, NEXT + 0.12) * (1 + 0.05 * Math.exp(-10 * Math.max(0, T - (STEP[n - 1] || 0))) * (n > 0 ? 1 : 0)) : 0); o.position.set(N[0], 4.0, N[2]); face(o, cam); });
      cmds.forEach((o, i) => { size(o, b && i === n - 1 && T < SLIDE ? 1 : 0); o.position.set(N[0] + 1.55, 1.95, N[2] + 1.2); face(o, cam); }); size(many, b ? pop(T, SLIDE) : 0); many.position.set(N[0] + 1.5, 1.95, N[2] + 1.2); face(many, cam); many.rotateZ(ring(T, SLIDE, 0.12, 2.2, 5));
      if (z) {
        const rise = E.back(1.5)(seg(T, GO + 0.1, GO + 0.46)), dn = T > PRESS - 0.06 ? 0.3 * seg(T, PRESS - 0.06, PRESS) * (1 - 0.55 * seg(T, PRESS + 0.06, PRESS + 0.24, E.back(2))) : 0, on = seg(T, PRESS, PRESS + 0.1), hum = T < PRESS ? 0.018 * Math.sin(T * 9) : 0.05 * Math.exp(-6 * (T - PRESS)) * Math.sin(24 * (T - PRESS)); btn.position.set(Z[0], mix(-2.2, 1.45, rise), Z[2] + 0.35 - dn); btn.scale.set(1 + hum, 1 + hum, 1); base.position.set(Z[0], mix(-1.5, 0.25, rise), Z[2]); zsh.position.set(Z[0], 0.013, Z[2] + 0.4); tint(bm.color, "#A5443D", "#A083C2", on); t1.material.opacity = 1 - on; t2.material.opacity = on; t2.visible = on > 0; t1.visible = on < 1;
        name.position.set(Z[0], 0.27, Z[2] + 1.05); name.scale.setScalar(Math.max(0.001, pop(T, GO + 0.5)));
        team.forEach((m, i) => { const p = E.back(1.9)(seg(T, m.t, m.t + 0.3)), joy = seg(T, PRESS, PRESS + 0.12); put(m.o, Z[0] + m.x, mix(0.1, 2.42, p) + 0.5 * bob(i * 0.8, 7.2) * joy * (1 - 0.6 * seg(T, PRESS + 0.7, PRESS + 1.3)), Z[2] + m.z, m.k); m.o.rotation.z = 0.07 * Math.sin(T * 5 + i); }); team[1].o.userData.turn(T, [GO + 0.55, PRESS, PRESS + 0.45, PRESS + 0.9]); team[3].o.userData.spark(T, { in: GO + 0.36, flares: [PRESS, PRESS + 0.5] }); team[4].o.userData.press(T, 1);
        const go = kf(T, [GO + 0.25, 0], [PRESS - 0.3, 1, E.io2]), tap = T > PRESS - 0.3 ? -0.75 * Math.sin(PI * clamp((T - PRESS + 0.3) / 0.6)) : 0, back = seg(T, PRESS + 0.2, PRESS + 0.6, E.io2); k = 0.8; q = { x: Z[0] + mix(5.6, 3.1, go) + 0.1 * back, y: mix(-1.3, -0.28, go) + 0.12 * Math.sin(T * 4) * back, z: Z[2] + 2.5 + tap, s: 0 }; lean = 0.12 * tap; ush.visible = false;
      }
      ringB.position.set(Z[0], 1.45, Z[2] + 0.9); ringB.scale.setScalar(1); ringB.userData.run(T, PRESS, { from: 1.5, to: 6.5 }); party.userData.run(T, PRESS + 0.01, [Z[0] + 0.4, 2.0, Z[2] + 1.0]);
      if (q) { put(you, q.x, q.y, q.z, k); you.userData.pose(st + q.s, lean + 0.05 * Math.sin(T * 6)); face(you, cam); ush.position.set(q.x, 0.014, q.z + 0.05); if (ush.visible) ush.userData.lift(q.y); }
    },
  };
}
