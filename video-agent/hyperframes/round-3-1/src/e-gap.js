// The lesson: what lands on you without the AI, what's left with it, and the gap between the two is the AI's work. Then the method's card.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, shock, burst, drop, hop, size, mat, group, mesh, rbox, decal, print, stamp } from "./lib.js";
import * as O from "./objects.js";
import { job, JOBS, part, PARTS, tape } from "./props.js";
import { CUE } from "./script.js";

const B = [122, 0, -82], LX = -2.12, RX = 1.55, KJ = 0.94;
export function gap(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, GAP, AI, SINK, CARD, NOT, WORK, OUT } = CUE.gap;
  const pile = add(new THREE.Group()), jobs = JOBS.map((_, i) => { const o = job(i); pile.add(o); return o; }), one = O.plank("1 SENTENCE", { w: 2.5, h: 0.6, d: 1.5, m: mat.white(), ink: PAL.black }), tp = tape(4), w1 = O.label("WITHOUT AI", { h: 0.62 }), w2 = O.label("WITH AI", { h: 0.62, fill: PAL.lav, ink: PAL.black, edge: PAL.black }), sh1 = O.blob(5, 2.2, 0.42), sh2 = O.blob(3.6, 1.9, 0.4); pile.add(one, tp, w1, w2, sh1, sh2);
  [w1, w2].forEach((l) => { l.material.depthTest = false; }); // they hang a little below the floor
  const HT = JOBS.reduce((v, j) => v + (j[2] + 0.012) * KJ, 0), H0 = 0.61, GH = HT - H0, work = group(mesh(rbox(2.5, GH, 1.5, 0.2, 5), mat.lav(), { x: 0, y: GH / 2, z: 0 })), t = decal(2.4, GH - 0.1, (x, w, h) => { print(x, "THE AI’S", w / 2, h / 2 - 0.12, 0.36, { set: "head", color: PAL.black }); print(x, "WORK", w / 2, h / 2 + 0.52, 0.5, { set: "head", color: PAL.black }); }, { ppu: 220 }); t.position.set(0, GH / 2, 0.765); work.add(t); pile.add(work);
  const ghost = decal(2.5, GH, (x, w, h) => { x.setLineDash([0.2, 0.15]); x.lineWidth = 0.07; x.strokeStyle = PAL.black; x.lineCap = "round"; x.beginPath(); x.roundRect(0.06, 0.06, w - 0.12, h - 0.1, 0.18); x.stroke(); print(x, "?", w / 2, h / 2 + 0.42, 0.85, { set: "head", color: PAL.black }); }, { ppu: 170 }); pile.add(ghost);
  const you = actor(add, O.cursor(), { k: 0.64, sh: 1.2, deep: 0.55, dz: 0.05 }), coin = actor(add, O.coin(), { k: 0.46, sh: 1.9 }), tm = add(O.term("Method 08/70", "Reverse engineering", "an AI product")), K = 5.55 / tm.userData.w, tags = PARTS.map((_, i) => add(part(i, 1.95, 0.62))), ring = add(shock(PAL.white)), party = add(burst(26, 14, { size: 0.16, speed: 8, up: 3, colors: [PAL.lav, PAL.white, PAL.black] }));
  const SPOT = [[-2.45, 0], [-0.42, 0], [1.61, 0], [-1.43, 0.64], [0.6, 0.64]], TX = -0.16;
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[AI + 0.3, 0.4], [CARD, 0.6]], quick: [[CARD - 0.2, CARD + 0.03, 3]],
    views: [[IN + 0.42, { look: [B[0] - 0.2, 1.65, B[2]], d: 33, yaw: 0.14, pitch: 0.08 }, E.io4], [AI, { look: [B[0] - 0.2, 1.7, B[2]], d: 32, yaw: 0.0, pitch: 0.09 }, E.sine], [SINK, { look: [B[0] - 0.2, 1.75, B[2]], d: 31.5, yaw: -0.08, pitch: 0.09 }, E.sine], [CARD - 0.1, { look: [B[0] - 0.3, 2.35, B[2] + 1], d: 32, yaw: -0.08, pitch: 0.08 }, E.io2], [OUT, { look: [B[0] - 0.3, 2.35, B[2] + 1], d: 30.5, yaw: 0.08, pitch: 0.09 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.3, OUT - 0.02, E.in3), sink = seg(T, SINK + 0.05, SINK + 0.42, E.in3), L0 = IN + 0.4; pile.position.set(B[0], -8.5 * sink, B[2]); pile.visible = sink < 1; root.position.y = -9 * go;
      let y = 0; jobs.forEach((o, i) => { const at = L0 + 0.07 * i, d = drop(T, at, 6, { fall: 0.24, bounce: 0.05 }); o.visible = T > at - 0.24; o.position.set(LX + (i % 2 ? 0.05 : -0.05), y + d.y, 0); o.scale.set(KJ, KJ * (1 + 0.5 * d.s), KJ); y += (JOBS[i][2] + 0.012) * KJ; });
      const od = drop(T, L0 + 0.16, 5, { fall: 0.24, bounce: 0.05 }); one.visible = T > L0 - 0.08; one.position.set(RX, od.y, 0); sh1.position.set(LX, 0.012, 0.15); sh2.position.set(RX, 0.012, 0.15); [[w1, LX, 0], [w2, RX, 0.08]].forEach(([l, x, dt]) => { size(l, pop(T, L0 + 0.25 + dt)); l.position.set(x, -0.3, 1.5); face(l, cam); });
      // the tape goes up, and the gap fills
      const up = GH * seg(T, GAP, GAP + 0.55, E.io2), grow = seg(T, AI - 0.1, AI + 0.3, E.io3), bump = T > AI + 0.3 ? -0.05 * Math.exp(-7 * (T - AI - 0.3)) * Math.cos(20 * (T - AI - 0.3)) : 0; size(tp, pop(T, L0 + 0.3)); tp.position.set(TX + 0.14, H0, 0.95); tp.userData.pull(up); tp.visible = tp.visible && true;
      ghost.visible = T > GAP && grow < 0.02; ghost.position.set(RX, H0 + up / 2, 0.76); ghost.scale.y = Math.max(0.01, up / GH); work.visible = grow > 0.01; work.position.set(RX, H0, 0); work.scale.y = Math.max(0.01, grow * (1 + bump));
      // you stand on what's left, and the AI's work carries you up; then on top of the card
      const h = B[0] + RX + 0.25; let q; if (T < SINK) { q = hop(T, IN + 0.12, IN + 0.55, [h + 5, 0, B[2] + 0.4], [h, H0, B[2] + 0.2], 1.6); q.y += GH * grow * (1 + bump) + jolt(T, GAP + 0.1, 0.5); } else { q = hop(T, SINK, CARD - 0.05, [h, HT, B[2] + 0.2], [B[0] + 2.0, 0.63, B[2] + 2.0], 1.2); q.y += jolt(T, CARD, 0.45) + [0, 1, 2, 3, 4].reduce((v, i) => v + jolt(T, WORK + 0.09 * i, 0.16, 0.2), 0); }
      const seat = T > SINK ? -0.63 * (1 - seg(T, WORK - 0.05, WORK + 0.12, E.out2)) * seg(T, SINK, CARD - 0.1) : 0; you.at(q.x, q.y + seat, q.z, q.s); you.s.visible = T > SINK; you.u.pose(0, 0.08 * Math.sin(T * 5)); face(you.o, cam);
      size(tm, stamp(T, CARD, 1.7) * K); tm.position.set(B[0] - 0.35, 3.18 + 0.04 * Math.sin(T * 2.2), B[2] + 0.6); face(tm, cam); tm.rotateZ(-0.025);
      coin.drop(T, NOT, [B[0] - 0.42, 1.98 * 0.46, B[2] + 1.9], 7); const away = seg(T, WORK - 0.3, WORK, E.in2); if (coin.o.visible) { coin.o.position.x -= 6 * away; coin.s.position.x -= 6 * away; coin.o.rotation.set(0, 0.2 * Math.sin(T * 2), 4 * away); coin.u.talk(T, 1); }
      tags.forEach((o, i) => { const at = WORK + 0.09 * i, d = drop(T, at, 5, { fall: 0.2, bounce: 0.08 }); o.visible = T > at - 0.2; o.position.set(B[0] + SPOT[i][0], SPOT[i][1] + d.y, B[2] + 1.9); o.scale.y = 1 + 0.6 * d.s; });
      ring.position.set(B[0] - 0.3, 0.03, B[2] + 1.6); ring.userData.run(T, CARD, { from: 1, to: 6 }); party.userData.run(T, AI + 0.3, [B[0] + RX, HT, B[2] + 0.6]);
    },
  };
}
