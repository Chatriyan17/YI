// The pin drives you home. You go in, it stays outside: nobody wanted the map, they wanted to arrive.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, shock, jumps, clamp } from "./lib.js";
import * as O from "./objects.js";
import * as R from "./props.js";
import { CUE, at } from "./script.js";

const B = [120, 0, -82];
export function home(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, STOPS, IN_DOOR, LIGHT, OUT } = CUE.home, X = B[0], Z = B[2], K = 1.2, HX = X + 0.35;
  const h = actor(add, R.house(), { k: K, sh: 5.4, deep: 0.5 }), pin = actor(add, O.pin(), { k: 0.62, sh: 1.9 }), you = actor(add, O.cursor(), { k: 0.72, sh: 1.2, deep: 0.5 }), peek = add(O.cursor()), ring = add(shock(PAL.white));
  const road = add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1.5), new THREE.MeshBasicMaterial({ color: "#1D191E" }))), path = add(new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.6), new THREE.MeshBasicMaterial({ color: "#1D191E" }))), dash = Array.from({ length: 8 }, () => add(new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.12), new THREE.MeshBasicMaterial({ color: PAL.white })))); [road, path, ...dash].forEach((o) => { o.rotation.x = -Math.PI / 2; });
  const RZ = Z + 2.55, door = [HX - 0.6 * K, 0.1, Z + 1.35 * K], M = STOPS;
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[M[0], 0.3], [M[1], 0.35], [IN_DOOR + 0.24, 0.3]],
    views: [[IN + 0.42, { look: [X - 0.9, 2.25, Z], d: 35, yaw: -0.12, pitch: 0.13 }, E.io4], [IN_DOOR - 0.3, { look: [X - 0.75, 2.2, Z], d: 31.5, yaw: 0.02, pitch: 0.12 }, E.sine], [LIGHT + 0.1, { look: [X - 0.7, 2.2, Z], d: 29.5, yaw: 0.1, pitch: 0.11 }, E.io2], [OUT, { look: [X - 0.7, 2.2, Z], d: 28.8, yaw: 0.13, pitch: 0.11 }, E.sine]],
    update(T) {
      const go = 7 * seg(T, OUT - 0.08, OUT + 0.19, E.in3), hum = T > IN_DOOR ? 0.05 * Math.exp(-7 * Math.max(0, T - IN_DOOR - 0.24)) * Math.cos(20 * (T - IN_DOOR - 0.24)) * (T > IN_DOOR + 0.24 ? 1 : 0) : 0;
      h.at(HX, -go, Z, hum).show(true); h.o.rotation.y = -0.06; h.u.door(seg(T, IN_DOOR - 0.75, IN_DOOR - 0.4, E.out3) * (1 - seg(T, IN_DOOR + 0.06, IN_DOOR + 0.24, E.in2))); h.u.light(seg(T, LIGHT, LIGHT + 0.06));
      const rp = seg(T, IN - 0.05, IN + 0.6, E.out3) * (1 - seg(T, OUT - 0.1, OUT + 0.12, E.in2)); road.visible = rp > 0.001; road.scale.x = 15 * rp + 0.001; road.position.set(X - 9 + 7.5 * rp, 0.006, RZ); path.scale.y = Math.max(0.001, rp); path.position.set(door[0], 0.007, Z + 1.9); path.visible = road.visible; dash.forEach((d, i) => { const x = X - 8 + i * 1.7; d.position.set(x, 0.011, RZ); d.visible = x < X - 9 + 15 * rp - 0.4 && rp > 0.05; });
      // it leads, you follow
      const w = jumps(T, [[0, [X - 6.4, 0, RZ]], [M[0], [X - 4.0, 0, RZ], 0.9], [M[1], [X - 2.35, 0, RZ], 0.9], [IN_DOOR - 0.75, [X - 2.55, 0, RZ], 0.5]], 0.38), alone = seg(T, IN_DOOR + 0.3, IN_DOOR + 0.6, E.io2);
      pin.at(w.x - 0.25 * alone, w.y + jolt(T, IN_DOOR + 0.24, 0.35) - go, w.z, w.s).show(true); pin.sway(T, 0.1 + 0.45 * alone, 1).u.talk(T, 1); pin.o.rotation.z -= 0.13 * alone;
      const q = jumps(T, [[0, [X - 7.8, 0, RZ + 0.2]], [M[0] + 0.12, [X - 5.3, 0, RZ + 0.2], 0.8], [M[1] + 0.12, [X - 3.6, 0, RZ + 0.2], 0.8], [IN_DOOR - 0.4, [door[0] - 0.05, 0, RZ + 0.1], 1.5], [IN_DOOR + 0.04, door, 0.5]], 0.36), inside = seg(T, IN_DOOR - 0.22, IN_DOOR + 0.04);
      you.show(T < IN_DOOR + 0.07); if (you.o.visible) { you.at(q.x, q.y - go, q.z, q.s, mix(0.72, 0.5, inside)); you.u.pose(0, 0.12 * Math.sin(T * 6)); face(you.o, cam); }
      ring.position.set(X - 2.35, 0.02, RZ); ring.userData.run(T, M[1], { to: 3.5 });
      const k = pop(T, LIGHT + 0.16); peek.visible = k > 0.002; peek.scale.setScalar(Math.max(0.002, 0.4 * k)); peek.position.set(HX + 0.72 * K, 0.98 + 0.08 * Math.abs(Math.sin(T * 7)) - go, Z + 1.1 * K + 0.14); peek.userData.pose(0, 0.25 * Math.sin(T * 9)); face(peek, cam);
    },
  };
}
