// Three proud apps, one hungry cursor. What you really want shows in the cloud over your head: a plate, a house, a finished slide.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, drop, shock, burst, size, show, put, jumps, stamp, ring as wobble } from "./lib.js";
import * as O from "./objects.js";
import * as R from "./props.js";
import { CUE, at } from "./script.js";

export function hook(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { BAG, BIRYANI, KB, PIN, HOUSE, DUE, G, SLIDE, LOOK, STOP } = CUE.hook, END = CUE.intro.SLAM, Z = -82, CY = 3.55;
  const s = actor(add, O.swiggy(), { k: 0.5, sh: 2 }), bag = actor(add, R.bag(), { k: 0.58, sh: 1.3, deep: 0.6 }), kb = actor(add, O.keyboard(), { k: 0.37, sh: 2 }), pin = actor(add, O.pin(), { k: 0.5, sh: 1.6 }), g = actor(add, O.gamma(), { k: 0.42, sh: 1.9 }), you = actor(add, O.cursor(), { k: 0.8, sh: 1.4, deep: 0.5, dz: 0.05 });
  const cl = add(R.cloud([[-0.55, -1.62, 0.24], [-0.85, -2.02, 0.15]])), dish = add(R.biryani()), lid = add(R.lid()), leak = add(R.steam(2, { h: 1.0, r: 0.1, w: 2.6, speed: 0.8 })), home = add(R.house()), sl = add(O.slide("title", { w: 3.0 })), cal = actor(add, R.calendar(), { k: 0.5, sh: 1.8 });
  const road = add(new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: "#1D191E" }))), dash = Array.from({ length: 9 }, () => add(new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.1), new THREE.MeshBasicMaterial({ color: PAL.white })))); road.rotation.x = -Math.PI / 2; dash.forEach((d) => { d.rotation.x = -Math.PI / 2; });
  const r1 = add(shock(PAL.white)), r2 = add(shock(PAL.white)), b1 = add(burst(18, 3, { size: 0.15, speed: 6, up: 3, colors: [PAL.white, PAL.black] }));
  const [LOST, A6] = [at("a3", 1), at("a6", -1)];
  return { root, from: -1, to: END, shakes: [[BAG, 0.35], [PIN, 0.7], [DUE, 0.4]], quick: [[BIRYANI - 0.02, BIRYANI + 0.2, 4], [PIN - 0.12, PIN + 0.05, 4]],
    views: [[0, { look: [-0.95, 2.35, Z], d: 29, yaw: -0.16, pitch: 0.07 }], [BIRYANI - 0.25, { look: [-0.5, 2.4, Z], d: 29, yaw: -0.02, pitch: 0.07 }, E.sine], [BIRYANI + 0.12, { look: [-0.35, 2.75, Z], d: 25, yaw: 0.05, pitch: 0.09 }, E.out3], [PIN - 0.35, { look: [-0.35, 2.75, Z], d: 24.4, yaw: 0.08, pitch: 0.09 }, E.sine],
      [PIN, { look: [-0.55, 2.4, Z], d: 32, yaw: 0.12, pitch: 0.09 }, E.io3], [HOUSE - 0.25, { look: [-0.6, 2.4, Z], d: 31, yaw: 0.02, pitch: 0.1 }, E.sine], [HOUSE + 0.12, { look: [-0.35, 2.7, Z], d: 26, yaw: -0.05, pitch: 0.09 }, E.out3], [G - 0.3, { look: [-0.35, 2.7, Z], d: 25.4, yaw: -0.08, pitch: 0.09 }, E.sine],
      [G + 0.12, { look: [-0.75, 2.45, Z], d: 34, yaw: -0.1, pitch: 0.08 }, E.io3], [LOOK, { look: [-0.75, 2.45, Z], d: 33, yaw: 0.06, pitch: 0.08 }, E.sine], [STOP, { look: [-0.75, 2.45, Z], d: 31.5, yaw: 0.12, pitch: 0.07 }, E.sine], [STOP + 0.12, { look: [-0.7, 2.5, Z], d: 27, yaw: 0.12, pitch: 0.08, roll: 0.03 }, E.out3]],
    update(now) {
      const T = Math.min(now, STOP + 0.03), look = seg(T, LOOK, LOOK + 0.35, E.out3), sad = seg(T, A6 + 0.05, A6 + 0.4, E.io2); // "Stop.": everybody freezes
      // Swiggy is already in the air at second 0, its bag right behind it
      const sx = mix(-3.0, -3.5, seg(T, PIN - 0.4, PIN, E.io3));
      if (T < 1) s.hop(T, -0.2, 0.24, [-4.4, 0.5, Z + 0.4], [-3.0, 0, Z + 0.4], 0.9); else { const w = jumps(T, [[0, [sx, 0, Z + 0.4]], [at("a1", 5), [sx, 0, Z + 0.4], 0.5]], 0.3); s.at(sx, w.y + jolt(T, PIN, 0.5), Z + 0.4, w.s); } s.sway(T, 0.12 + 0.35 * look, 1).u.talk(T, 1); s.o.rotation.z += 0.1 * look - 0.16 * sad;
      if (T < PIN) bag.hop(T, -0.1, BAG, [-3.4, 0.6, Z + 1.3], [-1.76, 0, Z + 1.3], 0.9); else { const w = seg(T, PIN, PIN + 0.6); bag.at(-1.76 - 6 * w, 7.5 * w * (1 - w), Z + 1.3); bag.show(w < 1); } bag.o.rotation.set(0, 0.25, T > PIN ? 3.4 * seg(T, PIN, PIN + 0.6) : 0); // the slam throws it off the stage
      // Keyboard says no
      kb.show(T > KB - 0.4); kb.hop(T, KB - 0.36, KB, [4.8, 0, Z + 1.3], [0.72, 0, Z + 1.3], 1.3); kb.o.position.y += jolt(T, PIN, 0.3) + jolt(T, at("a4", 0, 0), 0.3); kb.sway(T, -0.22).u.talk(T, 1);
      // the pin slams its road into the floor
      pin.drop(T, PIN, [-2.08, 0, Z - 0.35], 8).sway(T, 0.05 + 0.2 * look, 2).u.talk(T, 1); pin.o.rotation.z += 0.09 * look;
      const rp = seg(T, PIN, PIN + 0.5, E.out4); road.visible = rp > 0; road.scale.set(16 * rp, 1.25, 1); road.position.set(-2.08 + 1.0 * rp, 0.006, Z - 0.35); dash.forEach((d, i) => { const x = -8.2 + i * 1.75, a = PIN + 0.12 + 0.03 * Math.abs(i - 4); d.visible = T > a && Math.abs(x + 2.08) > 0.5; d.position.set(x, 0.01, Z - 0.35); });
      r1.position.set(-2.08, 0.03, Z - 0.2); r1.userData.run(T, PIN, { to: 5.5 }); b1.userData.run(T, PIN, [-2.08, 0.2, Z + 0.2]);
      // Gamma glides in, never in a hurry
      const gp = seg(T, G - 0.1, G + 0.5, E.out4); g.show(T > G - 0.1); g.at(mix(6, 0.78, gp), 0.72 + 0.05 * Math.sin(T * 2.6), Z - 0.5).sway(T, -0.1 - 0.15 * look, 3).u.talk(T, 1); g.u.float(T); g.o.rotation.z += -0.12 * (1 - gp) + 0.07 * look;
      // you: hungry, then lost, then late
      const spin = seg(T, LOST, LOST + 1.1, E.io2) * (1 - seg(T, HOUSE - 0.1, HOUSE)), hit = T > DUE ? 1 - seg(T, DUE + 0.75, DUE + 1.0) : 0, hungry = T < BIRYANI ? 0.06 * Math.sin(T * 11) : 0, joy = 0.45 * (Math.abs(Math.sin((T - BIRYANI) * 6)) * seg(T, BIRYANI, BIRYANI + 0.05) * (1 - seg(T, BIRYANI + 0.9, BIRYANI + 1.1)) + Math.abs(Math.sin((T - HOUSE) * 6)) * seg(T, HOUSE, HOUSE + 0.05) * (1 - seg(T, HOUSE + 0.6, HOUSE + 0.8)));
      you.at(-0.74, joy + jolt(T, PIN, 0.6) + jolt(T, SLIDE, 0.5), Z + 1.6); you.u.pose(hungry - 0.32 * hit, 0.1 * Math.sin(T * 3) + 0.22 * hit); face(you.o, cam); you.o.rotateY(Math.PI * 4 * spin * (T < HOUSE - 0.1 ? 1 : 0));
      cal.show(T > DUE - 0.24); if (cal.o.visible) { const off = seg(T, SLIDE - 0.1, SLIDE + 0.25, E.in2); cal.drop(T, DUE, [-0.7, 0.98 - 0.98 * seg(T, DUE + 0.7, DUE + 0.95, E.in2), Z + 2.1], 5); cal.o.rotation.set(-0.0, 0, 0.08 - 0.1 * off); const k = 1 - seg(T, LOOK - 0.1, LOOK + 0.15, E.in2); cal.o.scale.multiplyScalar(Math.max(0.001, k)); if (k < 0.01) cal.show(false); }
      // the cloud and what's in it. At the end all three wishes, and no app
      cl.position.set(-0.35, CY, Z - 1.6); cl.userData.run(T); cl.scale.setScalar(1 + 0.05 * Math.exp(-6 * Math.abs(T - BIRYANI)) + 0.05 * Math.exp(-6 * Math.abs(T - HOUSE)));
      const wish = (o, a, b, dx, y, k, k2, dy = 0) => { const last = seg(T, LOOK, LOOK + 0.3, E.io3), one = pop(T, a, b), all = pop(T, LOOK + 0.12 + 0.1 * (dx + 2) / 2); const v = T < LOOK ? one * k : all * k2; size(o, v); o.position.set(-0.35 + (T < LOOK ? 0 : dx), y + (T < LOOK ? 0 : dy), Z - 0.35); return v; };
      wish(dish, -9, HOUSE - 0.3, -1.85, CY - 1.15, 0.86, 0.5, 0.42); dish.userData.steam(T, T > BIRYANI ? 1 : 0); dish.userData.heap.children.forEach((o, i) => { if (i > 1) o.visible = T > BIRYANI - 0.08; }); dish.userData.wobble(wobble(T, BIRYANI, 0.12, 3, 5)); dish.rotation.y = 0.15 * Math.sin(T * 1.3);
      const up = seg(T, BIRYANI - 0.1, BIRYANI + 0.35, E.out3), jig = T < BIRYANI - 0.1 ? 0.13 + 0.07 * Math.max(0, Math.sin(T * 7)) : 0.13; lid.visible = up < 1; lid.scale.setScalar(0.86); lid.position.set(-0.35 + 2.6 * up, CY - 0.18 + jig + 4.4 * up, Z - 0.35 + 1.5 * up); lid.rotation.z = -1.3 * up - 0.9 * jig; leak.position.set(-0.35, CY + 0.0, Z + 0.95); leak.userData.run(T, T < BIRYANI - 0.1 ? 1 : 0);
      wish(home, HOUSE - 0.05, SLIDE - 0.1, 0.05, CY - 1.0, 0.66, 0.42, 0.35); home.rotation.y = -0.3 + 0.06 * Math.sin(T * 2); home.userData.light(T > HOUSE + 0.25 ? 1 : 0);
      wish(sl, SLIDE, 1e9, 1.85, CY + 0.05, 0.86, 0.5, 0); face(sl, cam);
      r2.visible = false;
    },
  };
}
