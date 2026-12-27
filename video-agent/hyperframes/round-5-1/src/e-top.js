// The top: all four steps at once, the cup that flies past both teams, ChatGPT's shortcut, and Gamma alone at the foot of the stairs.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, jumps, arc, drop, shock, burst, size, put, clamp, ring as wobble } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { ST, on } from "./props.js";
import { leave } from "./d-climb.js";
import { CUE } from "./script.js";

const X = ST.X, Z = ST.Z, F = CUE.all, G = CUE.chat, Q = CUE.gate, END = CUE.button.GO, LAV = new THREE.Color("#A98CC7");
const look = (x, y, i = 0) => [X + x, y, Z - 1.9 * i], HEAP = [X - 8.6, 0, Z + 3];
export function top(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), T0 = F.IN + 0.6;
  const phone = add(P.phone()), keys = phone.userData.keys.map(add), you = actor(add, O.cursor(), { k: 0.78, sh: 1.5, deep: 0.5 }), kb = actor(add, O.keyboard(), { k: 0.42, sh: 2.4 }), pc = actor(add, O.computer({ work: ["FOUND IT."] }), { k: 0.42, sh: 2 }), cl = actor(add, O.claude(), { k: 0.4, sh: 1.8 }), gpt = actor(add, O.chatgpt(), { k: 0.4, sh: 2 }), gam = actor(add, O.gamma(), { k: 0.42, sh: 2 });
  const card = add(O.term("Framework 12/70", "Designing an", "AI product")), board = add(O.scoreboard([7, 7], [7, 7], { legs: 0.5 })), cup = actor(add, P.cup(), { k: 0.4, sh: 1.5 }), iron = [P.DATE(), P.TYPE()].map(add), halo = add(shock(PAL.white, { flat: false })), party = add(burst(40, 31, { size: 0.19, speed: 9, up: 5, life: 1.3, colors: [PAL.white, PAL.black, PAL.lav, PAL.brick] }));
  // the scrap heap of the first ten seconds
  const chat = add(P.chat()), bot = add(P.robot()), two = add(P.both()), watch = add(P.stopwatch()), heap = [chat, bot, two, watch], shade = add(O.blob(6, 2.6, 0.36)), dust = add(burst(10, 8, { size: 0.16, speed: 5, up: 2, colors: [PAL.white, "#D9C8B4"] })), stars = [G.ONE, G.TWO, G.THREE].map(() => add(shock(PAL.white)));
  const PASS = [0, 1, 2].map((i) => mix(F.FLY, F.CUP, [0.3, 0.46, 0.62][i])), curve = new THREE.CatmullRomCurve3([[-6.5, 2.0, 5], [-2.2, 2.2, 4.6], [1.5, 3.9, 3.4], [1.2, 5.6, 1.4], [2.0, 7.4, -0.6], [1.0, 9.0, -2.6], [0.05, 5.6, -3.35]].map((p) => new THREE.Vector3(X + p[0], p[1], Z + p[2])), false, "centripetal"), v = new THREE.Vector3();
  return { root, from: T0, to: END + 0.35, shakes: [[F.CARD, 0.35], [F.CUP, 0.6], [G.TRY + 0.28, 0.45], [G.TRY + 0.95, 0.3]], quick: [[F.FLY, F.CUP + 0.04, 4], [G.TRY - 0.1, G.TRY + 0.95, 3]],
    views: [[F.IN + 0.62, { look: look(0.35, 4.55, 1), d: 48, yaw: -0.17, pitch: 0.07 }, E.io3], [F.PC - 0.1, { look: look(0.35, 4.55, 1), d: 46, yaw: -0.05, pitch: 0.07 }, E.sine], [CUE.all.PC + 0.45, { look: look(0.3, 4.6, 1), d: 41, yaw: 0.05, pitch: 0.06 }, E.io2], [F.KICK, { look: look(0.4, 5.1, 1.3), d: 40, yaw: 0.1, pitch: 0.06 }, E.io2], [F.YOU + 0.2, { look: look(0.4, 5.9, 1.8), d: 37, yaw: 0.04, pitch: 0.05 }, E.io2], [F.FLY + 0.3, { look: look(0.35, 4.75, 1.2), d: 45, yaw: -0.08, pitch: 0.06 }, E.io2], [F.CUP - 0.25, { look: look(0.35, 5.2, 1.4), d: 43, yaw: -0.02, pitch: 0.05 }, E.sine], [F.CUP + 0.35, { look: look(0.1, 6.75, 2.6), d: 29, yaw: 0.06, pitch: 0.04 }, E.io3], [F.OUT, { look: look(0.1, 6.75, 2.6), d: 27.5, yaw: 0.12, pitch: 0.04 }, E.sine],
      [G.IN + 0.55, { look: [HEAP[0] + 0.1, 2.1, HEAP[2]], d: 29, yaw: 0.12, pitch: 0.1 }, E.io3], [G.TRY - 0.35, { look: [HEAP[0] + 0.1, 2.1, HEAP[2]], d: 27, yaw: 0.02, pitch: 0.1 }, E.sine], [G.TRY + 0.2, { look: look(-0.1, 3.9, 0), d: 45, yaw: 0.06, pitch: 0.08 }, E.io3], [G.ONE, { look: look(-0.05, 3.6, 0), d: 40, yaw: 0.0, pitch: 0.08 }, E.io2], [Q.IN - 0.05, { look: look(0.2, 4.5, 1), d: 42, yaw: -0.08, pitch: 0.07 }, E.sine],
      [Q.IN + 0.6, { look: look(0.2, 3.9, 0.5), d: 47, yaw: 0.2, pitch: 0.05 }, E.io3], [Q.ASK, { look: look(0.2, 3.9, 0.5), d: 44, yaw: 0.02, pitch: 0.05 }, E.sine], [END - 0.02, { look: look(0.3, 3.6, 0.3), d: 41, yaw: -0.06, pitch: 0.05 }, E.sine]],
    update(T) {
      const y0 = leave(T), H = ST.H, low = T > G.IN + 0.35, down = 9 * seg(T, G.IN + 0.02, G.IN + 0.4, E.in3); // both teams jump down behind the stairs while the camera looks at the heap
      // the phone you made stays at the top; it makes room for the cup
      const m = seg(T, F.FLY, F.FLY + 0.5, E.io2), k = mix(0.82, 0.62, m), px = mix(1.55, 2.1, m); phone.scale.setScalar(k); phone.position.set(on(3, px)[0], H * 4 - y0, on(3, 0)[2]); phone.rotation.y = -0.12 + 0.05 * Math.sin(T * 1.6);
      keys.forEach((q, i) => { const [y] = P.PIECES[i]; q.position.set(phone.position.x - 0.035, phone.position.y + (2.1 + y) * k, phone.position.z + 0.33 * k); q.scale.setScalar(k * 1.02); q.rotation.y = phone.rotation.y; q.userData.m.color.copy(LAV); });
      // you, on the fourth step from now on
      const joy = seg(T, F.CUP, F.CUP + 0.08) * (1 - seg(T, F.CUP + 1.0, F.CUP + 1.3)), ux = mix(-0.75, -1.35, seg(T, F.FLY + 0.2, F.FLY + 0.6, E.io2)), u = on(3, ux); you.at(u[0], H * 4 + jolt(T, F.CARD, 0.4) + jolt(T, F.YOU, 0.9, 0.42) + 0.65 * joy * Math.abs(Math.sin((T - F.CUP) * 7)) + jolt(T, G.TWO, 0.35) + jolt(T, G.THREE, 0.45) + jolt(T, Q.LIT[3], 0.5) - y0, u[2], 0); face(you.o, cam); you.u.pose(0, 0.09 * Math.sin(T * 4) + 0.12 * seg(T, G.IN, G.IN + 0.3)); you.s.position.y = H * 4 + 0.015 - y0; you.s.material.opacity = 0.3;
      // the card of the framework, then the score, in the same place
      const c = drop(T, F.CARD, 5, { fall: 0.26, bounce: 0.15 }), co = seg(T, F.PC - 0.2, F.PC + 0.1, E.in2), ck = 0.72; card.visible = T > F.CARD - 0.26 && co < 1; card.position.set(X - 2.35, 7.35 + c.y + 6 * co, Z - 5.2); card.scale.set(ck, ck * (1 + c.s), ck); card.rotation.set(0, 0.04 * Math.sin(T * 1.6), 0.02 * Math.sin(T * 2.1));
      const bi = seg(T, F.BOARD, F.BOARD + 0.4, E.back(1.3)); board.visible = bi > 0.001 && T < G.IN + 0.5; board.scale.setScalar(0.6); board.position.set(X - 2.1, mix(1.5, 5.75, bi), Z - 6.4); board.rotation.z = wobble(T, F.CUP, 0.03, 3, 5); board.userData.flip(T, F.CUP);
      // Old AI on one and two, New AI on three
      const miss = (t) => jolt(T, t - 0.12, 1.0, 0.46), after = (s) => 0.12 * Math.sin(T * 3 + s);
      const team = T < G.IN + 0.45; [kb, pc, cl].forEach((q) => q.show(team));
      if (team) {
        const p = on(0, 2.1); kb.at(p[0], p[1] + miss(PASS[0]) + jolt(T, F.PC + 0.3, 0.4) - down, p[2]); kb.o.rotation.set(-0.35 * seg(T, PASS[0], F.CUP), -0.2 + 0.08 * Math.sin(T * 1.7), 0.03 * Math.sin(T * 2.6)); kb.s.position.y = H + 0.015; kb.u.press(T, T > PASS[0] - 0.2 && T < PASS[0] + 0.3 ? 1 : 0);
        const o = on(1, 1.75); pc.drop(T, F.PC, o, 8); pc.o.position.y += miss(PASS[1]) - down; pc.o.rotation.set(-0.3 * seg(T, PASS[1], F.CUP), -0.12, 0.03 * Math.sin(T * 2.2)); pc.s.position.y = H * 2 + 0.015; pc.u.show(T > F.PC + 0.4 && T < PASS[1] ? "work" : "idle"); pc.u.talk(T, 1);
        const q = on(2, 2.5); cl.at(q[0], q[1] + miss(PASS[2]) + jolt(T, F.KICK, 0.7) - down, q[2]).sway(T, 0.05); cl.o.rotation.z += 0.12 * seg(T, PASS[2], F.CUP) + 0.2 * jolt(T, F.KICK, 1); cl.s.position.y = H * 3 + 0.015; cl.u.talk(T, 1); cl.u.spark(T, { flares: [F.KICK] }); void after;
      }
      // "we took it away": the two iron weights fly off the stairs and stay lying at the foot
      iron.forEach((w, i) => { const t = F.KICK + 0.06 + 0.17 * i, e = seg(T, t - 0.1, t + 0.44), a = on(2, 1.6), b = [X + 2.35 + 0.95 * i, 0, Z + 4.6 - 0.5 * i]; w.visible = e > 0 && T < G.IN + 0.5; w.position.set(...arc(e, a, b, 2.2)); w.position.y += T > t + 0.44 ? jolt(T, t + 0.44, 0.25, 0.25) : 0; w.scale.setScalar(0.62 * mix(0.3, 1, Math.min(1, e * 3))); w.rotation.z = -Math.PI * 2 * (1 - e) * (i ? 1 : -1); });
      // the cup: past Keyboard, past Old Computer, past Claude, and down in front of you
      const f = seg(T, F.FLY, F.CUP); cup.show(f > 0); if (f > 0) { curve.getPoint(Math.min(1, E.io2(f) * 0.35 + f * 0.65), v); const s = f < 1 ? 0.1 : -0.25 * Math.exp(-8 * (T - F.CUP)) * Math.cos(20 * (T - F.CUP)); cup.at(v.x, v.y - (f >= 1 ? y0 : 0), v.z, s); cup.o.rotation.set(0, f < 1 ? 0 : 0.1 * Math.sin(T * 1.8), f < 1 ? -Math.PI * 2 * E.io2(f) : 0); cup.s.visible = f >= 1; cup.s.position.y = H * 4 + 0.016 - y0; }
      halo.position.set(X + 0.05, H * 4 + 0.75, Z - 3.6); halo.userData.run(T, F.CUP, { from: 0.7, to: 4 }); party.userData.run(T, F.CUP + 0.02, [X - 0.3, 6.6, Z - 3.0]);
      // down in the heap somebody raises a hand
      const hv = T > G.IN - 0.05 && T < G.TRY + 0.4; [...heap, shade].forEach((o) => { o.visible = hv; }); if (hv) { const [a, , b] = HEAP; put(two, a + 1.35, 0.5, b - 1.3, 0.72); two.rotation.set(0, 0.25, 1.15); put(bot, a + 2.5, 0.46, b - 1.9, 0.74); bot.rotation.set(0, -0.3, -1.5); put(watch, a - 2.2, 0.76, b - 1.1, 0.78); watch.rotation.set(-0.1, 0.2, 0.3); watch.userData.left(2); put(chat, a + 0.15, 0.95 + jolt(T, G.HAND, 0.4) + 0.05 * Math.sin(T * 5), b - 1.15, 1.05); chat.rotation.set(0, 0, 0.1 + 0.05 * Math.sin(T * 4)); chat.userData.arm(pop(T, G.HAND), T); shade.position.set(a + 0.6, 0.012, b - 1); }
      // Gamma stands next to it, and later alone at the foot of the stairs
      const g0 = [HEAP[0] - 1.25, 0, HEAP[2] + 1.0], g1 = [X + 2.55, 0, Z + 4.9]; gam.show(T > G.IN - 0.05 && (T < G.TRY + 0.4 || T > Q.GAMMA - 0.45)); if (T < Q.IN) gam.at(g0[0], jolt(T, G.HAND, 0.35), g0[2]).sway(T, 0.2); else { const q = jumps(T, [[0, [X + 8, 0, Z + 6]], [Q.GAMMA, g1, 1.3], [Q.ASK + 0.1, g1, 0.35]], 0.42); gam.at(q.x, q.y - y0, q.z, q.s, 0.32); gam.o.rotation.set(-0.12 * seg(T, Q.LIT[0], Q.LIT[3]), -0.3 + 0.08 * Math.sin(T * 1.7), 0.03 * Math.sin(T * 2.5)); } gam.u.talk(T, 1); gam.u.float(T);
      // ChatGPT jumps straight for step three, bumps down again, and then takes one step after the other
      const h0 = [HEAP[0] + 2.0, 0, HEAP[2] + 1.6], hitP = [X + 0.4, 3.0, Z + ST.F(2) + 1.1], up = G.TRY + 0.28, fl = [X + 1.3, 0, Z + 4.6]; gpt.show(T > G.IN - 0.05 && T < Q.IN + 0.45);
      if (T < up) { const j = seg(T, up - 0.55, up), p = arc(j, h0, hitP, 1.6); gpt.at(p[0], p[1], p[2], j > 0 ? 0.12 : 0).sway(T, 0.15); gpt.s.visible = j <= 0; }
      else if (T < G.TRY + 0.98) { const s = kfall(T, up, hitP, [on(1, 0.7), on(0, 1.0, 0.7), fl]); gpt.at(...s.p, s.s); gpt.o.rotation.set(s.r * 0.6, 0, -0.5 * s.r); gpt.s.visible = false; }
      else { const q = jumps(T, [[0, fl], [G.TRY + 1.25, fl, 0.2], [G.ONE, on(0, 2.1), 1.3], [G.NEVER + 0.2, on(0, 2.1), 0.3], [G.TWO, on(1, 1.6), 1.2], [G.THREE, on(2, 2.4), 1.2], [Q.IN + 0.42, [X + 5.5, H * 3 - 3, Z - 8], 1.5]], 0.36); gpt.at(q.x, q.y, q.z, q.s).sway(T, 0); gpt.s.position.y = Math.max(0, H * Math.floor((q.y + 0.02) / H)) + 0.015; gpt.s.visible = q.y - H * Math.floor((q.y + 0.02) / H) < 0.3 && T < Q.IN; if (T > G.NEVER && T < G.TWO - 0.3) gpt.o.rotation.y = 0.35 * Math.sin((T - G.NEVER) * 14) * Math.exp(-3 * (T - G.NEVER)); }
      gpt.u.turn(T, [G.TRY - 0.2, G.ONE, G.TWO, G.THREE]); dust.userData.run(T, up, [hitP[0], 3.4, hitP[2]]);
      stars.forEach((r, i) => { const p = on(i, [2.1, 1.6, 2.4][i]); r.position.set(p[0], p[1] + 0.02, p[2]); r.userData.run(T, [G.ONE, G.TWO, G.THREE][i], { from: 0.4, to: 1.9 }); }); void low; void clamp;
    },
  };
}
/** from where it hit, over these places down to the floor: [place, place, place], a bump on each */
function kfall(T, t, from, stops) { const ts = [0.24, 0.45, 0.68], x = T - t; let i = 0; while (i < 2 && x > ts[i]) i += 1; const a = i ? stops[i - 1] : from, t0 = i ? ts[i - 1] : 0, p = clamp((x - t0) / (ts[i] - t0)); const q = arc(p, a, stops[i], i ? 0.35 : 0.02); if (!i) q[1] = mix(a[1], stops[0][1], p * p); return { p: q, s: -0.18 * Math.exp(-10 * (x - t0)), r: Math.sin(Math.PI * clamp(x / 0.7)) }; }
