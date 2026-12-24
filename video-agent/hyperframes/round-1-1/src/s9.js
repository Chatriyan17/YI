// 54-57.4 s  THE LESSON. Four steps, four arrows, one lost cursor, just to open a chat.
import { THREE, PAL, E, seg, mix, kf, spring, ring, clamp, hash, camera, CAM_Z, lightRig, court, mat, mesh, rbox, roundRect, extrude, flatShape, bubbleShape, text3, group } from "./lib.js";
import { cursor } from "./s8.js";

export function s9(stage) {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(PAL.white);
  const cam = camera(); lightRig(scene, stage, { dir: [-8, 17, 13], area: 12, soft: 7 }); const FL = -3.75; court(scene, { y: FL, back: -13 });
  // a phone full of doors that all look the same
  const PW = 3.9, PH = 7.1, P = new THREE.Group(); scene.add(P);
  P.add(mesh(extrude(roundRect(PW, PH, 0.66), { depth: 0.5, bevel: 0.12, seg: 6, curve: 18, crease: 1.1 }), mat.gloss(PAL.black, { roughness: 0.22 })), mesh(flatShape(roundRect(PW - 0.34, PH - 0.34, 0.52), 18), mat.flat(PAL.white), { z: 0.256, cast: false }));
  const tiles = []; for (let r = 0; r < 5; r += 1) for (let c = 0; c < 3; c += 1) { const k = r * 3 + c, chat = k === 10, m = mesh(rbox(0.82, 0.82, 0.16, 0.08, 4), mat.gloss(chat ? PAL.lav : k % 4 === 1 ? PAL.black : "#DDD6E0", { roughness: 0.45 }), { x: (c - 1) * 1.08, y: 2.62 - r * 1.08, z: 0.3 }); m.userData = { x: m.position.x }; P.add(m); tiles.push(m); if (chat) { const b = mesh(flatShape(bubbleShape(0.5, 0.36, 0.16, -1, 0.12)), mat.flat(PAL.white), { z: 0.09, cast: false }); m.add(b); } }
  P.add(mesh(rbox(3.0, 0.62, 0.12, 0.06, 4), mat.gloss("#EFEAF1"), { y: -2.92, z: 0.29 }), mesh(rbox(1.3, 0.1, 0.04, 0.02, 2), mat.flat("#A79EAB"), { x: -0.62, y: -2.92, z: 0.36, cast: false }));
  // instruction cards
  const STEP = ["Unlock it", "Find the app", "Open the chat", "Tap the box"], Y = [2.72, 1.12, -0.48, -2.08], aim = [[0.0, 3.0], [1.08, 1.54], [0.0, -0.62], [-0.9, -2.92]];
  const cards = STEP.map((s, i) => {
    const g = group(mesh(rbox(3.62, 1.14, 0.26, 0.13, 5), mat.gloss(PAL.white, { roughness: 0.4 }))), d = mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.2, 44), mat.gloss(PAL.brick), { x: -1.28, z: 0.12 }); d.rotation.x = Math.PI / 2;
    const n = text3(String(i + 1), mat.flat(PAL.white), { size: 0.36, set: "mid" }); n.position.set(-1.28, 0, 0.225); const t = text3(s, mat.flat(PAL.black), { size: 0.24, set: "text", align: "left" }); t.position.set(-0.78, 0, 0.135); g.add(d, n, t); scene.add(g); return g;
  });
  const PX = 1.05, PYAW = -0.2, arrowM = mat.gloss(PAL.brick, { roughness: 0.4 });
  const arrows = aim.map(([ax, ay], i) => {
    const a = new THREE.Vector3(-1.16, Y[i], 1.35), b = new THREE.Vector3(PX + ax * Math.cos(PYAW), ay, 0.55 - ax * Math.sin(PYAW)), m1 = a.clone().add(new THREE.Vector3(0.7, i % 2 ? -0.7 : 0.7, 0.9)), m2 = b.clone().add(new THREE.Vector3(-1.0, i % 2 ? -0.75 : 0.75, 0.75));
    const cv = new THREE.CubicBezierCurve3(a, m1, m2, b.clone().add(new THREE.Vector3(-0.16, i % 2 ? -0.12 : 0.12, 0.36))), geo = new THREE.TubeGeometry(cv, 60, 0.075, 10), tube = mesh(geo, arrowM), head = mesh(new THREE.ConeGeometry(0.27, 0.56, 28), arrowM), g = group(tube, head); scene.add(g);
    return { g, geo, head, cv, n: geo.index.count };
  });
  const cur = cursor(); scene.add(cur);
  const Q = [[3.95, 2.55], [4.3, 1.1], [3.8, -0.05]].map(([x, y], i) => { const q = text3("?", mat.gloss(PAL.black), { size: 1.15 - i * 0.24, depth: 0.34, bevel: 0.05, set: "wide" }); q.userData.at = [x, y]; scene.add(q); return q; });
  const T0 = [0.22, 0.72, 1.18, 1.6], up = new THREE.Vector3(0, 1, 0);
  function update(t) {
    const e = seg(t, -0.02, 0.4, E.out4); P.position.set(PX, mix(-11, -0.08, e), 0); P.rotation.set(0, mix(1.6, PYAW, e) + 0.03 * Math.sin(t * 1.6), 0);
    cards.forEach((c, i) => { const p = seg(t, T0[i], T0[i] + 0.26, E.out4), k = ring(t, T0[i] + 0.16, 0.07, 3.2, 6); c.visible = p > 0; c.position.set(mix(-9, -2.9, p), Y[i], 1.2); c.rotation.set(0, 0.16, (hash(i + 4) - 0.5) * 0.09 + k); });
    arrows.forEach((a, i) => { const p = seg(t, T0[i] + 0.2, T0[i] + 0.55, E.io2); a.g.visible = p > 0; a.geo.setDrawRange(0, Math.floor((a.n * p) / 60) * 60); const u = Math.min(0.999, Math.max(0.01, p)), pt = a.cv.getPointAt(u); a.head.position.copy(pt); a.head.quaternion.setFromUnitVectors(up, a.cv.getTangentAt(u)); });
    // the cursor tries three wrong doors
    const wrong = [[1.72, 4], [2.2, 11], [2.66, 6]], at = (k) => { const m = tiles[k].position; return [PX + m.x * Math.cos(PYAW) + 0.05, m.y - 0.1]; }, pts = wrong.map(([, k]) => at(k));
    const cx = kf(t, [0.9, 5.6], [1.4, 1.6, E.out3], [wrong[0][0] - 0.06, pts[0][0], E.io3], [wrong[0][0] + 0.1, pts[0][0]], [wrong[1][0] - 0.06, pts[1][0], E.io3], [wrong[1][0] + 0.1, pts[1][0]], [wrong[2][0] - 0.06, pts[2][0], E.io3], [wrong[2][0] + 0.1, pts[2][0]], [3.4, 1.25, E.io3]);
    const cy = kf(t, [0.9, -3], [1.4, -1.6, E.out3], [wrong[0][0] - 0.06, pts[0][1], E.io3], [wrong[0][0] + 0.1, pts[0][1]], [wrong[1][0] - 0.06, pts[1][1], E.io3], [wrong[1][0] + 0.1, pts[1][1]], [wrong[2][0] - 0.06, pts[2][1], E.io3], [wrong[2][0] + 0.1, pts[2][1]], [3.4, -0.4, E.io3]);
    let press = 0; wrong.forEach(([a]) => { press += Math.sin(Math.PI * seg(t, a - 0.05, a + 0.12)); }); cur.visible = t > 0.9; cur.position.set(cx, cy, 2.5 - 0.5 * press); cur.scale.setScalar(0.85 * (1 - 0.12 * press)); cur.rotation.z = 0.22 * Math.sin((t - 2.75) * 9) * seg(t, 2.75, 2.95);
    tiles.forEach((m, i) => { let sx = 0; wrong.forEach(([a, k]) => { if (k === i) sx = ring(t, a + 0.04, 0.1, 9, 8); }); m.position.x = m.userData.x + sx; });
    Q.forEach((q, i) => { const t0 = [1.8, 2.28, 2.74][i], k = spring(t, t0, 2.8, 0.42); q.visible = k > 0.01; q.scale.setScalar(Math.max(0.001, k)); q.position.set(q.userData.at[0], q.userData.at[1] + 0.12 * Math.sin((t - t0) * 5), 2.4); q.rotation.z = [0.16, -0.2, 0.1][i] + 0.08 * Math.sin(t * 6 + i); });
    cam.position.set(0, 0, CAM_Z + kf(t, [0, 0.8], [3.4, -1.0, E.io2]));
  }
  return { scene, cam, update, blur: (t) => t < 0.4 ? 5 : T0.some((a) => t > a && t < a + 0.2) ? 3 : 1 };
}
