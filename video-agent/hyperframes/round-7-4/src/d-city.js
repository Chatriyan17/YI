// Behind the number: you push it open like a door, the city lies there from above, and Google Maps shows the four powers one after the other.
import { THREE, PAL, E, SHIFT, pxAt, seg, mix, kf, clamp, actor, face, pop, jolt, hop, blob, drop, size, shock, mat, mesh, group, rbox, print, em, cap } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { powerCard } from "./powers.js";
import { city, glass, small, BRIDGE, GOAL, SPOT } from "./city.js";
import { DOOR, CITY } from "./places.js";
import { CUE } from "./script.js";

const { titles: C, door: D, data: A, patterns: Q, cow: K, predict: F, system: S } = CUE, SK = 0.9, SY = [0, 1.32, 2.64]; // the size of the city
const show = (v, ...o) => { o.flat().forEach((q) => { q.visible = !!v; }); return !!v; };
export function behind(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o);
  const num = add(P.numberDoor()), nsh = add(blob(7, 3, 0.4)), pin = actor(add, O.pin(), { k: 0.5, sh: 2 }), you = actor(add, O.cursor(), { k: 0.62, sh: 1.2, deep: 0.55, dz: 0.05 });
  const town = add(city()), all = town.userData, on = (o) => (town.add(o), o); town.scale.setScalar(SK);
  const sheets = ["THIS SATURDAY", "LAST SATURDAY", "THE ONE BEFORE"].map((w) => add(glass(w))), thread = add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 10), mat.brick()));
  const kb = add(P.weddingKeyboard()), cards = [5, 6, 7, 8].map((i) => add(powerCard(i, { tone: PAL.lav }))), term = add(O.term("Terms 27-30/70", "Understanding", "the system"));
  // the small robot on the bridge, and the pale ones that drive ahead
  const paint = (o, c) => { const m = mat.solid(c, { roughness: 0.9, emissive: new THREE.Color(c), emissiveIntensity: 0.25 }); o.traverse((q) => { if (q.isMesh) q.material = m; }); return o; };
  const mini = (pale) => { const s = P.scooter(), b = O.robot(), r = P.washer(); r.userData.gold(1); b.position.y = P.DECK; b.scale.setScalar(0.85); r.position.y = P.DECK + 1.12; r.scale.setScalar(0.8); r.rotation.x = 0.17; const g = group(s, b, r); if (pale) paint(g, pale); g.userData = { bot: b, ring: r }; return on(g); }, real = mini(), ghosts = [mini("#D9C9E9"), mini("#E6DCF0"), mini("#E6DCF0"), mini("#E6DCF0")];
  const beads = on(new THREE.InstancedMesh(new THREE.SphereGeometry(0.085, 12, 8), mat.flat(PAL.lav), 43)), o = new THREE.Object3D(); beads.frustumCulled = false;
  const flag = on(P.flag("10:00")), clock = on(P.bigClock({ post: 0.5 })), plus = add(P.live(2.7, 0.95, (x, w, h, t) => { x.beginPath(); x.roundRect(0.05, 0.05, w - 0.1, h - 0.1, 0.4); x.fillStyle = PAL.black; x.fill(); words(x, t, w, h); }, { ppu: 200 })); plus.renderOrder = 30;
  /** a spot on the screen, in px, at a distance from the lens: for the row of cards */
  const v = new THREE.Vector3(), pin2 = (obj, px, py, dist) => { const k = pxAt(dist); v.set((px - 540) / k, (960 - SHIFT - py) / k, -dist).applyQuaternion(cam.quaternion).add(cam.position); obj.position.copy(v); obj.quaternion.copy(cam.quaternion); };
  const world = (x, z, y = 0) => [CITY[0] + x * SK, y * SK, CITY[2] + z * SK], ON = [A.ON, Q.ON, F.ON, S.ON];
  return { root, from: C.GO - 0.5, to: S.DIVE + 0.56, views: [], shakes: [[A.PIN + 0.02, 0.3]],
    update(T) {
      const away = T > K.IN + 0.62 && T < K.OUT + 0.02; root.visible = !away; if (away) return;
      // the door
      const dv = T < D.THRU + 0.36; show(dv, num, nsh); if (dv) { const sw = E.io2(clamp((T - D.OPEN) / 0.62)); const wide = 1 + 2.4 * seg(T, D.THRU + 0.06, D.THRU + 0.36, E.in2); num.scale.setScalar(wide); num.position.set(DOOR[0], DOOR[1] - 2.7 * (wide - 1), DOOR[2]); /* the frame opens up and lets you through: nothing dark flies past the lens */ num.userData.hum(T, T < D.OPEN ? 1 : 0); num.userData.open(sw + 0.03 * Math.sin((T - D.OPEN) * 9) * Math.exp(-4 * Math.max(0, T - D.OPEN - 0.5)) * (T > D.OPEN + 0.5 ? 1 : 0)); nsh.position.set(DOOR[0], 0.014, DOOR[2] + 0.2); }
      scene.userData.grid.visible = T < D.THRU + 0.9;
      // the city stands up behind the door, so you look at it from above right away, and lies down while you fly in
      const tilt = 0.6 * (1 - seg(T, D.THRU + 0.35, D.THRU + 0.95, E.io2)), later = T > K.IN, peel = seg(T, Q.LIFT, Q.LIFT + 0.55, E.io3); town.visible = peel < 1 || later; town.position.set(CITY[0], (later ? 0 : -9 * E.in2(peel)) + 1.2 * tilt, CITY[2]); town.rotation.x = tilt; town.scale.setScalar(Math.max(0.001, mix(0.5, SK, seg(T, D.THRU + 0.05, D.THRU + 0.85, E.io2)) * (1 - seg(T, S.DIVE - 0.12, S.DIVE + 0.16, E.in2))));
      if (town.visible) { all.lights(T, A.ON - 0.45); all.heat(later ? 0.5 : seg(T, A.RUN, A.RUN + 0.5), T); all.pale(Math.max(1 - seg(T, D.THRU + 0.85, D.THRU + 1.25, E.io2), seg(T, S.PALE, S.PALE + 0.5, E.io2))); all.path(seg(T, S.LANE - 0.1, S.LANE + 0.55, E.io2)); }
      // four cards in a row under the headline. The one Maps is talking about comes forward
      cards.forEach((c, i) => { const inn = pop(T, D.CARDS + 0.09 * i, later ? S.DIVE + 0.05 : 1e9) * (T > K.IN && T < K.IN + 0.63 ? 1 - seg(T, K.IN, K.IN + 0.2) : 1) * (T > K.OUT ? seg(T, K.OUT + 0.1, K.OUT + 0.24) : 1), t = ON[i], next = ON[i + 1] ?? 1e9, act = seg(T, t - 0.05, t + 0.2, E.back(1.8)) * (1 - seg(T, next - 0.25, next - 0.05, E.io2)), quiet = T > A.ON - 0.2, k = mix(quiet ? 0.62 : 0.78, 0.92, act); size(c, inn * mix(0.78, k, seg(T, A.ON - 0.4, A.ON - 0.1))); if (!c.visible) return; pin2(c, 505 + (i - 1.5) * 158, 650 + 6 * Math.sin(T * 2.2 + i) + 8 * act, 24 - 0.6 * act); c.rotateY(0.12 * Math.sin(T * 1.4 + i) + (1 - Math.min(1, inn)) * (later ? 0.5 : 2)); c.userData.light(T < A.ON - 0.2 ? 1 : Math.max(act, T > t ? 0.75 : 0)); });
      const tk = pop(T, D.TERM, A.PIN - 0.2); size(term, 0.68 * tk); if (term.visible) { pin2(term, 505, 955, 22); term.rotateZ(0.02 * Math.sin(T * 2)); }
      // Google Maps: slams down in the city, later stands on the lowest sheet
      const P1 = later ? world(-3.0, 0.75) : world(-3.35, 3.0), low = [CITY[0] - 3.45, 0.1, CITY[2] + 2.6]; pin.show(T > A.PIN - 0.28); if (pin.o.visible) { const m = seg(T, Q.LIFT, Q.LIFT + 0.5, E.io2), a = later ? 0 : m; pin.drop(T, A.PIN, [mix(P1[0], low[0], a), 0.05 + jolt(T, Q.LIFT, 0.9, 0.5), mix(P1[2], low[2], a)], 5).sway(T, 0.15); pin.o.rotation.x = -0.28; pin.u.talk(T, 1); pin.show(T > A.PIN - 0.28); pin.s.visible = a === 0 || a === 1; }
      // three Saturdays, one above the other
      const gv = peel > 0 && !later; show(gv || (later && T < K.IN + 0.62), sheets, thread); if (sheets[0].visible) { const Y = SY; sheets.forEach((s, i) => { const p = seg(T, Q.LIFT + 0.06 * i, Q.LIFT + 0.42 + 0.16 * i, E.back(1.2)); s.position.set(CITY[0], Y[i] * p + 0.05 + 0.05 * Math.sin(T * 1.8 + i), CITY[2] + 0.2); s.scale.setScalar(mix(1.05, 1, p)); s.userData.hot(seg(T, Q.GLOW + 0.14 * i, Q.GLOW + 0.14 * i + 0.25, E.out2) * (0.88 + 0.12 * Math.sin(T * 3))); }); const th = seg(T, Q.GLOW + 0.3, Q.GLOW + 0.65, E.io2); thread.visible = th > 0; thread.scale.set(1, Math.max(0.001, 2 * SY[1] * th), 1); thread.position.set(CITY[0] + SPOT[0], 0.1 + SY[1] * th, CITY[2] + 0.2 + SPOT[1]); }
      // Keyboard leans in, much too close
      const near = seg(T, Q.LEAN, Q.LEAN + 0.3, E.back(1.4)) * (1 - seg(T, K.IN, K.IN + 0.25, E.in2)); show(near > 0 && !(T > K.IN + 0.25), kb); if (kb.visible) { const kv = kb.userData.talk(T, 1); pin2(kb, mix(1500, 520, near), mix(1150, 1130, near) - 12 * kv, 17); kb.scale.setScalar(0.86); kb.rotateZ(0.13 * near + 0.02 * Math.sin(T * 5)); kb.rotateX(-0.12); kb.rotateY(-0.18); }
      // you: at the door, then by the bridge, then from sheet to sheet
      const d0 = [DOOR[0] + 2.7, 0, DOOR[2] + 1.8], bv = world(0.75, 1.5), sp = (i) => [CITY[0] + SPOT[0] + 0.9, SY[i] + 0.12, CITY[2] + 1.1];
      if (T < D.THRU + 0.75) { const push = seg(T, D.OPEN - 0.15, D.OPEN + 0.1, E.io2); you.at(d0[0] - 0.6 * push * (1 - seg(T, D.OPEN + 0.1, D.OPEN + 0.5)), jolt(T, D.OPEN - 0.3, 0.4), d0[2] - 0.7 * push); you.show(T < D.THRU + 0.3); }
      else if (T < Q.LIFT) { you.hop(T, A.PIN + 0.15, A.PIN + 0.5, world(0.4, 5.4, 0.1), bv, 1.4); you.o.position.y += 0.18 * Math.abs(Math.sin((T - A.RUN) * 5)) * seg(T, A.RUN, A.RUN + 0.2); you.show(T > A.PIN - 0.2); }
      else if (!later || T < K.IN + 0.62) { you.walk(T, [[0, bv], [Q.LIFT + 0.4, sp(0), 1.6], [Q.GLOW + 0.3, sp(1), 1.0], [Q.GLOW + 0.7, sp(2), 1.0]], 0.34); you.show(T > 0); you.s.visible = false; }
      else { const at2 = world(-0.35, -0.1), q = hop(T, S.LANE - 0.25, S.LANE + 0.1, at2, world(1.7, -0.6), 1.3); you.at(q.x, q.y + 0.1 + jolt(T, F.FLAG + 0.2, 0.4), q.z, q.s); you.show(true); }
      you.k = later ? 0.5 : 0.62; face(you.o, cam); you.u.pose(0, 0.09 * Math.sin(T * 5));
      // the real one stands on the bridge, the pale one drives ahead: 43 beads, one for every minute
      const k0 = 0.36; show(true, real); real.position.set(BRIDGE[0] - 0.1, 0.09, BRIDGE[1]); real.rotation.y = 0.0; real.scale.setScalar(k0 * seg(T, D.CARDS, D.CARDS + 0.3)); real.userData.bot.rotation.y = 0; real.userData.bot.userData.arms(2.4 + 0.2 * Math.sin(T * 12), 2.4 - 0.2 * Math.sin(T * 12));
      const u = later ? seg(T, F.GO, F.FLAG + 0.2, E.io2) : 0, gone = 1 - seg(T, S.PALE, S.PALE + 0.3, E.io2), min = Math.round(43 * u); ghosts.forEach((q, i) => { const w = i ? [0, 0.27, 0.52, 0.76][i] : u, s = i ? pop(T, F.GO + (F.FLAG + 0.2 - F.GO) * (0.12 + 0.2 * i + 0.1)) : seg(u, 0, 0.04), [x, z, a] = small(Math.min(w, 0.985)); q.visible = later && s * gone > 0.002 && u > 0 && (i === 0 || u > w); if (q.visible) { q.position.set(x, 0.06 + (i ? 0 : 0.05 * Math.abs(Math.sin(u * 40))), z); q.rotation.y = a; q.scale.setScalar((i ? 0.26 : k0) * s * gone); q.userData.bot.rotation.y = -a; } });
      for (let i = 0; i < 43; i += 1) { const [x, z] = small((i + 1) / 43), s = later && i < min ? 1 : 0; o.position.set(x, 0.1, z); o.scale.setScalar(Math.max(0.001, s * gone)); o.updateMatrix(); beads.setMatrixAt(i, o.matrix); } beads.instanceMatrix.needsUpdate = true; beads.visible = later;
      const fu = seg(T, F.FLAG, F.FLAG + 0.25, E.back(1.8)); flag.visible = later && fu > 0; flag.position.set(GOAL[0] + 0.12, 0, GOAL[1] - 0.1); flag.scale.setScalar(0.42 * Math.max(0.001, fu)); flag.userData.wave(T);
      clock.visible = later; clock.position.set(-3.45, 0, -2.5); clock.scale.setScalar(0.66); clock.userData.time(17);
      const [gx, gz] = small(u), pv = later && T > F.GO && T < S.PALE + 0.2; plus.visible = pv; if (pv) { plus.userData.set(`+${min} MIN`); pin2(plus, 655, 1046, 22); void gx; void gz; plus.scale.setScalar(0.62 * seg(T, F.GO, F.GO + 0.15) * (T > F.FLAG + 0.2 ? 1 + 0.18 * Math.exp(-8 * (T - F.FLAG - 0.2)) * Math.cos(22 * (T - F.FLAG - 0.2)) : 1) * (1 - seg(T, S.PALE, S.PALE + 0.2))); }
    } };
}
function words(x, t, w, h) { const k = Math.min(0.46, ((w - 0.6) * cap("head")) / em(t, "head")); print(x, t, w / 2, h / 2 + k / 2, k, { set: "head", color: PAL.white }); }
