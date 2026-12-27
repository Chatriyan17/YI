// Rain. You wave, the auto drives past. The cab comes to you. Even Old Computer only waits under an umbrella. Times you'd go back: 0.
import { THREE, PAL, E, seg, mix, kf, actor, face, jolt, drop, hop, pop, shock, burst, mesh, mat, size } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { CUE } from "./script.js";

const X = 110, Z = -82, CX = X + 6.4; // where the cab stops for you
export function rain(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, PHONE, CAR, AUTO, UMB, NO, CAB, ZERO, OUT } = CUE.rain;
  const road = add(new THREE.Group()), strip = (w, l, x, z, c, y = 0.015) => { const s = mesh(new THREE.PlaneGeometry(w, l), mat.flat(c), { x, y, z }); s.rotation.x = -Math.PI / 2; road.add(s); }; strip(60, 4.2, 0, -1.2, "#DCC6AC"); strip(60, 0.1, 0, 0.95, "#FFFFFF", 0.02); strip(60, 0.1, 0, -3.35, "#FFFFFF", 0.02);
  const pud = [[-0.6, -1.0, 1.1], [2.6, -2.0, 0.8], [5.2, 1.9, 0.9], [8.4, -0.6, 0.9]].map(([x, z, r]) => { const m = mesh(new THREE.CircleGeometry(r, 40), mat.flat("#EFE6EA"), { x, y: 0.024, z }); m.rotation.x = -Math.PI / 2; m.scale.y = 0.42; road.add(m); return m; }), rings = pud.map(() => add(shock("#FFFFFF", { w: 0.06 })));
  const wet = add(P.rainfall()), clouds = [P.cloud(), P.cloud()].map(add), ph = actor(add, O.phone({ map: P.SCREENS.map, on: P.SCREENS.mapOn }), { k: 0.8, sh: 2.6 }), you = actor(add, O.cursor(), { k: 0.95, sh: 1.5, deep: 0.55, dz: 0.05 }), au = actor(add, P.auto(), { k: 1.25, sh: 5.2, deep: 0.5 }), dr = O.cursor("#8E8580"), pc = actor(add, O.computer({ no: P.shout("NO."), rain: P.shout("RAIN ?") }), { k: 0.56, sh: 2.4 }), um = add(P.umbrella()), cab = actor(add, P.cab(), { k: 1.05, sh: 5.2, deep: 0.45 }), zero = add(O.standing("0", 2.35, { depth: 0.7 })), splash = add(burst(26, 14, { size: 0.12, speed: 6, up: 4, life: 0.8, colors: ["#FFFFFF", "#EFE6EA"] })), b0 = add(burst(26, 15, { size: 0.13, speed: 7, up: 4, colors: ["#FFFFFF", PAL.lav] })), s0 = add(shock(PAL.white));
  dr.scale.setScalar(0.48); dr.position.set(0.42, 1.08, 0); au.u.body.add(dr); const PASS = AUTO + 1.3;
  return { root, from: IN - 0.1, to: OUT + 0.35, shakes: [[PHONE, 0.3], [NO, 0.3], [ZERO, 0.8]], quick: [[AUTO, AUTO + 0.5, 4], [PASS, AUTO + 2, 4], [ZERO - 0.2, ZERO + 0.05, 4]],
    views: [[IN + 0.42, { look: [X - 0.2, 2.45, Z], d: 34, yaw: 0.14, pitch: 0.1 }, E.io4], [UMB - 0.4, { look: [X, 2.45, Z], d: 33, yaw: -0.04, pitch: 0.11 }, E.sine], [NO, { look: [X + 0.6, 2.45, Z], d: 31, yaw: -0.1, pitch: 0.09 }, E.io3], [CAB, { look: [X + 0.7, 2.45, Z], d: 31, yaw: -0.1, pitch: 0.09 }, E.sine], [CAB + 0.65, { look: [CX - 0.2, 2.5, Z], d: 33, yaw: 0.12, pitch: 0.1 }, E.io3], [OUT, { look: [CX - 0.2, 2.55, Z], d: 31, yaw: 0.02, pitch: 0.1 }, E.sine]],
    update(T) {
      const go = seg(T, OUT - 0.3, OUT - 0.02, E.in3), dn = -8 * go, here = seg(T, CAB, CAB + 0.65, E.io3), mid = mix(X, CX, here); road.position.set(X, dn, Z);
      wet.userData.run(T, seg(T, IN + 0.35, IN + 0.8) * (1 - go), [mid, Z - 0.6]); clouds.forEach((c, i) => { const q = pop(T, IN + 0.3 + i * 0.14, 1e9, 0.45); size(c, q * [0.74, 0.6][i]); c.position.set(mid + [-1.15, 1.35][i] + 0.18 * Math.sin(T * 0.9 + i), 4.12 + 0.12 * i + 0.08 * Math.sin(T * 1.6 + i * 2) - dn, Z - 3.5 - i); });
      rings.forEach((r, i) => { r.position.set(X + pud[i].position.x, 0.03, Z + pud[i].position.z); const p = 0.9 + 0.13 * i, k = Math.floor((T + i * 0.31) / p); r.userData.run(T, k * p - i * 0.31, { dur: 0.8, from: 0.08, to: 0.5, o: 0.9 * (1 - go) }); r.scale.y *= 0.42; });
      ph.drop(T, PHONE, [X - 2.15, 0, Z + 1.5], 7, { bounce: 0.2 }); ph.o.position.y += dn; ph.sway(T, 0.25); ph.u.show(T > CAR ? "on" : "map"); if (T > CAR) ph.o.scale.multiplyScalar(1 + 0.09 * Math.exp(-8 * (T - CAR)) * Math.cos(22 * (T - CAR)));
      // the auto comes, you wave with all you have, it slows down as if it would stop ... and off it goes
      const ax = kf(T, [AUTO - 0.05, X - 9.5], [AUTO + 0.65, X + 0.95, E.out2], [PASS - 0.05, X + 1.35], [AUTO + 2.0, X + 12, E.in2]); au.show(T > AUTO - 0.05 && T < AUTO + 2.0);
      au.at(ax, 0, Z - 1.3); au.o.rotation.set(0, 0, 0.015 * Math.sin(T * 17)); au.u.roll(ax - X); splash.userData.run(T, PASS, [X + 0.2, 0.1, Z - 0.1]);
      const wave = seg(T, AUTO, AUTO + 0.15) * (1 - seg(T, PASS + 0.1, PASS + 0.3)), sad = seg(T, PASS + 0.1, PASS + 0.35) * (1 - seg(T, CAB, CAB + 0.15)); you.walk(T, [[IN, [X + 0.1, 0, Z + 1.9]], [UMB + 0.05, [X - 0.6, 0, Z + 2.1], 0.6], [CAB + 0.3, [X + 2.9, 0, Z + 2.0], 1.3], [CAB + 0.7, [CX - 1.7, 0, Z + 2.0], 1.3], [ZERO + 0.5, [CX + 0.02, 1.83 * 0.93, Z - 1.05], 2.6]], 0.38);
      const inn = seg(T, ZERO + 0.12, ZERO + 0.45); you.o.scale.multiplyScalar(mix(1, 0.62, inn)); you.o.position.y += 0.55 * wave * Math.abs(Math.sin(T * 11)) + 0.62 * inn + dn; you.u.pose(-0.12 * sad, 0.38 * wave * Math.sin(T * 13) - 0.22 * sad + 0.07 * Math.sin(T * 4)); face(you.o, cam); if (inn > 0) you.s.visible = false;
      // Old Computer and its umbrella
      pc.show(T > UMB - 0.4); pc.hop(T, UMB - 0.4, UMB - 0.05, [X + 6, 0, Z + 0.7], [X + 1.4, 0, Z + 0.7], 1.5); pc.o.position.y += jolt(T, NO, 0.35) + dn; pc.sway(T, -0.12); pc.u.show(T > NO ? "no" : "rain"); pc.u.talk(T, 1); const op = seg(T, UMB, UMB + 0.28, E.back(2)); um.visible = T > UMB - 0.4; um.position.set(pc.o.position.x + 0.85, pc.o.position.y + 0.05, Z + 0.25); um.userData.open(op); um.rotation.z = 0.12 + 0.04 * Math.sin(T * 2.4); um.scale.setScalar(1.02);
      // the cab stops for you, and the zero lands on it
      const cx = kf(T, [CAB - 0.1, CX + 11], [CAB + 0.75, CX, E.out3]), sq = T > ZERO ? 0.16 * Math.exp(-7 * (T - ZERO)) * Math.cos(20 * (T - ZERO)) + 0.03 : 0; cab.show(T > CAB - 0.1); cab.at(cx, dn, Z - 1.2, -sq); cab.u.roll(cx - CX); cab.o.rotation.z = 0.05 * Math.sin(Math.PI * seg(T, CAB + 0.55, CAB + 1.05));
      const d = drop(T, ZERO, 6, { bounce: 0.12, amp: 0.14 }); zero.visible = T > ZERO - 0.3; zero.position.set(CX + 0.15, 1.83 * (1 - sq) + d.y + dn, Z - 1.2); zero.scale.set(1 - 0.4 * d.s, 1 + d.s, 1); s0.position.set(CX, 0.03, Z - 1); s0.userData.run(T, ZERO, { from: 1.5, to: 6 }); b0.userData.run(T, ZERO, [CX, 1.9, Z - 0.4]);
    },
  };
}
