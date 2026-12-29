// Twelve cards turn round over the three boxes and drop in: five, four, three. Then Keyboard's microphone, two stands, and the word capability.
import { THREE, PAL, E, seg, mix, actor, arc, clamp, decal, drop, face, jolt, pop, shock, size } from "./lib.js";
import * as O from "./objects.js";
import * as P from "./props.js";
import { mat } from "./lib.js";
import { powerCard, GROUPS } from "./powers.js";
import { K, Z, S } from "./kitchen.js";
import { CUE } from "./script.js";

const LID = 3.0 * S;
export function cards(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, TURN, FALL, END } = CUE.cards;
  const all = Array.from({ length: 12 }, (_, i) => add(powerCard(i))), you = actor(add, O.cursor(), { k: 0.75, sh: 1.3, deep: 0.55 }), rings = FALL.map(() => add(shock(PAL.white)));
  const group = (i) => (i < 5 ? 0 : i < 9 ? 1 : 2), inside = (i) => i - GROUPS[group(i)][2][0];
  return { root, from: IN - 0.1, to: END + 0.6, shakes: FALL.map((t) => [t + 0.4, 0.3]),
    views: [[IN + 0.42, { look: [0, 5.15, -80], d: 30, yaw: 0.12, pitch: 0.04 }, E.io4], [TURN + 0.9, { look: [0, 5.0, -80], d: 29, yaw: 0, pitch: 0.05 }, E.sine], [FALL[0] - 0.5, { look: [0, 3.5, -80], d: 44, yaw: -0.05, pitch: 0.08 }, E.io3], [FALL[0] + 0.35, { look: [-3.3, 3.15, -80], d: 33, yaw: -0.08, pitch: 0.09 }, E.io3], [FALL[1] - 0.15, { look: [-2.8, 3.15, -80], d: 32.5, yaw: -0.05, pitch: 0.09 }, E.sine], [FALL[1] + 0.35, { look: [0.1, 3.15, -80], d: 33, yaw: 0.0, pitch: 0.09 }, E.io3], [FALL[2] - 0.15, { look: [0.5, 3.15, -80], d: 32.5, yaw: 0.03, pitch: 0.09 }, E.sine], [FALL[2] + 0.35, { look: [3.3, 3.15, -80], d: 33, yaw: 0.08, pitch: 0.09 }, E.io3], [END, { look: [3.0, 3.15, -80], d: 32.5, yaw: 0.1, pitch: 0.09 }, E.sine]],
    update(T) {
      all.forEach((c, i) => {
        const col = i % 6, r = Math.floor(i / 6), g = group(i), n = inside(i), t0 = FALL[g] + 0.07 * n, t = t0 + 0.3, home = [(col - 2.5) * 0.98, 6.2 - r * 1.36 + 0.07 * Math.sin(T * 2.2 + i * 0.9), Z + 2.6], over = [K(g) + (n - (GROUPS[g][2].length - 1) / 2) * 0.8, LID + 0.78 + 0.05 * Math.sin(T * 2.4 + i), Z + 1.2];
        // first they sort themselves over their own box, then they go in
        const p = seg(T, FALL[0] - 1.05 + 0.03 * i, FALL[0] - 0.5 + 0.03 * i, E.io3), hop = jolt(T, t0 - 0.1, 0.22, 0.24), q = seg(T, t0 + 0.06, t, E.in2), [x, y, z] = arc(p, home, over, 0.2); c.visible = q < 1; const k = mix(0.84, 0.66, p) * E.out2(clamp((T - IN + 0.1) / 0.3)); c.scale.setScalar(Math.max(0.01, k)); c.position.set(x, y + hop - 1.9 * q, z - 1.0 * q);
        const turn = seg(T, TURN + 0.05 * i, TURN + 0.05 * i + 0.34, E.io2); c.rotation.set(0, Math.PI * (1 - turn) + 0.16 * Math.sin(T * 1.6 + i * 0.7) * (1 - p), 0.05 * Math.sin(T * 1.9 + i)); c.position.z += 0.5 * Math.sin(Math.PI * turn);
      });
      // you run along in front and count
      you.walk(T, [[IN, [-1.2, 0, Z + 5.2]], ...[0, 1, 2].map((g) => [FALL[g] + 0.15, [K(g) + -1.75, 0, Z + 5.2], 1.2])], 0.42); FALL.forEach((t, g) => { for (let n = 0; n < GROUPS[g][2].length; n += 1) you.o.position.y += jolt(T, t + 0.3 + 0.07 * n, 0.12, 0.1); }); you.u.pose(0, 0.1 * Math.sin(T * 4)); face(you.o, cam); you.show(T < END + 0.1);
      rings.forEach((r, g) => { r.position.set(K(g), 0.03, Z + 2.2); r.userData.run(T, FALL[g] + 0.36, { from: 1.5, to: 4 }); });
    },
  };
}

const FX = -12.55, CX = -9.15, SZ = -79.4; // where the two stands are
export function mic(scene, { cam }) {
  const root = new THREE.Group(); scene.add(root); const add = (o) => (root.add(o), o), { IN, THROW, SPIT, LAND, CARD, TERM, OUT } = CUE.mic;
  const kb = actor(add, O.keyboard(), { k: 0.62, sh: 2.8 }), m = actor(add, P.mic(), { k: 1, sh: 1.2 }), you = actor(add, O.cursor(), { k: 0.55, sh: 1.0, deep: 0.55 }), f = actor(add, P.plinth("FEATURE"), { k: 1, sh: 4.2 }), c = actor(add, P.plinth("CAPABILITY", { m: mat.lav() }), { k: 1, sh: 4.2 }), b = add(P.pushButton()), ph = add(P.photoCam()), card = add(powerCard(0)), term = add(O.term("Term 21/70", "Capability")), ring = add(shock(PAL.white)), ring2 = add(shock(PAL.white, { flat: false }));
  const glow = add(decal(4, 4, (x) => { const g = x.createRadialGradient(2, 2, 0.2, 2, 2, 2); g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(0.45, "rgba(214,196,236,.6)"); g.addColorStop(1, "rgba(214,196,236,0)"); x.fillStyle = g; x.fillRect(0, 0, 4, 4); }, { ppu: 60 }));
  const KZ = Z + 4.6;
  return { root, from: IN - 0.1, to: OUT + 0.5, shakes: [[THROW + 0.1, 0.25], [SPIT, 0.3], [LAND, 0.6], [TERM, 0.4]], quick: [[THROW - 0.3, THROW, 3]],
    views: [[IN + 0.45, { look: [-3.6, 2.9, -80], d: 35, yaw: 0.1, pitch: 0.09 }, E.io4], [SPIT, { look: [-4.0, 2.9, -80], d: 34, yaw: 0.0, pitch: 0.09 }, E.sine], [LAND - 0.12, { look: [-10.9, 2.1, SZ], d: 29.5, yaw: -0.06, pitch: 0.09 }, E.io2], [CARD, { look: [-10.8, 2.1, SZ], d: 29, yaw: 0, pitch: 0.09 }, E.sine], [CARD + 0.75, { look: [-10.4, 2.1, SZ], d: 28.5, yaw: 0.05, pitch: 0.09 }, E.io3], [OUT, { look: [-10.75, 2.0, SZ], d: 27, yaw: 0.1, pitch: 0.09 }, E.sine]],
    update(T) {
      const go = seg(T, OUT + 0.08, OUT + 0.38, E.in3) * 7;
      // Keyboard runs up with it, throws, and hears it come back
      const steps = [0, 1, 2, 3, 4].map((i) => [IN + 0.14 + 0.2 * i, [mix(3.2, -2.2, i / 4), 0, KZ], 0.45]); kb.walk(T, [[IN - 0.2, [4.4, 0, KZ]], ...steps, [LAND - 0.15, [-4.3, 0, KZ], 0.8]], 0.2); kb.o.position.y += jolt(T, SPIT, 0.6, 0.4) - go; kb.o.rotation.set(-0.05, 0.12 + 0.35 * seg(T, SPIT, SPIT + 0.2), 0.06 * Math.sin(T * 9)); kb.u.talk(T, 1); if (T < THROW) kb.u.press(T, 1);
      const hold = [kb.o.position.x - 0.1, kb.o.position.y + 1.3, KZ + 0.1], th = seg(T, THROW - 0.42, THROW + 0.06), sp = seg(T, SPIT, LAND), top = [FX - 0.1, 1.15, SZ + 0.1];
      if (T < THROW - 0.42) { m.at(...hold); m.o.rotation.set(0, 0.2, 0.5 + 0.1 * Math.sin(T * 12)); m.s.visible = false; }
      else if (th < 1) { const [x, y, z] = arc(E.lin(th), hold, [K(0), 3.4, Z], 2.2); m.at(x, y, z); m.o.rotation.set(0, 0.2, mix(0.5, Math.PI, E.io2(th))); m.s.visible = false; }
      else { const [x, y, z] = arc(sp, [K(0), 3.4, Z + 0.2], top, 2.0); m.show(sp > 0.02); m.at(x, y, z, sp >= 1 ? -0.16 * Math.exp(-8 * (T - LAND)) * Math.cos(22 * (T - LAND)) : 0); m.o.position.y -= go; m.o.rotation.set(0, 0.2, Math.PI * (1 - E.io2(sp)) + (sp < 1 ? Math.PI * 2 * sp : 0)); m.s.visible = false; }
      // the two stands
      f.at(FX, 1.0 * 0 + jolt(T, LAND + 0.02, 0.12, 0.2) - go, SZ); f.o.rotation.y = 0.06; b.position.set(FX - 1.02, 1.15 + f.o.position.y + 0.2 * jolt(T, LAND + 0.05, 1, 0.3), SZ + 0.35); ph.position.set(FX + 0.98, 1.15 + f.o.position.y + 0.25 * jolt(T, LAND + 0.03, 1, 0.32), SZ + 0.25); ph.rotation.y = -0.15;
      c.at(CX, jolt(T, LAND + 0.05, 0.08, 0.2) - go, SZ); c.o.rotation.y = -0.06; f.show(T > SPIT - 0.2); c.show(T > SPIT - 0.2); b.visible = ph.visible = f.o.visible;
      const up = seg(T, CARD, CARD + 0.75, E.io2), [x, y, z] = arc(up, [K(0) - 0.3, 3.4, Z], [CX, 2.35, SZ + 0.1], 1.5), k = mix(0.8, 1.42, up); card.visible = T > CARD; card.scale.setScalar(k); card.position.set(x, y + 0.06 * Math.sin(T * 3) * up - go, z); card.rotation.set(0, Math.PI * 2 * (1 - up) + 0.12 * Math.sin(T * 1.8), 0.03 * Math.sin(T * 2.2));
      const light = seg(T, CARD + 0.6, CARD + 0.95, E.out2); glow.visible = light > 0.01; glow.material.opacity = light * (0.86 + 0.08 * Math.sin(T * 3)); glow.position.set(CX, 2.35 - go, SZ - 0.5); face(glow, cam); glow.scale.setScalar(1.1 * light + 0.01); ring2.position.set(CX, 2.35, SZ + 0.3); face(ring2, cam); ring2.userData.run(T, CARD + 0.75, { from: 0.6, to: 2.2 });
      const ts = T > TERM - 0.3 ? E.back(1.5)(seg(T, TERM - 0.28, TERM)) : 0; size(term, 0.8 * ts); term.position.set(FX + 0.42, 1.75 - go, SZ + 2.2); term.rotation.set(0, 0.12, -0.035 + 0.015 * Math.sin(T * 2));
      ring.position.set(FX, 1.2, SZ); ring.userData.run(T, LAND, { from: 0.4, to: 2.4 });
      you.show(T > IN - 0.05); you.walk(T, [[IN, [-6.4, 0, KZ - 0.4]], [SPIT + 0.5, [-8.3, 0, SZ + 2.6], 1.2], [LAND + 0.1, [-10.25, 1.15, SZ + 0.5], 1.5]], 0.42); you.o.position.y += jolt(T, LAND + 0.02, 0.3) + jolt(T, TERM, 0.3) - go; you.u.pose(0.05 * light, -0.3 * light + 0.1 * Math.sin(T * 4)); face(you.o, cam);
    },
  };
}
void drop; void pop;
