// What comes next: an app with a tag on every part, all of them saying AI. Behind it waits a scanner.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, card, mat, mesh, group, rbox, decal, print, rr } from "./lib.js";
import * as O from "./objects.js";
import * as R from "./props.js";
import { CUE } from "./script.js";

const B = [180, 0, -82];
export function tags(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, TAGS, GATE } = CUE.tags, OUT = CUE.button.GO, X = B[0], Z = B[2];
  // the app: a window with four solid parts, a text, a picture, a row of colours and a button
  const W = 4.7, H = 3.3, win = card(W, H, 0.24, (x) => { x.fillStyle = PAL.black; x.fillRect(0, 0, W, 0.42); [0.26, 0.5, 0.74].forEach((a) => { x.fillStyle = "#fff"; x.beginPath(); x.arc(a, 0.21, 0.065, 0, 7); x.fill(); }); }, { edge: 0.09, rim: 0.0001, gap: 0.0001, depth: 0.3 }), app = add(group(win));
  const part = (w, h, m, x, y, draw) => { const g = group(mesh(rbox(w, h, 0.26, 0.1, 3), m)); if (draw) { const d = decal(w, h, draw, { ppu: 180 }); d.position.z = 0.142; g.add(d); } g.position.set(x, y, 0.15); app.add(g); return g; }, bars = (x, w, h) => { x.fillStyle = PAL.white; [0.86, 0.62, 0.74].forEach((k, i) => { rr(x, 0.18, 0.24 + i * 0.3, (w - 0.36) * k, 0.15, 0.07); x.fill(); }); };
  const parts = [part(2.05, 1.2, mat.black(), -1.12, 0.38, bars), part(2.05, 1.2, mat.solid("#E9D6BF"), 1.12, 0.38, (x, w, h) => { x.fillStyle = PAL.white; x.beginPath(); x.arc(w * 0.74, h * 0.3, 0.14, 0, 7); x.fill(); x.fillStyle = PAL.black; x.beginPath(); x.moveTo(0.14, h - 0.12); x.lineTo(w * 0.38, h * 0.38); x.lineTo(w * 0.6, h * 0.76); x.lineTo(w * 0.74, h * 0.58); x.lineTo(w - 0.14, h - 0.12); x.fill(); }), part(2.05, 0.72, mat.white(), -1.12, -0.88, (x, w, h) => { [PAL.black, PAL.lav, PAL.brick, "#E9D6BF"].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(0.34 + i * 0.46, h / 2, 0.17, 0, 7); x.fill(); }); }), part(2.05, 0.72, mat.lav(), 1.12, -0.88, (x, w, h) => print(x, "GENERATE", w / 2, h / 2 + 0.12, 0.24, { set: "head", color: PAL.black }))];
  const tg = parts.map(() => { const t = R.tag("AI ?"); app.add(t); return t; }), AT = [[-0.45, 0.72], [1.85, 0.72], [-0.3, -1.08], [2.0, -1.08]], g = actor(add, O.gamma(), { k: 0.46, sh: 1.9 }), you = actor(add, O.cursor(), { k: 0.72, sh: 1.2, deep: 0.5 }), gate = add(R.gate()), sh = add(O.blob(6, 2.2, 0.32));
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: TAGS.map((t) => [t, 0.18]),
    views: [[IN + 0.42, { look: [X - 0.75, 2.45, Z], d: 32, yaw: 0.14, pitch: 0.08 }, E.io4], [GATE - 0.25, { look: [X - 0.75, 2.45, Z], d: 30.5, yaw: 0.02, pitch: 0.09 }, E.sine], [GATE + 0.2, { look: [X - 0.15, 2.75, Z], d: 38, yaw: -0.1, pitch: 0.09 }, E.io3], [OUT - 0.02, { look: [X + 0.1, 2.75, Z], d: 36.5, yaw: -0.13, pitch: 0.09 }, E.sine]],
    update(T) {
      const go = 8 * seg(T, OUT - 0.24, OUT + 0.02, E.in3), side = seg(T, GATE - 0.25, GATE + 0.15, E.io3); app.position.set(X - 0.6 - 0.75 * side, 2.72 + 0.05 * Math.sin(T * 1.8) - go, Z); app.rotation.set(0, 0.05 * Math.sin(T * 1.3), 0.012 * Math.sin(T * 2)); sh.position.set(app.position.x, 0.012, Z + 0.1); sh.visible = go < 0.1;
      parts.forEach((p, i) => { p.position.z = 0.15 - 0.1 * jolt(T, TAGS[i], 1, 0.25); }); tg.forEach((t, i) => { const k = pop(T, TAGS[i] - 0.05); t.visible = k > 0.002; t.scale.setScalar(Math.max(0.002, 0.82 * k)); t.position.set(AT[i][0], AT[i][1], 0.5); const x = T - TAGS[i]; t.rotation.z = 0.06 * Math.sin(T * 3 + i) + (x > 0 ? 0.55 * Math.exp(-3.2 * x) * Math.cos(11 * x) : 0); });
      g.at(X - 2.95 - 0.75 * side, 0.1 + 0.06 * Math.sin(T * 2.6) + TAGS.reduce((v, t) => v + jolt(T, t, 0.22, 0.24), 0) - go, Z + 1.7).show(true); g.sway(T, 0.2, 1); g.u.float(T);
      you.at(X + 0.55 - 0.75 * side, 0.1 * Math.abs(Math.sin(T * 5)) - go, Z + 1.9).show(true); you.u.pose(0, 0.1 * Math.sin(T * 4) + 0.12 * side); face(you.o, cam);
      gate.position.set(X + 3.2, -5 * (1 - E.back(1.2)(seg(T, GATE - 0.3, GATE + 0.1))) - go, Z - 3.6); gate.visible = T > GATE - 0.32; gate.rotation.y = -0.22; gate.userData.scan(0.5 + 0.5 * Math.sin((T - GATE) * 4.2));
    },
  };
}
