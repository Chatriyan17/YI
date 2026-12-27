// Your phone, lying there like the next country, with an album of our own drawings. A question flag goes into every photo.
import { THREE, PAL, E, seg, mix, kf, actor, jolt, drop, pop, size, mat, mesh, group, rbox, decal, print, rr, blob, shock } from "./lib.js";
import * as O from "./objects.js";
import { CUE } from "./script.js";
import { flag } from "./map.js";

const A = [152, 0, -82], W = 5.2, L = 8.2, TH = 0.55;
const hills = (x, w, h, sky, a, b) => { x.fillStyle = sky; x.fillRect(0, 0, w, h); x.fillStyle = PAL.white; x.beginPath(); x.arc(w * 0.72, h * 0.3, h * 0.13, 0, 7); x.fill(); x.fillStyle = a; x.beginPath(); x.moveTo(-0.1, h); x.lineTo(w * 0.36, h * 0.38); x.lineTo(w * 0.8, h); x.fill(); x.fillStyle = b; x.beginPath(); x.moveTo(w * 0.4, h); x.lineTo(w * 0.74, h * 0.55); x.lineTo(w * 1.1, h); x.fill(); };
const ptr = (x, cx, cy, k, c) => { x.save(); x.translate(cx, cy); x.scale(k, k); x.beginPath(); [[0, 0], [0, 1.42], [0.33, 1.12], [0.55, 1.62], [0.83, 1.5], [0.61, 1.01], [1.04, 1.01]].forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.lineJoin = "round"; x.lineWidth = 0.22; x.strokeStyle = PAL.white; x.stroke(); x.fillStyle = c; x.fill(); x.restore(); };
// six photos: hills, you and a friend, a cake, a cat, a house in the evening, the sea
const PICS = [
  (x, w, h) => hills(x, w, h, "#C9B6DC", PAL.black, "#6E6470"),
  (x, w, h) => { x.fillStyle = "#EFD9BF"; x.fillRect(0, 0, w, h); ptr(x, w * 0.16, h * 0.26, 0.62, PAL.brick); ptr(x, w * 0.54, h * 0.32, 0.58, PAL.black); },
  (x, w, h) => { x.fillStyle = PAL.black; x.fillRect(0, 0, w, h); x.fillStyle = PAL.white; rr(x, w * 0.2, h * 0.58, w * 0.6, h * 0.26, 0.08); x.fill(); x.fillStyle = PAL.lav; rr(x, w * 0.28, h * 0.4, w * 0.44, h * 0.2, 0.07); x.fill(); x.fillStyle = PAL.white; [0.4, 0.5, 0.6].forEach((q) => x.fillRect(w * q - 0.02, h * 0.26, 0.05, h * 0.14)); x.fillStyle = PAL.brick; [0.4, 0.5, 0.6].forEach((q) => { x.beginPath(); x.ellipse(w * q, h * 0.22, 0.045, 0.08, 0, 0, 7); x.fill(); }); },
  (x, w, h) => { x.fillStyle = "#E3D8EC"; x.fillRect(0, 0, w, h); x.fillStyle = PAL.black; x.beginPath(); x.arc(w / 2, h * 0.6, h * 0.29, 0, 7); x.fill(); [[-1], [1]].forEach(([s]) => { x.beginPath(); x.moveTo(w / 2 + s * h * 0.28, h * 0.2); x.lineTo(w / 2 + s * h * 0.05, h * 0.36); x.lineTo(w / 2 + s * h * 0.29, h * 0.56); x.fill(); }); x.fillStyle = PAL.white; [-1, 1].forEach((s) => { x.beginPath(); x.arc(w / 2 + s * h * 0.12, h * 0.57, h * 0.05, 0, 7); x.fill(); }); },
  (x, w, h) => { x.fillStyle = "#A892B0"; x.fillRect(0, 0, w, h); x.fillStyle = PAL.white; x.fillRect(w * 0.28, h * 0.48, w * 0.44, h * 0.4); x.fillStyle = PAL.black; x.beginPath(); x.moveTo(w * 0.2, h * 0.5); x.lineTo(w * 0.5, h * 0.2); x.lineTo(w * 0.8, h * 0.5); x.fill(); x.fillStyle = "#FFF1DC"; x.fillRect(w * 0.42, h * 0.58, w * 0.18, h * 0.16); x.fillStyle = PAL.black; x.fillRect(0, h * 0.88, w, h * 0.12); },
  (x, w, h) => { x.fillStyle = "#F7E8D5"; x.fillRect(0, 0, w, h); x.fillStyle = PAL.brick; x.beginPath(); x.arc(w / 2, h * 0.52, h * 0.22, 0, 7); x.fill(); x.fillStyle = PAL.black; x.fillRect(0, h * 0.52, w, h); x.fillStyle = PAL.white; [0.62, 0.72, 0.82].forEach((q, i) => x.fillRect(w * (0.32 + 0.04 * i), h * q, w * (0.36 - 0.08 * i), 0.035)); },
];
export function photos(scene) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, OPEN, TAP, MANY, OUT } = CUE.photos, set = add(new THREE.Group()), lie = (o, y) => { o.rotation.x = -Math.PI / 2; o.position.y = y; return o; };
  const body = mesh(rbox(W, TH, L, 0.26, 6), mat.black(), { x: 0, y: TH / 2, z: 0 }), screen = lie(decal(W - 0.32, L - 0.32, (x, w, h) => { rr(x, 0, 0, w, h, 0.42); x.fillStyle = PAL.white; x.fill(); rr(x, w / 2 - 0.55, 0.14, 1.1, 0.24, 0.12); x.fillStyle = PAL.black; x.fill(); print(x, "ALBUM", 0.34, 0.86, 0.34, { set: "head", align: "left", color: PAL.black }); rr(x, w / 2 - 0.8, h - 0.24, 1.6, 0.09, 0.045); x.fill(); }, { ppu: 150 }), TH + 0.01), sh = add(blob(8.6, 11, 0.42)); set.add(body, screen);
  const pw = 2.12, ph = 1.92, spot = (i) => [(i % 2 ? 1 : -1) * 1.13, -1.52 + Math.floor(i / 2) * 2.06], pics = PICS.map((f, i) => { const d = lie(decal(pw, ph, (x, w, h) => { rr(x, 0, 0, w, h, 0.2); x.clip(); f(x, w, h); }, { ppu: 170 }), 0.09), g = group(mesh(rbox(pw + 0.06, 0.16, ph + 0.06, 0.07, 3), mat.black()), d); set.add(g); return g; });
  const flags = PICS.map(() => { const f = flag("?", { m: "white", w: 1.15 }); set.add(f); return f; }), you = actor(add, O.cursor(), { k: 0.8, sh: 1.4 }), tap = shock(PAL.brick); set.add(tap);
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[IN + 0.45, 0.5], [MANY + 0.1, 0.3]],
    views: [[IN + 0.42, { look: [A[0], 1.4, A[2]], d: 41, yaw: 0.16, pitch: 0.62 }, E.io4], [TAP, { look: [A[0], 1.4, A[2] + 0.7], d: 39, yaw: 0.06, pitch: 0.7 }, E.sine], [MANY + 0.5, { look: [A[0] + 0.1, 1.3, A[2] + 0.75], d: 35.5, yaw: -0.06, pitch: 0.74 }, E.io3], [OUT, { look: [A[0] + 0.1, 1.3, A[2] + 0.75], d: 34, yaw: -0.14, pitch: 0.7 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.3, OUT - 0.02, E.in3), d = drop(T, IN + 0.45, 6, { fall: 0.3, bounce: 0.1, amp: 0.1 }); set.position.set(A[0] - 0.25, d.y - 8 * go, A[2]); set.scale.y = 1 + d.s; sh.position.set(A[0] - 0.25, 0.012, A[2] + 0.2); sh.visible = go < 0.4 && T > IN + 0.2; set.rotation.y = 0.04 * Math.sin(T * 1.2);
      pics.forEach((g, i) => { const [x, z] = spot(i), t = TAP + 0.05 + 0.06 * i, s = 0.86 + 0.14 * E.back(2)(seg(T, t, t + 0.26)); g.position.set(x, TH + 0.06 + 0.22 * seg(T, t, t + 0.2, E.out2) + jolt(T, t, 0.4, 0.3), z); g.scale.setScalar(s); });
      flags.forEach((f, i) => { const [x, z] = spot(i), y = f.userData.plant(T, MANY + 0.1 + 0.14 * i, 0.54, 0.34, 0.12 * Math.abs(Math.sin(T * 5 + i))); f.position.set(x - 0.35, TH + 0.35 + y, z + 0.1); });
      const [tx, tz] = spot(3), a = [A[0] + 3.0, 0, A[2] + 2.6], b = [A[0] - 0.25 + tx + 0.35, TH + 0.4, A[2] + tz + 0.9], q = seg(T, OPEN - 0.1, TAP, E.io3), away = seg(T, MANY - 0.2, MANY + 0.2, E.io2), e = [A[0] + 0.1, TH + 0.4, A[2] + 4.1];
      const P = [0, 1, 2].map((k) => mix(mix(a[k], b[k], q), e[k], away)); you.show(T > IN + 0.1); you.at(P[0], P[1] + 1.1 * Math.sin(Math.PI * q) + jolt(T, IN + 0.45, 0.6) - 0.15 * Math.exp(-((T - TAP) ** 2) * 160) + [0, 1, 2].reduce((v, i) => v + jolt(T, MANY + 0.1 + 0.28 * i, 0.5, 0.26), 0) - 8 * go, P[2]); you.o.rotation.set(-0.5, 0, 0); you.u.pose(0, 0.1 * Math.sin(T * 5));
      tap.position.set(tx, TH + 0.42, tz); tap.userData.run(T, TAP, { from: 0.3, to: 1.6 });
    },
  };
}
