// The lesson at a counter with a bell. You ring, the plate comes. The thing behind the counter gets swapped, restaurant, friend, app. The plate stays.
import { THREE, PAL, E, seg, mix, clamp, face, jolt, drop, shock, mat, mesh, group, rbox, decal, print, label, blob, size, pop, ring as wobble } from "./lib.js";
import * as O from "./objects.js";
import * as R from "./props.js";
import { CUE, at } from "./script.js";

const B = [160, 0, -82], TOP = 1.3;
export function counter(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, BELL, GIVE, SWAPS, STAYS, OUT } = CUE.counter, X = B[0], Z = B[2], set = add(new THREE.Group());
  const put = (o, x, y, z) => { o.position.set(x, y, z); set.add(o); return o; }, words = decal(6.4, 0.7, (x, w, h) => { print(x, "I WANT THIS", 0.1, 0.5, 0.3, { set: "head", align: "left" }); print(x, "GIVE ME THIS", w - 0.1, 0.5, 0.3, { set: "head", align: "right" }); }, { ppu: 180 });
  put(mesh(rbox(9.6, TOP - 0.16, 1.7, 0.14, 4), mat.black()), -0.2, (TOP - 0.16) / 2, 0.9); put(mesh(rbox(9.9, 0.2, 2.1, 0.09, 3), mat.white()), -0.2, TOP - 0.1, 0.9); put(words, -0.95, 0.56, 1.765); put(mesh(rbox(3.0, TOP + 0.02, 1.8, 0.14, 4), mat.white()), -1.15, (TOP + 0.02) / 2, -1.6); put(blob(12, 5, 0.3), -0.2, 0.012, 0.9);
  const bell = R.bell(); bell.scale.setScalar(1.05); put(bell, -3.35, TOP, 1.15);
  const dish = add(R.biryani()), you = add(O.cursor()), who = [R.restaurant(), O.cursor("#2A252B"), O.swiggy()].map(add), K = [0.92, 1.2, 0.58], tags = [label("PRODUCT", { h: 0.52 }), label("SERVICE", { h: 0.52, fill: PAL.lav, ink: PAL.black, edge: PAL.black })].map(add), ring = add(shock(PAL.white, { flat: false })), halo = add(shock(PAL.white)), dream = add(R.cloud());
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[GIVE, 0.35], ...SWAPS.map((t) => [t, 0.45])], quick: SWAPS.map((t) => [t - 0.12, t + 0.04, 3]),
    views: [[IN + 0.42, { look: [X - 0.95, 2.35, Z], d: 33, yaw: -0.14, pitch: 0.1 }, E.io4], [BELL + 0.1, { look: [X - 1.05, 2.3, Z], d: 30, yaw: -0.04, pitch: 0.11 }, E.sine], [GIVE + 0.2, { look: [X - 0.8, 2.35, Z], d: 31, yaw: 0.06, pitch: 0.11 }, E.io2], [SWAPS[1] + 0.3, { look: [X - 0.8, 2.4, Z], d: 32, yaw: 0.0, pitch: 0.1 }, E.sine], [STAYS + 0.1, { look: [X - 0.7, 2.4, Z], d: 30, yaw: 0.08, pitch: 0.12 }, E.io3], [OUT, { look: [X - 0.7, 2.4, Z], d: 29, yaw: 0.12, pitch: 0.12 }, E.sine]],
    update(T) {
      const go = 8 * seg(T, OUT - 0.08, OUT + 0.19, E.in3); set.position.set(X, -go, Z); bell.userData.ring(T, BELL);
      // you hop onto the counter and hit the bell
      const tap = T > BELL - 0.34 ? 0.75 * Math.sin(Math.PI * clamp((T - BELL + 0.34) / 0.68)) : 0, near = seg(T, IN + 0.5, IN + 1.0, E.io2), happy = 0.35 * Math.abs(Math.sin((T - GIVE) * 6.4)) * seg(T, GIVE, GIVE + 0.05) * (1 - seg(T, GIVE + 0.8, GIVE + 1.0)), hit = T > BELL - 0.34 && T < BELL ? 1 : 0; you.position.set(X - mix(4.9, 3.3, near), mix(TOP, TOP + 0.92, seg(T, IN + 0.6, IN + 0.9)) + tap * hit + (1 - hit) * tap + happy + jolt(T, SWAPS[0], 0.25) + jolt(T, SWAPS[1], 0.25) + 0.03 * Math.sin(T * 5) - go, Z + 1.3); you.scale.setScalar(0.72); you.userData.pose(0, 0.12 * Math.sin(T * 4)); face(you, cam);
      // what delivers it: a restaurant, then a friend, then the app. Each lands where the last one stood
      const t = [-9, ...SWAPS]; who.forEach((o, i) => { const d = drop(T, t[i], 7, { fall: 0.28, bounce: 0.14 }), sink = i < 2 ? 3.4 * seg(T, t[i + 1] - 0.4, t[i + 1] - 0.14, E.in2) : 0; o.visible = T > t[i] - 0.28 && sink < 3.39; o.position.set(X - 1.22, TOP + (i ? d.y : 0) - sink - go, Z - 1.55); const v = i ? d.s : 0; o.scale.set(K[i] * (1 - 0.5 * v), K[i] * (1 + v), K[i] * (1 - 0.5 * v)); if (i === 1) { o.userData.pose(0, 0.1 * Math.sin(T * 5)); face(o, cam); } else o.rotation.set(0, i ? 0.12 * Math.sin(T * 1.7) : 0.12, i ? 0.05 * Math.sin(T * 2.6) : 0.012 * Math.sin(T * 3)); });
      // the wish falls out of the thought onto the counter, and stays there
      const c = seg(T, GIVE - 0.3, GIVE, E.in2), sq = T > GIVE ? -0.18 * Math.exp(-8 * (T - GIVE)) * Math.cos(21 * (T - GIVE)) : 0, wish = pop(T, IN + 0.45), glow = T > STAYS ? 0.12 * Math.exp(-5 * (T - STAYS)) * Math.cos(16 * (T - STAYS)) : 0; const k = mix(0.36 * wish, 0.74, c), v = glow + sq; dish.visible = wish > 0.002; dish.position.set(X + mix(1.4, 1.12, c), mix(3.02 + 0.05 * Math.sin(T * 2.2), TOP, c) - go, mix(Z + 0.6, Z + 1.0, c)); dish.scale.set(Math.max(0.002, k * (1 - 0.45 * v)), Math.max(0.002, k * (1 + v)), Math.max(0.002, k * (1 - 0.45 * v))); dish.rotation.set(0, 0.15 * Math.sin(T * 1.3), 0); const puff = pop(T, IN + 0.42, GIVE - 0.22); size(dream, 0.42 * puff); dream.position.set(X + 1.4, 3.5 + 0.05 * Math.sin(T * 2.2), Z - 0.2); dream.userData.run(T); dish.userData.wobble(wobble(T, GIVE, 0.12, 3, 5) + wobble(T, STAYS, 0.08, 3, 5)); dish.userData.steam(T, 1);
      const k0 = pop(T, SWAPS[0] - 0.5), k1 = pop(T, STAYS - 0.45); size(tags[0], k0); tags[0].position.set(X - 1.2, 4.3 - go * 1.4, Z - 1.0); size(tags[1], k1); tags[1].position.set(X + 1.12, TOP + 0.3 - go, Z + 2.5); tags.forEach((o) => face(o, cam));
      ring.position.set(X - 3.35, TOP + 0.6 - go, Z + 1.2); ring.userData.run(T, BELL, { from: 0.3, to: 1.9 }); halo.position.set(X + 1.12, TOP + 0.03 - go, Z + 1.0); halo.userData.run(T, STAYS, { from: 1.2, to: 4 });
    },
  };
}
