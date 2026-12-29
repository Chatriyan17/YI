// The lesson: you lift the road like a carpet, and under it the four powers are at work. Then you put it down again, and nobody sees them.
import { THREE, PAL, E, seg, mix, kf, clamp, blob, face, jolt, put, size, pop, decal, mat, mesh, group, rbox } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { powerCard } from "./powers.js";
import { LESSON } from "./places.js";
import { CUE } from "./script.js";

const { lesson: M, vow: W } = CUE, [X0, , Z0] = LESSON, RW = 17, RD = 6.2;
/** how high the road is at x (from its middle), z (0 = back edge, 1 = front edge), when it's lifted by p */
const lift = (x, v, p) => p * 3.3 * Math.exp(-((x / 3.1) ** 4)) * E.io2(clamp((v - 0.12) / 0.78)) ;
export function under(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o);
  const geo = new THREE.PlaneGeometry(RW, RD, 90, 26), base = geo.attributes.position.array.slice(), m = decal(RW, RD, (x, w, h) => { x.fillStyle = "#B7A8C4"; x.fillRect(0, 0, w, h); x.fillStyle = "#F4EDF2"; x.fillRect(0, 0, w, 0.5); x.fillRect(0, h - 0.5, w, 0.5); x.fillStyle = "#FFFFFF"; for (let i = 0; i < 9; i += 1) { x.beginPath(); x.roundRect(0.3 + i * 1.95, h / 2 - 0.09, 1.1, 0.18, 0.06); x.fill(); } }, { ppu: 70 }).material.map;
  const top = add(mesh(geo, new THREE.MeshStandardMaterial({ map: m, roughness: 0.95, side: THREE.FrontSide }))), below = add(mesh(geo, new THREE.MeshStandardMaterial({ color: "#6F6080", roughness: 1, side: THREE.BackSide }))); top.frustumCulled = below.frustumCulled = false;
  const rim = add(O.liveLine(120, { r: 0.1, color: "#F4EDF2" })), rim2 = add(O.liveLine(120, { r: 0.07, color: "#F4EDF2" })), sh = add(blob(17, 8, 0.3)), glow = add(mesh(new THREE.PlaneGeometry(7.4, 4.2), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, color: "#CDB6E6" })));
  { const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"), q = x.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, "rgba(255,255,255,1)"); q.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = q; x.fillRect(0, 0, 128, 128); glow.material.map = new THREE.CanvasTexture(c); }
  const cards = [5, 6, 7, 8].map((i) => add(powerCard(i))), cars = [0, 1, 2].map((i) => add(P.jam([[0, 0, 1, 0]]))), you = add(O.cursor()), ys = add(blob(1.3, 0.7, 0.36));
  const bot = add(O.robot()), bsh = add(blob(2.2, 1.1, 0.4)), row = [-7.6, -4.2, -0.9, 2.4, 5.8, 9.1].map((x, i) => { const q = add(P.house({ w: 3.6, h: 2.5 + (i % 3) * 0.4, d: 3, wall: ["#F3EAF0", "#E3D6EC", "#EFE0D8"][i % 3], roof: ["#A98CC7", "#B4655E", "#8D79A6"][(i * 2) % 3], seed: i })); q.position.set(X0 + x, 0, Z0 - 5.2 - 0.6 * (i % 2)); q.scale.setScalar(0.72); return q; }); void row;
  return { root, from: M.IN - 0.1, to: M.OUT + 0.5, views: [], shakes: [[M.DOWN + 0.32, 0.25]],
    update(T) {
      const come = seg(T, M.IN - 0.05, M.IN + 0.4, E.out3), go = seg(T, M.OUT - 0.02, M.OUT + 0.26, E.in2), Y = -9 * (1 - come) ; const kk = Math.max(0.001, 1 - go); root.scale.setScalar(kk); root.position.set(X0 * (1 - kk), Y, Z0 * (1 - kk)); // it shrinks away on the spot before the camera leaves
      const p = kf(T, [M.LIFT, 0], [M.LIFT + 0.5, 1.06, E.io2], [M.LIFT + 0.75, 1, E.sine], [M.DOWN, 1], [M.DOWN + 0.34, 0, E.in2]), breathe = p * (1 + 0.012 * Math.sin(T * 5)), a = geo.attributes.position.array;
      for (let i = 0; i < base.length; i += 3) { const x = base[i], vv = 0.5 - base[i + 1] / RD, y = lift(x, vv, breathe); a[i] = x; a[i + 1] = 0.05 + y; a[i + 2] = (vv - 0.5) * RD - 0.55 * y; } geo.attributes.position.needsUpdate = true; geo.computeVertexNormals(); [top, below].forEach((o) => o.position.set(X0, 0, Z0));
      const edge = (vv) => (u) => { const x = (u - 0.5) * RW, y = lift(x, vv, breathe); return [X0 + x, 0.05 + y, Z0 + (vv - 0.5) * RD - 0.55 * y]; }; rim.userData.line(edge(1)); rim2.userData.line(edge(0)); sh.position.set(X0, 0.01, Z0 + 0.2); sh.visible = p > 0.05; /* flat on the floor it would shine through the road */ glow.rotation.x = -Math.PI / 2; glow.position.set(X0, 0.03, Z0 + 0.9); glow.material.opacity = 0.9 * clamp(p);
      // at work: each of them hops in its own rhythm, the one behind the word a little higher
      cards.forEach((c, i) => { const k = pop(T, M.LIFT + 0.36 + 0.1 * i, M.DOWN + 0.08); size(c, 1.13 * k); c.position.set(X0 + (i - 1.5) * 1.32 - 0.1, 1.02 + 0.16 * Math.abs(Math.sin(T * 5.2 + i * 1.1)), Z0 + 0.95 + (i % 2 ? 0 : 0.12)); c.rotation.set(-0.06, 0.1 * Math.sin(T * 3 + i), 0.07 * Math.sin(T * 5.2 + i * 1.1)); c.userData.light(1); });
      // the traffic doesn't notice a thing: the cars just drive over the hill
      cars.forEach((c, i) => { const span = RW - 3, x = (((i * span) / 3 + (T - M.IN) * 2.6) % span) - span / 2, vv = 0.27, y = lift(x, vv, breathe), s = (lift(x + 0.3, vv, breathe) - lift(x - 0.3, vv, breathe)) / 0.6; c.position.set(X0 + x, 0.05 + y, Z0 + (vv - 0.5) * RD - 0.55 * y); c.rotation.z = Math.atan(s); c.scale.setScalar(0.74 * Math.min(1, 2.5 * (span / 2 - Math.abs(x)))); c.visible = Math.abs(x) < span / 2 - 0.01; c.userData.run(T); });
      // you hold the edge up
      const hold = edge(1)(0.5 + 3.2 / RW), hx = X0 + 3.0, hy = lift(3.0, 1, breathe); put(you, hx + 0.35, Math.max(0, hy - 1.0) + 0.05 * Math.abs(Math.sin(T * 6)), hold[2] + 0.6, 0.72); you.position.x = X0 + 3.45; face(you, cam); you.userData.pose(0.06 * Math.sin(T * 5) * p, 0.06 * Math.sin(T * 5)); ys.position.set(you.position.x, 0.03, you.position.z + 0.05); ys.userData.lift(you.position.y);
      // the robot looks under it, Google Maps stands by: it knew
      const bend = seg(T, M.SEE - 0.2, M.SEE + 0.15, E.io2) * (1 - seg(T, M.DOWN, M.DOWN + 0.3)); bot.scale.setScalar(0.62); bot.position.set(X0 - 3.05, 0.02 + jolt(T, M.LIFT + 0.4, 0.4), Z0 + 2.9); bot.rotation.set(0, mix(0.5, 1.0, bend), -0.12 * bend); bot.userData.arms(0.4 + 1.4 * bend, 0.3 + 0.2 * Math.sin(T * 8)); bot.userData.look(0.3 + 0.3 * bend, 0.1 * Math.sin(T * 2.4)); bot.userData.wind(T, 0.4); bsh.position.set(X0 - 3.05, 0.015, Z0 + 3.1);
    } };
}
