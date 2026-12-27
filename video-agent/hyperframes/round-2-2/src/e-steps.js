// The lesson as three steps: SERVICE, as wide as the stage, with the food reaching you. PRODUCT on it, with Swiggy. FEATURE on top, with a small live map.
import { THREE, PAL, E, seg, mix, actor, face, pop, jolt, drop, shock, burst, mat, mesh, group, rbox, decal, print, em, cap, ring as wobble } from "./lib.js";
import * as O from "./objects.js";
import * as R from "./props.js";
import { CUE, at } from "./script.js";

const B = [100, 0, -82], H = 1.05;
/** a step with its word at the left end of its front */
function step(word, w, m, ink) { const d = 2.6, g = group(mesh(rbox(w, H, d, 0.14, 4), m, { x: 0, y: H / 2, z: 0 })), k = Math.min(0.42, (cap("head") * (w - 0.6)) / em(word, "head")), f = decal(Math.min(w, 5) - 0.3, H - 0.1, (x, a, b) => print(x, word, 0.08, b / 2 + k / 2, k, { set: "head", align: "left", color: ink }), { ppu: 200 }); f.position.set(-w / 2 + (Math.min(w, 5) - 0.3) / 2 + 0.2, H / 2, d / 2 + 0.012); g.add(f); g.userData.w = w; return g; }
export function steps(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, FOOD, SERVICE, SWIGGY, PRODUCT, LIVE, FEATURE, TERM, OUT } = CUE.steps, X = B[0], Z = B[2];
  const S = [step("SERVICE", 13, mat.black(), PAL.white), step("PRODUCT", 5.6, mat.white(), PAL.black), step("FEATURE", 2.85, mat.lav(), PAL.black)].map(add), PX = [X - 4.95 + 6.5, X - 1.4 + 2.8, X + 0.62 + 1.42], hits = [SERVICE, PRODUCT, FEATURE];
  const dish = add(R.biryani()), you = add(O.cursor()), s = add(O.swiggy()), m = add(R.miniMap(2.15)), t = add(O.term("Terms 05 to 07/70", "Service, product", "product feature")), r = hits.map(() => add(shock(PAL.white))), dust = hits.map((_, i) => add(burst(20, 60 + i, { size: 0.16, speed: 8, up: 3, colors: [PAL.white, PAL.lav] })));
  return { root, from: IN - 0.1, to: OUT + 0.3, shakes: [[SERVICE, 0.7], [PRODUCT, 0.55], [FEATURE, 0.45]], quick: hits.map((h) => [h - 0.14, h + 0.04, 3]),
    views: [[IN + 0.42, { look: [X - 2.0, 1.55, Z], d: 26, yaw: -0.14, pitch: 0.12 }, E.io4], [SERVICE - 0.1, { look: [X - 2.0, 1.55, Z], d: 25, yaw: -0.08, pitch: 0.12 }, E.sine], [SERVICE + 0.5, { look: [X - 1.6, 2.1, Z], d: 28.5, yaw: 0.0, pitch: 0.12 }, E.io2], [PRODUCT + 0.35, { look: [X - 1.0, 2.35, Z], d: 32, yaw: 0.08, pitch: 0.11 }, E.io2], [FEATURE + 0.3, { look: [X - 0.95, 2.95, Z], d: 40, yaw: 0.1, pitch: 0.1 }, E.io2], [OUT, { look: [X - 0.95, 2.95, Z], d: 39, yaw: -0.04, pitch: 0.1 }, E.sine]],
    update(T) {
      const go = 9 * seg(T, OUT - 0.06, OUT + 0.4, E.in3), lift = H * seg(T, SERVICE - 0.03, SERVICE + 0.05), hop = jolt(T, SERVICE, 0.55, 0.36) + jolt(T, PRODUCT, 0.3) + jolt(T, FEATURE, 0.2);
      // each step shoots up out of the floor, or falls onto the one below, and says its word
      S.forEach((o, i) => { const h = hits[i], d = drop(T, h, 6, { fall: 0.28, bounce: 0.08 }); if (i) { o.visible = T > h - 0.28; o.position.set(PX[i], i * H + d.y - go, Z - 0.02 * i); } else { o.visible = T > h - 0.12; o.position.set(PX[0], mix(-H - 0.05, 0, seg(T, h - 0.12, h + 0.02, E.out2)) - go, Z); } o.scale.y = 1 + (T > h ? d.s * 0.5 : 0); r[i].position.set(PX[i] - (i ? 0 : 4), i * H + 0.03, Z); r[i].userData.run(T, h, { from: 1, to: 6 - i }); dust[i].userData.run(T, h, [PX[i] - (i ? 1 : 5), i * H + 0.1, Z - 1.5]); });
      // the food comes to you
      const come = seg(T, FOOD - 0.35, FOOD + 0.35, E.out3); dish.position.set(mix(X - 4.7, X - 2.75, come), lift + hop + 0.02 - go, Z + 0.2); dish.scale.setScalar(0.86); dish.rotation.set(0, 0.25 * Math.sin(T), -0.12 * (1 - come)); dish.userData.wobble(wobble(T, FOOD + 0.3, 0.1, 3, 5) + wobble(T, SERVICE, 0.1, 3, 5)); dish.userData.steam(T, 1);
      const joy = 0.45 * Math.abs(Math.sin((T - FOOD) * 6.2)) * seg(T, FOOD, FOOD + 0.05) * (1 - seg(T, SERVICE - 0.2, SERVICE)), left = seg(T, SWIGGY - 0.35, SWIGGY - 0.05, E.io2); you.position.set(mix(X - 0.65, X - 4.15, left), lift + hop + joy + 1.6 * 4 * left * (1 - left) - go, Z + 0.75); you.scale.setScalar(0.74); you.userData.pose(0, 0.09 * Math.sin(T * 4) + 0.1); face(you, cam);
      // Swiggy finds its place in the middle, the live map on top
      const land = SWIGGY + 0.06, on = H * (1 + seg(T, PRODUCT - 0.03, PRODUCT + 0.05)), sd = drop(T, land, 7), sx = X - 0.42; s.visible = T > land - 0.3; s.position.set(sx, on + sd.y + jolt(T, PRODUCT, 0.6, 0.38) + jolt(T, FEATURE, 0.25) - go, Z + 0.35); s.scale.set(0.42 * (1 - 0.5 * sd.s), 0.42 * (1 + sd.s), 0.42); s.rotation.set(0, 0.12 * Math.sin(T * 1.7), 0.05 * Math.sin(T * 2.7)); s.userData.talk(T, 1);
      const k = pop(T, LIVE); m.visible = k > 0.002; m.scale.setScalar(Math.max(0.002, k)); m.position.set(PX[2], H * (2 + seg(T, FEATURE - 0.03, FEATURE + 0.05)) + jolt(T, FEATURE, 0.5, 0.36) - go, Z + 0.4); m.rotation.y = 0.1 * Math.sin(T * 1.5); m.userData.go((T - LIVE) * 0.42 % 1);
      const c = pop(T, TERM - 0.06, OUT - 0.25); t.visible = c > 0.002; t.scale.setScalar(Math.max(0.002, 0.74 * c)); t.position.set(X - 3.25, 4.85, Z + 1.2); face(t, cam); t.rotateZ(-0.03 + 0.015 * Math.sin(T * 3));
    },
  };
}
