// The verdict, and the last word: ChatGPT gets its superpower back, and Claude corrects the spelling.
import { THREE, PAL, E, seg, mix, clamp, ring, rng, spring, label, blob, text3, face, pop, hop, jolt, put, shock, burst, floor, mesh, group, rbox, mat } from "./lib.js";
import * as O from "./objects.js";
import { at } from "./script.js";
import { TAU } from "./d-measure.js";
import { R } from "./e-talk.js";

export const V = [R[0] + 18, 0, -104], Q = [V[0] + 18, 0, -104];
/** paper falling over a crowd, from t0 on */
function confetti(n, seed, w = 9) {
  const r = rng(seed), im = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.2, 0.13), new THREE.MeshBasicMaterial({ color: "#ffffff", side: THREE.DoubleSide }), n), o = new THREE.Object3D(), c = new THREE.Color(), P = Array.from({ length: n }, (_, i) => { im.setColorAt(i, c.set([PAL.lav, PAL.white, PAL.black, PAL.lav, PAL.white, PAL.brick][i % 6])); return { x: (r() - 0.5) * w, z: (r() - 0.5) * 3 + 1.4, d: 0.55 * r(), v: 3.4 + 2.2 * r(), a: r() * 7, k: 3 + 4 * r(), s: 0.8 + 0.7 * r() }; });
  im.frustumCulled = false; im.userData.run = (T, t0, at, top = 7) => { im.visible = T > t0; if (!im.visible) return; P.forEach((p, i) => { const x = T - t0 - p.d, y = top - p.v * x; o.position.set(at[0] + p.x + 0.35 * Math.sin(p.k * x + p.a), Math.max(0.03, y), at[2] + p.z); o.rotation.set(y > 0.03 ? p.k * x * 1.3 : -Math.PI / 2, p.a + x * (y > 0.03 ? 2 : 0), p.a); o.scale.setScalar(x > 0 ? p.s : 0.0001); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.instanceMatrix.needsUpdate = true; };
  return im;
}
export function win(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o);
  const IN = at("win") - 0.1, GOES = at("win", 2), NEW = at("win", 4), AI = at("win", 5) + 0.04, TOLD = at("gpt3"), SUPER = at("gpt3", 2) + 0.04, CORR = at("claude2"), ESS = at("claude2", 0) + 1.02, PLUR = at("claude2", 1), OUT = at("me9") - 0.12;
  add(floor(V[0] + 12, V[2], 100, 60));
  // ---- the podium
  const box = (m) => add(group(mesh(rbox(3.7, 1, 2.6, 0.16, 4), m, { x: 0, y: -0.5, z: 0 }))), bo = box(mat.black()), bn = box(mat.white()), lo = add(label("OLD AI", { h: 0.52 })), ln = add(label("NEW AI", { h: 0.52, fill: PAL.lav, ink: PAL.black, edge: PAL.black })), psh = add(blob(10, 3.6, 0.36));
  const pin = add(O.pin()), kb = add(O.keyboard()), yt = add(O.player()), g = add(O.chatgpt()), c = add(O.claude()), coin = add(O.coin()), csh = add(blob(2.4, 1.1, 0.4)), cup = add(O.trophy()), rain = add(confetti(110, 4)), pop1 = add(burst(34, 17, { size: 0.2, speed: 10, up: 4, colors: [PAL.white, PAL.lav, PAL.black] })), ringN = add(shock(PAL.white, { flat: false, w: 0.045 })), you = add(O.cursor()), ush = add(blob(1.3, 0.7, 0.4));
  const wob = (T) => 0.36 * Math.sin((T - GOES) * 9.5) * seg(T, GOES - 0.1, GOES + 0.1) * (1 - seg(T, NEW - 0.12, NEW)), up = (T) => spring(T, NEW, 2.6, 0.42), H = 1.15, hn = (T) => H + wob(T) + 0.75 * up(T), ho = (T) => H - wob(T) - 0.78 * up(T);
  // ---- SUPERPOWER(S)
  const SZ = 1.1, DP = 0.7, power = add(text3("POWER", mat.black(), { size: SZ, depth: DP, bevel: 0.06, track: 0.03 })), sup = add(text3("SUPER", mat.black(), { size: SZ, depth: DP, bevel: 0.06, track: 0.03 })), ess = add(text3("S", mat.lav({ color: "#C6B0DF" }), { size: SZ, depth: DP, bevel: 0.06 })), wS = ess.userData.width + 0.03, wP = power.userData.width, lsh = add(blob(9.6, 3, 0.36)), hit = add(burst(16, 29, { size: 0.15, speed: 6, up: 2.4, colors: [PAL.white] })), s2 = add(shock(PAL.white));

  return { root, from: IN - 0.25, to: OUT + 0.35, shakes: [[NEW + 0.08, 0.5], [AI, 0.7], [SUPER + 0.12, 0.8], [ESS, 0.6]], quick: [[AI - 0.14, AI + 0.06, 4], [SUPER, SUPER + 0.16, 4], [ESS - 0.12, ESS + 0.06, 3]],
    views: [
      [IN + 0.32, { look: [V[0], 2.5, V[2]], d: 36.5, yaw: TAU + 0.16, pitch: 0.07 }, E.io3], [NEW - 0.1, { look: [V[0], 2.5, V[2]], d: 35.5, yaw: TAU - 0.05, pitch: 0.09 }, E.sine], [AI + 0.1, { look: [V[0] + 0.12, 2.7, V[2]], d: 35.5, yaw: TAU - 0.1, pitch: 0.09 }, E.io2], [TOLD - 0.16, { look: [V[0] + 0.12, 2.7, V[2]], d: 34.5, yaw: TAU - 0.14, pitch: 0.09 }, E.sine],
      [TOLD + 0.2, { look: [Q[0], 1.9, Q[2]], d: 26, yaw: TAU + 0.14, pitch: 0.08 }, E.io4], [SUPER - 0.02, { look: [Q[0], 1.95, Q[2]], d: 25.5, yaw: TAU + 0.1, pitch: 0.08 }, E.sine], [SUPER + 0.34, { look: [Q[0], 2.25, Q[2]], d: 31.5, yaw: TAU + 0.04, pitch: 0.07 }, E.out3], [ESS - 0.4, { look: [Q[0] + 0.2, 2.25, Q[2]], d: 31, yaw: TAU - 0.08, pitch: 0.08 }, E.sine], [ESS + 0.3, { look: [Q[0] + 0.5, 2.25, Q[2]], d: 32, yaw: TAU - 0.1, pitch: 0.08 }, E.io2], [OUT, { look: [Q[0] + 0.35, 2.25, Q[2]], d: 31, yaw: TAU - 0.16, pitch: 0.09 }, E.sine],
    ],
    update(T) {
      const show = (v, ...o) => { o.forEach((q) => { q.visible = v; }); return v; }, bob = (k, f = 7) => Math.abs(Math.sin(T * f + k));
      const first = T < TOLD + 0.02;
      if (show(first, bo, bn, lo, ln, psh, pin, kb, yt, c, coin, csh, cup)) {
        const a = Math.max(0.2, ho(T)), b = hn(T), glad = seg(T, AI, AI + 0.15), sad = -0.2 * seg(T, NEW + 0.05, NEW + 0.35, E.out3), X = -2.05, Y = 2.05; bo.position.set(V[0] + X, a, V[2]); bo.children[0].scale.y = 1; bo.children[0].position.y = -a / 2; bo.children[0].scale.y = a; bn.position.set(V[0] + Y, b, V[2]); bn.children[0].position.y = -b / 2; bn.children[0].scale.y = b; psh.position.set(V[0], 0.012, V[2] + 0.4);
        lo.position.set(V[0] + X, a / 2, V[2] + 1.36); ln.position.set(V[0] + Y, b / 2, V[2] + 1.36); lo.scale.setScalar(Math.min(1, a * 1.6));
        put(yt, V[0] + X + 0.55, a, V[2] - 0.6, 0.48, sad); put(pin, V[0] + X - 1.05, a, V[2] + 0.2, 0.5, sad); put(kb, V[0] + X + 0.62, a, V[2] + 0.75, 0.4, sad); pin.rotation.z = 0.16 * seg(T, NEW + 0.1, NEW + 0.4); yt.rotation.z = -0.06 * seg(T, NEW + 0.1, NEW + 0.4);
        const j = 0.34 * glad; put(g, V[0] + Y - 0.85, b + j * bob(0), V[2], 0.5, 0); put(c, V[0] + Y + 0.85, b + j * bob(1.4), V[2] - 0.1, 0.5, 0); g.rotation.set(0, 0, 0.06 * Math.sin(T * 6)); c.rotation.z = 0.05 * Math.sin(T * 6 + 2); c.userData.write(T, AI); g.userData.dots.forEach((d, i) => { d.position.y = 0.02 + 0.2 * Math.max(0, Math.sin(T * 9 - i)); });
        // the coin decides
        const f = seg(T, IN + 0.34, NEW + 0.02), h0 = 4.35, y = T < NEW + 0.02 ? mix(1.6, h0, E.out3(clamp(f * 3.2))) - 0.2 * Math.sin((T - IN) * 5) * f : mix(h0, 1.58, E.in2(seg(T, NEW + 0.02, NEW + 0.3))) + jolt(T, NEW + 0.3, 0.3, 0.26); coin.scale.setScalar(0.34); coin.position.set(V[0], y, V[2] + 2.2); coin.rotation.set(0, seg(T, IN + 0.3, NEW + 0.3, E.sine) * Math.PI * 10, 0.1 * Math.sin(T * 4.4) * seg(T, NEW + 0.3, NEW + 0.6)); csh.position.set(V[0], 0.013, V[2] + 2.2); csh.userData.lift(y - 0.66); coin.userData.talk(T, 1);
        const d = T < AI ? 7 * (1 - clamp((T - AI + 0.3) / 0.3) ** 2) : jolt(T, AI, 0.3, 0.24); cup.visible = T > AI - 0.3; put(cup, V[0] + Y, b + 1.62 + d + j * 0.5 * bob(0.7), V[2], 0.52, T > AI ? -0.2 * Math.exp(-9 * (T - AI)) * Math.cos(21 * (T - AI)) : 0); cup.rotation.z = 0.05 * Math.sin(T * 6 + 1); cup.rotation.y = 0.35 * Math.sin(T * 1.8);
        put(you, V[0] + 0.4, 0, V[2] + 2.2, 0.6); you.userData.pose(-0.24 * Math.exp(-8 * Math.max(0, T - NEW - 0.3)) * Math.cos(20 * (T - NEW - 0.3)) * (T > NEW + 0.3 ? 1 : 0), (wob(T) * 0.7 + 0.05 * Math.sin(T * 5)) * (1 - seg(T, NEW, NEW + 0.2))); ush.position.set(V[0] + 0.4, 0.014, V[2] + 2.25); ush.userData.lift(0); you.visible = ush.visible = T > IN + 0.1; if (T < IN + 0.4) you.position.x = V[0] + 0.4 - 5 * (1 - seg(T, IN + 0.05, IN + 0.36, E.out2));
      }
      rain.userData.run(T, NEW + 0.16, V, 7.2); if (!first) rain.visible = false; pop1.userData.run(T, AI + 0.02, [V[0] + 2.05, 3.8, V[2] + 0.6]); ringN.position.set(V[0] + 2.05, 4.2, V[2] - 1.2); ringN.userData.run(T, AI, { from: 1, to: 5 });
      // superpower
      if (show(!first, power, sup, ess, lsh)) {
        const grow = (t, i) => { const p = clamp((T - t - i * 0.022) / 0.24); return p <= 0 ? 0.0001 : E.back(2.4)(p); }, shove = seg(T, ESS - 0.05, ESS + 0.09, E.out3), sx = -wS / 2 * shove, r1 = grow(SUPER, 2), r2 = grow(SUPER + 0.07, 2), jl = jolt(T, ESS, 0.2, 0.24);
        power.position.set(Q[0] + sx, 0, Q[2]); power.userData.letters.forEach((l, i) => { const s = grow(SUPER, Math.abs(i - 2)); l.visible = s > 0.001; l.scale.y = s; l.position.y = (SZ / 2) * s; l.rotation.z = -0.16 * Math.exp(-9 * Math.max(0, T - ESS)) * Math.sin(20 * (T - ESS) - (4 - i) * 0.6) * (T > ESS ? 1 : 0); }); sup.position.set(Q[0], SZ * 1.09 * r1, Q[2]); sup.userData.letters.forEach((l, i) => { const s = grow(SUPER + 0.07, Math.abs(i - 2)); l.visible = s > 0.001; l.scale.y = s; l.position.y = (SZ / 2) * s + jl; l.rotation.z = -0.1 * Math.exp(-7 * Math.max(0, T - ESS)) * Math.sin(17 * (T - ESS) - (4 - i) * 0.5) * (T > ESS ? 1 : 0); });
        const top = T < SUPER ? 0 : SZ * 1.09 * r1 + SZ * r2, gy = top + (T < SUPER ? 0.55 * bob(0.4, 6.4) : jolt(T, SUPER + 0.2, 0.55, 0.36) + jolt(T, ESS + 0.03, 0.6, 0.38)); put(g, Q[0] - 0.2 + 0.12 * Math.sin(T * 1.7), gy, Q[2], 0.68, 0); g.rotation.z = 0.04 * Math.sin(T * 5) + ring(T, ESS + 0.03, 0.2, 2.2, 4.5); g.userData.talk(T, 1);
        const sl = ESS - 0.62, X1 = Q[0] + sx + wP / 2 + 0.015 + wS / 2, sX = T < ESS ? mix(Q[0] + 7.2, X1 + 0.0, seg(T, sl, ESS, E.in2)) : X1; ess.position.set(sX, SZ / 2 + jolt(T, PLUR, 0.35, 0.32), Q[2]); ess.rotation.y = 2 * Math.PI * seg(T, PLUR - 0.02, PLUR + 0.4, E.out3); ess.visible = T > sl - 0.05;
        const up2 = hop(T, PLUR - 0.3, PLUR + 0.04, [X1 + 1.75, 0, Q[2] + 0.2], [X1 + 0.12, SZ, Q[2]], 1.0), push = T < ESS + 0.02; c.visible = T > sl - 0.05; put(c, push ? sX + 1.62 : up2.x, push ? 0.28 * bob(0, 11) * (1 - seg(T, ESS - 0.05, ESS)) : up2.y, push ? Q[2] + 0.2 : up2.z, 0.6, T > ESS && T < PLUR - 0.4 ? -0.12 * Math.exp(-8 * (T - ESS)) : up2.s * (T > PLUR - 0.4)); c.rotation.set(0, -0.3, T < ESS ? 0.2 : 0.2 * Math.exp(-7 * (T - ESS))); c.userData.write(T, ESS + 0.1); c.userData.talk(T, 1);
        lsh.position.set(Q[0], 0.012, Q[2] + 0.2); lsh.scale.x = T < SUPER ? 0.42 : 1;
        // you ride up on the P
        const px = Q[0] + sx - wP / 2 + 0.3, py = SZ * grow(SUPER, 2); you.visible = ush.visible = true; put(you, px, T < SUPER ? 0 : py + jolt(T, SUPER + 0.2, 0.3, 0.3) + jolt(T, ESS, 0.5, 0.34), Q[2] + 0.1, 0.6); you.userData.pose(0, ring(T, ESS, 0.35, 2, 4) - 0.12 * seg(T, sl, sl + 0.3) + 0.07 * Math.sin(T * 5)); ush.position.set(px, 0.014, Q[2] + 0.2); ush.visible = T < SUPER;
      }
      hit.userData.run(T, ESS, [Q[0] + wP / 2, SZ * 0.6, Q[2] + 0.7]); s2.position.set(Q[0], 0.03, Q[2]); s2.userData.run(T, SUPER + 0.1, { from: 1.5, to: 7 }); face(you, cam);
    },
  };
}
