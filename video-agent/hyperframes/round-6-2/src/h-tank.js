// What it costs: a battery as big as a room, and every piece takes a sip. Behind the curtain more pieces are running, and they drink too.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, jumps, arc, clamp, mat, mesh, rbox, group } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const B = [229, 0, -82], c = CUE.tank, TX = 0.15, BY = 0.85, H = 0.95, CX = 1.75, CY = 2.35;
const DRINK = [...c.SIP.map((t, i) => [t, [0.87, 0.75, 0.64][i]]), ...c.THINK.map((t, i) => [t, [0.54, 0.44, 0.34, 0.25][i]]), [c.GULP1, 0.19], [c.GULP2, 0.12]];
export function tank(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); root.position.set(...B); const add = (o) => (root.add(o), o), k = mat.black(), w = mat.white();
  const bat = add(P.battery()), sb = add(O.blob(5, 3, 0.4)), belt = add(mesh(rbox(24, 0.42, 1.5, 0.2, 4), k, P.at(0, BY - 0.21, 1.3))), sh = add(O.blob(20, 3.4, 0.32)), dots = Array.from({ length: 18 }, () => add(mesh(rbox(0.45, 0.09, 0.05, 0.03, 2), w, P.at(0, BY - 0.21, 2.07)))), cur = add(P.curtain(3.3, 2.0)), b2 = add(mesh(rbox(3.2, 0.2, 0.8, 0.08, 3), k, P.at(CX, CY + 0.1, -1.3)));
  bat.position.set(-2.45, 0, -0.9); sb.position.set(-2.45, 0.012, -0.6); sh.position.set(0, 0.012, 1.6); cur.position.set(CX, CY, -0.5);
  // one pipe to the belt, one behind the curtain
  const pipe = (pts, r) => add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, "catmullrom", 0.08), 60, r, 12), k)); pipe([[-1.4, 0.3, -0.9], [-0.45, 0.3, -0.9], [-0.35, 0.4, -0.9], [-0.35, 2.55, -0.4], [-0.3, 2.65, 0.2], [TX, 2.65, 1.2], [TX, 2.6, 1.3], [TX, 2.35, 1.3]], 0.13); add(mesh(new THREE.CylinderGeometry(0.2, 0.28, 0.3, 24), k, P.at(TX, 2.3, 1.3)));
  const drops = DRINK.map(() => add(mesh(new THREE.SphereGeometry(0.17, 18, 14), mat.lav()))), row = ["You", "have", "forty"].map((t) => { const a = add(P.piece(t, H, { m: mat.white() })), b = add(P.piece(t, H)); return [a, b]; }), hid = c.THINK.map(() => { const p = add(P.piece("...", 0.95, { m: mat.white() })); return p; });
  const ty = add(P.piece("thank you", 0.7, { m: mat.brick(), ink: PAL.white })), yw = add(P.piece("you're welcome", 0.7)), kb = actor(add, O.keyboard(), { k: 0.44, sh: 2.4 }), gpt = actor(add, O.chatgpt(), { k: 0.46, sh: 1.6 }), you = actor(add, O.cursor(), { k: 0.72, sh: 1.2, deep: 0.5 });
  const LAVC = new THREE.Color(P.LAV), WHT = new THREE.Color("#F3EFF2");
  return { root, from: c.IN - 0.1, to: c.OUT + 0.3, shakes: [], quick: [],
    views: [[c.IN + 0.42, { look: [B[0] - 0.45, 2.45, B[2]], d: 34, yaw: 0.14, pitch: 0.14 }, E.io4], [c.OPEN, { look: [B[0] - 0.4, 2.45, B[2]], d: 34, yaw: 0.02, pitch: 0.14 }, E.sine], [c.OPEN + 0.5, { look: [B[0] - 0.2, 2.5, B[2]], d: 32.5, yaw: -0.08, pitch: 0.13 }, E.io2], [c.PUT - 0.5, { look: [B[0] - 0.2, 2.5, B[2]], d: 32, yaw: -0.12, pitch: 0.13 }, E.sine], [c.PUT, { look: [B[0] - 0.4, 2.3, B[2]], d: 33, yaw: 0.0, pitch: 0.15 }, E.io2], [c.STARE, { look: [B[0] - 0.4, 2.3, B[2]], d: 32.5, yaw: 0.05, pitch: 0.15 }, E.sine], [c.OUT, { look: [B[0] - 0.6, 2.3, B[2]], d: 31, yaw: 0.08, pitch: 0.15 }, E.io2]],
    update(T) {
      const go = 8 * seg(T, c.OUT - 0.3, c.OUT - 0.02, E.in3); root.position.y = -go;
      let lv = 1, sl = 0; DRINK.forEach(([t, v]) => { lv = mix(lv, v, seg(T, t - 0.05, t + 0.28, E.io2)); if (T > t) sl += 0.07 * Math.exp(-3.5 * (T - t)) * Math.sin(11 * (T - t)); }); bat.userData.level(lv, clamp(sl, -0.12, 0.12)); bat.scale.set(1, 1 - 0.02 * Math.abs(sl) * 10, 1);
      // the belt in front: a piece stops under the tap, drinks, goes on
      const stop = (t, T0) => mix(-6.5, TX, seg(T0, t - 0.75, t - 0.1, E.out2)) + 8.5 * seg(T0, t + 0.22, t + 0.95, E.in2); row.forEach(([a, b], i) => { const t = c.SIP[i], x = stop(t, T), wet = T > t + 0.04; [a, b].forEach((o) => { o.position.set(x, BY + jolt(T, t + 0.04, 0.22, 0.24), 1.3); }); a.visible = !wet && x > -6.4; b.visible = wet && x < 7; }); const roll = T * 1.4; dots.forEach((d, i) => { d.position.x = ((((i * 1.2 + roll) % 21.6) + 21.6) % 21.6) - 10.8; });
      drops.forEach((d, i) => { const t = DRINK[i][0], hidden = i >= 3 && i < 7, u = seg(T, t - 0.2, t + 0.04, E.in2); d.visible = u > 0 && u < 1 && !hidden; d.position.set(TX, mix(2.1, BY + 0.9, u), 1.3); d.scale.set(1, 1.35, 1); });
      // behind the curtain: the thinking nobody sees
      cur.userData.open(seg(T, c.OPEN, c.OPEN + 0.4, E.io2) * (1 - seg(T, c.PUT - 0.75, c.PUT - 0.35, E.io2))); hid.forEach((o, i) => { const t = c.THINK[i], x = CX - 1.6 + 1.55 * (T - t + 0.75); o.position.set(x, CY + 0.2 + 0.1 * Math.abs(Math.sin(T * 8 + i)), -1.3); o.visible = x > CX - 1.35 && x < CX + 1.45 && T > c.OPEN - 0.1; o.userData.skin.color.copy(WHT).lerp(LAVC, seg(T, t, t + 0.12)); });
      // thank you, you're welcome
      const u = seg(T, c.PUT - 0.35, c.PUT + 0.05), a = arc(u, [-1.6, 0.5, 3.0], [TX, BY, 1.3], 0.8); ty.visible = u > 0 && T < c.REPLY + 0.1; ty.position.set(a[0] + 9 * seg(T, c.GULP1 + 0.25, c.GULP1 + 0.85, E.in2), a[1] + jolt(T, c.GULP1 + 0.04, 0.25, 0.26), a[2]); const v = seg(T, c.REPLY - 0.02, c.REPLY + 0.32), b = arc(v, [2.4, 1.2, 3.0], [TX, BY, 1.3], 0.8); yw.visible = v > 0; yw.position.set(b[0], b[1] + jolt(T, c.GULP2 + 0.04, 0.25, 0.26), b[2]); yw.scale.setScalar(mix(0.4, 1, v));
      const st = seg(T, c.STARE, c.STARE + 0.25, E.io2); kb.drop(T, c.PUT - 0.5, [-2.35, 0, 3.0], 6); kb.o.position.y += jolt(T, c.GULP2 + 0.1, 0.3); kb.o.rotation.set(-0.1, 0.25 - 0.3 * st + 0.05 * Math.sin(T * 3), 0.04 * Math.sin(T * 5) * (1 - st) + 0.12 * st); kb.u.talk(T, 1);
      gpt.hop(T, c.REPLY - 0.62, c.REPLY - 0.22, [7, 0, 3], [2.0, 0, 3.0], 1.6); gpt.show(T > c.REPLY - 0.62); gpt.o.rotation.set(0, -0.1 - 0.6 * st, 0.05 * Math.sin(T * 3) + 0.1 * st); gpt.u.talk(T, 1); gpt.u.turn(T, [c.REPLY, c.GULP2]);
      const y = jumps(T, [[0, [-0.6, 0, 3.0]], [c.SIP[0] + 0.3, [-0.9, 0, 3.0], 0.6], [c.SIP[2] + 0.3, [-0.5, 0, 3.0], 0.6], [c.OPEN + 0.5, [0.4, 0, 3.0], 1.0], [c.PUT - 0.2, [-0.7, 0, 3.0], 0.8], [c.GULP1 + 0.3, [-0.4, 0, 3.0], 0.6]], 0.32); you.at(y.x, y.y, y.z, y.s); face(you.o, cam); you.u.pose(0, 0.08 * Math.sin(T * 4.4) * (1 - st) + 0.3 * st);
    },
  };
}
