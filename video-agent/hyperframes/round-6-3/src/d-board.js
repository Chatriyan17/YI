// Lines b1 to b5 and c1 to "it's gone": the whiteboard fills up, one line too many pushes the first one off, and Old Computer's drawer still has it.
import { THREE, PAL, E, seg, mix, actor, face, jolt, drop, shock, burst, put, show, pop, size, jumps, kf, clamp, hash } from "./lib.js";
import * as O from "./objects.js";
import * as R from "./props.js";
import { CUE, at } from "./script.js";

const { BD, PL, DR } = R, X = 80, DX = 88.6, Z = -82, DZ = -92; // the drawer's chest stands further back, so the drawer can come out as long as a corridor
export function whiteboard(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), B = CUE.board, D = CUE.files;
  const wall = add(new THREE.Group()), bd = R.board(), L = R.LINES6(), btn = R.okButton(0.98), sh = add(O.blob(9.5, 3, 0.42)), cur = actor(add, R.curtain(), { k: 1, sh: 3.4 }), term = add(O.term("Term 15/70", "Context window")), kb = actor(add, O.keyboard(), { k: 0.42, sh: 2.4 }), you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.55, dz: 0.05 });
  wall.add(bd, btn, ...L); const row = bd.userData.row, dustA = add(R.dust(12, 4, 2.2)), ring = add(shock(PAL.white)), poofs = [B.RULE, ...B.STICK].map((_, i) => add(burst(8, 40 + i, { size: 0.11, speed: 5, up: 1, life: 0.6, colors: [PAL.white, PAL.lav] })));
  const dr = add(R.drawer()), dsh = add(O.blob(6, 4, 0.4)), dsh2 = add(O.blob(5.4, 15, 0.3)), pc = actor(add, O.computer({ keep: ["EVERY", "NOTE.", "SAVED."] }), { k: 0.62, sh: 2.4 }), saved = add(R.plate("ROUND BUTTONS", "brick", { w: 3.5, h: 0.8, d: 0.22 })), puff = add(R.dust(14, 9, 1.9)), ok = add(O.badge("check", 0.62)), no = add(O.badge("cross", 0.62));
  const gap = add(O.decal(PL.w, PL.h, (x, w, h) => { x.setLineDash([0.2, 0.14]); x.lineWidth = 0.07; x.strokeStyle = PAL.brick; O.rr(x, 0.06, 0.06, w - 0.12, h - 0.12, 0.13); x.stroke(); }, { ppu: 160 }));
  const HIT = [B.RULE, ...B.STICK], from = [[-6, 3, 6], [-7, 1, 7], [6, 6, 8], [-2, 9, 6]];
  return { root, from: B.IN - 0.1, to: D.OUT + 0.3, shakes: [[B.UP, 0.35], [B.RULE, 0.3], ...B.STICK.map((t) => [t, 0.18]), [B.PUSH + 0.12, 0.4], [B.THUD, 0.55]], quick: [],
    views: [[B.IN + 0.42, { look: [X - 0.3, 2.7, Z], d: 39, yaw: -0.14, pitch: 0.05 }, E.io4], [B.CARD - 0.2, { look: [X - 0.25, 2.7, Z], d: 38, yaw: 0.02, pitch: 0.06 }, E.sine], [B.STICK[0] - 0.25, { look: [X - 0.25, 2.7, Z], d: 37.5, yaw: 0.08, pitch: 0.06 }, E.sine], [B.STICK[2] + 0.1, { look: [X - 0.3, 2.7, Z], d: 38.5, yaw: 0.1, pitch: 0.06 }, E.sine], [B.OPEN + 0.25, { look: [X - 1.5, 2.6, Z], d: 45, yaw: 0.14, pitch: 0.08 }, E.io3], [B.STICK[3] + 0.1, { look: [X - 1.3, 2.6, Z], d: 44, yaw: 0.1, pitch: 0.08 }, E.sine], [B.FULL, { look: [X - 0.35, 2.7, Z], d: 39.5, yaw: -0.02, pitch: 0.06 }, E.io2],
      [B.PRESS + 0.2, { look: [X - 0.35, 2.75, Z], d: 39, yaw: -0.08, pitch: 0.05 }, E.sine], [B.PUSH + 0.2, { look: [X - 0.45, 3.55, Z], d: 42, yaw: -0.12, pitch: 0.03 }, E.io2], [B.FALL + 0.3, { look: [X - 0.85, 3.85, Z], d: 45, yaw: -0.1, pitch: 0.04 }, E.io2], [B.THUD, { look: [X - 0.85, 2.75, Z], d: 46, yaw: -0.02, pitch: 0.1 }, E.sine], [D.IN, { look: [X - 0.8, 2.6, Z], d: 43, yaw: 0.0, pitch: 0.11 }, E.sine],
      [D.IN + 0.45, { look: [DX - 0.1, 2.25, DZ + 1.6], d: 38, yaw: -0.16, pitch: 0.2 }, E.io4], [D.NOTE + 0.15, { look: [DX - 0.1, 2.55, DZ + 1.6], d: 31, yaw: -0.1, pitch: 0.27 }, E.io2], [D.GONE - 0.6, { look: [DX - 0.1, 2.6, DZ + 1.6], d: 29.5, yaw: -0.04, pitch: 0.25 }, E.sine], [D.GONE - 0.02, { look: [X - 0.4, 3.6, Z], d: 38, yaw: 0.06, pitch: 0.04 }, E.io3], [D.OUT, { look: [X - 0.4, 3.6, Z], d: 37, yaw: 0.1, pitch: 0.04 }, E.sine]],
    update(T) {
      const go = seg(T, D.OUT - 0.1, D.OUT + 0.26, E.in3), rise = E.back(1.3)(seg(T, B.UP - 0.42, B.UP)), sag = 0.05 * Math.exp(-6 * Math.max(0, T - B.UP)) * Math.sin(18 * Math.max(0, T - B.UP));
      wall.position.set(X, mix(-7.2, 0, rise) - sag - 8 * go, Z); wall.rotation.z = HIT.reduce((v, t, i) => v + (T > t ? 0.007 * (i % 2 ? 1 : -1) * Math.exp(-7 * (T - t)) * Math.sin(22 * (T - t)) : 0), 0); sh.position.set(X, 0.012, Z + 0.2); sh.material.opacity = 0.42 * rise * (1 - go);
      // one line too many: it leans on the stack (PRESS), then everything goes up by one (PUSH)
      const lean = 0.13 * seg(T, B.PRESS, B.PRESS + 0.25, E.out2) + 0.02 * Math.sin(T * 40) * seg(T, B.PRESS + 0.1, B.PUSH - 0.1) * (T < B.PUSH - 0.1 ? 1 : 0), push = Math.max(lean * (T < B.PUSH - 0.1 ? 1 : 1), mix(0.13, 1, E.back(1.2)(seg(T, B.PUSH - 0.1, B.PUSH + 0.14)))) * (T > B.PRESS ? 1 : 0), up = BD.row * (T < B.PUSH - 0.1 ? lean * (T > B.PRESS ? 1 : 0) : push);
      L.forEach((p, i) => {
        if (i === 0) return; const y = row(i) + up;
        if (i < 5) { const t = B.STICK[i - 1], f = from[i - 1], q = seg(T, t - (i === 4 ? 0.95 : 0.34), t, i === 4 ? E.lin : E.in2); p.visible = q > 0;
          if (i < 4) { p.position.set(BD.x + f[0] * (1 - q), y + f[1] * (1 - q) * (1 - q), BD.z + f[2] * (1 - q)); p.rotation.set(0.7 * (1 - q), -0.5 * (1 - q), 0.35 * (1 - q) * (i % 2 ? 1 : -1)); }
          else { const a = seg(T, t - 0.95, t - 0.2, E.io2), b = seg(T, t - 0.2, t, E.in2); p.position.set(mix(-5.6, BD.x, seg(a, 0.35, 1)), mix(y - 0.25 + 0.16 * Math.abs(Math.sin(a * 11)), y, b), mix(mix(-2.6, 1.6, seg(a, 0, 0.45)), BD.z, b)); p.rotation.set(0, mix(1.5, 0, seg(a, 0.3, 0.85)), 0.07 * Math.sin(a * 11) * (1 - b)); } // it sneaks out on tiptoe
          const x = T - t; p.scale.setScalar(1 + (x > 0 ? 0.07 * Math.exp(-9 * x) * Math.cos(24 * x) : 0));
        } else { const q = seg(T, B.PRESS - 0.4, B.PRESS, E.out3); p.visible = q > 0 && T > B.PRESS - 0.4; p.position.set(BD.x, mix(-1.4, row(5), q) + up, BD.z + 0.02); p.rotation.set(0, 0, 0); }
      });
      // the first line: it hangs over the edge, tips to the side, slides off and falls past the board, slow and heavy
      const r = L[0], q0 = seg(T, B.RULE - 0.3, B.RULE, E.in2), wob = 0.035 * Math.sin((T - B.PUSH) * 8) * seg(T, B.PUSH + 0.1, B.PUSH + 0.3), F = B.FALL, tip = seg(T, F, F + 0.55, E.in2), fall = seg(T, F + 0.38, B.THUD, E.in2), away = T > B.THUD ? 1 : 0; r.visible = q0 > 0;
      if (T < F) { r.position.set(BD.x, row(0) + up + 5 * (1 - q0), BD.z + 5 * (1 - q0)); r.rotation.set(-0.8 * (1 - q0), 0, wob); r.scale.setScalar(1 + (T > B.RULE ? 0.09 * Math.exp(-9 * (T - B.RULE)) * Math.cos(24 * (T - B.RULE)) : 0)); }
      else { const y0 = row(0) + BD.row, a = mix(wob * (1 - tip), 0.62, tip) + 1.05 * fall, bump = away ? jolt(T, B.THUD, 0.35, 0.3) : 0; r.scale.setScalar(1); r.position.set(BD.x - 1.75 * tip - 2.35 * seg(fall, 0, 0.8, E.out2), mix(y0 + 0.1 * tip, 2.28, fall) + bump, mix(BD.z, -1.0, seg(fall, 0, 0.6))); r.rotation.set(0, 0.25 * fall, a); if (away) { const s = seg(T, B.THUD + 0.05, B.THUD + 0.42, E.in2); r.rotation.z = mix(1.67, 0.03, s); r.position.y = mix(2.28 + bump, 0.42, s) + 1.0 * s * (1 - s); r.position.x = BD.x - 4.1 + 2.1 * s; r.position.z = -1.0 - 0.4 * s; r.rotation.y = 0.25 * (1 - s); } }
      dustA.position.set(X - 5.2, 0.05, Z - 0.6); dustA.userData.run(T, B.THUD);
      HIT.forEach((t, i) => poofs[i].userData.run(T, t, [X + BD.x + (i % 2 ? 2.2 : -2.2), row(i), Z + 0.7]));
      // the button right next to its rule: round, and it grows four corners while the rule falls
      const sq = seg(T, F + 0.35, B.THUD + 0.02, E.io2), bt = B.RULE + 0.28; size(btn, pop(T, bt) * (1 + (T > B.THUD ? 0.1 * Math.exp(-7 * (T - B.THUD)) * Math.cos(20 * (T - B.THUD)) : 0))); btn.position.set(BD.side, 3.95, BD.z + 0.12); btn.userData.shape(sq); btn.rotation.set(0, 0.06 * Math.sin(T * 1.7), sq > 0 && sq < 1 ? 0.06 * Math.sin(T * 30) * (1 - sq) : 0);
      // the card with the term, on the empty half of the board
      size(term, 0.92 * pop(T, B.CARD, B.STICK[0] - 0.42)); term.position.set(X - 0.45, 2.2, Z + 1.7); face(term, cam); term.rotateZ(-0.02);
      // the curtain next to the board
      const cin = E.out3(seg(T, B.OPEN - 0.75, B.OPEN - 0.25)), cout = seg(T, B.STICK[3] + 0.15, B.STICK[3] + 0.5, E.in3); if (cur.show(cin > 0 && cout < 1)) { cur.at(X - 5.6, 0.0 - 5 * cout + 4.6 * (cin - 1), Z + 0.1); cur.o.rotation.y = 0.12; cur.u.open(seg(T, B.OPEN, B.OPEN + 0.25, E.out3) * (1 - seg(T, B.STICK[3] - 0.25, B.STICK[3] + 0.05))); }
      if (kb.show(T > B.KB - 0.35 && T < D.IN + 0.4)) { const w = jumps(T, [[B.KB - 0.4, [X - 6, 0, Z + 3]], [B.KB + 0.03, [X - 2.7, 0, Z + 3.6], 1.8], [B.PUSH + 0.7, [X + 1.1, 0, Z + 3.0], 1.0]], 0.38); kb.at(w.x, w.y + jolt(T, B.FULL, 0.4) + jolt(T, B.PUSH + 0.12, 0.35) + jolt(T, B.THUD, 0.4), w.z, w.s).sway(T, 0.12 - 0.25 * seg(T, B.PUSH, B.PUSH + 0.3)); kb.u.talk(T, 1); }
      const pl = E.back(0.7)(seg(T, D.PULL, D.PULL + 0.55, E.io2)); dr.userData.pull(pl); // before you: you run on it
      // you: on the tray, up on the frame when it gets tight, hanging over the edge when your line goes, then along the drawer
      const TR = [X + BD.side + 0.55, BD.y0 + 0.12, Z + 0.55], TP = [X + BD.side - 0.4, BD.top + 0.17, Z + 0.1], run = (i) => [DX, 1.95 + 0.0, DZ + dr.userData.box.position.z + dr.userData.zOf(i)];
      if (T < D.IN + 0.12) { const w = jumps(T, [[B.UP - 0.3, [X + 3.2, 0, Z + 2.4]], [B.RULE + 0.1, TR, 1.4], [B.PRESS + 0.3, TP, 1.1], [B.FALL + 0.5, [X - 3.2, BD.top + 0.17, Z + 0.1], 0.7]], 0.42), lean2 = seg(T, B.FALL + 0.5, B.FALL + 0.8, E.out2); you.at(w.x, w.y + HIT.reduce((v, t) => v + jolt(T, t, 0.22), 0), w.z, w.s); you.s.visible = w.y < 0.6; you.u.pose(0, 0.1 * Math.sin(T * 5) + 0.38 * lean2); }
      else { const t0 = D.PULL + 0.42, n = DR.n, u = clamp((T - t0) / (D.NOTE - 0.15 - t0)) * (n - 1), i = Math.min(n - 2, Math.floor(u)), f = u - i, a = run(i), b = run(i + 1), end = seg(T, D.NOTE - 0.15, D.NOTE + 0.15, E.io2); you.at(DX - 0.8 * end, mix(a[1], b[1], f) + 0.26 * 4 * f * (1 - f) * (u < n - 1 ? 1 : 0) + 0.55 * end + jolt(T, D.HERE, 0.45), mix(a[2], b[2], f) + 0.05 + 0.3 * end); you.s.visible = false; you.u.pose(0, 0.13 * Math.sin(T * 9)); you.show(T > D.IN + 0.3 && T < D.GONE - 0.25); you.s.visible = false; }
      face(you.o, cam);
      // the drawer
      const don = T > D.IN - 0.05; show(don, dr, dsh, dsh2); dr.position.set(DX, -8 * go, DZ); dsh.position.set(DX, 0.012, DZ - 1); dsh2.position.set(DX, 0.013, DZ + 6); dsh2.visible = don && pl > 0.4 && go < 0.3; dr.userData.notes.forEach((_, i) => { const t = D.PULL + 0.42 + ((D.NOTE - 0.15 - D.PULL - 0.42) * i) / (DR.n - 1), x = T - t; dr.userData.bow(i, 0.05 * Math.sin(i * 2.1) + (x > 0 ? 0.38 * Math.exp(-4 * x) * Math.cos(9 * x) + 0.1 : 0)); });
      if (pc.show(don)) { pc.at(DX + 1.1, DR.h + 0.12 + 0.16 * jolt(T, D.PULL, 1) - 8 * go, DZ - 1.5).sway(T, -0.1); pc.s.visible = false; pc.u.show(T > D.PULL ? "keep" : "idle"); pc.u.talk(T, 1); }
      const nz = DZ + dr.userData.box.position.z + dr.userData.zOf(DR.n - 1) + 0.25, np = E.back(1.6)(seg(T, D.NOTE - 0.1, D.NOTE + 0.25)); saved.visible = T > D.NOTE - 0.12 && go < 1; saved.position.set(DX - 0.05, mix(0.9, 2.1, np) - 8 * go, nz); saved.rotation.set(-0.12, 0, -0.03 + 0.02 * Math.sin(T * 3)); puff.position.set(DX, 1.9, nz - 0.55); puff.userData.run(T, D.NOTE);
      size(ok, pop(T, D.HERE)); ok.position.set(DX - 1.95, 2.75, nz + 0.4); face(ok, cam); size(no, pop(T, D.GONE) * (1 - go)); no.position.set(X + BD.x + 2.35, row(0) + BD.row + 0.25, Z + 0.9); face(no, cam);
      gap.visible = T > D.GONE - 0.5 && go < 0.5; gap.position.set(X + BD.x, row(0) + BD.row + 0.1, Z + BD.z); 
    },
  };
}
