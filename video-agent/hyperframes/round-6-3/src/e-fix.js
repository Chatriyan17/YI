// From e1 to the end: the board from its narrow side (you see the note, ChatGPT can't), a window, a lamp, a fresh board with a short summary,
// the round button that rolls away, and the classroom.
import { THREE, PAL, E, seg, mix, actor, face, jolt, drop, shock, burst, put, show, pop, size, jumps, clamp, kf } from "./lib.js";
import * as O from "./objects.js";
import * as R from "./props.js";
import { CUE, at } from "./script.js";

const { BD, PL } = R, X = 136, S = X + 15, Z = -82, R0 = 1.75; // S = the classroom, R0 = the last button
export function lesson(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, JUMP } = CUE.blind, F = CUE.fix, Q = CUE.school, GO = CUE.button.GO;
  // the full board, with your note behind it
  const old = add(new THREE.Group()), bd = R.board(), L = R.LINES6(), sq = R.okButton(0.98), note = R.plate("ROUND BUTTONS", "brick"), nsh = O.blob(3, 5.4, 0.4), win = add(R.windowPane()), lamp = R.lamp(), osh = add(O.blob(9.5, 3, 0.42)), row = bd.userData.row;
  sq.userData.shape(1); old.add(bd, sq, note, nsh, lamp, ...L.slice(1)); L.slice(1).forEach((p, i) => p.position.set(BD.x, row(i), BD.z)); lamp.position.set(BD.side - 0.1, BD.top + 0.17, 0);
  // the fresh one
  const fresh = add(new THREE.Group()), bd2 = R.board({ sponge: false }), sum = R.summary(4.9, 3.3), win2 = R.windowPane(2.5, 2.9, R.MINI2), fsh = add(O.blob(9.5, 3, 0.42)); fresh.add(bd2, sum, win2); win2.position.set(BD.side, 3.72, 0.34); win2.scale.setScalar(0.86);
  const g = actor(add, O.chatgpt(), { k: 0.5, sh: 2.6 }), kb = actor(add, O.keyboard(), { k: 0.42, sh: 2.4 }), you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.55, dz: 0.05 }), btn = add(R.okButton(R0)), bsh = add(O.blob(4.2, 1.8, 0.42));
  // the classroom
  const room = add(new THREE.Group()), bd3 = R.board({ sponge: false }), words = O.decal(5.6, 3.0, (x, w) => { O.print(x, "LAST DAY", 0.05, 1.1, 0.62, { set: "head", align: "left", color: PAL.black }); O.print(x, "OF SCHOOL", 0.05, 2.1, 0.62, { set: "head", align: "left", color: PAL.black }); }, { ppu: 200 }), bell = R.bell(0.42), DK = [-2.75, 0, 2.75], desks = DK.map((x) => { const d = R.desk(); d.position.set(x, 0, 1.3); room.add(d, Object.assign(O.blob(3.2, 3, 0.32), {})); room.children.at(-1).position.set(x, 0.012, 0.9); return d; }); words.position.set(-0.55, 3.6, 0.14); words.renderOrder = 3; bell.position.set(BD.side + 0.65, 4.75, 0.3); const bs = new THREE.Group(); bs.add(bd3, words, bell); bs.position.set(0.1, 0, -2.2); room.add(bs); room.position.set(S, 0, Z);
  const YAW = -1.3;
  return { root, from: IN - 0.1, to: GO + 0.3, shakes: [[F.STICK, 0.25], [F.LAMP, 0.2], [F.STAND, 0.35], [F.NOTE, 0.3], [F.DROP, 0.15]], quick: [[F.DROP - 0.75, F.DROP - 0.2, 3]],
    views: [[IN + 0.42, { look: [X, 2.6, Z - 0.5], d: 42, yaw: YAW, pitch: 0.15 }, E.io4], [F.TURN, { look: [X, 2.6, Z - 0.4], d: 40, yaw: YAW + 0.06, pitch: 0.17 }, E.sine], [F.WINDOW + 0.1, { look: [X - 0.1, 2.75, Z], d: 38, yaw: -0.1, pitch: 0.06 }, E.io3], [F.LAMP - 0.4, { look: [X, 2.8, Z], d: 36.5, yaw: 0.05, pitch: 0.06 }, E.sine], [F.LAMP + 0.1, { look: [X, 3.8, Z], d: 41, yaw: 0.08, pitch: 0.03 }, E.io3], [F.ROLL, { look: [X, 3.8, Z], d: 40, yaw: 0.12, pitch: 0.03 }, E.sine],
      [F.STAND + 0.1, { look: [X - 0.3, 3.0, Z], d: 41, yaw: 0.04, pitch: 0.06 }, E.io2], [F.KB, { look: [X - 0.35, 2.8, Z], d: 38, yaw: -0.04, pitch: 0.06 }, E.sine], [F.TYPE[1], { look: [X - 0.7, 2.8, Z], d: 34.5, yaw: -0.08, pitch: 0.06 }, E.sine], [F.DROP - 0.25, { look: [X - 0.3, 2.5, Z], d: 38, yaw: -0.05, pitch: 0.08 }, E.io2], [F.AWAY + 0.1, { look: [X - 0.2, 2.5, Z], d: 37, yaw: 0.02, pitch: 0.08 }, E.sine],
      [Q.GO, { look: [X + 0.1, 2.5, Z], d: 37.5, yaw: 0.04, pitch: 0.08 }, E.sine], [Q.BELL + 0.12, { look: [S - 0.3, 2.75, Z], d: 44, yaw: 0.04, pitch: 0.08 }, E.io2], [GO - 0.02, { look: [S - 0.3, 2.75, Z], d: 42.5, yaw: -0.03, pitch: 0.09 }, E.sine]],
    update(T) {
      const go = seg(T, GO - 0.1, GO + 0.26, E.in3), roll = seg(T, F.ROLL, F.STAND - 0.08, E.io2), isOld = T < F.STAND + 0.1, isF = T > F.ROLL - 0.05 && T < F.AWAY + 0.5, off = -8 * seg(T, F.AWAY + 0.12, F.AWAY + 0.46, E.in3), up = mix(-8, 0, E.back(1.1)(seg(T, Q.BELL + 0.06, Q.BELL + 0.42))); // the board drops away before the camera leaves, the classroom comes up when it arrives: in between you run after the button
      show(isOld, old, osh); old.position.set(X - 11 * roll, 0, Z); osh.position.set(old.position.x, 0.012, Z + 0.2); old.rotation.z = 0.02 * Math.sin(roll * Math.PI);
      const side = 1 - seg(T, F.TURN + 0.1, F.TURN + 0.55); note.position.set(-1.0, 0.42 + jolt(T, at("e1", 4), 0.25), -3.1); note.rotation.set(0, YAW + 0.02, 0.02); note.scale.setScalar(0.82); nsh.position.set(-1.0, 0.013, -3.1); show(side > 0, note, nsh);
      // ChatGPT jumps and jumps and can't look over it; later it stands in front and listens
      const base = [X - 0.8, 0, Z + 2.35], w = jumps(T, [[0, base], [F.TURN + 0.45, [X - 3.25, 0, Z + 2.5], 0.9], [Q.BELL - 0.3, [S, 1.0, Z - 0.05], 0]], 0.42), inR = T > Q.BELL - 0.66;
      g.at(w.x, w.y + JUMP.reduce((v, t, i) => v + jolt(T, t, [1.7, 2.3, 2.7][i], 0.46), 0) + (inR ? jolt(T, Q.BELL, 0.3) + jolt(T, at("next", 4), 0.25) : jolt(T, F.STICK, 0.2) + jolt(T, F.DROP, 0.4)) + (inR ? up : off) - 8 * go, w.z, w.s, 0.5 - 0.1 * seg(T, F.TURN, F.TURN + 0.45) + 0.1 * seg(T, Q.BELL - 0.6, Q.BELL - 0.3)).sway(T, mix(0.15, -0.95, side)); g.u.talk(T, 1); g.u.turn(T, [at("e1", 6), F.GLOW[1], at("g1", 0), F.DROP, Q.BELL + 0.2, at("next", 4)]); if (inR) g.s.visible = false;
      // 1: the window. It comes up close, then sticks to the board where the square button was
      const wi = seg(T, F.STICK - 0.3, F.STICK, E.io2), big = E.back(1.7)(seg(T, F.WINDOW - 0.22, F.WINDOW)); show(isOld && big > 0, win); win.scale.setScalar(Math.max(0.01, big * mix(1.18, 0.86, wi))); win.position.set(old.position.x + mix(0.5, BD.side, wi), mix(3.1, 3.72, wi), Z + mix(3.4, 0.34, wi)); win.rotation.y = -0.18 * (1 - wi); win.userData.show(T, F.WINDOW + 0.12, 0.17);
      const x = Math.max(0, T - F.STICK + 0.03), fl = clamp(x / 0.45); sq.position.set(BD.side + 5.5 * x, 3.95 - 3.0 * fl * fl + 1.2 * Math.abs(Math.sin(Math.max(0, x - 0.45) * 6)) * Math.exp(-2 * x) * (x > 0.45 ? 1 : 0), BD.z + 0.12 + 2.2 * E.out2(fl)); sq.rotation.set(0, 0, -4.5 * x); sq.visible = x < 1.1;
      // 2: the lamp comes up slowly and stays on
      lamp.visible = T > F.LAMP - 0.3; lamp.position.y = BD.top + 0.17 + drop(T, F.LAMP, 4).y; lamp.userData.glow(seg(T, F.GLOW[0], F.GLOW[1], E.io2));
      // 3: a clean board, and one short note
      show(isF, fresh, fsh); const sag = 0.02 * Math.exp(-5 * Math.max(0, T - F.STAND)) * Math.sin(15 * Math.max(0, T - F.STAND)); fresh.position.set(X + 11 * (1 - seg(T, F.ROLL + 0.03, F.STAND, E.io2)), off, Z); fresh.rotation.z = -sag; fsh.visible = isF && off > -1; fsh.position.set(fresh.position.x, 0.012, Z + 0.2);
      const n = seg(T, F.NOTE - 0.3, F.NOTE, E.in2); sum.visible = n > 0; sum.position.set(-1.15 - 5 * (1 - n), 3.3 + 2 * (1 - n), 0.26 + 5 * (1 - n)); sum.rotation.set(0, 0.5 * (1 - n), 0.3 * (1 - n)); sum.scale.setScalar(0.96 * (1 + (T > F.NOTE ? 0.06 * Math.exp(-8 * (T - F.NOTE)) * Math.cos(22 * (T - F.NOTE)) : 0)));
      sum.userData.type(seg(T, ...F.TYPE), T, seg(T, F.TYPE[0] - 0.3, F.TYPE[0] - 0.08, E.back(1.6))); [F.TYPE[1] + 0.1, F.NOTE + 0.15].forEach((t, i) => size(win2.userData.rows[i], pop(T, t)));
      if (kb.show(T > F.KB - 0.35 && isF)) { const k = jumps(T, [[F.KB - 0.4, [X - 6.5, 0, Z + 3.4]], [F.KB + 0.02, [X - 0.9, 0, Z + 3.2], 1.8]], 0.38); kb.at(k.x, k.y + jolt(T, F.DROP, 0.5) + jolt(T, F.TYPE[1], 0.35) + off, k.z, k.s).sway(T, 0.05); kb.u.talk(T, 1); if (T > F.TYPE[0] && T < F.TYPE[1]) kb.u.press(T, 1); }
      // the round button: it rolls in, stops, nothing happens for a moment, and then it rolls away into the distance, smaller and smaller
      const t = Math.max(0, T - F.AWAY), come = seg(T, F.DROP - 0.75, F.DROP, E.out2), over = T > F.DROP ? 0.09 * Math.exp(-5 * (T - F.DROP)) * Math.sin(13 * (T - F.DROP)) : 0;
      if (show(T > F.DROP - 0.75, btn, bsh)) {
        const z = Z + (t < 1.2 ? 3.4 - 12 * t * t : -13.88 - 21 * (1 - Math.exp(-1.37 * (t - 1.2)))); let bx = X + 1.0 + 8.5 * (1 - come) + over;
        if (t > 0) { // where it is on screen (sx, in units at the distance of what the camera looks at) decides x, so it's never hidden behind the board
          const sx = kf(t, [0, 1.1], [0.5, 1.5, E.io2], [0.95, 1.0, E.io2], [1.45, -4.2, E.io2]), d = kf(t, [0, 37], [0.7, 37.5], [1.42, 44, E.io2]), r = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion), f = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), k = sx / d, dy = R0 - cam.position.y, dz = z - cam.position.z;
          bx = mix(bx, cam.position.x + (k * (f.y * dy + f.z * dz) - r.z * dz - r.y * dy) / (r.x - k * f.x), seg(t, 0, 0.45, E.io2)); }
        put(btn, bx, R0, z, 1, 0); btn.rotation.set(0, 0.9 * seg(t, 0, 0.45, E.io2), 0); btn.rotateZ((8.5 * (1 - come) - over) / R0 * 0.8 - 0.35 * (Z + 3.4 - z) / R0); bsh.position.set(bx, 0.013, z + 0.1); bsh.userData.lift(0); }
      // the classroom
      room.visible = T > Q.BELL + 0.06; words.material.opacity = seg(T, Q.BELL + 0.34, Q.BELL + 0.6); room.position.y = up - 8 * go; bell.userData.ring(T, Q.BELL + 0.3);
      // you: on the note, pushing the window, up to the lamp, on the new board, after the button, at the desk
      const TOP = BD.top + 0.17, run = F.AWAY + 0.5, y = jumps(T, [[0, [X - 1.4, 0.78, Z - 4.2]], [F.TURN + 0.42, [X - 1.75, 0, Z + 3.6], 2.2], [F.STICK + 0.1, [X + BD.side + 0.75, BD.y0 + 0.12, Z + 0.75], 1.2], [F.LAMP + 0.55, [X + 0.9, TOP, Z + 0.1], 1.1], [F.ROLL + 0.5, [X + 1.2, 0, Z + 3.4], 1.0], [F.NOTE + 0.42, [X + 2.6, BD.y0 + 0.12, Z + 0.75], 1.0], [F.TYPE[1] + 0.35, [X - 2.0, 0, Z + 4.4], 1.6], [run + 0.3, [S - 2.3, 0, Z + 4.2], 0], [Q.SIT, [S - 2.75, 1.1, Z + 1.35], 1.8]], 0.26);
      const flee = T > run && T < Q.SIT - 0.26, cx = mix(X + 0.1, S - 0.1, seg(T, Q.GO, Q.BELL + 0.12, E.io2)); // the camera runs along with you
      if (flee) { y.x = mix(X - 2.0, cx - 1.0, seg(T, run, run + 0.45, E.io2)) - 1.2 * seg(T, Q.BELL + 0.1, Q.SIT - 0.26, E.io2); y.y = 0.55 * Math.abs(Math.sin((T - run) * 12.5)) * (1 - seg(T, Q.SIT - 0.5, Q.SIT - 0.3)); y.z = Z + 4.2; y.s = 0; }
      you.at(y.x, y.y + (side > 0.5 ? jolt(T, at("e1", 1), 0.6) + jolt(T, at("e1", 5), 0.7) + jolt(T, at("e1", 7), 0.7) : 0) + jolt(T, F.DROP, 0.4) - 8 * go, y.z, y.s); you.s.visible = y.y < 0.6 && go === 0; you.u.pose(0, flee ? -0.3 : side > 0.5 ? 0.22 * Math.sin(T * 9) : 0.1 * Math.sin(T * 5)); face(you.o, cam); you.show(T < GO + 0.1); if (y.y > 0.6) you.s.visible = false;
    },
  };
}
