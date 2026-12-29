// The bridge: the jam, the number as tall as a house, the clock, and at the very front the cow. The film comes back here twice.
import { THREE, PAL, E, seg, mix, kf, hash, actor, face, pop, jolt, shock, burst, blob, drop, size, mesh, group, rbox, mat, hop, put } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { cowBig } from "./cow.js";
import { J0, TURN, road, COW } from "./places.js";
import { CUE } from "./script.js";

const { hook: H, intro: I, cow: K, ride: R, system: S, vow: W, again: G, hat: Z } = CUE;
export const ROLL = 0.95; // how far the jam moves: a quarter of a car
/** the first picture is a wide one, and the same as the last one of the film before; then the camera goes in to Keyboard */
export const NUMBER = [5.0, 3.35], PIN = [1.55, 3.75];
/** how far a car (or the robot at x = 0) has rolled forward */
export const rolled = (T, x) => { const t = H.ROLL - 0.05 + (40 - Math.min(40, x)) * 0.006; return T > I.SLAM + 0.3 ? 0 : ROLL * seg(T, t, t + 0.42, E.back(1.3)); };

function span() { // the road over the water
  const g = new THREE.Group(), L = 100, x0 = 32, top = mat.solid("#D3C7D6", { roughness: 0.95 }), pale = mat.solid("#F3ECF1"), w = mat.white(), dash = [], posts = [], o = new THREE.Object3D(), inst = (geo, m, pts) => { const im = new THREE.InstancedMesh(geo, m, pts.length); im.frustumCulled = false; pts.forEach((p, i) => { o.position.set(...p); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); g.add(im); return im; };
  g.add(mesh(rbox(L, 0.7, 9.6, 0.1, 2), top, { x: x0, y: -0.36, z: -3.0 }), mesh(rbox(L, 0.8, 3.0, 0.12, 3), pale, { x: x0, y: -0.33, z: 3.3 }), mesh(rbox(L, 0.8, 0.9, 0.12, 3), pale, { x: x0, y: -0.33, z: -8.0 }), mesh(rbox(L, 1.0, 13.0, 0.1, 2), mat.solid("#C3B4CB"), { x: x0, y: -1.02, z: -1.9 }));
  for (let x = -16; x < 80; x += 3.2) dash.push([x, 0.012, -1.35], [x + 1.6, 0.012, -4.05]); inst(new THREE.BoxGeometry(1.3, 0.02, 0.13), mat.flat("#F7F1F5"), dash);
  // the arches along the far side, and a low rail in front with a gap where the small road leaves
  for (let i = 0; i < 6; i += 1) { const a = mesh(new THREE.TorusGeometry(7, 0.26, 12, 60, Math.PI), w); a.scale.y = 0.62; a.position.set(-9 + i * 14, -0.1, -8.0); g.add(a); for (let j = -5; j <= 5; j += 2) posts.push([-9 + i * 14 + j, 0, 0, 7 * 0.62 * Math.sqrt(1 - (j / 7) ** 2)]); }
  const bars = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.07, 0.07, 1, 10), w, posts.length); bars.frustumCulled = false; posts.forEach(([x, , , h], i) => { o.position.set(x, h / 2, -8.0); o.scale.set(1, h, 1); o.updateMatrix(); bars.setMatrixAt(i, o.matrix); }); o.scale.set(1, 1, 1); g.add(bars);
  const low = []; for (let x = -15.5; x < 80; x += 2.2) if (x < -4.4 || x > 3.2) low.push([x, 0.35, 4.6]); inst(rbox(0.16, 0.62, 0.16, 0.05, 2), w, low); [[-16, -4.4], [3.1, 80]].forEach(([a, b]) => g.add(mesh(rbox(b - a, 0.14, 0.2, 0.06, 2), w, { x: (a + b) / 2, y: 0.7, z: 4.6 })));
  for (let i = 0; i < 7; i += 1) g.add(mesh(rbox(1.6, 4, 11, 0.3, 3), pale, { x: -16 + i * 14, y: -3.4, z: -1.9 })); return g;
}
export function bridge(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), deck = add(new THREE.Group()), on = (o) => (deck.add(o), o); deck.position.set(...J0); deck.rotation.y = TURN;
  const water = add(mesh(new THREE.PlaneGeometry(240, 130), mat.flat("#D9D3EA"))); water.rotation.x = -Math.PI / 2;
  const waves = add(new THREE.InstancedMesh(rbox(3.4, 0.03, 0.1, 0.02, 1), mat.flat("#E9E4F4"), 70)), o = new THREE.Object3D(); waves.frustumCulled = false;
  on(span()); const near = on(P.jam([[0, -4.65, 1, 0], [0, 4.0, 7, 0], [-2.7, -2.4, 9, 0], [-5.4, -0.6, 8, 0]])), far = on(P.jam([[0, 4.0 + 7 * 3.95, 9, 0], [-2.7, -2.4 + 9 * 3.95, 8, 0], [-5.4, -0.6 + 8 * 3.95, 9, 0]]));
  const cow = on(cowBig()), csh = on(blob(13, 9, 0.42)); cow.position.set(COW[0], 0, COW[1]); cow.rotation.y = -Math.PI / 2 + 0.12; csh.position.set(COW[0], 0.02, COW[1]); csh.rotation.z = Math.PI / 2;
  const num = on(P.numberDoor()), nsh = on(blob(6.4, 3, 0.4)), pin = actor(add, O.pin(), { k: 0.5, sh: 2.2 }), clock = on(P.bigClock({ post: 1.1 })), ksh = on(blob(2, 1.2, 0.35)), you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.55, dz: 0.05 });
  // Keyboard calls: it leans right out of the phone on the handlebar
  const phone = add(O.phone({ call: (x, w, h) => { x.fillStyle = PAL.lav; x.fillRect(0, 0, w, h); x.fillStyle = "#A5443D"; x.beginPath(); x.arc(w / 2, h - 0.48, 0.27, 0, 7); x.fill(); } })), kb = add(P.weddingKeyboard()), stem = add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.6, 12), mat.black()));
  const r1 = add(shock(PAL.white)), r2 = add(shock(PAL.white)), dust = add(burst(24, 5, { size: 0.17, speed: 8, up: 3, colors: [PAL.white, PAL.lav] })), knocks = [0, 0.2, 0.4].map((d) => H.KNOCK + d);
  const N0 = road(...NUMBER), P0 = road(...PIN);
  return { root, from: -1, to: Z.IN + 0.5, views: [],
    update(now) {
      const a = now < I.SLAM + 0.3, b = now > K.IN - 0.5 && now < K.OUT + 0.55, c = now > S.DIVE - 0.12 && now < CUE.lesson.IN, d = now > W.IN, vis = a || b || c || d; root.visible = vis; if (!vis) return;
      const T = a ? Math.min(now, H.STOP + 0.03) : now, home = a || b || now > W.END - 0.35; // the camera stands at the bridge
      scene.userData.grid.visible = !home; const sink = 16 * seg(now, Z.IN + 0.02, Z.IN + 0.45, E.in3) + (d ? 18 * (1 - seg(now, W.IN + 0.9, W.IN + 1.2, E.out3)) : 0); deck.position.y = -sink; water.visible = waves.visible = !(now > S.DIVE - 0.05 && now < S.DIVE + 0.62) && !(now > K.OUT + 0.2 && now < K.OUT + 0.55); // no water under the camera while it flies: its edges would flicker
      
      const front = home ? 40 * (now > W.IN ? seg(now, W.END - 0.35, W.END + 0.15, E.io2) : 1) : 0; water.position.set(home ? 20 : 104, -1.7 - sink, -63 - 65 + front); // seen from the wedding, the bank is behind the houses
      for (let i = 0; i < 70; i += 1) { const z = -120 + hash(i + 3) * 78, x = -34 + hash(i * 3 + 1) * 90; o.position.set(x + 0.5 * Math.sin(T * 0.7 + i), -1.66 - sink, z); o.scale.setScalar(z < -64 + front - 1 && (home || x > -13) ? 0.5 + hash(i) : 0.001); o.updateMatrix(); waves.setMatrixAt(i, o.matrix); } waves.instanceMatrix.needsUpdate = true;
      const knock = (q) => (a && Math.abs(q.z) < 3 && q.x > 0 && q.x < 9 && T > H.MAPS ? 0.16 * Math.exp(-7 * (T - H.MAPS)) * Math.cos(17 * (T - H.MAPS)) + (T > H.MIN ? 0.2 * Math.exp(-7 * (T - H.MIN)) * Math.cos(17 * (T - H.MIN)) : 0) : 0);
      near.userData.run(T, { hit: knock, shift: (q) => rolled(now, q.x), size: (q) => (d ? seg(now, W.END + 0.6 + 0.02 * (q.x + 5), W.END + 0.86 + 0.02 * (q.x + 5), E.back(1.4)) : 1) }); // after the undo the jam pops up again, car by car, up to the cow
      far.visible = a; if (a) far.userData.run(T, { shift: (q) => rolled(now, q.x) });
      // nobody sees her before Google Maps says that it has no idea
      cow.visible = csh.visible = (now > K.IN + 0.02 && now < K.OUT + 0.6) || now > W.IN; if (cow.visible) cow.userData.run(T, { blink: [K.BLINK, G.ARMS + 1.2], ear: [K.SEE + 0.75, K.BLINK - 0.6, G.ARMS + 0.5], look: kf(T, [K.SEE + 0.5, 0], [K.SEE + 1.3, 0.22, E.io2], [K.OUT, 0.1, E.io2]) });
      clock.visible = ksh.visible = a || now > W.END - 0.12; // one clock only: at the wedding it hangs in the arch
      clock.position.set(...(d ? [13, 0.08, 3.3] : [1.6, 0.08, -8.0])); clock.rotation.y = -TURN + (d ? -0.8 : 0); clock.userData.time(17); ksh.position.set(clock.position.x, 0.1, clock.position.z);
      const n = drop(T, H.MIN, 0.1, { fall: 0.2, bounce: 0.18 }), up = seg(T, H.MIN - 0.2, H.MIN, E.in2); show(a && up > 0, num, nsh); num.position.set(NUMBER[0], 0.08 + n.y, NUMBER[1]); num.rotation.y = -TURN; num.scale.set(1, Math.max(0.001, up) * (1 + n.s * 0.35), 1); nsh.position.set(NUMBER[0], 0.095, NUMBER[1] + 0.3); num.userData.hum(T, T > H.KNOCK + 0.55 ? 1 : knocks.reduce((v, t) => v + (T > t ? 1.4 * Math.exp(-12 * (T - t)) : 0), 0)); num.userData.open(0);
      pin.show(a && T > H.MAPS - 0.26); if (a) { pin.drop(T, H.MAPS, [P0[0], 0.08, P0[2]], 5, { fall: 0.26 }).sway(T, 0.12); pin.o.position.y += jolt(T, H.MIN, 0.3); pin.u.talk(T, 1); pin.show(T > H.MAPS - 0.26); pin.s.position.y = 0.095; }
      // you: first next to the robot, then you walk over and knock
      you.show(a); if (a) { const q = hop(T, H.KNOCK - 0.75, H.KNOCK - 0.4, [-1.35, 0.08, -77.4], [N0[0] - 0.1, 0.08, N0[2] + 2.6], 1.5), kn = knocks.reduce((v, t) => v + jolt(T, t - 0.1, 1, 0.2), 0); you.at(q.x, q.y + jolt(T, H.MAPS, 0.5) + jolt(T, H.MIN, 0.4), q.z, q.s); you.s.position.y = 0.095; face(you.o, cam); you.o.position.z -= 0.75 * kn; you.u.pose(0, 0.08 * Math.sin(T * 5) - 0.16 * kn); }
      // the phone rides on the handlebar
      const ph = a || (d && now > W.END - 0.2), x = rolled(now, 0) + 1.75, [px, , pz] = road(x, 0.15), v = loudK(kb, T), lean = a ? 0.12 * Math.sin(T * 2.3) : 0; show(ph, phone, kb, stem); if (ph) { const y = 1.75 + 0.02 * Math.sin(T * 31) - sink, call = seg(T, -0.5, 0.05); stem.position.set(px, y - 0.05, pz); size(phone, 0.66); phone.position.set(px, y, pz); phone.rotation.set(0, -0.12, 0.05 * v * Math.sin(T * 26)); phone.userData.show("call"); size(kb, 0.62 * call); kb.position.set(px - 0.05, y + 0.85 + 0.12 * v, pz + 0.62); kb.rotation.set(-0.06, -0.16 + lean, 0.05 * Math.sin(T * 3.1)); }
      r1.position.set(P0[0], 0.12, P0[2]); r1.userData.run(T, H.MAPS, { from: 0.5, to: 4.5 }); r2.position.set(N0[0], 0.12, N0[2] + 1); r2.userData.run(T, H.MIN, { from: 1.6, to: 6 }); dust.userData.run(T, H.MIN, [N0[0], 0.3, N0[2] + 1]); if (!a) r1.visible = r2.visible = dust.visible = false;
    } };
}
const loudK = (kb, T) => { const v = kb.userData.talk(T, 0.7); return v; };
const show = (v, ...o) => { o.forEach((q) => { q.visible = !!v; }); };
