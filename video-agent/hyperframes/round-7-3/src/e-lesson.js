// The lesson, by day: one wall, two ways in. On the left a slot for one exact word, on the right a gate for whatever people have. You stand on top, between them.
import { THREE, PAL, E, seg, mix, kf, mat, mesh, group, rbox, blob, jolt, put, face, arc, card, print, rr, em, cap } from "./lib.js";
import * as O from "./objects.js";
import { drawTap, plate } from "./props.js";
import { CUE } from "./script.js";

const A = [17, 0, -120], H = 3.85, SLIT = -2.35, GATE = [0.55, 3.05];
/** what they bring: a photo, a note, half a sentence, a question, a voice, a drawing. Each about 1.2 wide, origin at its lower edge */
function things() {
  const c = (w, h, f, fill = PAL.white) => { const q = card(w, h, 0.12, f, { ppu: 230, edge: 0.055, rim: 0.0001, gap: 0.0001, depth: 0.08, fill }); q.position.y = h / 2; return group(q); }, says = (x, t, a, y, k) => print(x, t, a / 2, y, Math.min(k, ((a - 0.24) * cap("head")) / em(t, "head")), { set: "head", color: PAL.black });
  const L = [
    c(1.45, 1.05, (x, a, b) => { x.fillStyle = "#7D6A93"; x.fillRect(0.08, 0.08, a - 0.16, b - 0.16); drawTap(x, 0.42, 0.95, 0.19); }),
    c(1.0, 1.2, (x, a, b) => { x.fillStyle = PAL.lav; [0.25, 0.47, 0.69, 0.91].forEach((y, i) => { rr(x, 0.16, y, (a - 0.32) * [1, 0.8, 0.95, 0.5][i], 0.11, 0.05); x.fill(); }); }),
    c(1.5, 0.62, (x, a) => says(x, "THE THING ...", a, 0.4, 0.2), PAL.lav),
    c(0.85, 1.0, (x, a) => says(x, "?", a, 0.8, 0.6)),
    c(1.45, 0.66, (x, a, b) => { x.fillStyle = PAL.brick; for (let i = 0; i < 9; i += 1) { const h = [0.16, 0.34, 0.24, 0.46, 0.3, 0.44, 0.2, 0.36, 0.14][i]; rr(x, 0.17 + i * 0.13, (b - h) / 2, 0.075, h, 0.035); x.fill(); } }),
    c(1.4, 1.0, (x, a, b) => { x.fillStyle = PAL.lav; x.fillRect(0.08, 0.08, a - 0.16, b - 0.16); x.lineWidth = 0.11; x.strokeStyle = PAL.white; x.beginPath(); x.ellipse(a / 2, b / 2, 0.34, 0.26, 0, 0, 7); x.stroke(); }),
  ];
  return [L[1], L[2], L[3], L[4], L[0]];
}
export function lesson(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); root.position.set(...A); const add = (o) => (root.add(o), o), { IN, WALK, SLOT, GATE: OPEN, OUT } = CUE.lesson;
  const skin = () => mat.solid("#F3EDF5", { roughness: 0.85 }), slab = (a, b) => add(mesh(rbox(b - a, H, 0.9, 0.12, 4), skin(), { x: (a + b) / 2, y: H / 2, z: 0 })), W = [slab(-5.6, SLIT - 0.09), slab(SLIT + 0.09, GATE[0]), slab(GATE[1], 5.6)], shadow = add(blob(15, 3.4, 0.4));
  const dark = add(mesh(rbox(0.3, H - 0.1, 0.3, 0.02, 1), mat.flat("#2E2338"), { x: SLIT, y: H / 2, z: -0.2 })), doors = [-1, 1].map((s) => add(mesh(rbox((GATE[1] - GATE[0]) / 2 - 0.02, H - 0.25, 0.4, 0.08, 3), mat.lav(), { x: 0, y: 0, z: -0.05 })));
  const one = add(plate("1 EXACT WORD", { w: 2.6, h: 0.74, arrow: false })), all = add(plate("WHATEVER YOU HAVE", { w: 3.4, h: 0.74, arrow: false })), you = add(O.cursor()), ppl = things().map((t) => ({ t: add(t), o: add(O.cursor("#FFFFFF")), s: add(blob(1.1, 0.5, 0.4)) }));
  return { root, from: IN - 0.5, to: OUT + 0.45, shakes: [[SLOT + 0.36, 0.3], [OPEN + 0.1, 0.3]],
    views: [[IN + 0.42, { look: [A[0], 2.25, A[2]], d: 33.5, yaw: -0.18, pitch: 0.1 }, E.io4], [SLOT - 0.15, { look: [A[0], 2.25, A[2]], d: 32.5, yaw: -0.05, pitch: 0.1 }, E.sine], [SLOT + 0.25, { look: [A[0] - 0.65, 2.45, A[2]], d: 29.5, yaw: 0.12, pitch: 0.09 }, E.io3], [OPEN - 0.1, { look: [A[0] - 0.6, 2.45, A[2]], d: 29, yaw: 0.06, pitch: 0.09 }, E.sine], [OPEN + 0.35, { look: [A[0] + 0.9, 2.5, A[2]], d: 31.5, yaw: -0.16, pitch: 0.1 }, E.io3], [OUT, { look: [A[0] + 1.0, 2.5, A[2]], d: 30.5, yaw: -0.06, pitch: 0.11 }, E.sine]],
    update(T) {
      const go = seg(T, OUT + 0.06, OUT + 0.4, E.in3), up = seg(T, IN + 0.05, IN + 0.45, E.out3), y0 = -4.2 * (1 - up) - 6 * go; W.forEach((w) => { w.position.y = H / 2 + y0; }); dark.position.y = H / 2 + y0; shadow.position.set(0, 0.012, 0.6); shadow.visible = up > 0.5 && go < 0.4;
      const o = seg(T, OPEN, OPEN + 0.4, E.back(1.2)); doors.forEach((d, i) => { const s = i ? 1 : -1, w = (GATE[1] - GATE[0]) / 2; d.position.set((GATE[0] + GATE[1]) / 2 + s * (w / 2 + (w - 0.04) * o), (H - 0.25) / 2 + y0, -0.05); });
      const bonk = T > SLOT + 0.36 ? 0.1 * Math.exp(-6 * (T - SLOT - 0.36)) * Math.sin(24 * (T - SLOT - 0.36)) : 0; one.position.set(SLIT, 3.2 + y0, 0.62); one.rotation.z = bonk + 0.015 * Math.sin(T * 1.7); all.position.set(1.8, 3.2 + y0, 0.62); all.rotation.z = 0.015 * Math.sin(T * 1.5 + 2) + (T > OPEN ? 0.07 * Math.exp(-5 * (T - OPEN)) * Math.sin(20 * (T - OPEN)) : 0); all.scale.setScalar(1 + 0.1 * seg(T, OPEN, OPEN + 0.15));
      // you, on the wall between the two: you look left, then right, then jump for joy
      const lean = kf(T, [WALK, 0], [SLOT, 0.05], [SLOT + 0.2, 0.3, E.io2], [OPEN, 0.26], [OPEN + 0.2, -0.3, E.io2]); put(you, -0.75, H + y0 + 0.02 + jolt(T, WALK, 0.4) + (T > OPEN + 0.2 ? 0.2 * Math.abs(Math.sin((T - OPEN) * 6)) : 0), 0.1, 0.52); you.userData.pose(0, lean + 0.05 * Math.sin(T * 4)); face(you, cam);
      // five people with whatever they have. They queue, one tries the slot with a photo, then the gate opens and all of them walk in
      ppl.forEach((p, i) => {
        const wait = [2.9, 1.75, 0.55, -0.7, -4.0][i], q = seg(T, IN + 0.34 + 0.05 * i, WALK + 0.55 + 0.1 * i, E.out2), t0 = OPEN + 0.12 + i * 0.16, gox = T - t0; let x = mix(wait - 6.5, wait, q), z = 1.9, yy = 0, tilt = 0; const walk = (q > 0 && q < 1) || gox > 0;
        if (i === 4) { const a = seg(T, SLOT + 0.02, SLOT + 0.36, E.in2), b = seg(T, SLOT + 0.36, SLOT + 0.8, E.out2); if (a > 0) { x = mix(x, SLIT, a) + (wait - SLIT) * 0.95 * b; z = mix(1.9, 0.95, a) + 0.9 * b; yy = 0.8 * Math.sin(Math.PI * b); tilt = 0.4 * Math.sin(Math.PI * b); } }
        if (gox > 0) { const s = 5.6 * gox, run = Math.abs(1.75 - x); if (s < run) x += s; else { x = 1.75; z = 1.9 - (s - run); } }
        yy += walk ? 0.16 * Math.abs(Math.sin(T * 9 + i)) : 0.03 * Math.sin(T * 3 + i); const k = 0.5; yy -= 6 * go; p.o.visible = p.t.visible = p.s.visible = z > -9 && T > IN; put(p.o, x, yy, z, k); p.o.userData.pose(0, tilt + 0.08 * Math.sin(T * 6 + i)); face(p.o, cam); const wide = i === 4 ? 1.3 : 0.9; p.t.scale.setScalar(wide); p.t.position.set(x + 0.02, yy + 0.98, z - 0.05); p.t.rotation.z = -0.05 + 0.07 * Math.sin(T * 6 + i + 0.6) - tilt; p.s.position.set(x, 0.013, z + 0.05); p.s.visible = p.s.visible && go < 0.3;
      });
    } };
}
