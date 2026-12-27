// The test: a friend brings the biryani. Swiggy rolls down its live map behind them, and nobody turns round. Then two counters say it.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, shock, mat, mesh, group, rbox, decal, print, ring as wobble, card, jumps } from "./lib.js";
import * as O from "./objects.js";
import * as R from "./props.js";
import { CUE, at } from "./script.js";

/** a counter: what it counts on top, a big number under it that turns up at t */
function counter(word) { const w = 2.75, h = 2.3, c = card(w, h, 0.24, (x) => { x.fillStyle = PAL.black; x.fillRect(0, 0, w, 0.62); print(x, word, w / 2, 0.41, 0.2, { set: "head" }); }, { edge: 0.09, rim: 0.0001, gap: 0.0001, depth: 0.3, ppu: 200 }), q = decal(1.6, 1.5, (x) => print(x, "?", 0.8, 1.25, 0.98, { set: "head", color: "#CDBBA6" }), { ppu: 200 }), z = decal(1.6, 1.5, (x) => print(x, "0", 0.8, 1.31, 1.12, { set: "head", color: PAL.black }), { ppu: 220 }); [q, z].forEach((d) => { d.renderOrder = 6; d.position.set(0, -0.31, 0.03); c.add(d); }); c.userData.set = (T, t) => { q.visible = T < t; z.visible = T >= t; const x = T - t; z.scale.setScalar(1 + (x > 0 ? 0.5 * Math.exp(-9 * x) * Math.cos(20 * x) : 0)); }; return c; }

const B = [80, 0, -82];
export function test(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, WALK, PLATE, MAP, EAT, HUNGRY, NO1, MISS, NO2, OUT } = CUE.test;
  const table = actor(add, group(mesh(new THREE.CylinderGeometry(1.95, 1.95, 0.2, 64), mat.white(), { x: 0, y: 0.72, z: 0 }), mesh(new THREE.CylinderGeometry(0.22, 0.5, 0.64, 32), mat.black(), { x: 0, y: 0.32, z: 0 })), { k: 1, sh: 4.6 }), dish = add(R.biryani()), friend = actor(add, O.cursor("#2A252B"), { k: 0.8, sh: 1.6 }), you = actor(add, O.cursor(), { k: 0.8, sh: 1.6 });
  const s = actor(add, O.swiggy(), { k: 0.44, sh: 1.7 }), map = add(R.mapBoard(4.5, 2.3, 2.45)), cs = [counter("HUNGRY"), counter("MISSED THE APP")].map(add), ring = add(shock(PAL.white));
  const X = B[0], Z = B[2], BITES = [0, 1, 2, 3].map((i) => EAT + 0.32 * i), walk = [[0, [X - 4.45, 0, Z + 1.0]], [WALK - 0.2, [X - 4.1, 0, Z + 1.0], 0.5], [WALK + 0.1, [X - 3.5, 0, Z + 1.0], 0.5], [WALK + 0.4, [X - 2.95, 0, Z + 1.0], 0.5], [WALK + 0.7, [X - 2.15, 0, Z + 1.0], 0.5]];
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[PLATE, 0.6], [HUNGRY, 0.3], [MISS, 0.3]], quick: [[MAP, MAP + 0.36, 3]],
    views: [[IN + 0.42, { look: [X - 0.5, 2.3, Z], d: 32, yaw: 0.16, pitch: 0.1 }, E.io4], [PLATE, { look: [X - 0.5, 2.3, Z], d: 31, yaw: 0.08, pitch: 0.12 }, E.sine], [PLATE + 0.14, { look: [X - 0.55, 2.0, Z], d: 27, yaw: 0.05, pitch: 0.14 }, E.out3], [MAP - 0.4, { look: [X - 0.55, 2.05, Z], d: 26.5, yaw: 0.02, pitch: 0.14 }, E.sine], [MAP + 0.05, { look: [X - 0.55, 2.55, Z], d: 34, yaw: -0.04, pitch: 0.09 }, E.io3], [HUNGRY - 0.4, { look: [X - 0.55, 2.5, Z], d: 32.5, yaw: -0.1, pitch: 0.09 }, E.sine], [NO1, { look: [X - 0.55, 2.55, Z], d: 32.5, yaw: 0.05, pitch: 0.08 }, E.io2], [OUT, { look: [X - 0.55, 2.5, Z], d: 30.5, yaw: 0.12, pitch: 0.08 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.06, OUT + 0.4, E.in3), up = 7 * go, bite = BITES.reduce((v, t) => v + seg(T, t, t + 0.1), 0) / 4, munch = BITES.reduce((v, t) => v + jolt(T, t - 0.08, 0.34, 0.2), 0), full = seg(T, EAT, EAT + 1.2), out = seg(T, HUNGRY - 0.42, HUNGRY - 0.1, E.in3);
      table.at(X - 0.6, -up, Z).show(true);
      // the friend carries the pot in on its head, then sets it on the table
      const w = jumps(T, walk, 0.3); friend.at(w.x, w.y - up, w.z, w.s).show(true); friend.u.pose(0, 0.08 * Math.sin(T * 5) + 0.16 * seg(T, PLATE - 0.3, PLATE) * (1 - seg(T, PLATE + 0.3, PLATE + 0.6)) - 0.1 * jolt(T, NO2, 1)); face(friend.o, cam);
      const p = seg(T, PLATE - 0.34, PLATE, E.in2), on = [w.x - 0.1, w.y + 1.36, w.z], arc = 1.3 * 4 * p * (1 - p), sq = T > PLATE ? -0.16 * Math.exp(-8 * (T - PLATE)) * Math.cos(22 * (T - PLATE)) : 0; dish.position.set(mix(on[0], X - 0.6, p), mix(on[1], 0.83, p) + arc - up, mix(on[2], Z, p)); dish.scale.set(0.88 * (1 - 0.4 * sq), 0.88 * (1 + sq), 0.88 * (1 - 0.4 * sq)); dish.rotation.set(0, 0.2 * Math.sin(T * 0.9), 0.05 * Math.sin(T * 9) * (1 - p)); dish.userData.wobble(wobble(T, PLATE, 0.14, 3, 5)); if (bite > 0) dish.userData.eat(bite); dish.userData.steam(T, 1 - full);
      ring.position.set(X - 0.6, 0.86, Z); ring.userData.run(T, PLATE, { from: 1.6, to: 5 });
      // you wait, jump for joy, and eat: rounder with every bite
      const want = T < PLATE ? 0.12 * Math.abs(Math.sin(T * 7)) : 0, happy = 0.35 * Math.abs(Math.sin((T - PLATE) * 6.5)) * seg(T, PLATE, PLATE + 0.05) * (1 - seg(T, PLATE + 0.7, PLATE + 0.9)) + 0.4 * Math.abs(Math.sin((T - NO2) * 6.5)) * seg(T, NO2, NO2 + 0.05), lean = seg(T, EAT - 0.2, EAT) * (1 - seg(T, EAT + 1.15, EAT + 1.35));
      you.at(X + 1.3 - 0.5 * lean, want + happy + munch + 0.35 * lean - up, Z + 1.0, 0, 0.8); you.o.scale.x *= 1 + 0.24 * full; you.u.pose(0, 0.32 * lean + 0.05 * Math.sin(T * 4)); face(you.o, cam);
      // Swiggy and its map
      const roll = seg(T, MAP, MAP + 0.36, E.back(1.1)) * (1 - out), stand = E.back(1.4)(seg(T, MAP - 0.45, MAP - 0.12)) * (1 - seg(T, HUNGRY - 0.12, HUNGRY + 0.1, E.in2)); map.visible = stand > 0.001; map.position.set(X - 0.55, -5.2 * (1 - stand), Z - 2.4); map.userData.roll(Math.max(0.03, roll)); map.userData.go(T, seg(T, MAP + 0.5, HUNGRY - 0.3));
      const back = seg(T, HUNGRY - 0.2, HUNGRY + 0.15, E.io2); s.show(T > MAP - 0.75); s.hop(T, MAP - 0.75, MAP - 0.4, [X - 6, 0, Z - 0.6], [X - 3.95, 0, Z - 0.6], 1.4); s.o.position.y += 0.3 * Math.abs(Math.sin((T - MAP) * 6)) * seg(T, MAP, MAP + 0.05) * (1 - seg(T, HUNGRY - 0.5, HUNGRY - 0.4)) - up; s.sway(T, 0.25, 1).u.talk(T, 1); s.o.rotation.z += -0.17 * back;
      // two counters where the map was
      cs.forEach((c, i) => { const t = [HUNGRY, MISS][i], n = [NO1, NO2][i], k = pop(T, t - 0.12); c.visible = k > 0.002; c.position.set(X - 2.1 + i * 3.1, 3.72 - up * 1.4, Z - 1.6); c.rotation.set(0, 0, 0.03 * Math.sin(T * 2 + i * 2) + (i ? -0.025 : 0.025)); c.scale.setScalar(Math.max(0.002, k)); c.userData.set(T, n); });
    },
  };
}
